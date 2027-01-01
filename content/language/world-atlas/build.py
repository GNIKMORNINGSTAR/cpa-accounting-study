"""Natural Earth 1:50m countries → small offline SVG paths (requires pyshp)."""
import sys, pathlib, json, hashlib, zipfile, math
import shapefile
here=pathlib.Path(__file__).resolve().parent
source=pathlib.Path(sys.argv[1]); root=here.parents[2]
meta={"source":"Natural Earth Admin 0 – Countries, 1:50m","sourceURL":"https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/","downloadURL":"https://naturalearth.s3.amazonaws.com/50m_cultural/ne_50m_admin_0_countries.zip","license":"Public domain","licenseURL":"https://www.naturalearthdata.com/about/terms-of-use/","sha256":hashlib.sha256(source.read_bytes()).hexdigest(),"version":zipfile.ZipFile(source).read("ne_50m_admin_0_countries.VERSION.txt").decode().strip(),"note":"据源数据事实管理范围示意；地理教育不表示政治/主权立场。"}
cards={}
for line in (here/'culture.psv').read_text().splitlines():
 code,capital,overview,heritage,food,example,translation,source1,source2=line.split('|')
 cards[code]=dict(capital=capital,overview=overview,heritage=heritage,food=food,example=example,translation=translation,sources=[source1,source2])
def xy(pt):return ((pt[0]+180)*3,(90-pt[1])*3)
def simpl(ps,tol=.32):
 ps=ps[:-1] if ps[0]==ps[-1] else ps
 if len(ps)<4:return ps
 a=ps[0]; far=max(range(1,len(ps)),key=lambda i:(ps[i][0]-a[0])**2+(ps[i][1]-a[1])**2)
 def rdp(seq):
  if len(seq)<3:return seq
  a,b=seq[0],seq[-1];dx,dy=b[0]-a[0],b[1]-a[1];den=dx*dx+dy*dy
  best=0;index=0
  for i,p in enumerate(seq[1:-1],1):
   t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/den)) if den else 0
   d=(p[0]-a[0]-t*dx)**2+(p[1]-a[1]-t*dy)**2
   if d>best:best=d;index=i
  return rdp(seq[:index+1])[:-1]+rdp(seq[index:]) if best>tol*tol else [a,b]
 r=rdp(ps[:far+1])[:-1]+rdp(ps[far:]+[ps[0]])[:-1]
 return r if len(r)>=3 else ps
def area(ps):return abs(sum(x*y2-x2*y for (x,y),(x2,y2) in zip(ps,ps[1:]+ps[:1])))/2
countries=[]
for sr in shapefile.Reader(str(source)).iterShapeRecords():
 d=sr.record.as_dict();code=d['ADM0_A3'];pts=sr.shape.points;parts=list(sr.shape.parts)+[len(pts)];paths=[];maxar=0
 for i in range(len(parts)-1):
  ring=[xy(p) for p in pts[parts[i]:parts[i+1]]];ar=area(ring);maxar=max(maxar,ar)
  if ar<.18:continue
  sim=simpl(ring);paths.append("M"+"L".join(f"{x:.1f},{y:.1f}" for x,y in sim)+"Z")
 label=xy((d['LABEL_X'],d['LABEL_Y']))
 country=dict(id=code,zh=d['NAME_ZH'] or d['NAME'],en=d['NAME_EN'] or d['NAME'],iso=d['ISO_A2'] if len(d['ISO_A2'])==2 else '',region=d['CONTINENT'],subregion=d['SUBREGION'],path=''.join(paths),label=[round(x,1) for x in label],tiny=maxar<12,detail=cards.get(code))
 countries.append(country)
assert len(countries)==242 and len(set(x['id'] for x in countries))==242
assert set(cards)<=set(c['id'] for c in countries)
out={"meta":meta,"countries":sorted(countries,key=lambda c:c['en'])}
(root/'docs/world-atlas-data.js').write_text("/* Natural Earth public-domain cartographic data, version "+meta['version']+". Source: content/language/world-atlas/README.md */\n(function(g){const data="+json.dumps(out,ensure_ascii=False,separators=(',',':'))+";g.CPAWorldAtlasData=data;if(typeof module==='object'&&module.exports)module.exports=data;})(globalThis);\n")
print(len(countries),len(cards),sum(bool(x['path']) for x in countries),sum(x['tiny'] for x in countries),meta)
