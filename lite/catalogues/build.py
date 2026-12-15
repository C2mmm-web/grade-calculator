"""Build local review indexes from dated public course metadata. Python 3.9 and PyYAML."""
from pathlib import Path as P
import re,html,collections as co,json,csv,sqlite3,yaml,datetime,glob
from urllib.parse import urlsplit
years=(2026,2027)
schools='mel syd nsw anu uq uwa ade'.split()
out=P('out');data=out/'website/data';data.mkdir(exist_ok=True,parents=True)
catalog=co.defaultdict(dict);conflicts=co.defaultdict(set);zero=co.defaultdict(set);rejected=co.Counter();counts=co.Counter();dups=co.Counter();official={};evidence={};unmatched={}
def clean(s):return ' '.join(html.unescape(re.sub('<[^>]+>',' ',str(s or ''))).split())
def get(p,s):
 m=re.search(p,s,re.S)
 return clean(m[1]) if m else ''
def read(p):return json.loads(P(p).read_text())
def add(k,y,c,t,w,l,u,src,state='catalogue',rank=2):
 key=(k,y);counts[key]+=1
 c=c.strip().upper();t=clean(t);l=clean(l)
 if str(w) in ['0','0.0']:zero[key].add(c);return
 if not(re.fullmatch('[A-Z]{2,9}[0-9]{3,6}[A-Z]?|INDG1X00',c) and t and t!=c and re.search('[a-zA-Z]',t) and re.fullmatch(r'\d+(\.\d+)?',str(w)) and 0<float(w)<=200 and u.startswith('https://') and urlsplit(u).netloc.endswith('.edu.au')):
  rejected[key]+=1;return
 w=float(w);w=int(w) if w.is_integer() else w
 item=dict(code=c,title=t,credits=w,level=l,url=u,year=y,status=state,source=src)
 d=catalog[key]
 if c in d:
  dups[key]+=1
  r,prev=d[c]
  if r>rank:return
  if r==rank:
   if w!=prev['credits']:conflicts[key].add(c)
   if len(t)>=len(prev['title']):return
  else:conflicts[key].discard(c)
 d[c]=(rank,item)
def rows(k,y):return {c:v for c,(_,v) in catalog[k,y].items() if c not in conflicts[k,y]}
def maps(k,y):
 urls=[u for f in glob.glob(k+'*.xml') for u in re.findall(r'<loc>\s*([^<]+?)\s*</loc>',open(f).read()) if '/courses/'+str(y)+'/' in u]
 m=co.defaultdict(set)
 for u in urls:m[u.split('/')[-1]].add(u)
 return m
for k in ['syd','anu','uq','uwa','nsw']:
 for x in read('base/'+k+'.json')['list']:add(k,2026,x['code'],x['title'],x['credits'],x['level'],x['url'],'baseline',rank=1)
mel=P('src/0/data/real')
for f in sorted((mel/'subjects').glob('*.yaml')):
 x=yaml.load(f.read_text(),Loader=getattr(yaml,'CSafeLoader',yaml.SafeLoader));c=x['code'];u=x['handbook']
 if x['source_year'] in [2025,2026] and u.endswith('/'+str(x['source_year'])+'/subjects/'+c.lower()):
  add('mel',x['source_year'],c,x['title'],x['points'],x.get('level'),u,'pms',rank=4)
 if x['source_year']==2027 and u.endswith('/2027/subjects/'+c.lower()):
  add('mel',2027,c,x['title'],x['points'],x.get('level'),u,'pms','offered' if (x.get('offerings') or {}).get('2027') else 'catalogue')
for c,x in read(mel/'snapshots/2026.json')['subjects'].items():
 add('mel',2026,c,x['title'],x['points'],'','https://handbook.unimelb.edu.au/2026/subjects/'+c.lower(),'pms26')
for f in sorted(P('sy').rglob('*.html')):
 for row in f.read_text(errors='replace').split('</tr>'):
  cells=re.findall('<td[^>]*>(.*?)</td>',row,re.S)
  if len(cells)<2:continue
  a=re.findall('href="(?:https://www.sydney.edu.au)?/units/([A-Z]{4}[0-9]{4})"',cells[0])
  if len(set(a))!=1:continue
  c=a[0];t=clean(cells[0]).replace(c,'').strip(' :')
  if t and re.fullmatch('[0-9]+(?:[.]0)?',clean(cells[1])):evidence.setdefault(c,'https://www.sydney.edu.au/'+str(f.relative_to('sy')))
  add('syd',2027,c,t,clean(cells[1]),'','https://www.sydney.edu.au/units/'+c,'syd')
for key in list(zero):
 conflicts[key].update(set(catalog[key]) & zero[key])
for y in years:
 for c,t in [('ARCH7214','Architecture and Politics'),('ARCH7215','Advanced Themes in Australian Architecture')]:
  add('nsw',y,c,t,6,'postgraduate',f'https://www.handbook.unsw.edu.au/postgraduate/courses/{y}/'+c,'arch'+str(y))
 m=maps('nsw',y);official['nsw',y]=set(m)
 for x in read(f'raw/circles-HEAD/backend/data/final_data/archive/raw/{y}.json'):
  c=x['code'];u='https://www.handbook.unsw.edu.au'+x['urlMap']
  if x['status']=='Active' and int(x['implementationYear'])==y and u in m.get(c,set()):add('nsw',y,c,x['title'],x.get('creditPoints'),x['studyLevel'],u,'circles')
 for f in sorted(P('tt' if y==2027 else 'tt26').glob('*.html')):
  s=f.read_bytes().decode('latin1')
  for r in s.split('</tr>'):
   cells=re.findall('<td class="data">(.*?)</td>',r,re.S)
   if len(cells)!=3:continue
   c,t,w=map(clean,cells)
   if c not in m:continue
   opts=m[c];u=next(iter(opts)) if len(opts)==1 else f'https://timetable.unsw.edu.au/{y}/{c}.html'
   add('nsw',y,c,t,w,' / '.join(sorted({x.split('/')[3] for x in opts})),u,'tt','offered',3)
 for f in sorted(P('anu',str(y)).glob('*')):
  res=read(f)
  for x in res['Items']:
   c=x['CourseCode']
   if x['Year']==y and x['Career'] in ['Undergraduate','Postgraduate','Research']:
    add('anu',y,c,x['Name'],x['Units'],x['Career'],f'https://programsandcourses.anu.edu.au/{y}/course/'+c,'anu','offered' if (x.get('Session') or '').strip() else 'catalogue')
 for f in sorted(P('uq',str(y)).glob('*')):
  s=f.read_text();chunks=s.split('class="title" id="course-')[1:]
  total=get('toggle-results">([0-9,]+) result',s).replace(',','')
  if total and int(total)!=len(chunks):unmatched[str(f)]=[total,len(chunks)]
  for r in chunks:
   c=r.split('-title')[0]
   if not re.fullmatch('[A-Z]{2,8}[0-9]{3,6}[A-Z]?',c):continue
   a=re.search(r'href="(/course.html\?course_code='+c+r'&offer=[^"]+)"[^>]*>\s*[^<]*'+str(y)+r'\s*</a>',r)
   if not a:continue
   u=html.unescape(a[1])
   if '&year=' not in u:u+='&year='+str(y)
   add('uq',y,c,get('^[^>]+>(.*?)</a>',r),get('class="course-units">([^<]+)',r),get('class="course-level">([^<]+)',r),'https://programs-courses.uq.edu.au'+u,'uq','offered')
 db=sqlite3.connect('file:13.db?immutable=1&mode=ro',uri=True)
 slugs=set(re.findall('https://adelaide.edu.au/study/courses/([a-z]+-[^/<]+)/',P('ade.map').read_text()))
 official['ade',y]={s.replace('-','').upper() for s in slugs}
 for c,t,w,l,u,term in db.execute('select course_code,title,units,course_level,url,terms from courses where year=?',(y,)):
  if not u.startswith(f'https://adelaide.edu.au/study/courses/{y}/') or u.rstrip('/').split('/')[-1] not in slugs:continue
  add('ade',y,c,t,w,l,u,'csa','offered' if term.strip() else 'catalogue')
 db.close()
s=P('uwasearch').read_text();assert 'Handbook 2027' in s
official['uwa',2027]=set(re.findall(r'unitdetails[?]code=([A-Z0-9]+)',s))
for part in s.split('class="filter-item"')[1:]:
 a=re.search('href="(https://www.handbooks.uwa.edu.au/unitdetails[?]code=([A-Z0-9]+))"><h4>(.*?) \\[([A-Z0-9]+)\\]</h4>',part,re.S)
 if a and a[2]==a[4]:add('uwa',2027,a[2],a[3],get('Credit points:</dt><dd>(.*?)</dd>',part),get('Level of study:</dt><dd>(.*?)</dd>',part),a[1],'uwa')
print('UQ pagination',unmatched)
official['syd',2027]=set(catalog['syd',2027])|zero['syd',2027]
official['anu',2027]={x['CourseCode'] for f in P('anu/2027').glob('*') for x in read(f)['Items'] if x['Year']==2027}
official['uq',2027]=set(catalog['uq',2027])|zero['uq',2027]
official['mel',2027]={p.stem for p in (mel/'subjects').glob('*.yaml') if 'source_year: 2027' in p.read_text()}
for k in schools:
 for y in years:print(k,y,len(rows(k,y)),len(zero[k,y]),rejected[k,y],len(conflicts[k,y]),len(official.get((k,y),[])))
def dump(f,obj):
 p=out/f;p.parent.mkdir(parents=True,exist_ok=True)
 p.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':')))
def github(i):
 return read('repositories.json')[i]
sources={'arch2026':'https://www.handbook.unsw.edu.au/postgraduate/specialisations/2026/archls','arch2027':'https://www.handbook.unsw.edu.au/postgraduate/programs/2027/8144','pms':github(0)+'/data/real/subjects','pms26':github(0)+'/data/real/snapshots/2026.json','csa':github(13)+'/src/local.sqlite3','circles':github(5)+'/backend/data/final_data/archive/raw','syd':'https://www.sydney.edu.au/handbooks/','anu':'https://programsandcourses.anu.edu.au/data/CourseSearch/GetCourses','uq':'https://programs-courses.uq.edu.au/search.html','uwa':'https://www.handbooks.uwa.edu.au/search?type=units','tt':'https://timetable.unsw.edu.au/','baseline':'2026 local catalogue rebuilt from public university sources'}
def meta(k,allrows):
 src={x['source'] for x in allrows}
 d={'university':dict(mel='The University of Melbourne',syd='The University of Sydney',nsw='UNSW Sydney',anu='Australian National University',uq='The University of Queensland',uwa='The University of Western Australia',ade='Adelaide University')[k],'date':str(datetime.date.today()),'year':2027,'years':sorted({x['year'] for x in allrows}),'partial':True,'searchable':len(allrows),'officialWithCredits':len(allrows),'sources':{s:sources[s] for s in sorted(src)},'statusNote':'2027 is future study. 2026-only records are not confirmed for 2027. Catalogue entries may have no scheduled offering.'}
 if k=='mel':d['attribution']='PickMySubjects contributors. Selected and normalized facts, non-commercial use only. CC BY-NC-SA 4.0 https://creativecommons.org/licenses/by-nc-sa/4.0/'
 return d
stats={}
for k in schools:
 a,b=rows(k,2026),rows(k,2027)
 allrows=sorted({**a,**b}.values(),key=lambda x:x['code'])
 for x in list(a.values())+list(b.values()):
  x['period']='future' if x['year']==2027 else 'current'
  if x['status']=='offered':x['status']='offering-listed'
 dump(f'website/data/{k}.json',dict(school=k,meta=meta(k,allrows),list=allrows))
 dump(f'archive/2026/{k}.json',dict(school=k,meta={**meta(k,list(a.values())),'year':2026},list=sorted(a.values(),key=lambda x:x['code'])))
 dump(f'quality/{k}.json',{y:dict(conflicts=sorted(conflicts[k,y]),zero=sorted(zero[k,y]),missingFromReference=sorted(official.get((k,y),set())-rows(k,y).keys()),rejected=rejected[k,y],duplicates=dups[k,y]) for y in years})
 old=set(x['code'] for x in read('base/'+k+'.json')['list'])
 if k=='nsw':old={x.split('/')[-1] for x in P('project/lite/nsw.urls').read_text().splitlines()[:134]}|{'COMP1511'}
 if k=='ade':old={x.replace('-','').upper() for x in sorted(re.findall('https://adelaide.edu.au/study/courses/([a-z]+-\\d[^/<]*)/',P('ade.map').read_text()))[:111]}
 codes=set(a)|set(b)
 stats[k]=dict(before=len(old),matched=len(codes&old),new=len(codes-old),total=len(codes),future=len(b),currentOnly=len(set(a)-set(b)),reference=len(official.get((k,2027),set())),missing=sorted(old-codes),futureOffered=sum(v['status']=='offering-listed' for v in b.values()),zero2027=len(zero[k,2027]),current=len(a))
 print(k,stats[k])
for x in rows('mel',2025).values():x['period']='historical'
dump('archive/2025/mel.json',dict(school='mel',meta={**meta('mel',list(rows('mel',2025).values())),'year':2025},list=list(rows('mel',2025).values())))
dump('coverage.json',stats);dump('quality/sydney-pages.json',evidence)
dump('quality/repositories.json',[github(i) for i in range(16)])
dump('quality/uq-count-mismatches.json',unmatched)
