"""Refresh public catalogues. Run from lite with an empty or resumed year-specific cache."""
import pathlib,re,html,json,subprocess,time,concurrent.futures as cf,sys
from urllib.parse import urlsplit
from pathlib import Path
year=int(sys.argv[1]) if len(sys.argv)>1 else 2026
cache=Path('cache')/str(year);cache.mkdir(parents=True,exist_ok=True)
def read(url,key):
 p=cache/key
 if not p.exists():
  time.sleep(1)
  r=subprocess.run(['curl','-s','-f','--max-time','25',url],capture_output=True)
  if r.returncode:return ''
  p.write_bytes(r.stdout)
 return p.read_text(errors='replace')
def collect(k):
 if k=='anu':
  for n in range(1000):
   u=f'https://programsandcourses.anu.edu.au/data/CourseSearch/GetCourses?SelectedYear={year}&PageIndex={n}&PageSize=10&MaxPageSize=10&AppliedFilter=FilterByCourses'
   d=read(u,'anu'+str(n))
   if not d or not d.startswith('{'):break
   if (n+1)*10>=json.loads(d)['TotalCount']:break
 elif k=='uq':
  for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
   d=read(f'https://programs-courses.uq.edu.au/search.html?searchType=course&keywords={c}&year={year}',k+c)
   if not d:break
 else:
  for n,url in enumerate(Path(k+'.urls').read_text().splitlines()):
   if k=='ade':url=url.replace('courses/',f'courses/{year}/')
   if not read(url,k+str(n)):
    print("Paused at",url);break
if __name__=='__main__':
 with cf.ThreadPoolExecutor(5) as pool:list(pool.map(collect,['anu','mon','nsw','ade']))
