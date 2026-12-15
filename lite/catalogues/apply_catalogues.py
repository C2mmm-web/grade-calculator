"""Validate a grade catalogue package and preserve eligible records from earlier installs."""
import json,math,re,os,sys,tempfile
from pathlib import Path
from urllib.parse import urlsplit
HOSTS={'mel':['handbook.unimelb.edu.au'],'syd':['www.sydney.edu.au'],'nsw':['www.handbook.unsw.edu.au','timetable.unsw.edu.au'],'anu':['programsandcourses.anu.edu.au'],'uq':['programs-courses.uq.edu.au'],'uwa':['handbooks.uwa.edu.au','www.handbooks.uwa.edu.au'],'ade':['adelaide.edu.au']}
def read(path):return json.loads(path.read_text(encoding='utf8'))
def validate(k,x):
 u=urlsplit(x['url']);c=x['code'];w=x['credits']
 if not (u.scheme=='https' and u.netloc in HOSTS[k] and re.fullmatch('[A-Z]{2,9}[0-9]{3,6}[A-Z]?|INDG1X00',c) and c in x['url'].upper().replace('-','') and isinstance(x['title'],str) and x['title'].strip() and type(w) in (float,int) and 0<w<=200 and x['year'] in (2026,2027)):
  raise ValueError((k,c))
def merge(root,target):
 jobs={}
 for k in HOSTS:
  f=k+'.json';doc=read(root/'website/data'/f);rows=doc['list'];q=read(root/'quality'/f)
  if doc['school']!=k or not rows or len(rows)!=doc['meta']['searchable']:raise ValueError(f)
  codes=set()
  for x in rows:
   validate(k,x)
   if x['code'] in codes or x['code'] in q[str(x['year'])]['conflicts']:raise ValueError(x['code'])
   codes.add(x['code'])
  dst=target/f
  if dst.exists():
   old=read(dst)
   if old['school']!=k:raise ValueError(dst)
   for r in old['list']:
    if r['code'] in codes:continue
    x=dict(r);x.setdefault('year',old['meta']['year']);validate(k,x)
    if x['code'] in q[str(x['year'])]['conflicts']:raise ValueError('Review conflicting credits before import: '+x['code'])
    x.setdefault('period','current' if x['year']==2026 else 'future')
    x.setdefault('status','catalogue');x.setdefault('source','previous')
    doc['meta']['sources']['previous']='Previously installed course catalogue'
    rows.append(x);codes.add(x['code'])
  rows.sort(key=lambda x:x['code'])
  doc['meta'].update(searchable=len(rows),officialWithCredits=len(rows))
  jobs[dst]=json.dumps(doc,ensure_ascii=False,separators=(',',':'))
  print(k,len(rows))
 target.mkdir(parents=True,exist_ok=True)
 for dst,s in jobs.items():
  with tempfile.NamedTemporaryFile('w',encoding='utf8',dir=target,delete=False) as f:f.write(s)
  os.chmod(f.name,0o644);os.replace(f.name,dst)
if __name__=='__main__':
 merge(Path(sys.argv[1]),Path(sys.argv[2]))
