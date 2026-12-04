"""Layout and accessibility checks for every page in /sitemap.xml.

Usage: python3 tools/checks.py <base-url>
Reports: horizontal overflow at 375/768/1024/1440; text contrast below 4.5:1 (3:1 for large
text) on solid backgrounds at 1440; photos drawn wider than their pixel width (upscaled) at 1440;
the first 14 keyboard focus stops on the home page with their outline.
"""
import asyncio, json, re, sys, urllib.request
from playwright.async_api import async_playwright

base = sys.argv[1].rstrip("/")
xml = urllib.request.urlopen(base + "/sitemap.xml").read().decode()
pages = [re.sub(r"^https?://[^/]+", "", u) for u in re.findall(r"<loc>([^<]+)</loc>", xml)]

CONTRAST_JS = r"""
() => {
  function lum(c){const a=c.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2]}
  function parse(s){const m=s.match(/rgba?\(([^)]+)\)/); if(!m) return null; const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return {c:p.slice(0,3),a:p.length>3?p[3]:1}}
  function bgOf(el){while(el){const s=getComputedStyle(el); const b=parse(s.backgroundColor); if(b&&b.a>0.9) return b.c; if(s.backgroundImage!=='none'&&el.tagName!=='MAIN') return null; el=el.parentElement} return [255,255,255]}
  const bad=[]; const seen=new Set();
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let n; while(n=walker.nextNode()){
    const t=n.textContent.trim(); if(!t) continue; const el=n.parentElement; if(!el) continue;
    const r=el.getBoundingClientRect(); if(r.width===0||r.height===0) continue;
    const s=getComputedStyle(el); if(s.visibility==='hidden'||parseFloat(s.opacity)===0) continue;
    if(el.closest('[aria-hidden="true"]')||el.closest('.sr-only')||el.closest('dialog:not([open])')) continue;
    const fg=parse(s.color); const bg=bgOf(el); if(!fg||!bg) continue;
    const L1=lum(fg.c),L2=lum(bg); const ratio=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
    const size=parseFloat(s.fontSize), w=parseInt(s.fontWeight); const large=size>=24||(size>=18.66&&w>=700);
    if(ratio<(large?3:4.5)){const k=s.color+'|'+bg+'|'+t.slice(0,30); if(!seen.has(k)){seen.add(k); bad.push({t:t.slice(0,40),ratio:ratio.toFixed(2),color:s.color,bg:bg.join(',')})}}
  }
  return bad.slice(0,8);
}
"""

UPSCALE_JS = r"""
async () => {
  const out=[];
  for (const img of document.querySelectorAll('main img')) {
    const r=img.getBoundingClientRect(); if(!r.width) continue;
    // The file's own width: ask the browser for the original (unoptimised) source.
    const u=new URL(img.currentSrc||img.src, location.href); const orig=u.searchParams.get('url')||u.pathname;
    const probe=new Image(); probe.src=orig; try{await probe.decode()}catch(e){continue}
    const fit=getComputedStyle(img).objectFit;
    // object-fit: cover fills the frame on both axes: the drawn size is the larger scale.
    const scale = fit==='cover' ? Math.max(r.width/probe.naturalWidth, r.height/probe.naturalHeight) : r.width/probe.naturalWidth;
    if (scale > 1.02) out.push({src:orig, drawn:Math.round(r.width)+'x'+Math.round(r.height), file:probe.naturalWidth+'x'+probe.naturalHeight, scale:scale.toFixed(2)});
  }
  return out;
}
"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        over = []
        for w in [375, 768, 1024, 1440]:
            pg = await b.new_page(viewport={"width": w, "height": 900}, reduced_motion="reduce")
            for path in pages:
                await pg.goto(base + path, wait_until="networkidle")
                sw = await pg.evaluate("document.documentElement.scrollWidth")
                if sw > w:
                    culprit = await pg.evaluate(f"""() => [...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>{w}+1 && !e.closest('.marquee')).slice(0,3).map(e=>e.tagName+'.'+(e.className||'').toString().slice(0,60))""")
                    over.append((w, path, sw, culprit))
            await pg.close()
        print("OVERFLOW:", over if over else "none")
        pg = await b.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        for path in pages:
            await pg.goto(base + path, wait_until="networkidle")
            bad = await pg.evaluate(CONTRAST_JS)
            up = await pg.evaluate(UPSCALE_JS)
            if bad:
                print("CONTRAST", path, json.dumps(bad, ensure_ascii=False))
            if up:
                print("UPSCALED", path, json.dumps(up))
        print("CONTRAST/UPSCALE: checked", len(pages), "pages")
        await pg.goto(base + pages[0], wait_until="networkidle")
        for i in range(14):
            await pg.keyboard.press("Tab")
            await pg.wait_for_timeout(300)  # links transition their colours (outline-color included)
            info = await pg.evaluate("""() => {const e=document.activeElement; const s=getComputedStyle(e); return {tag:e.tagName, txt:(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,28), outline:s.outlineStyle+' '+s.outlineWidth+' '+s.outlineColor}}""")
            print("FOCUS", info)
        await b.close()


asyncio.run(main())
