import asyncio
from playwright.async_api import async_playwright
U='file://./index.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':400,'height':800})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto(U); await pg.wait_for_timeout(500)
        await pg.click('#menu'); await pg.wait_for_timeout(400)
        print('sidebar open:', await pg.evaluate("document.getElementById('sidebar').classList.contains('is-open')"))
        await pg.screenshot(path='tools/shot-m-menu.png')
        await pg.mouse.click(385, 400); await pg.wait_for_timeout(300)
        print('sidebar closed:', not await pg.evaluate("document.getElementById('sidebar').classList.contains('is-open')"))
        await pg.click('#kit-button-c-tab'); await pg.wait_for_timeout(200)
        print('code tab shown:', await pg.evaluate("!document.getElementById('kit-button-c').hidden && document.getElementById('kit-button-a').hidden"))
        await pg.click('[data-copy=kit-button-code]'); await pg.wait_for_timeout(200)
        print('copy label:', await pg.evaluate("document.querySelector('[data-copy=kit-button-code]').textContent"))
        await pg.evaluate("document.getElementById('modal-open').scrollIntoView()"); await pg.click('#modal-open'); await pg.wait_for_timeout(300)
        print('modal open:', await pg.evaluate("document.getElementById('live-modal').open"))
        await pg.screenshot(path='tools/shot-m-modal-live.png')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        print('modal closed:', not await pg.evaluate("document.getElementById('live-modal').open"))
        print('errors:', errs[:5])
        await b.close()
asyncio.run(main())
