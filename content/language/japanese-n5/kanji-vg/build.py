"""Extract paths only. Canonical SVG source: KanjiVG r20260714 (d95a976).
Output paths are a CC BY-SA 3.0 derivative of KanjiVG, Ulrich Apel and contributors.
Usage from repo root: python content/language/japanese-n5/kanji-vg/build.py /path/to/kanjivg
"""
import pathlib,sys,re,json,unicodedata
ROOT=pathlib.Path(__file__).resolve().parents[4]
D=pathlib.Path(sys.argv[1])/'kanji'
META=ROOT/'content/language/japanese-n5/kanji-meta.psv'
entries=[]
for line in META.read_text().splitlines():
    group,char,meaning,readings,word,reading,translation=line.split('|')
    entries.append(dict(group=group,char=char,meaning=meaning,readings=readings,word=word,reading=reading,translation=translation))
assert len(entries)==112 and len({x['char'] for x in entries})==112
# Modern basic kana: no historical wi or we. Same canonical set as existing course.
hira='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'
assert len(hira)==46
chars=[x['char'] for x in entries]+list(hira)+[chr(ord(x)+96) for x in hira]
paths={}
for char in chars:
    code=f'{ord(char):05x}'
    text=(D/(code+'.svg')).read_text()
    strokes=re.findall(r'<path\s+id="kvg:[^"]+-s(\d+)"[^>]*?\sd="([^"]+)"',text)
    assert strokes and [int(n) for n,p in strokes]==list(range(1,len(strokes)+1)),(char,strokes)
    assert all(re.fullmatch(r'[MmLlHhVvCcSsQqTtAaZz0-9., +\-eE]+',p) for n,p in strokes),char
    paths[char]=[p for n,p in strokes]
assert len(paths)==204
output=ROOT/'docs/ja-stroke-data.js'
header='/* Stroke path data extracted (SVG to JSON) from KanjiVG r20260714, d95a97627fd9fe5b2c8d06ca81e38149609c0c1e. Copyright Ulrich Apel and contributors. CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/ ; https://kanjivg.tagaini.net/ . Path order and geometry unchanged; other SVG attributes omitted. The separate course metadata is original. */\n'
output.write_text(header+'globalThis.CPAJaStrokePaths = '+json.dumps(paths,ensure_ascii=False,separators=(',',':'))+';\n')
(ROOT/'docs/ja-kanji-meta.js').write_text('/* Original beginner-selected study set, not an official JLPT kanji list. */\nglobalThis.CPAJaKanjiMeta = '+json.dumps(entries,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(entries),len(paths),sum(map(len,paths.values())),output.stat().st_size)
