"""Integer count model for the 120-grid endpoint."""
from pathlib import Path
import math
base=Path(__file__).resolve().parent
A=[list(map(int,l.split())) for l in (base/'axis-public.txt').read_text().splitlines() if l.strip()]
G=[(a,b) for a in range(4) for b in range(a,4)]
def rows(bad,allred,cap=42):
 assert 1 <= bad <= 31
 V=[]
 for row in A:
  e,m=row[:2];h=row[2:9];r=h[6];q=row[9];z=row[10];rare=sum(h[i] for i in [0,1,3,4,5]);std=int(e==11 and m==20 and r==2)
  if 2*rare>bad-1 or r>2:continue
  V.append([1,e,m-4*e+24,0,1-std,-2*r,-int(r==2),-q,-z,-std,rare**2,0,int(r==2),r])
 for a,b in G:
  V.append([0,0,0,1,0,a+b,a*b,{(1,2):4,(1,3):6,(2,2):4,(2,3):3}.get((a,b),0),{(1,1):4,(1,2):2,(2,2):1}.get((a,b),0),a*b*int((a,b) in {(2,2),(2,3),(3,3)}),0,int(a==b==3),0,0])
 U=[]
 targets=[99,1080,cap,120,bad,0,0,0,0,0,max(0,bad*(bad-1)//2-int(bad>1 and 2*math.isqrt((bad-1)//2)**2 != bad-1)),allred,85,180]
 for j,v in enumerate(targets):
  if j in (12,13) and allred!=9:continue
  col=[k[j]for k in V];U.append((col,v))
  if j in (0,1,3,4,5,6,11):U.append(([-c for c in col],-v))
 return U
