"""Конечные проверки усреднения, смены знака и конструкции на метках."""
from itertools import combinations, product, permutations
from collections import Counter
import math

def mask_edges(n,h):
    a=[0]*n
    for i,(u,v) in enumerate(combinations(range(n),2)):
        if h>>i&1:
            a[u]|=1<<v
            a[v]|=1<<u
    return a

def ranks(a):
    w=[0]*(1<<len(a))
    for m in range(1,len(w)):
        i=(m&-m).bit_length()-1
        w[m]=max(w[m^(1<<i)],1+w[m&a[i]])
    return w

total=0
for h in range(1<<15):
    a=mask_edges(6,h)
    w=ranks(a)
    for K in range(1,63):
        k=K.bit_count()
        if w[K]!=k:
            continue
        S=63^K
        misses=[(K&~a[i]).bit_count() for i in range(6) if S>>i&1]
        left=sum(3**(k-j) for j in misses)
        right=0
        T=K
        while True:
            J=S
            for i in range(6):
                if T>>i&1:
                    J&=a[i]
            assert w[J]+T.bit_count()<=w[63]
            right+=J.bit_count()*2**T.bit_count()
            if not T:
                break
            T=(T-1)&K
        assert left==right
        total+=1
print("Усреднение по кликам",total)

cnt=0
for h in range(1024):
    a=mask_edges(5,h)
    c=Counter(sum(((a[u]>>v)&1)<<i for i,(u,v) in enumerate(combinations(t,2)))
              for t in permutations(range(5),4))
    for code in range(64):
        for j in range(6):
            if code>>j&1:
                continue
            u,v=list(combinations(range(4),2))[j]
            other=[i for i in range(4) if i not in (u,v)]
            vals=[0,0]
            for z in permutations(range(5),2):
                roles=dict(zip(other,z))
                for x,y in permutations(set(range(5))-set(z),2):
                    roles[u]=x
                    roles[v]=y
                    if all((a[roles[b]]>>roles[d]&1)==(code>>i&1)
                           for i,(b,d) in enumerate(combinations(range(4),2)) if i!=j):
                        vals[a[x]>>y&1]+=1
            assert vals==[c[code],c[code|(1<<j)]]
            cnt+=1
print("Разложения по двум ролям",cnt)

n=2
for masks in product(range(16),repeat=3):
    def bit(i,u,v):
        return (masks[i]>>(2*u+v))&1
    for x,y,z in product(range(n),repeat=3):
        miss=bit(2,y,z) or any(bit(0,r,y) and bit(1,r,z) for r in range(n))
        assert not (bit(0,x,y) and bit(1,x,z) and not miss)
print("Системы меток",16**3)
