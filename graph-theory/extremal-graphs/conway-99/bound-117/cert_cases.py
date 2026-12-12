from pathlib import Path
from fractions import Fraction
from geo import system as model, std
import json,sys
HERE=Path(__file__).resolve().parent
def get(g,b,D,cap,case):
 V,U=model(g,b,D,cap,case=case)
 U[4]=(U[4][0],cap)
 assert U[4][1]==cap and U[4][0][:len(V)]==[v[1]-4*v[0]+24 for v in V]
 return U
def chk(U,z):
 p=list(map(Fraction,z))
 if len(p)!=len(U) or any(t<0 for t in p):raise ValueError('bad multiplier')
 term=[(a,b)for a,b in zip(p,U)if a]
 if not sum(t*v for t,(_,v)in term)<0:raise ValueError('bad rhs')
 if any(sum(t*v for (t,_),v in zip(term,c))<0 for c in zip(*(col for _,(col,_) in term))):raise ValueError('bad lhs')
def recover(U,approx):
 support=[i for i,t in enumerate(approx) if t>1e-8]
 m=len(support)
 basis={}
 r=[v for _,v in U]
 cols=list(zip(*(q for q,_ in U)))
 cand=[(r,-1)]+[(r,0)for r in cols if abs(sum(r[i]*approx[i]for i in support))<1e-7]
 for raw,d in cand:
  v=[Fraction(raw[i])for i in support]+[Fraction(d)]
  for pivot,w in sorted(basis.items()):
   t=v[pivot]
   if t:v=[a-t*b for a,b in zip(v,w)]
  j=next((i for i,x in enumerate(v[:-1])if x),None)
  if j is None:continue
  t=v[j];basis[j]=[x/t for x in v]
  if len(basis)==m:break
 if len(basis)!=m:raise ValueError(('rank', len(basis),m))
 x=[Fraction(0)]*m
 for j,w in sorted(basis.items(),reverse=True):
  x[j]=w[-1]-sum(w[i]*x[i]for i in range(j+1,m))
 z=['0']*len(U)
 for j,a in zip(support,x):z[j]=str(a)
 chk(U,z);return z
def run(g,cap,case,generate):
 B=min(99,(cap+1089-9*g)//2)
 cases=[(b,D) for b in range(1,B+1) for D in range(0,min(14,b-1)+1,2)]
 path=HERE/f'interval-g{g}-s{cap}-c{case}.json'
 if generate:
  import numpy as np
  from scipy.optimize import linprog
  receipts={}
  for b,D in cases:
   U0=get(g,b,D,cap,case)
   slope={2:18,3:-18,4:-108,5:2,6:-2}
   U=[(v+[-slope.get(i,0)],r)for i,(v,r) in enumerate(U0)]; T=np.array([v for v,_ in U]);r=np.array([z for _,z in U],dtype=float)
   p=linprog(np.ones(len(U)),A_eq=[r],b_eq=[-1],A_ub=-T.T,b_ub=np.zeros(T.shape[1]),bounds=(0,None),method='highs')
   if not p.success:p=linprog(np.arange(1,1+len(U),dtype=float),A_eq=[r],b_eq=[-1],A_ub=-T.T,b_ub=np.zeros(T.shape[1]),bounds=(0,None),method='highs-ipm')
   if not p.success:raise RuntimeError(('no proof',b,D,p.message))
   for den in [50,100,1000,10000,100000,1000000]:
    z=[str(Fraction(float(t)).limit_denominator(den))for t in p.x]
    try:
     chk(U,z);break
    except ValueError:pass
   else:z=recover(U,p.x)
   receipts[f'{b},{D}']=[[i,t]for i,t in enumerate(z)if t!='0']
   path.write_text(json.dumps(receipts,separators=(',',':'))+'\n')
 receipts=json.loads(path.read_text())
 assert set(receipts)=={f'{b},{D}' for b,D in cases}
 for b,D in cases:
  U=get(g,b,D,cap,case);a=['0']*len(U);used=set()
  slope={2:18,3:-18,4:-108,5:2,6:-2}
  if sum(Fraction(t)*slope.get(i,0)for i,t in receipts[f'{b},{D}'])>0:raise ValueError('positive slope')
  for i,t in receipts[f'{b},{D}']:
   if not isinstance(i,int) or not 0<=i<len(a) or i in used:raise ValueError('bad sparse index')
   a[i]=t;used.add(i)
  chk(U,a)
 print(f'{len(cases)} exact rational leaves at g={g}, S<={cap}')
if __name__=='__main__':run(int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),len(sys.argv)>4)
