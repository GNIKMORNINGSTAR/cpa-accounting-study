"""Recreate static educational atlas from the pinned GeoJSON and original notes.
Usage: python build.py /path/to/geoBoundaries-JPN-ADM1_simplified.geojson
"""
import json, math, hashlib, sys
from pathlib import Path
here=Path(__file__).resolve().parent
source=Path(sys.argv[1])
geo=json.loads(source.read_text())
meta=json.loads((here/'boundary-metadata.json').read_text())
assert hashlib.sha256(source.read_bytes()).hexdigest()==meta['sha256']
links=json.loads((here/'source-links.json').read_text())
def xy(pt, inset=False):
    x,y=pt[:2]
    if inset:return ((x-122)*31+23,(30-y)*36+44)
    return ((x-128)*44+36,(46-y)*54+28)
def area(points):
    return abs(sum(x*y2-x2*y for (x,y),(x2,y2) in zip(points,points[1:]+points[:1])))*.5
def simplify(ps, tol=.34):
    if len(ps)<4:return ps
    # Use a closed ring's farthest vertex as a second anchor, avoiding degenerate start=end.
    points=ps[:-1] if ps[0]==ps[-1] else ps
    if len(points)<4:return points
    first=points[0]
    far=max(range(1,len(points)),key=lambda i:(points[i][0]-first[0])**2+(points[i][1]-first[1])**2)
    def rdp(r):
        if len(r)<3:return r
        a,b=r[0],r[-1];dx,dy=b[0]-a[0],b[1]-a[1];den=dx*dx+dy*dy
        best=0;at=0
        for i,p in enumerate(r[1:-1],1):
            t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/den)) if den else 0
            d=(p[0]-a[0]-t*dx)**2+(p[1]-a[1]-t*dy)**2
            if d>best:best=d;at=i
        return rdp(r[:at+1])[:-1]+rdp(r[at:]) if best>tol*tol else [a,b]
    result=rdp(points[:far+1])[:-1]+rdp(points[far:]+[first])[:-1]
    return result if len(result)>=3 else points
def path(ring):
    return 'M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in ring)+'Z'
def point_on_ring(ring):
    xs=[x for x,y in ring];ys=[y for x,y in ring]
    cx=(min(xs)+max(xs))/2
    # Use the center of a wide interior horizontal segment, selecting central latitudes.
    best=None
    for i in range(1,20):
        y=min(ys)+(max(ys)-min(ys))*i/20
        hits=sorted(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]) for a,b in zip(ring,ring[1:]+ring[:1]) if (a[1]>y)!=(b[1]>y))
        for a,b in zip(hits[::2],hits[1::2]):
            score=(b-a)/(1+0.01*abs((a+b)/2-cx))
            if best is None or score>best[0]:best=(score,(a+b)/2,y)
    return [round(best[1],1),round(best[2],1)] if best else [round(cx,1),round(sum(ys)/len(ys),1)]
rows={}
for line in (here/'prefectures.psv').read_text().splitlines():
 parts=line.split('|');assert len(parts)==14,parts
 code,ja,zh,kana,capital,capkana,region,region_en,culture,culturekana,culturezh,food,foodkana,foodzh=parts
 rows[code]=dict(id='JP-'+code,ja=ja,zh=zh,kana=kana,capital=capital,capitalKana=capkana,region=region,regionEn=region_en,culture=culture,cultureKana=culturekana,cultureNote=culturezh,food=food,foodKana=foodkana,foodNote=foodzh,tourismURL=links[code]['tourism'],foodURL=links[code]['food'])
assert len(rows)==len(geo['features'])==47
stats={'inputPolygons':0,'retainedPolygons':0,'outlyingOrTinyOmitted':0,'points':0}
for feature in geo['features']:
 code=feature['properties']['shapeISO'][-2:];row=rows[code]
 geom=feature['geometry'];polys=geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]
 paths=[];biggest=None
 for poly in polys:
    stats['inputPolygons']+=1
    outer=poly[0];lon=sum(p[0] for p in outer)/len(outer);lat=sum(p[1] for p in outer)/len(outer)
    inset=code=='47' or (code=='46' and lat<30)
    if not ((122<=lon<=131 and 23<=lat<30) if inset else (127.5<=lon<=146.3 and 30<=lat<=46.2)):
        stats['outlyingOrTinyOmitted']+=1;continue
    ring=[xy(p,inset) for p in outer];ar=area(ring)
    if ar<.25:stats['outlyingOrTinyOmitted']+=1;continue
    sr=simplify(ring)
    if len(sr)<3:stats['outlyingOrTinyOmitted']+=1;continue
    holes=[simplify([xy(p,inset) for p in h]) for h in poly[1:] if area([xy(p,inset) for p in h])>=.25]
    paths.append(path(sr)+''.join(path(h) for h in holes if len(h)>=3))
    stats['retainedPolygons']+=1;stats['points']+=len(sr)+sum(map(len,holes))
    if biggest is None or ar>biggest[0]:biggest=(ar,sr)
 assert paths and biggest,code
 row.update(path=''.join(paths),label=point_on_ring(biggest[1]),sourceName=feature['properties']['shapeName'])
assert all('path'in r and r['path'] for r in rows.values())
meta['renderStats']=stats
output=here.parent.parent.parent/'docs'/'japan-atlas-data.js'
payload={'meta':meta,'prefectures':list(rows.values())}
output.write_text('/* geoBoundaries JPN ADM1, CC BY 4.0. Source and modifications: content/language/japan-atlas/README.md. */\n(function(g){const data='+json.dumps(payload,ensure_ascii=False,separators=(',',':'))+';g.CPAJapanAtlasData=data;if(typeof module==="object"&&module.exports)module.exports=data;})(globalThis);\n')
print(output, len(output.read_bytes()), stats)
