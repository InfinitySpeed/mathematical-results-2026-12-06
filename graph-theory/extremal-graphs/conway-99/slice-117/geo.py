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
def system(g,b,D,cap,extra=True,case=None):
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
  add([0]*len(V)+[int(min(g[2],g[3])>=2)for g in G]+[0]*len(H),1)
 if extra:
  # Exclusive red lines in the richer direction of a mixed grid.
  add([-r[8] for r in V]+[3*(g[2]*int(g[2]>=2 and g[3]>=1)+g[3]*int(g[3]>=2 and g[2]>=1)) for g in G]+[0]*len(H),0)
  # Their marked single-red points cannot be used by a second mixed grid.
  add([-int(r[8]==1) for r in V]+[g[2]*(3-g[3])*int(g[2]>=2 and g[3]>=1)+g[3]*(3-g[2])*int(g[3]>=2 and g[2]>=1) for g in G]+[0]*len(H),0)
 if case==0:
  add([0]*len(V)+[int(min(q[2],q[3])>=1)for q in G]+[0]*len(H),1)
 elif case in (1,2):
  add([-int(not std(v)) for v in V]+[-q[2]*q[3]+int({q[2],q[3]}=={1,3})for q in G]+[0]*len(H),-99)
  if case==1:
   add([0]*len(V)+[int(min(q[2],q[3])>=2)for q in G]+[0]*len(H),0)
  else:
   add([0]*len(V)+[int({q[2],q[3]}=={1,3} or q[4])for q in G]+[0]*len(H),0)
   add([0]*len(V)+[-int(min(q[2],q[3])>=2)for q in G]+[0]*len(H),-1)
 if extra:
  # For every residue map w=(a*delta+j) mod m,
  # the nonnegative neighbor weight sum is at least its exact residue.
  c=121-g
  for m in range(2,3):
   for a in range(1,m):
    if math.gcd(a,m)!=1:continue
    for j in (0,):
     row=[]
     for v in V:
      d=11-v[0]
      row.append((a*(3*d+c)+14*j)%m-14*((a*d+j)%m))
     if any(x>0 for x in row):add(row+[0]*(len(G)+len(H)),0)
  if c%2:
   add([-int(v[0]%2==0)for v in V]+[0]*(len(G)+len(H)),-9)
 if extra:
  # Each forced standard point of a mixed core supplies itself and its ten
  # exterior neighbors in disjoint fibers, all on 2-grid triangles.
  add([-int(v[4]>0)for v in V]+[11*q[2]*q[3]*int(min(q[2],q[3])>=2)for q in G]+[0]*len(H),0)
 return V,U
