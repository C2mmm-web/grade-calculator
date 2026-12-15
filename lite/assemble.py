"""Only package validated metadata. Never infer academic level or credits from codes."""
from collect import *
from datetime import date
import csv
out=Path('website/data');out.mkdir(exist_ok=True)
def clean(v):return ' '.join(html.unescape(re.sub('<[^>]*>',' ',v)).split())
def match(p,s):
 m=re.search(p,s,re.S)
 return clean(m[1]) if m else ''
for k in 'mon mel syd nsw anu uq uwa ade'.split():
 db={};reject=dup=0;conflicts=set()
 def add(code,title,credits,level,url):
  global reject,dup
  code=code.strip().upper()
  if not re.fullmatch('[A-Z]{2,8}[0-9]{3,6}[A-Z]?',code) or not title or not url.startswith('https://') or not re.fullmatch(r'\d+(\.\d+)?',str(credits)) or not 0<float(credits)<=200:
   reject+=1;return
  if code in conflicts:return
  if code in db:
   dup+=1
   if db[code]['credits']!=float(credits) or db[code]['title'].casefold()!=title.casefold():
    conflicts.add(code);del db[code]
   return
  db[code]=dict(code=code,title=title,credits=float(credits),level=level,url=url)
 files=sorted(cache.glob(k+'*'))
 for f in files:
  s=f.read_text()
  if k=='uwa' and 'Unit fees for '+str(year) in s:
   for row in s.split('</tr>'):
    a=re.search(r'href="(https://handbooks.uwa.edu.au/unitdetails[?]code=([A-Z]+[0-9]+))"[^>]*>(.*?)</a>',row,re.S)
    cells=re.findall('<td[^>]*>(.*?)</td>',row,re.S)
    if a and len(cells)>2 and clean(cells[1])==a[2]:add(a[2],clean(a[3]),clean(cells[2]),'',a[1])
  elif k=='anu':
   for x in json.loads(s)['Items']:
    if x['Year']==year:add(x['CourseCode'],clean(x['Name']),x['Units'],x['Career'],f'https://programsandcourses.anu.edu.au/{year}/course/'+x['CourseCode'])
  elif k=='uq':
   for chunk in s.split('class="title" id="course-')[1:]:
    code=chunk.split('-title')[0]
    link=match(r'href="(/course.html\?course_code='+re.escape(code)+r'&offer=[^"]*&year='+str(year)+r')"',chunk)
    if not link:reject+=1;continue
    add(code,match('^[^>]+>(.*?)</a>',chunk),match('class="course-units">([^<]+)',chunk),match('class="course-level">([^<]+)',chunk),'https://programs-courses.uq.edu.au'+link)
  elif k=='syd':
   if '/handbooks/'+str(year)+'/' not in s:continue
   for row in re.split('</tr>',s):
    cells=re.findall('<td[^>]*>(.*?)</td>',row,re.S)
    if len(cells)<2:continue
    a=re.search('href="(?:https://www.sydney.edu.au)?(/units/([A-Z]{4}[0-9]{4}))"',cells[0])
    if a:add(a[2],clean(cells[0]).replace(a[2],'').strip(' :'),clean(cells[1]),'','https://www.sydney.edu.au'+a[1])
  elif k in ['mon','nsw','ade']:
   url=Path(k+'.urls').read_text().splitlines()[int(f.name[3:])]
   code=url.strip('/').split('/')[-1]
   if k=='ade':
    meta=dict(re.findall('<meta property="([^"]+)" content="([^"]*)"',s))
    if meta.get('year')==str(year) and meta.get('courseCode')==code.replace('-','').upper():add(meta['courseCode'],clean(meta['og:title']),meta.get('unitValue'),meta.get('courseLevel',''),url.replace('courses/',f'courses/{year}/'))
    else:reject+=1
   else:
    title=match('<title[^>]*>(.*?)</title>',s)
    if url not in s or str(year) not in url:reject+=1;continue
    if k=='mon' and not title.startswith(code+' - '):reject+=1;continue
    add(code,title.removeprefix(code+' - ').removesuffix(' - Monash University').removeprefix('Handbook - '),match('"credit_points":"([^"]*)"',s),match('"level":\\{"label":"([^"]+)"',s) if k=='mon' else url.split('/')[3],url)
 complete=len(db)
 if k=='mon' and Path('mon.csv').exists():
  urls={u.split('/')[-1]:u for u in Path('mon.urls').read_text().splitlines() if '/'+str(year)+'/' in u}
  for r in csv.DictReader(open('mon.csv')):
   c=r['code']
   if c in urls and c not in db and c not in conflicts and r['title'].strip():db[c]=dict(code=c,title=r['title'].strip(),credits=None,level='',url=urls[c],legacy=True)
 meta=dict(year=year,date=str(date.today()),officialWithCredits=complete,searchable=len(db),files=len(files),rejected=reject,duplicates=dup,conflicts=len(conflicts),partial=True)
 print(k,meta)
 (out/(k+'.json')).write_text(json.dumps(dict(school=k,meta=meta,list=sorted(db.values(),key=lambda x:x['code'])),separators=(',',':'),ensure_ascii=False))
