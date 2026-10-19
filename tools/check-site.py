from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(); p=b.new_page(viewport={'width':1280,'height':900})
    p.on('pageerror',lambda e:errs.append(str(e))); p.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    import os; p.goto('file://'+os.path.abspath('index.html')); p.wait_for_timeout(800)
    vis=lambda: p.eval_on_selector_all('.doc-section','els=>els.filter(e=>getComputedStyle(e).display!=="none").map(e=>e.id)')
    print('load:',vis(),p.evaluate('location.hash'))
    p.click('a.doc-nav-item[href="#card"]'); p.wait_for_timeout(300)
    print('card:',vis(),p.eval_on_selector('#crumb','e=>e.textContent'),'scrollY',p.evaluate('scrollY'))
    p.keyboard.press('Meta+k'); p.wait_for_timeout(200); print('palette open:',p.eval_on_selector('#palette','e=>!e.hidden'))
    p.keyboard.type('toast'); p.wait_for_timeout(200); print('results:',p.eval_on_selector_all('.doc-palette-item .t','els=>els.slice(0,4).map(e=>e.textContent)'))
    p.keyboard.press('Enter'); p.wait_for_timeout(300); print('enter:',vis(),'hidden',p.eval_on_selector('#palette','e=>e.hidden'))
    p.screenshot(path='shot-card.png'); b.close()
print('errors:',errs)
