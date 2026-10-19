import sys, asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w,h,name in [(400,900,'m'),(1280,900,'d')]:
            pg = await b.new_page(viewport={'width':w,'height':h})
            await pg.goto('file://./index.html')
            await pg.wait_for_timeout(1500)
            sw = await pg.evaluate("document.documentElement.scrollWidth"); print(name, 'scrollWidth', sw, 'viewport', w)
            if sw > w:
                over = await pg.evaluate("""() => [...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>window.innerWidth+1).slice(0,12).map(e=>e.tagName+'.'+[...e.classList].join('.')+' '+Math.round(e.getBoundingClientRect().right))""")
                print(over)
            await pg.screenshot(path=f'tools/shot-{name}.png', full_page=False)
            for sec in sys.argv[1:]:
                await pg.evaluate(f"document.getElementById('{sec}').scrollIntoView({{behavior:'instant'}})")
                await pg.wait_for_timeout(600)
                await pg.screenshot(path=f'tools/shot-{name}-{sec}.png', full_page=False)
            await pg.close()
        await b.close()
asyncio.run(main())
