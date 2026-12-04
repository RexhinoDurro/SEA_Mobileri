"""Renders public/og.jpg (1200x630), the image shown when the site is shared on WhatsApp or Facebook.

Usage (with the site running): python3 tools/og.py <base-url> <photo> [line] [details]
  e.g. python3 tools/og.py http://localhost:3220 /photos/work/kitchen-1.webp
Left half: the logo exactly as the header draws it, one line (default: the home H1) and the
address and phone (default: the footer's). Right half: the photo, cover-cropped. Colours and the
font come from the running site, so run it after logo.tsx and globals.css are final.
"""
import asyncio, os, sys
from playwright.async_api import async_playwright

base = sys.argv[1].rstrip("/")
photo = sys.argv[2]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
font = os.path.join(root, "src/app/fonts/archivo-latin-wdth-normal.woff2")

GRAB = r"""
() => {
  const svg = document.querySelector('header a[aria-label] svg');
  const clone = svg.cloneNode(true);
  const src = svg.querySelectorAll('*'), dst = clone.querySelectorAll('*');
  src.forEach((el, i) => { const s = getComputedStyle(el); const d = dst[i];
    if (s.fill && s.fill !== 'none') d.setAttribute('fill', s.fill);
    if (s.stroke && s.stroke !== 'none') d.setAttribute('stroke', s.stroke);
    d.removeAttribute('class'); });
  clone.removeAttribute('class'); clone.setAttribute('height', '56');
  const css = getComputedStyle(document.documentElement);
  const v = (n) => css.getPropertyValue(n).trim();
  const foot = document.querySelector('footer address');
  return { svg: clone.outerHTML, h1: document.querySelector('h1').innerText.trim(),
    details: [foot ? foot.querySelector('a').innerText.trim() : '', document.querySelector('footer a[href^="tel:"]').innerText.trim()].filter(Boolean).join('  ·  '),
    ink: v('--c-ink'), muted: v('--c-muted'), accent: v('--c-accent'), line: v('--c-line') };
}
"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1440, "height": 900})
        await pg.goto(base + "/sq", wait_until="networkidle")
        d = await pg.evaluate(GRAB)
        line = sys.argv[3] if len(sys.argv) > 3 else d["h1"]
        details = sys.argv[4] if len(sys.argv) > 4 else d["details"]
        html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: A; src: url('file://{font}') format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }}
html, body {{ margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #fff; font-family: A, sans-serif; color: {d['ink']}; }}
.wrap {{ display: grid; grid-template-columns: 1fr 1fr; height: 630px; }}
.text {{ display: flex; flex-direction: column; justify-content: space-between; padding: 64px 56px 56px 64px; border-right: 1px solid {d['line']}; }}
h1 {{ font-size: 46px; line-height: 1.12; font-weight: 600; letter-spacing: -0.02em; margin: 0; max-width: 14ch; }}
p {{ margin: 0; font-size: 21px; color: {d['muted']}; }}
.rule {{ width: 56px; height: 4px; background: {d['accent']}; margin-bottom: 20px; }}
.photo {{ background: url('file://{root}/public{photo}') center / cover no-repeat; }}
</style></head><body><div class="wrap"><div class="text"><div>{d['svg']}</div><div><div class="rule"></div><h1>{line}</h1></div><p>{details}</p></div><div class="photo"></div></div></body></html>"""
        tmp = os.path.join(root, "tools", ".og.html")
        open(tmp, "w").write(html)
        og = await b.new_page(viewport={"width": 1200, "height": 630})
        await og.goto("file://" + tmp)
        await og.wait_for_timeout(500)
        await og.screenshot(path=os.path.join(root, "public/og.jpg"), type="jpeg", quality=88)
        os.remove(tmp)
        print("public/og.jpg written")
        await b.close()


asyncio.run(main())
