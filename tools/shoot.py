"""Full-page and first-screen screenshots at 1440 and 390.

Usage: python3 tools/shoot.py <base-url> <out-dir> [path ...]
  e.g. python3 tools/shoot.py http://localhost:3220 /tmp/shots /sq /sq/products/kuzhina
Without paths it shoots /sq and /en and every page in /sitemap.xml.
Writes <out>/<page>-<width>-fold.png, the full page, and half-size slices (-0.png, -1.png...) to Read.
Needs Playwright for Python and Chrome at /usr/bin/google-chrome.
"""
import asyncio, os, re, sys, urllib.request
from playwright.async_api import async_playwright
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
base, out = sys.argv[1].rstrip("/"), sys.argv[2]
os.makedirs(out, exist_ok=True)


def pages_from_sitemap():
    xml = urllib.request.urlopen(base + "/sitemap.xml").read().decode()
    paths = [re.sub(r"^https?://[^/]+", "", u) for u in re.findall(r"<loc>([^<]+)</loc>", xml)]
    return paths


pages = sys.argv[3:] or pages_from_sitemap()


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for path in pages:
            for w, h, dpr, tag in [(1440, 900, 1, "1440"), (390, 844, 2, "390")]:
                pg = await b.new_page(viewport={"width": w, "height": h}, device_scale_factor=dpr, reduced_motion="reduce")
                await pg.goto(base + path, wait_until="networkidle")
                H = await pg.evaluate("document.body.scrollHeight")
                for y in range(0, H, 500):
                    await pg.evaluate(f"window.scrollTo(0,{y})")
                    await pg.wait_for_timeout(60)
                await pg.evaluate("window.scrollTo(0,0)")
                await pg.wait_for_timeout(900)
                slug = path.strip("/").replace("/", "_") or "root"
                await pg.screenshot(path=f"{out}/{slug}-{tag}-fold.png")
                await pg.evaluate("document.querySelectorAll('.fixed').forEach(e=>e.style.display='none')")
                name = f"{out}/{slug}-{tag}.png"
                await pg.screenshot(path=name, full_page=True)
                im = Image.open(name)
                W, HH = im.size
                n = max(1, HH // (2600 if tag == "1440" else 3600) + 1)
                step = HH // n + 1
                for i in range(n):
                    c = im.crop((0, i * step, W, min(HH, (i + 1) * step)))
                    c = c.resize((c.width // 2, c.height // 2))
                    c.save(name.replace(".png", f"-{i}.png"))
                print(name, HH, n)
                await pg.close()
        await b.close()


asyncio.run(main())
