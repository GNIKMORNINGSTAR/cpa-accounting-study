"""Optional local lexical QA; no dictionary data is distributed or needed online.

Source: EDRDG JMdict (https://www.edrdg.org/jmdict/j_jmdict.html).
Derived JSON release: https://github.com/scriptin/jmdict-simplified/releases/tag/3.6.2%2B20261221203755
Use: python content/language/japanese-n5/verify-jmdict.py /path/to/jmdict-eng-3.6.2+20261221203755.json.zip
Checks spelling/reading pairs only; does not certify meanings, mnemonic quality,
JLPT level or actual pronunciation. No user study data or account access.
"""
import json,zipfile,unicodedata,re,hashlib,pathlib,subprocess,sys
ROOT=pathlib.Path(__file__).resolve().parents[3]
source=pathlib.Path(sys.argv[1])
assert hashlib.sha256(source.read_bytes()).hexdigest()=='7bfab59b86b0cc4a7ee3a81a137a10addd60119046ba916ec1eb34ce55f2c842'
cards=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./docs/language-vocab.js').CARDS.filter(c=>c.lang==='ja')))"],cwd=ROOT,text=True))
with zipfile.ZipFile(source) as z,z.open(z.namelist()[0]) as f:data=json.load(f)
assert data['dictDate']=='2026-12-21'
def norm(s):
    return ''.join(chr(ord(c)-96) if 'ァ'<=c<='ヶ' else c for c in unicodedata.normalize('NFKC',s).strip())
pairs={};words={norm(c['word']) for c in cards}|{'勉強','する'};benkyou_suru=False
for entry in data['words']:
    kanji=[r['text'] for r in entry['kanji']]
    if '勉強' in kanji and any('vs' in sense['partOfSpeech'] for sense in entry['sense']):
        benkyou_suru=True
    for k in entry['kana']:
        r=norm(k['text']);ap=k['appliesToKanji'];valid=kanji if '*' in ap else ap
        for w in valid+[k['text']]:
            if norm(w) in words:pairs.setdefault(norm(w),set()).add(r)
matches,composed,unresolved=[],[],[]
for card in cards:
    w=norm(card['word']);reading=card['reading'].split(' · ')[0]
    if not re.search('[ぁ-ヿ]',reading):reading=w
    r=norm(reading)
    if r in pairs.get(w,set()):matches.append(card['id'])
    elif w=='勉強する' and benkyou_suru and 'べんきょう' in pairs.get('勉強',set()) and 'する' in pairs.get('する',set()) and r=='べんきょうする':composed.append(card['id'])
    else:unresolved.append((card['id'],card['word'],r))
print(f'{len(cards)} cards: {len(matches)} exact pairs, {len(composed)} verified composition, unresolved: {unresolved}')
assert not unresolved
