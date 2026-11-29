"""Screenshots of the test dashboard with a given card build.

  $HA_TEST_DIR/venv/bin/python shot.py --card FILE --label NAME [--case ID ...] [--width 420]

FILE is deployed first (ha.py deploy: copied to config/www, resource URL gets ?v=<hash>), so two
builds (e.g. the upstream release and the integration branch) are shot on the same dashboard.
Every run uses a fresh browser context. Service workers stay on: the HA frontend does not load
without navigator.serviceWorker. Output:
$HA_TEST_DIR/shots/<label>/<case>.png, plus the browser console lines of the card.
"""
import argparse
import asyncio
import json
import os
import pathlib
import sys

from playwright.async_api import async_playwright

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import ha  # noqa: E402


async def main():
    p = argparse.ArgumentParser()
    p.add_argument("--card", required=True)
    p.add_argument("--label", required=True)
    p.add_argument("--case", action="append")
    p.add_argument("--width", type=int, default=420)
    p.add_argument("--height", type=int, default=520)
    a = p.parse_args()

    cases = [c for c in ha.load_cases() if not a.case or c["id"] in a.case]
    out = ha.H / "shots" / a.label
    out.mkdir(parents=True, exist_ok=True)

    import aiohttp
    await ha.cmd_deploy(a.card)
    async with aiohttp.ClientSession() as s:
        t = await ha.get_tokens(s)
    hass_tokens = {
        "access_token": t["access_token"], "token_type": "Bearer", "expires_in": 1800,
        "hassUrl": ha.URL, "clientId": ha.CLIENT_ID, "refresh_token": t["refresh_token"],
        "expires": int(t["expires_at"] * 1000),
    }

    async with async_playwright() as pw:
        libs = ha.H / "libs" / "root" / "usr" / "lib" / "x86_64-linux-gnu"  # from setup.sh
        env = {**os.environ, "LD_LIBRARY_PATH": f"{libs}:{os.environ.get('LD_LIBRARY_PATH', '')}"}
        browser = await pw.chromium.launch(env=env)
        ctx = await browser.new_context(viewport={"width": a.width, "height": a.height},
                                        device_scale_factor=2)
        await ctx.add_init_script(f"localStorage.setItem('hassTokens', {json.dumps(json.dumps(hass_tokens))});")
        page = await ctx.new_page()
        console = []
        page.on("console", lambda m: console.append(f"{m.type}: {m.text}"))
        page.on("pageerror", lambda e: console.append(f"pageerror: {e}"))

        for c in cases:
            await page.goto(f"{ha.URL}/{ha.DASHBOARD}/{c['id']}")
            tabs = page.locator("simple-tabs .tab-button")
            await tabs.first.wait_for(timeout=30000)
            await page.wait_for_timeout(800)
            if c.get("click"):
                await tabs.nth(c["click"] - 1).click()
                await page.mouse.move(1, a.height - 1)  # no hover border on the tab under the cursor
                await page.wait_for_timeout(c.get("delay_ms", 800))
            await page.screenshot(path=out / f"{c['id']}.png")
            print(f"{out / (c['id'] + '.png')}")
        await browser.close()

    card_lines = [l for l in console if "simple" in l.lower() or l.startswith(("error", "pageerror"))]
    (out / "console.txt").write_text("\n".join(card_lines) + "\n")
    print("console:", *card_lines, sep="\n  ")


asyncio.run(main())
