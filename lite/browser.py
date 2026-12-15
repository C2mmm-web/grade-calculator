import http.server, threading, functools
server=http.server.ThreadingHTTPServer(("127.0.0.1",8724),functools.partial(http.server.SimpleHTTPRequestHandler,directory="website"))
threading.Thread(target=server.serve_forever,daemon=True).start()
from playwright.sync_api import sync_playwright
p=sync_playwright().start()
b=p.chromium.launch(executable_path=__import__("os").getenv("CHROMIUM"),args=['--no-sandbox'])
t=b.new_page(viewport=dict(width=375,height=810))
t.on('pageerror',lambda e: print('ERROR',e,e.stack[:300]))
t.set_default_timeout(4500)
t.goto('http://127.0.0.1:8724/')
import json
errors=[]
t.on('pageerror',lambda e:errors.append(str(e)))
t.on('dialog',lambda d:d.accept())
sel=t.locator
click=t.click
assert sel('.school').count()==8
t.evaluate("""localStorage.setItem('grade.calculator.v1',JSON.stringify({units:[{id:'old',name:'Legacy',rows:[{name:'',weight:'50',score:'15',max:'20'}]}],activeId:'old',page:'home'}))""")
def choose(name):
 t.fill('#findSchool',name)
 sel('.school').first.click()
 t.wait_for_function("document.querySelector('#choose').hidden && document.querySelector('#schoolName').textContent==="+json.dumps(name))
def switch():
 click('#nav-settings');click('#switch')
def width():
 assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),t.evaluate('[innerWidth,document.documentElement.scrollWidth]')
width()
for i,key in enumerate(['Monash','UniMelb','USYD','UNSW','ANU','UQ','UWA','AU']):
 if i:switch()
 choose(key)
 print(key,flush=True)
 click('#nav-home');width()
 if key not in ['USYD','UNSW','UniMelb']:
  click('#gpaTitle');click('#gpaBody > button')
  sel('.grow select').last.select_option(index=1)
  sel('.grow input').fill('6')
  assert 'Cumulative' in sel('#gpaBody').inner_text()
  width()
 if key!='UQ':
  click('[data-go=wam]')
  for x,v in [('current','75'),('past1','12.5'),('next1','12.5'),('nextScore','85')]+([('past2','0'),('next2','0')] if i==0 else []):t.fill('#'+x,v)
  assert t.input_value('#target')=='80',t.input_value('#target')
  t.fill('#target','82');assert t.input_value('#nextScore')=='89'
  width()
 click('#nav-my')
 if not i:
  assert 'Legacy' in sel('#myList').inner_text()
  if __import__('pathlib').Path('website/data/mon.json').exists():
   click('#myAdd');t.fill('#unitName','fit1045')
   sel('#unitSuggestions strong').first.click()
   assert t.input_value('#unitCredits')=='6'
  else:
   click('#myAdd');t.fill('#unitName','Offline custom')
  click('#confirmSearch')
 else:assert sel('.unit-card').count()==0
 click('#myAdd');t.fill('#unitName','Custom '+key);t.fill('#unitCredits','12.5');click('#confirmSearch')
 assert sel('#page-my').is_visible()
 sel('.edit-unit').last.click();t.fill('#unitName','Edited '+key);click('#confirmSearch')
 sel('.unit-card').last.click()
 for j,v in enumerate(['40','15','20']):sel('.assessment-row input').nth(j).fill(v)
 t.fill('#unitGoal','80')
 assert '83.334' in sel('#unitNeeded').inner_text()
 t.locator('#unitSlider').press('ArrowRight')
 assert t.input_value('#unitGoal')=='80.1'
 width()
 click('#tab-exam')
 t.select_option('#examUnit',label='Edited '+key);click('#importExam')
 assert t.input_value('#examWeight')==''
 assert t.input_value('#otherScore')=='75'
 assert t.input_value('#otherWeight')=='40'
 t.fill('#otherScore','70');t.fill('#otherWeight','60');t.fill('#examWeight','40');t.fill('#examTarget','80')
 assert t.input_value('#examResult')=='95'
 click('#nav-settings');width()
 if i==0:
  click('#checkUpdates');t.wait_for_function("document.querySelector('#versionStatus').dataset.i18n==='latest'")
  click('#theme');click('#language');assert t.evaluate('document.documentElement.lang')=='zh-CN'
  click('#language')
  with t.expect_download() as d:click('#exportData')
  backup=d.value.path()
  click('#nav-my');sel('.delete-unit').last.click()
  assert sel('.unit-card').count()==2
  click('#nav-settings');t.set_input_files('#backupFile',backup)
  t.wait_for_timeout(300)
  click('#nav-my');assert sel('.unit-card').count()==3
switch();choose('Monash');click('#nav-my');assert sel('.unit-card').count()==3
for w in [768,1280]:
 t.set_viewport_size(dict(width=w,height=900))
 for x in ['#nav-my','#nav-settings','#nav-home','[data-go=unit]','#tab-exam','#tab-wam']:click(x);width()
t.goto('http://127.0.0.1:8724/?preview=1')
assert t.evaluate('document.querySelector("meta[name=grade-calculator-version]").content')=='2.0.0'
assert t.evaluate("localStorage.getItem('grade.calculator.v1')!==null")
t.reload();click('#nav-my')
assert sel('.unit-card').count()==3
assert not errors,errors
print('Browser checks passed')
b.close();p.stop();server.shutdown()
