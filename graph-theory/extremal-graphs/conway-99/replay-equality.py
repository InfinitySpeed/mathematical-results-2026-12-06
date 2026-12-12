"""Reconcile unlabeled equality representatives against the full labeled C++ census."""
from itertools import permutations, combinations
from collections import Counter
import subprocess
import tempfile
from pathlib import Path
w=Path(__file__).resolve().parent
axes=list(combinations(range(7),2))
ref=[63,127,255,511,2303,6607,2047]
equalities={}
orbit_counts=Counter()
for r in ref:
    E=[(a,b) for i,(a,b) in enumerate(axes) if (r>>i)&1]
    d=[sum(i==a or i==b for a,b in E) for i in range(7)]
    h=tuple(d.count(i) for i in range(7))
    m=len(E)*(len(E)-1)//2-sum(q*(q-1)//2 for q in d)
    assert m==4*len(E)-24
    key=len(E),m,h
    assert key not in equalities
    equalities[key]=r
    masks=set()
    for P in permutations(range(7)):
        masks.add(frozenset(tuple(sorted((P[a],P[b]))) for a,b in E))
    orbit_counts[key]+=len(masks)
    # Verify the Davis rank condition for the representative itself.
    missing=set(axes)-set(E)
    def bip(F):
        cols={}
        runs=0
        for a in range(7):
            if a in cols:continue
            runs+=1; q=[a]; cols[a]=0; ok=True
            for u in q:
                for x,y in F:
                    v=y if u==x else x if u==y else None
                    if v is None:continue
                    if v not in cols:cols[v]=1-cols[u];q.append(v)
                    elif cols[v]==cols[u]:ok=False
            if not ok:runs-=1
        return runs
    assert all(bip(missing-{f})==bip(missing) for f in missing)
with tempfile.TemporaryDirectory() as d:
    exe=Path(d)/'axes'
    subprocess.run(['c++','-O3','-std=c++17',str(w/'axis_public.cpp'),'-o',str(exe)],check=True)
    data=subprocess.check_output([str(exe)],text=True)
assert data==(w/'axis-public.txt').read_text()
counts=Counter()
for line in data.splitlines():
    e,m,*tail=map(int,line.split())
    if m==4*e-24:counts[(e,m,tuple(tail[:7]))]+=tail[-1]
assert counts==orbit_counts
print('Seven distinct equality types:', sorted((e,h,c) for (e,m,h),c in counts.items()))
