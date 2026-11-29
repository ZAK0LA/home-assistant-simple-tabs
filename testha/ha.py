"""Test Home Assistant helper. Run with the test venv: $HA_TEST_DIR/venv/bin/python ha.py <command>

  init           onboarding (first run) or login, test dashboard from cases.yaml, card resource
  token          print a valid access token (refreshed with the refresh token when needed)
  deploy FILE    copy a built simple-tabs.js to config/www and bump the resource URL (?v=<hash>)

Tokens live in $HA_TEST_DIR/tokens.json, never in this repo. The test user and password
below are for this throwaway local instance only.
"""
import asyncio
import hashlib
import ipaddress
import json
import os
import pathlib
import shutil
import sys
import time

import aiohttp
import yaml

HERE = pathlib.Path(__file__).resolve().parent
H = pathlib.Path(os.environ.get("HA_TEST_DIR", "/workspaces/.simple-tabs-ha-test"))
URL = os.environ.get("HA_URL", "http://localhost:8123")
CLIENT_ID = URL + "/"
USER, PASSWORD = "test", "test-test-test"
TOKENS = H / "tokens.json"
DASHBOARD = "simple-tabs-test"
RESOURCE = "/local/simple-tabs.js"

TABS = [
    {"title": t, "icon": i, "card": {"type": "markdown", "content": f"## {t}\nContent of the {t.lower()} tab."}}
    for t, i in [
        ("Home", "mdi:home"), ("Living room", "mdi:sofa"), ("Kitchen", "mdi:fridge"),
        ("Bedroom", "mdi:bed"), ("Bathroom", "mdi:shower"), ("Garden", "mdi:flower"),
        ("Garage", "mdi:garage"), ("Office", "mdi:desk"), ("Energy", "mdi:lightning-bolt"),
    ]
]


def load_cases():
    return yaml.safe_load((HERE / "cases.yaml").read_text())["cases"]


def dashboard_config():
    views = []
    for c in load_cases():
        card = {"type": "custom:simple-tabs", "tabs": TABS, **(c.get("card") or {})}
        views.append({"title": c["title"], "path": c["id"], "cards": [card]})
    return {"title": "Simple Tabs Test", "views": views}


def save_tokens(t):
    t["expires_at"] = time.time() + t.get("expires_in", 1800)
    TOKENS.write_text(json.dumps(t))
    TOKENS.chmod(0o600)
    return t


async def token_request(s, data):
    async with s.post(URL + "/auth/token", data={**data, "client_id": CLIENT_ID}) as r:
        r.raise_for_status()
        return await r.json()


async def onboard_or_login(s):
    async with s.get(URL + "/api/onboarding") as r:
        steps = {x["step"]: x["done"] for x in await r.json()}
    if not steps.get("user"):
        async with s.post(URL + "/api/onboarding/users", json={
            "client_id": CLIENT_ID, "name": "Test", "username": USER,
            "password": PASSWORD, "language": "en"}) as r:
            r.raise_for_status()
            code = (await r.json())["auth_code"]
        t = save_tokens(await token_request(s, {"grant_type": "authorization_code", "code": code}))
        hdr = {"Authorization": "Bearer " + t["access_token"]}
        for step, body in [("core_config", {}), ("analytics", {}),
                           ("integration", {"client_id": CLIENT_ID, "redirect_uri": CLIENT_ID})]:
            async with s.post(f"{URL}/api/onboarding/{step}", json=body, headers=hdr) as r:
                print(f"onboarding {step}: {r.status}")
        return t
    # already onboarded: normal login flow
    async with s.post(URL + "/auth/login_flow", json={
        "client_id": CLIENT_ID, "handler": ["homeassistant", None], "redirect_uri": CLIENT_ID}) as r:
        flow = await r.json()
    async with s.post(f"{URL}/auth/login_flow/{flow['flow_id']}", json={
        "client_id": CLIENT_ID, "username": USER, "password": PASSWORD}) as r:
        res = await r.json()
    if res.get("type") != "create_entry":
        sys.exit(f"login failed: {res}")
    return save_tokens(await token_request(s, {"grant_type": "authorization_code", "code": res["result"]}))


async def get_tokens(s):
    if TOKENS.exists():
        t = json.loads(TOKENS.read_text())
        if t.get("expires_at", 0) > time.time() + 60:
            return t
        try:
            new = await token_request(s, {"grant_type": "refresh_token", "refresh_token": t["refresh_token"]})
            return save_tokens({**t, **new})
        except aiohttp.ClientResponseError:
            pass
    return await onboard_or_login(s)


class WS:
    def __init__(self, s, token):
        self.s, self.token, self.n = s, token, 0

    async def __aenter__(self):
        self.ws = await self.s.ws_connect(URL + "/api/websocket")
        await self.ws.receive_json()
        await self.ws.send_json({"type": "auth", "access_token": self.token})
        msg = await self.ws.receive_json()
        if msg["type"] != "auth_ok":
            sys.exit(f"websocket auth failed: {msg}")
        return self

    async def __aexit__(self, *exc):
        await self.ws.close()

    async def call(self, type_, **kw):
        self.n += 1
        await self.ws.send_json({"id": self.n, "type": type_, **kw})
        while True:
            msg = await self.ws.receive_json()
            if msg.get("id") == self.n:
                if not msg.get("success"):
                    raise RuntimeError(f"{type_}: {msg.get('error')}")
                return msg.get("result")


async def set_resource(ws, url):
    res = await ws.call("lovelace/resources")
    mine = [r for r in res if r["url"].split("?")[0] == RESOURCE]
    if mine:
        await ws.call("lovelace/resources/update", resource_id=mine[0]["id"], res_type="module", url=url)
    else:
        await ws.call("lovelace/resources/create", res_type="module", url=url)


PROXY = {"use_x_forwarded_for": True, "trusted_proxies": ["127.0.0.1", "::1"]}


async def wait_up(s, timeout=180):
    end = time.time() + timeout
    while time.time() < end:
        try:
            async with s.get(URL + "/api/") as r:
                if r.status in (200, 401):
                    return
        except aiohttp.ClientError:
            pass
        await asyncio.sleep(2)
    sys.exit("HA did not come back")


async def ensure_proxy(s):
    """Trust the Codespaces port forwarding (localhost proxy with X-Forwarded-For).

    Since 2026.11 the http settings live in .storage/http; YAML is migrated only on the
    first boot. If they lack the proxy settings: store them as pending (HA restarts),
    then promote them to stable once HA is back.
    """
    async with WS(s, (await get_tokens(s))["access_token"]) as ws:
        cfg = await ws.call("http/config")
        stable = cfg["stable"]
        nets = lambda xs: {ipaddress.ip_network(x) for x in xs or []}  # HA stores 127.0.0.1/32
        if stable.get("use_x_forwarded_for") and nets(stable.get("trusted_proxies")) >= nets(PROXY["trusted_proxies"]):
            return
        new = {k: v for k, v in stable.items() if k not in ("created_at", "error", "error_message")}
        await ws.call("http/config/configure", config={**new, **PROXY})
    print("http: proxy settings stored, HA restarting")
    # hass run from a venv exits on restart instead of starting again: start it ourselves
    await asyncio.sleep(10)
    proc = await asyncio.create_subprocess_exec(str(HERE / "start.sh"))
    await proc.wait()
    await wait_up(s)
    await asyncio.sleep(3)
    async with WS(s, (await get_tokens(s))["access_token"]) as ws:
        await ws.call("http/config/promote")
    print("http: proxy settings promoted to stable")


async def cmd_init():
    async with aiohttp.ClientSession() as s:
        await ensure_proxy(s)
        t = await get_tokens(s)
        async with WS(s, t["access_token"]) as ws:
            boards = await ws.call("lovelace/dashboards/list")
            if not any(b["url_path"] == DASHBOARD for b in boards):
                await ws.call("lovelace/dashboards/create", url_path=DASHBOARD, title="Simple Tabs Test",
                              mode="storage", show_in_sidebar=True, require_admin=False, icon="mdi:tab")
            await ws.call("lovelace/config/save", url_path=DASHBOARD, config=dashboard_config())
            if not any(r["url"].split("?")[0] == RESOURCE for r in await ws.call("lovelace/resources")):
                await set_resource(ws, RESOURCE)
    print(f"dashboard {URL}/{DASHBOARD} ({len(load_cases())} views), user {USER}")


async def cmd_token():
    async with aiohttp.ClientSession() as s:
        print((await get_tokens(s))["access_token"])


async def cmd_deploy(src):
    src = pathlib.Path(src)
    www = H / "config" / "www"
    www.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, www / "simple-tabs.js")
    v = hashlib.sha1(src.read_bytes()).hexdigest()[:10]
    async with aiohttp.ClientSession() as s:
        t = await get_tokens(s)
        async with WS(s, t["access_token"]) as ws:
            await set_resource(ws, f"{RESOURCE}?v={v}")
    print(f"deployed {src} as {RESOURCE}?v={v}")


if __name__ == "__main__":
    cmd, *args = sys.argv[1:] or ["help"]
    if cmd == "init":
        asyncio.run(cmd_init())
    elif cmd == "token":
        asyncio.run(cmd_token())
    elif cmd == "deploy" and len(args) == 1:
        asyncio.run(cmd_deploy(args[0]))
    else:
        print(__doc__)
        sys.exit(1)
