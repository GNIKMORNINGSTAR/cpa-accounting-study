"""Train a compact 6→12→1 network on curated associations / wrong-option triggers only.
No user history, remote model, or private data. Group split by question ID, weak labels.
"""
import hashlib, json, pathlib, subprocess
import numpy as np
root=pathlib.Path(__file__).resolve().parents[1]
rows=json.loads(subprocess.check_output(['node',str(root/'scripts/followup-training-pairs.cjs')]))
X=np.array([r['x'] for r in rows],dtype=float);Y=np.array([r['y'] for r in rows],dtype=float)
test=np.array([int(hashlib.sha256(r['qid'].encode()).hexdigest()[:8],16)%5==0 for r in rows])
assert sum(Y[~test]) and sum(Y[test]) and len(set(r['qid'] for r,x in zip(rows,test) if x))>0
rng=np.random.default_rng(77)
w1=rng.normal(0,.25,(12,6));b1=np.zeros(12);w2=rng.normal(0,.25,12);b2=0.
xx=X[~test]; yy=Y[~test]; weights=np.where(yy==1,len(yy)/(2*sum(yy)),len(yy)/(2*sum(yy==0)))
def forward(x):
 h=np.maximum(0,x@w1.T+b1);z=h@w2+b2;p=1/(1+np.exp(-np.clip(z,-30,30)));return h,p
for i in range(1200):
 h,p=forward(xx);delta=(p-yy)*weights/len(yy);dh=delta[:,None]*w2*(h>0)
 dw2=delta@h;db2=delta.sum();dw1=dh.T@xx;db1=dh.sum(axis=0)
 w1-=.13*(dw1+.0008*w1);b1-=.13*db1;w2-=.13*(dw2+.0008*w2);b2-=.13*db2
_,p=forward(X[test]);y=Y[test]
# Pair ranking AUC: evaluates only weak association labels, never real intent.
pos=p[y==1];neg=p[y==0];auc=float(np.mean((pos[:,None]>neg)+.5*(pos[:,None]==neg)))
metadata=dict(inputs=6,hidden=12,trainPairs=int((~test).sum()),holdoutPairs=int(test.sum()),holdoutQuestions=len(set(r['qid'] for r,x in zip(rows,test) if x)),holdoutWeakLabelAUC=round(auc,4),labelSource='curated associations and keyword triggers; no real user history')
model=dict(**metadata,w1=w1.round(8).tolist(),b1=b1.round(8).tolist(),w2=w2.round(8).tolist(),b2=round(float(b2),8))
(root/'docs/followup-model.js').write_text('globalThis.CPAFollowupModel='+json.dumps(model,separators=(',',':'))+';\n')
print(json.dumps(metadata,ensure_ascii=False))
