import json
from pathlib import Path
from typed_comm import model, G
here=Path(__file__).resolve().parent
for g in (111,119):
 w=json.loads((here/f'comm-witness-{g}.json').read_text())
 assert w['g']==g
 V,U=model(g,w['b'],w['D'])
 n=len(V)+len(G)
 x=w['x']
 assert len(x)==n+7 and all(type(z) is int and z>=0 for z in x)
 assert all(sum(a*b for a,b in zip(row,x))<=rhs for row,rhs in U)
 assert all(sum(v[2+j]*a for v,a in zip(V,x))==3*x[n+j]for j in range(7))
 S=sum((v[1]-4*v[0]+24)*a for v,a in zip(V,x))
 print(f'{g}: a feasible integer COUNT PROFILE (not a graph), S={S}, b={w["b"]}, D={w["D"]}')
