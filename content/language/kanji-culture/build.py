"""Validate selected forms in 2010 Joyo table text, extract verified KanjiVG strokes.
Usage: python content/language/kanji-culture/build.py /tmp/joyo2010.txt /tmp/kanjivg-culture.zip
PDF text produced with pdftotext -layout; archive pinned to KanjiVG d95a976.
"""
import json,re,sys,zipfile,hashlib,pathlib
here=pathlib.Path(__file__).resolve().parent
root=here.parents[2];joyo=pathlib.Path(sys.argv[1]).read_text();archive=pathlib.Path(sys.argv[2])
rows=[];paths={}
for line in (here/'characters.psv').read_text().splitlines():
 ja,cn,old,word,kana,meaning,note=line.split('|')
 assert len(ja)==len(cn)==len(old)==1
 pair=re.findall(r'^\s*'+ja+r'（(.)）',joyo,re.M)
 if ja!=old:assert old in pair,(ja,old,pair)
 else:assert re.search(r'^\s*'+ja+r'\s+[ァ-ヶぁ-ん]',joyo,re.M),(ja,old)
 rows.append(dict(id='ja-contrast-char-'+format(ord(ja),'x'),ja=ja,cn=cn,old=old,word=word,kana=kana,meaning=meaning,note=note,sourceOld=ja!=old,group='shared' if ja==cn==old else 'both' if ja==cn else 'japan' if ja!=old else 'preserved'))
assert len(rows)==48 and len({x['ja'] for x in rows})==48
# Preserve original 204 path objects as-is. New derivative separate file.
orig=json.loads(re.search(r'globalThis.CPAJaStrokePaths = (\{.*\});',(root/'docs/ja-stroke-data.js').read_text()).group(1))
with zipfile.ZipFile(archive) as z:
 assert z.comment.decode().startswith('d95a97627fd9fe5b2c8d06ca81e38149609c0c1e')
 for r in rows:
  c=r['ja']
  if c in orig:continue
  filename='kanjivg-d95a97627fd9fe5b2c8d06ca81e38149609c0c1e/kanji/'+format(ord(c),'05x')+'.svg'
  text=z.read(filename).decode()
  strokes=re.findall(r'<path\s+id="kvg:[^"]+-s(\d+)"[^>]*?\sd="([^"]+)"',text)
  assert strokes and [int(n) for n,p in strokes]==list(range(1,len(strokes)+1)),(c,strokes)
  assert all(re.fullmatch(r'[MmLlHhVvCcSsQqTtAaZz0-9., +\-eE]+',p) for _,p in strokes)
  paths[c]=[p for _,p in strokes]
assert all(r['ja'] in orig or r['ja'] in paths for r in rows)
words=[]
for i,line in enumerate((here/'false-friends.psv').read_text().splitlines(),1):
 word,kana,meaning,trap,example,translation=line.split('|')
 words.append(dict(id='ja-false-friend-'+str(i).zfill(2),word=word,kana=kana,meaning=meaning,trap=trap,example=example,translation=translation))
assert len(words)==20
(root/'docs'/'ja-kanji-culture-data.js').write_text('/* Original Chinese-Japanese learning notes; selected modern / historical forms verified against Bunka Agency 2010 Joyo table. */\n(function(g){const d='+json.dumps({'characters':rows,'words':words},ensure_ascii=False,separators=(',',':'))+';g.CPAJaKanjiCulture=d;if(typeof module==="object"&&module.exports)module.exports=d})(globalThis);\n')
(root/'docs'/'ja-culture-stroke-data.js').write_text('/* KanjiVG r20260714, d95a97627fd9fe5b2c8d06ca81e38149609c0c1e. Copyright Ulrich Apel and contributors. CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/ ; https://kanjivg.tagaini.net/ . SVG paths extracted, order unchanged. See content/language/kanji-culture/README.md. */\nglobalThis.CPAJaCultureStrokePaths = '+json.dumps(paths,ensure_ascii=False,separators=(',',':'))+';\n')
print('48 verified forms:',{k:sum(r['group']==k for r in rows) for k in ['shared','both','japan','preserved']},'new stroke sets',len(paths),'reused',48-len(paths),'new stroke count',sum(map(len,paths.values())),'20 false friends')
