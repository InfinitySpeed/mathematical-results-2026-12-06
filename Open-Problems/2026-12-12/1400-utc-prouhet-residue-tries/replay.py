"""Independent audit of small-prime terminal constants and trie state viability."""
from itertools import combinations as combinations, combinations_with_replacement as cwr
from math import comb
from functools import lru_cache

def terminal_table(p, N):
    out=[set() for _ in range(N+1)]
    count=0
    for n in range(1,N+1):
        fp={}
        for roots in cwr(range(p),n):
            count+=1
            if n<p:
                # A nonconstant polynomial of degree <p cannot be a constant function.
                vals=[]
                for x in range(p):
                    y=1
                    for r in roots:y=y*(x-r)%p
                    vals.append(y)
                c=vals[0]
                key=tuple((u-c)%p for u in vals)
            else:
                # Explicit binomial factors by multiplicity, not one-root recursion.
                coeff=[1]
                for r in range(p):
                    m=roots.count(r)
                    if not m:continue
                    f=[comb(m,j)*pow(-r,m-j,p)%p for j in range(m+1)]
                    b=[0]*(len(coeff)+m)
                    for i,x in enumerate(coeff):
                        for j,y in enumerate(f):b[i+j]+=x*y
                    coeff=[x%p for x in b]
                c=coeff[0]
                key=tuple(coeff[1:])
            vals=fp.setdefault(key,set())
            for y in vals:
                if y!=c:out[n].update(((c-y)%p,(y-c)%p))
            vals.add(c)
    for n in range(1,N+1):
        d=n
        while d%p==0:d//=p
        assert out[n]==(out[d] if d<p else set())
    return out,count

@lru_cache(None)
def compositions(n,p):
    return [tuple(y-x-1 for x,y in zip((-1,)+z,z+(n+p-1,))) for z in combinations(range(n+p-1),p-1)]

def checks(p,N):
    term, count=terminal_table(p,N)
    @lru_cache(None)
    def live(n,s,c,unit):
        if s==0:return c in term[n] if unit else bool(term[n])
        for m in compositions(n,p):
            if max(m)>s:continue
            if not all(live(k,s-k,c,False) for k in m if k):continue
            if not unit:return True
            for i,k in enumerate(m):
                if not k:continue
                u=1
                for j,l in enumerate(m):
                    if i!=j:u=u*pow(i-j,l,p)%p
                if not live(k,s-k,c*pow(u,-1,p)%p,True):break
            else:return True
        return False

    priors={
        2:{13:10,14:10,15:11,16:11,17:15,18:15},
        3:{10:4,11:4,12:4,13:5,14:5,15:5,16:6,17:6,19:8,20:8},
        5:{19:4}}[p]
    expected={
        2:{13:12,14:12,15:14,16:12,17:16,18:16},
        3:{10:6,11:6,12:6,13:6,14:6,15:6,16:6,17:8,19:9,20:9},
        5:{19:5}}[p]
    print('prime',p,'terminal multisets',count,'primitive permitted',[(i,sorted(term[i])) for i in range(1,p)])
    for n,s in priors.items():
        first=next(v for v in range(s,21) if any(live(n,v,c,True) for c in range(1,p)))
        assert first==expected[n]
        print('size',n,'prior',s,'first residue-model survivor',first)
    if p==5:
        assert live(19,4,1,False)
        assert not any(live(19,4,c,True) for c in range(1,5))

    # Integer solution controls, independently verify all power sums before use.
    pairs=[([0,4,7,11],[1,2,9,10]),
           ([0,5,6,16,17,22],[1,2,10,12,20,21])]
    for a,b in pairs:
        assert set(a).isdisjoint(b) and all(sum(x**k for x in a)==sum(x**k for x in b) for k in range(1,len(a)))
        C=1
        for x in a:C*=b[0]-x
        v=0
        while C%p==0:C//=p;v+=1
        assert live(len(a),v,C%p,True)
        print('integer witness of size',len(a),'passes at valuation',v)
for p in (2,3,5):checks(p,20)
