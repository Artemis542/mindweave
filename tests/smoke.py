from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 c=b.new_context(viewport={'width':1440,'height':900})
 p=c.new_page()
 errors=[]
 def setup(p):
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_default_timeout(3000)
  p.goto('http://localhost:4173')
  p.wait_for_timeout(1550)
 setup(p)
 def btn(n):p.get_by_role('button',name=n,exact=True).first.click()
 print(errors,p.locator('body').inner_text()[:250])
 p.screenshot(path='/tmp/desk.png')
 btn('Workspace')
 p.wait_for_timeout(1100)
 p.screenshot(path='/tmp/editor.png')
 btn('Focus')
 btn('Universe')
 p.set_viewport_size({'width':390,'height':844})
 p.wait_for_timeout(1500);p.screenshot(path='/tmp/mob.png')
 btn('Mes carnets');btn('Carnet personnel');btn('Créer une note')
 p.locator('.title').fill('Une première note')
 p.locator('textarea').fill('## Démo\nUne mémoire collective')
 p.wait_for_timeout(300)
 p.close();p=c.new_page();setup(p)
 assert 'Une première note' in p.locator('body').inner_text()
 btn('Nouvelle note');p.locator('.title').fill('La mémoire')
 btn('Accepter');btn('Universe');p.wait_for_timeout(300)
 print(p.locator('.stats').inner_text(),errors)
 assert '1 connex' in p.locator('.stats').inner_text() and not errors
