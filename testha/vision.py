"""Screenshots for VISION.md: upstream build vs fork build on a small wall panel screen.

  $HA_TEST_DIR/venv/bin/python vision.py --before FILE --after FILE [--before-label L] [--after-label L]
                                         [--size 480]

The screen is SIZE x SIZE CSS pixels (default 480 x 480, a Sonoff NSPanel Pro). Each feature
gets its own single-view dashboard in the test HA, so the header looks like a real panel.
Writes their configuration to ../vision/dashboards.yaml and the images to ../vision/img/.
Generic tabs only, nothing from a real home.
"""
import argparse
import asyncio
import json
import os
import pathlib
import sys

import aiohttp
import yaml
from PIL import Image, ImageDraw, ImageFont
from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ha  # noqa: E402

META = HERE.parent
IMG = META / "vision" / "img"

TABS = [
    # no heading in the content: the active tab is the title of what is below it
    {"title": t, "icon": i, "card": {"type": "markdown", "content": f"Content of the {t.lower()} tab."}}
    for t, i in [
        ("Home", "mdi:home"), ("Living room", "mdi:sofa"), ("Kitchen", "mdi:fridge"),
        ("Bedroom", "mdi:bed"), ("Bathroom", "mdi:shower"), ("Garden", "mdi:flower"),
        ("Garage", "mdi:garage"), ("Office", "mdi:desk"), ("Energy", "mdi:lightning-bolt"),
    ]
]
SMALL_SCREEN = {
    "hide_inactive_tab_titles": True,
    "tab_width": "300px",  # the active tab is the title bar; the others are barely visible
    "icon_height": "32px",
    "show_arrows": True,
    "align_active_tab": True,
    "tabs_alignment": "center",
    "swipe_animation": False,
}

# image name, dashboard title, card options, capture
FEATURES = [
    ("tab-width", "Simple Tabs: #49 tab_width, icon_height",
     {"hide_inactive_tab_titles": True, "tab_width": "300px", "icon_height": "32px"}, {"type": "png", "click": 3}),
    ("arrows", "Simple Tabs: #48 show_arrows",
     {"hide_inactive_tab_titles": True, "tab_width": "300px", "icon_height": "32px", "show_arrows": True},
     {"type": "png", "click": 5}),
    ("align", "Simple Tabs: #47 align_active_tab", SMALL_SCREEN,
     {"type": "gif", "clicks": [1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4, 3, 2]}),
    # #46 (no animations) has no image: a still frame shows the difference poorly
]


def url_path(name):
    return f"vision-{name}"


def dashboard_config(title, opts):
    return {"title": title, "views": [{"title": "Tabs", "path": "tabs", "type": "panel",
                                       "cards": [{"type": "custom:simple-tabs", **opts, "tabs": TABS}]}]}


async def setup_dashboards():
    async with aiohttp.ClientSession() as s:
        t = await ha.get_tokens(s)
        async with ha.WS(s, t["access_token"]) as ws:
            boards = {b["url_path"]: b for b in await ws.call("lovelace/dashboards/list")}
            for name, title, opts, _cap in FEATURES:
                if url_path(name) not in boards:
                    await ws.call("lovelace/dashboards/create", url_path=url_path(name), title=title,
                                  mode="storage", show_in_sidebar=False, require_admin=False)
                await ws.call("lovelace/config/save", url_path=url_path(name), config=dashboard_config(title, opts))
    configs = {url_path(n): dashboard_config(t, o) for n, t, o, _c in FEATURES}
    header = ("# Dashboards used for the screenshots in VISION.md (storage-mode dashboards, raw configuration).\n"
              "# Screen: 480 x 480 CSS pixels (Sonoff NSPanel Pro).\n")
    (META / "vision").mkdir(exist_ok=True)
    (META / "vision" / "dashboards.yaml").write_text(
        header + yaml.safe_dump(configs, sort_keys=False, allow_unicode=True, width=120))


async def capture(build: pathlib.Path, size: int):
    """Screens per feature for one build: {name: [PIL images]}."""
    await ha.cmd_deploy(build)
    async with aiohttp.ClientSession() as s:
        t = await ha.get_tokens(s)
    tok = {"access_token": t["access_token"], "token_type": "Bearer", "expires_in": 1800, "hassUrl": ha.URL,
           "clientId": ha.CLIENT_ID, "refresh_token": t["refresh_token"], "expires": int(t["expires_at"] * 1000)}
    libs = ha.H / "libs" / "root" / "usr" / "lib" / "x86_64-linux-gnu"
    tmp = ha.H / "shots" / "vision-tmp"
    tmp.mkdir(parents=True, exist_ok=True)
    out = {}
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(env={**os.environ, "LD_LIBRARY_PATH": str(libs)})
        for name, _title, _opts, cap in FEATURES:
            scale = 1 if cap["type"] == "gif" else 2
            ctx = await browser.new_context(viewport={"width": size, "height": size}, device_scale_factor=scale,
                                            has_touch=True)
            await ctx.add_init_script(f"localStorage.setItem('hassTokens', {json.dumps(json.dumps(tok))});")
            page = await ctx.new_page()
            await page.goto(f"{ha.URL}/{url_path(name)}/tabs")
            tabs = page.locator("simple-tabs .tab-button")
            await tabs.first.wait_for(timeout=30000)
            await page.wait_for_timeout(1500)
            frames = []
            clicks = cap.get("clicks") or [cap["click"]]
            for i, k in enumerate(clicks):
                await tabs.nth(k - 1).click()
                await page.mouse.move(size - 1, size - 1)
                await page.wait_for_timeout(cap.get("delay_ms", 900))
                if cap["type"] == "gif" or i == len(clicks) - 1:
                    # page.screenshot does not wait for the element to stop moving (locator.screenshot does)
                    path = tmp / f"{name}-{len(frames)}.png"
                    await page.screenshot(path=path)
                    frames.append(Image.open(path).convert("RGB"))
            out[name] = frames
            await ctx.close()
        await browser.close()
    return out


def font(size):
    try:
        return ImageFont.load_default(size=size)
    except TypeError:
        return ImageFont.load_default()


def side_by_side(a, b, la, lb, scale):
    pad, head, gap = 10 * scale, 28 * scale, 20 * scale
    img = Image.new("RGB", (a.width + b.width + gap + 2 * pad, max(a.height, b.height) + head + pad), "white")
    img.paste(a, (pad, head))
    img.paste(b, (pad + a.width + gap, head))
    d = ImageDraw.Draw(img)
    f = font(14 * scale)
    d.text((pad, 7 * scale), la, fill="#555", font=f)
    d.text((pad + a.width + gap, 7 * scale), lb, fill="#555", font=f)
    for x, w in ((pad, a.width), (pad + a.width + gap, b.width)):  # thin frame = edge of the screen
        d.rectangle((x - 1, head - 1, x + w, head + a.height), outline="#bbb", width=1)
    return img


async def main():
    p = argparse.ArgumentParser()
    p.add_argument("--before", required=True)
    p.add_argument("--after", required=True)
    p.add_argument("--before-label", default="Before: upstream release")
    p.add_argument("--after-label", default="After: fork, integration branch")
    p.add_argument("--size", type=int, default=480)
    a = p.parse_args()

    await setup_dashboards()
    before = await capture(pathlib.Path(a.before), a.size)
    after = await capture(pathlib.Path(a.after), a.size)
    IMG.mkdir(parents=True, exist_ok=True)
    for name, _title, _opts, cap in FEATURES:
        if cap["type"] == "gif":
            frames = [side_by_side(x, y, a.before_label, a.after_label, 1) for x, y in zip(before[name], after[name])]
            pal = [f.convert("P", palette=Image.ADAPTIVE, colors=128) for f in frames]
            path = IMG / f"{name}.gif"
            pal[0].save(path, save_all=True, append_images=pal[1:], duration=900, loop=0, optimize=True)
        else:
            path = IMG / f"{name}.png"
            side_by_side(before[name][0], after[name][0], a.before_label, a.after_label, 2).save(path, optimize=True)
        print(path, f"{path.stat().st_size // 1024} KiB")


asyncio.run(main())
