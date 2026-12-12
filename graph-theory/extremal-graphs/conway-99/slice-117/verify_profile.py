import json
from pathlib import Path
from weighted import weighted
w=json.loads((Path(__file__).parent/'weighted-witness-117.json').read_text())
V,M,r,m=weighted(w['g'],w['b'],w['D'],w['cap'],w['case'])
x=[0]*m
used=set()
for i,n in w['values']:
 if i in used or not 0<=i<m or type(n) is not int or n<0:raise ValueError('bad coefficient')
 used.add(i);x[i]=n
for row,rhs in zip(M,r):
 if sum(x[j]*int(a)for j,a in zip(row.indices,row.data))>int(rhs):raise ValueError('profile exceeds an inequality')
S=sum((v[1]-4*v[0]+24)*n for v,n in zip(V,x))
assert S==w['S']
print('Checked integer count profile, not a graph, with S='+str(S))
