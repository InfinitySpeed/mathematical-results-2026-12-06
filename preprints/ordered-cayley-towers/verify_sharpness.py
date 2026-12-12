"""Small exact dyadic cycle enumeration in truncated noncommutative Magnus groups."""
from itertools import product
from collections import defaultdict

def run(c,L):
    mon=[()] + [w for k in range(1,c+1) for w in product(range(2),repeat=k)]
    idx={w:i for i,w in enumerate(mon)}
    maps=[]
    for g in range(4):
        x=g//2;forward=g%2==0
        maps.append([[ (idx[w+(x,)*k],1 if k%2==0 or forward else -1)
                     for k in range(c-len(w)+1) if not forward or k<2 ] for w in mon])
    zero=(1,)+(0,)*(len(mon)-1)
    def step(v,g):
        t=list(zero);t[0]=0
        for a,pairs in zip(v,maps[g]):
            if a:
                for j,s in pairs:t[j]+=s*a
        return tuple(t)
    h=L//2; mid=defaultdict(list);checked=0
    def go(v,P,W):
        nonlocal checked
        if len(W)==h:
            mid[v].append((P,W));checked+=1;return
        for g in range(4):
            if W and g==W[-1]^1:continue
            u=step(v,g)
            if u not in P:go(u,P+(u,),W+(g,))
    go(zero,(zero,),())
    for ll in mid.values():
        for i,(p,w) in enumerate(ll):
            S=set(p[1:-1])
            for q,v in ll[:i]:
                if S.isdisjoint(q[1:-1]):
                    word=w+tuple(g^1 for g in v[::-1])
                    st=zero;seen={st}
                    for i,g in enumerate(word):
                        st=step(st,g)
                        if i+1<L:
                            assert st not in seen;seen.add(st)
                    assert st==zero
                    return checked,''.join('aAbB'[g] for g in word)
    return checked,None

if __name__ == '__main__':
    expected = {(2, 4): 12, (3, 4): 12, (3, 8): 108,
                (4, 4): 12, (4, 8): 108, (5, 4): 12,
                (5, 8): 108, (5, 16): 8748}
    for (c, length), count in expected.items():
        halfpaths, word = run(c, length)
        assert word is None and halfpaths == count, (c, length, word, halfpaths)
        print(f'class {c}, length {length}: absent ({halfpaths} simple half-paths)')
