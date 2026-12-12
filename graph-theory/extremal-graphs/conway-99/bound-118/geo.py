from typed_comm import *
from itertools import combinations
def gridgeometry(a,c):
 R=a.count(6); C=c.count(6)
 def standard_pos(i,j):
  x,y=a[i],c[j]
  if x==y==6:return True
  return {x,y}=={2,6} and not (R-(x==6)>0 and C-(y==6)>0)
 def sure_standard(i,j):
  x,y=a[i],c[j]
  return x==y==6 and R>=2 and C>=2
 V=[(i,j)for i in range(3)for j in range(3)]
 bad=[u for u in V if not standard_pos(*u)]
 s=[u for u in V if sure_standard(*u)]
 def nb(X,Y):
  return sum(p[0]!=q[0] and p[1]!=q[1] for p in X for q in Y)
 edge={d:0 for d in (1,2,3,4,6)}
 for p,q in combinations(bad,2):
  if p[0]==q[0]:edge[a[p[0]]]+=1
  if p[1]==q[1]:edge[c[p[1]]]+=1
 out={d:0 for d in edge}
 for i,d in enumerate(a):out[d]+=sum(x!=i for x,y in bad)
 for j,d in enumerate(c):out[d]+=sum(y!=j for x,y in bad)
 return nb(bad,bad)//2,nb(s,s)//2,nb(bad,s),edge,out
Q=[gridgeometry(a,c)for a,c,*_ in G]
H=[(d,k)for d in (0,1,2,3,4,6) for k in range(4) if (d in (2,6) or k==3)]
def system(g,b,D,cap,extra=True):
 V,U0=model(g,b,D,cap)
 U=[(u+[0]*len(H),s)for u,s in U0]
 W=len(V)+len(G)+len(H)
 def w(F=lambda x:0,P=lambda q:0,J=lambda d,k:0):
  return [F(v)for v in V]+[P(q)for q in Q]+[J(d,k)for d,k in H]
 def add(u,s,eq=False):
  U.append((u,s))
  if eq:U.append(([-a for a in u],-s))
 for kind in (0,1,2,3,4,6):
  add(w(lambda v:-v[2+kind],J=lambda d,k:3*(d==kind)),0,True)
  add(w(lambda v:-v[2+kind]*int(not std(v)),J=lambda d,k:k*(d==kind)),0,True)
  if kind:
   add(w(P=lambda q:q[3][kind],J=lambda d,k:-kind*k*(k-1)//2 if d==kind else 0),0)
   add(w(lambda v:v[2+kind]*int(not std(v)),P=lambda q:q[4][kind],J=lambda d,k:-b*(d==kind)),0)
 add(w(P=lambda q:q[0],J=lambda d,k:k*(k-1)//2),b*(b-1)//2)
 add(w(P=lambda q:q[1],J=lambda d,k:(3-k)*(2-k)//2),(99-b)*(98-b)//2)
 add(w(P=lambda q:q[2],J=lambda d,k:k*(3-k)),b*(99-b))
 if extra:
  # Spectral compression of the (actual) induced nonstandard graph.
  add(w(J=lambda d,k:k*(k-1)//2),(27*b+b*b)//18)
  add(w(J=lambda d,k:-k*(k-1)//2),(22*b-b*b)//11)
 if extra:
  # Two all-red blocks force their cross-edge triangle into four distinct grids,
  # contradicting its degree two at a standard point in either block.
  add([0]*len(V)+[g[4]for g in G]+[0]*len(H),1)
 return V,U
