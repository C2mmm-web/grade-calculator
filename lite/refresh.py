"""Build isolated, resumable URL inventories. Run from lite. Check site terms first."""
from collect import *
patterns={'mon':f'/{year}/units/','nsw':f'/courses/{year}/','ade':r'/study/courses/[a-z]+-\d'}
hosts={'mon':'handbook.monash.edu','nsw':'www.handbook.unsw.edu.au','ade':'adelaide.edu.au'}
def locations(doc):
 return [html.unescape(v) for v in re.findall(r'<loc>\s*([^<]+?)\s*</loc>',doc)]
def prepare(k):
 host=hosts[k]
 def sitemap(url,n):
  if not url.startswith('https://'+host+'/'):raise ValueError(url)
  doc=read(url,'map-'+k+str(n))
  if not locations(doc):raise ValueError('Missing sitemap '+url)
  return locations(doc)
 root=sitemap('https://'+host+'/sitemap.xml','root')
 urls=root if k=='ade' else [v for i,u in enumerate(root) for v in sitemap(u,i)]
 keep=sorted({u for u in urls if u.startswith('https://'+host+'/') and re.search(patterns[k],u)})
 if not keep:raise ValueError(k)
 file=Path(k+'.urls')
 if file.exists() and keep!=file.read_text().splitlines():raise ValueError('Use a fresh working copy for changed inventories')
 file.write_text('\n'.join(keep))
 print(k,len(keep))
if __name__=='__main__':
 for name in hosts:prepare(name)
 read(f'https://www.fees.uwa.edu.au/Browse/UnitFee?courseCode=0008N&feeType=DNA&feeYear={year}','uwaFees')
