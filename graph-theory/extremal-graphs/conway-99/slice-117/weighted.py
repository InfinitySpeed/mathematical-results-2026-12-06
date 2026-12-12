from linepack import *
from scipy.sparse import lil_matrix,csr_matrix,hstack,vstack
import numpy as np
QROWS=[]
for a,b,*_ in G:
 R=a.count(6);C=b.count(6);L=R+C
 d=Counter()
 for i in a:
  for j in b:
   d[(min(i,j),max(i,j),L,int(R-(i==6)>0 and C-(j==6)>0))]+=1
 QROWS.append(d)
QKEY=sorted(set().union(*QROWS))
def weighted(g,b,D,cap,kase):
 V,U0=build(g,b,D,cap,kase)
 if kase==2:
  return V,csr_matrix([[0.]]),np.array([-1]),0  # any core is the only mixed grid
 if kase==0:
  # No two standard vertices can belong to the same blue triangle in branch 0.
  pass
 m=len(U0[0][0]);off=len(V)+len(G)+len(H)
 from collections import defaultdict
 P=defaultdict(list)
 for i,v in enumerate(V):P[(v[0],v[8],int(std(v)))].append((i,v))
 E=[(d,e)for d in (1,2,3,4,6)for e in (1,2,3,4,6)if e>=d]
 rows=defaultdict(dict)
 ub={}
 def put(key,col,coef):
  if coef:rows[key][col]=rows[key].get(col,0)+coef
 for sp,L in sorted(P.items()):
  e,r,std0=sp
  for d,t in E:
   pair=d*7+t
   if not any(v[11+pair]for _,v in L):continue
   for i,v in L:
    put(('L',sp,d,t),i,-v[11+pair]);put(('I',sp,d,t),i,-v[60+pair])
   for kd,kt,weight,need in QKEY:
    if(d,t)!=(kd,kt):continue
    if need and r!=(2 if d==t==6 else 1 if t==6 else 0):continue
    if need and d==t==6 and not std0:continue
    j=m;m+=1
    put(('L',sp,d,t),j,1)
    if need:put(('I',sp,d,t),j,1)
    put(('Q',kd,kt,weight,need),j,1)
    put(('delta',),j,(11-e)*weight);put(('reds',),j,r*weight)
 for j,Q in enumerate(QROWS,len(V)):
  for k,q in Q.items():put(('Q',*k),j,-q)
 c=121-g
 for i,v in enumerate(V):
  d=11-v[0];r=v[8]
  put(('delta',),i,-7*d*r-c*r)
  put(('reds',),i,-4*r*r)
 for j,p in enumerate(TYPES,off):
  r=[min(2,i)for i in p[1]]
  put(('reds',),j,-2*(r[0]*r[1]+r[0]*r[2]+r[1]*r[2]))
 U=list(U0)
 X=lil_matrix((len(U)+2*len(rows),m),dtype=np.int64)
 y=[]
 for k,(a,r) in enumerate(U):
  cols=[i for i,v in enumerate(a)if v]
  X[k,cols]=[a[i]for i in cols];y.append(r)
 for key,r in rows.items():
  X[len(y),list(r)]=list(r.values());y.append(0)
  if key[0]!='I':X[len(y),list(r)]=[-t for t in r.values()];y.append(0)
 return V,X[:len(y),:].tocsr(),np.asarray(y),m
