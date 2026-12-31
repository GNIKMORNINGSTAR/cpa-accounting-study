"""Inspect/repack the public original ACCA bank deterministically. No data/secret access."""
import argparse, base64, gzip, json, pathlib, re
PATH=pathlib.Path(__file__).resolve().parents[1]/"docs/acca-bank-pack.js"
def validate(d):
    questions=d["questions"]
    if d["format"]!="acca-original-study-kit-v4" or len(questions)!=5040 or len({q["id"] for q in questions})!=5040:
        raise ValueError("unexpected original pack format/count/IDs")
    if sum(q.get("batch")=="同考点变式" for q in questions)!=4898:
        raise ValueError("unexpected parameterized exercise count")
def unpack():
    d=json.loads(gzip.decompress(base64.b64decode(re.search(r'window\.CPAAccaPack="([A-Za-z0-9+/=]+)"',PATH.read_text()).group(1))))
    validate(d)
    return d
def pack(d):
    validate(d)
    payload=base64.b64encode(gzip.compress(json.dumps(d,ensure_ascii=False,separators=(",",":")).encode(),compresslevel=9,mtime=0)).decode()
    PATH.write_text("/* Gzip-compressed original practice bank (5040), safe public course content. */\nwindow.CPAAccaPack="+json.dumps(payload)+";\n")
if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("action",choices=["unpack","pack"])
    p.add_argument("jsonfile",type=pathlib.Path)
    a=p.parse_args()
    if a.action=="unpack":
        a.jsonfile.write_text(json.dumps(unpack(),ensure_ascii=False,indent=2))
    else:
        pack(json.loads(a.jsonfile.read_text()))
