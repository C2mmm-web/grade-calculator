from collect import *
def syd():
 for i,url in enumerate(Path('syd.urls').read_text().splitlines()):
  read(url.replace('/2026/',f'/{year}/'),'syd'+str(i))
def uq():
 for term in ['COMP','ACCT','ECON','MATH','STAT','BIOL','CHEM','PSYC','LAWS','ENGG','MEDI','PHYS','CSSE','INFS','FINM','MGTS','MARK','HIST','EDUC','ENGL','SOCY','PHIL','GEOG','POLS','DECO','DATA','COSC','BISM']:
  read('https://programs-courses.uq.edu.au/search.html?searchType=course&keywords='+term+'&year='+str(year),'uq'+term)
with cf.ThreadPoolExecutor(2) as p:list(p.map(lambda f:f(),[syd,uq]))
