from geo import *
from itertools import combinations_with_replacement
from collections import Counter
TYPES=[]
deg=(0,1,2,3,4,6)
for d in deg:
 for pts in combinations_with_replacement(range(4),3):
  S=pts.count(3); r=list(map(lambda p:min(2,p),pts))
  if S and d not in (2,6):continue
  if d==6:
   if not min(r):continue
   r=[t-1 for t in r]
  if max(r)>d:continue
  if not d:
   if any(r):continue
  # The sorted column sums are the numbers of transverse red lines in
  # the grid occurrences of this triangle. Gale--Ryser gives possible layouts.
  for cols in combinations_with_replacement(range(4),d):
   if sum(cols)!=sum(r):continue
   if any(sum(sorted(r,reverse=True)[:k])>sum(min(k,t)for t in cols)for k in (1,2,3)):continue
   cf=tuple(cols.count(k)for k in range(4))
   for rich in (0,1) if d==6 and sum(t>0 for t in cols)==1 else (0,):
    TYPES.append((d,pts,S,cf,rich))
GP=[]
for a,b,*_ in G:
 P=Counter()
 for L,C in ((a,b),(b,a)):
  k=C.count(6)
  for d in L:
   rich=int(d==6 and L.count(6)>=2 and k>=1)
   P[d,k,rich]+=1
 GP.append(P)
def build(g,b,D,cap,kase,full=True):
 V,U0=system(g,b,D,cap,case=kase)
 # A type is admissible only when its point and triangle count can be supported.
 U=[(u+[0]*len(TYPES),s)for u,s in U0]
 def w(F=lambda x:0,P=lambda q:0,J=lambda d,k:0,L=lambda p:0):
  return [F(v)for v in V]+[P(q)for q in range(len(G))]+[J(d,k)for d,k in H]+[L(p)for p in TYPES]
 def add(u,s,eq=False):
  U.append((u,s))
  if eq:U.append(([-a for a in u],-s))
 for kind in deg:
  for c in range(4):
   add(w(lambda v:-v[2+kind]*int((3 if std(v)else v[8])==c),L=lambda p:p[1].count(c)*int(p[0]==kind)),0,True)
  for k in range(4):
   for j in (0,1) if kind==6 and k else (0,):
    add(w(P=lambda q:-GP[q][kind,k,j],L=lambda p:(p[3][k]-p[4]*int(k>0 and p[3][k]>0) if j==0 else p[4]*int(k>0 and p[3][k]>0)) *int(p[0]==kind)),0,True)
 for kind,k in H:
  add(w(J=lambda d,q:-int(d==kind and q==k),L=lambda p:int(p[0]==kind and 3-p[2]==k)),0,True)
 if kase==0:
  # All standard points lie on the only mixed grid; two cannot lie on a blue line.
  add(w(J=lambda d,k:int(d==2 and k<2)),0)
 # For a core, the 5 blue triangles at each of its standard points
 # are distinct across points of the same core.
 add(w(P=lambda q:5*G[q][2]*G[q][3]*int(min(G[q][2],G[q][3])>=2),J=lambda d,k:-int(d==2 and k<3)),0)
 return V,U
