from itertools import combinations_with_replacement
from collections import Counter
import math
T=[list(map(int,l.split())) for l in open(__import__('pathlib').Path(__file__).parent.parent / 'frontier-110' / 'axes_typed.txt')]
def std(v):return v[:2]==[11,20] and v[8]==2
def rare(v):return sum(v[2+j]for j in [0,1,3,4,5])
K=list(combinations_with_replacement([1,2,3,4,6],3))
G=[]
for a,b in combinations_with_replacement(K,2):
 R=a.count(6); U=b.count(6)
 allred=int(R==U==3)
 cap=Counter()
 needs=Counter()
 for i in a:
  for j in b:
   d=min(i,j)*7+max(i,j)
   cap[d]+=1
   if R-(i==6)>0 and U-(j==6)>0:needs[d]+=1
 G.append((a,b,R,U,allred,cap,needs))
def model(g,b,D,cap=None):
 V=[v for v in T if 2*rare(v)<=min(D,max(0,b-1))]
 def v(F,H=lambda g:0):return [F(x)for x in V]+[H(x)for x in G]
 U=[]
 def row(x,y,eq=False):
  U.append((x,y))
  if eq:U.append(([-c for c in x],-y))
 row(v(lambda x:1),99,True)
 row(v(lambda x:x[0]),9*g,True)
 row(v(lambda x:x[1]-4*x[0]+24),6534-54*g if cap is None else cap)
 row(v(lambda x:0,lambda x:1),g,True)
 row(v(lambda x:int(not std(x))),b,True)
 row(v(lambda x:rare(x)**2),b*(b-1)//2-int(b>1 and 2*math.isqrt((b-1)//2)**2!=b-1))
 row(v(lambda x:0,lambda x:x[4]),3)
 row(v(lambda x:-int(std(x)),lambda x:9*x[4]),0)
 row(v(lambda x:0,lambda g:30*g[4]-int((g[2]==0) != (g[3]==0))),0)
 row(v(lambda x:-x[8],lambda g:3*(g[2]+g[3])if min(g[2],g[3])>=2 else 0),0)
 for i,j in combinations_with_replacement([1,2,3,4,6],2):
  d=i*7+j
  row(v(lambda x:-x[11+d],lambda g:g[5][d]),0,True)
  row(v(lambda x:-x[60+d],lambda g:g[6][d]),0)
 row(v(lambda x:-int(2*rare(x)==D)),-1)
 row(v(lambda x:(2*rare(x))**2-2*rare(x)),2*b*(b-1)-b*D)
 row(v(lambda x:(2*rare(x))**2-4*rare(x)),2*b*(b-1)-2*b*D+D*D)
 for t in range(0,D+1,2):
  row(v(lambda x:(2*rare(x))**2-4*rare(x)-max(0,D-2*rare(x)-t)),2*b*(b-1)-2*b*D+D*t)
 return V,U
