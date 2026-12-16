import io,sys
from PIL import Image
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 mobile=sys.argv[1]=='phone'
 p=b.new_page(viewport=dict(width=390 if mobile else 800,height=720 if mobile else 450),has_touch=mobile)
 p.set_default_timeout(65000)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print('ERROR',e)))
 p.on('response',lambda r: print('HTTP',r.status,r.url[:90]) if r.status>=400 else None)
 p.goto('http://localhost:8077/')
 try:
  p.wait_for_selector('#play')
  p.locator('#play').click()
  p.wait_for_selector('#memories')
  p.wait_for_function("document.getElementById('memories').querySelector('p').textContent.length>10")
  print('slideshow')
  p.wait_for_function("document.querySelector('#memories p').textContent.startsWith('That morning')")
  p.locator('#memories button').last.evaluate('b=>b.click()')
  p.wait_for_selector('#lesson')
  p.locator('#lesson button').evaluate('b=>b.click()')
  p.wait_for_function("!document.getElementById('hud').classList.contains('gone')")
  shot=p.locator('#screen').screenshot(timeout=85000)
  img=Image.open(io.BytesIO(shot)).convert('RGB')
  print('Rendered',img.size,img.getextrema())
  assert len(set(img.resize((96,64)).getdata()))>120
  p.evaluate("document.getElementById('journal').click()")
  campaign=p.locator('#overlay button[data-answer="0"]')
  assert campaign.text_content().strip()=='The Ashes of Home'
  campaign.click()
  p.locator('#overlay button[data-answer="0"]').filter(has_text='Track this chapter').wait_for()
  assert not errors,errors
  print('Campaign passed')
 except:
  print(p.locator('body').inner_text()[:750])
  raise
