from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 for mobile in [False, True]:
  p=b.new_page(viewport=dict(width=390 if mobile else 1100,height=844 if mobile else 720),has_touch=mobile)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto('http://localhost:8077/')
  p.set_default_timeout(30000)
  p.click('#play')
  p.click('text=Skip scene')
  p.wait_for_selector('#dunesTutorial')
  for i in range(4):
   print(p.locator('#dunesTutorial strong').inner_text())
   p.click('text=Skip step')
  p.click('text=Continue exploring')
  p.keyboard.press('Tab')
  p.wait_for_selector('text=Explore the frontier early')
  print('passed',mobile)
  assert not errors,errors
  p.close()
 p=b.new_page()
 p.on('pageerror',lambda e: print('ERROR',e))
 p.on('console',lambda msg: print(msg.text[:240]) if msg.type=='error' else None)
 p.goto('http://localhost:8077/frontier/campaign.html')
 try:
  p.click('#play',timeout=30000)
  p.click('text=Skip scene',timeout=35000)
  p.evaluate("document.getElementById('journal').click()")
  p.get_by_text("The Ashes of Home",exact=True).first.click(timeout=10000)
  p.wait_for_selector('text=Track this chapter',timeout=8000)
  print('frontier passed')
 except:
  print(p.locator('body').inner_text()[:750])
  raise
