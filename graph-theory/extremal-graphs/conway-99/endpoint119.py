"""Generate exact branch/Farkas certificates on S<=54, or check without SciPy."""
from fractions import Fraction as F
import json,math,sys
from pathlib import Path
from lp_certificate import rows as original_rows,A,G
BASE=Path(__file__).resolve().parent
LIMIT=54
def rows(nb,f,cap):
 U=original_rows(nb,f,cap)
 sig=[v for v in A if 2*sum(v[2+j]for j in [0,1,3,4,5])<=nb-1 and v[8]<=2]
 return U+[([-int(v[0]==11 and v[1]==20 and v[8]==2)for v in sig]+[0]*10,-9*f)]
def verify_leaf(U,z):
 y=[F(t) for t in z];assert len(y)==len(U) and all(t>=0 for t in y)
 assert sum(t*v for t,(_,v)in zip(y,U))<0
 assert all(sum(t*v for t,v in zip(y,c))>=0 for c in zip(*(col for col,_ in U)))
def aggregates(nb):
 sig=[v for v in A if 2*sum(v[2+j]for j in [0,1,3,4,5])<=nb-1 and v[8]<=2]
 return [([x[2+j] for x in sig]+[0]*10,3)for j in range(7)]+[([int(x[8]==2)for x in sig]+[0]*10,1)]
def row_for(nb,U,j):
 agg=aggregates(nb)
 if j<0:return agg[-j-1]
 return [int(i==j) for i in range(len(U[0][0]))],1
def check(nb,U,data):
 if type(data[0]) is str:verify_leaf(U,data);return 1
 j,k,l,r=data; coeff,step=row_for(nb,U,j)
 return check(nb,U+[(coeff,step*k)],l)+check(nb,U+[([-x for x in coeff],-step*(k+1))],r)
def generate():
 import numpy as np
 from scipy.optimize import linprog
 out={};nodes=0
 def work(nb,U,depth=0):
  nonlocal nodes
  nodes+=1
  if nodes>200000 or depth>200: raise Exception('budget')
  mat=np.asarray([v for v,_ in U],dtype=float);rhs=np.asarray([v for _,v in U],dtype=float)
  n=mat.shape[1]; no=np.zeros(n)
  res=linprog(no,A_ub=mat,b_ub=rhs,bounds=(0,None),method='highs')
  if res.status==2:
   obj=linprog(np.ones(len(U)),A_eq=[rhs],b_eq=[-1],A_ub=-mat.T,b_ub=no,bounds=(0,None),method='highs')
   if not obj.success:raise Exception('farkas '+obj.message)
   for den in (100,1000,10000,100000,1000000,10000000):
    y=[str(F(float(v)).limit_denominator(den))for v in obj.x]
    try:
     verify_leaf(U,y);return y
    except AssertionError: pass
   raise Exception(('rational reconstruction',nb, depth, min(np.asarray(obj.x)@mat)))
  if not res.success:raise Exception(res.message)
  counts=[]
  for j,(coeff,step)in enumerate(aggregates(nb)):
   x=(np.array(coeff)@res.x)/step;diff=abs(x-round(x))
   if diff>1e-7:counts.append((1.4*diff,-j-1,math.floor(x)))
  for j,x in enumerate(res.x):
   diff=abs(x-round(x))
   if diff>1e-7:counts.append(((1.25 if j>=n-10 else 1)*diff,j,math.floor(x)))
  if not counts:
   print('INTEGER SURVIVOR',nb,[(j,int(round(x)))for j,x in enumerate(res.x)if x>.1],flush=True);raise Exception('integer survivor')
  _,j,k=max(counts);coeff,step=row_for(nb,U,j)
  return [j,k,work(nb,U+[(coeff,step*k)],depth+1),work(nb,U+[([-x for x in coeff],-step*(k+1))],depth+1)]
 for b in range(1,32):
  for d in range(7):
   ix=f'{b},{d}'
   out[ix]=work(b,rows(b,d,LIMIT))
   if type(out[ix][0]) is int:print(ix,nodes,flush=True)
   (BASE/'endpoint119.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
 print('nodes',nodes)
def replay():
 z=json.loads((BASE/'endpoint119.json').read_text());assert len(z)==217
 print(sum(check(b,rows(b,f,LIMIT),z[f'{b},{f}']) for b in range(1,32)for f in range(7)), 'exact leaf certificates checked')
if __name__=='__main__':
 if len(sys.argv)>1:generate()
 else:replay()
