# CP36. Directed donor capacities and three stable packets on one saturated receiver

**PARTIAL for Strict Overlap, R35 LOG only.** For direct donors this removes the endpoint-price loss in [CP35](astra-cp35-expanded-private-cuts.md). In particular the small rate is now a bound on the probability of **any contact with a complete random packet**. A small expected cheaper-endpoint charge alone would not have this implication. For an indirect arm we distinguish the middle vertex from the marker. Only the middle vertex has the same directed tariff.

## 1. Directed capacities, including the case of a heavy apex

Keep CP35 §1, $L\ge4$, $\ell=p^{-12L}$, $\epsilon=p^{-60L}$, including all its bank widths and the same marker priors. Keep the two types and three sources. For the moment keep the indirect test of CP35. For a direct source use the following procedure with final rate measured in **the donor price only**.

Process each $x$ with time budget $m_x$. Initially $\lambda=\sigma$, the direct source prior. At the start of each piece let $d=\sum_{y\sim x}\lambda_y/u_y$ on the source. Stop cold if $d<\ell$. Otherwise spend time
$$
 h=\min\{\text{time left},\ (d/\ell)\min_{y\sim x,\lambda_y>0}u_y\}
$$
assigning masses $h\ell\lambda_y/(d u_y)$ on those edges, subtracting them from $\lambda$. A completed time budget is hot. Each nonfinal positive step exhausts at least one source coordinate, so this is finite. Partial assignments on a cold label can be discarded **without refund**. The residual is nonnegative, loses at most $\ell$ over all $x$, and satisfies
$$
 \sum_{y\sim x}\lambda_y/u_y<\ell\quad\text{for every cold }x .
$$
Indeed it only decreases after stopping at $x$. For a hot $x$ divide the aggregate assignment by $m_x$ to obtain $P_x$. This row has mass $\ell$, is bounded by $\sigma_y/u_y$ at $y$, and $\sum m_xP_x(y)\le\sigma_y$. The division is performed once. A one-shot subtraction at the directed tariff could overdraw a coordinate when $m_x>u_y$.

The proof of (35.2) applies verbatim with these bounds. In particular a common hot mass at least $p^{-L}$ would yield
$$
 E_{R_{\rm orig}}J\ \ge\
 \tfrac12 p^{-37L}(1-2\epsilon)\,m(Q)m_A(A_0)m_B(B_0)
 \prod_{B\ \mathrm{direct}}m(B).
$$
Here $Q$ occurs also in the product. One occurrence pays for planting and one for the original common donor. This is the original radius-one test. Assume failure from now on.

## 2. Removing the middle column cap on indirect arms

For the indirect positions we want the denominator $u_y$ at the middle label even when the marker price is very small. A source-direction cut with this denominator would **not** give a bound with $u_a$ at the marker. We handle the two positions separately.

In the original construction of $Y$, for each **indirect** marker bank remove every $y$ with conditional marker incidence greater than $p^{-24L}$. This costs at most $p^{-36L}$ per bank by the unary $\epsilon$ condition. Use the resulting $Y$ for the entire construction. Test the indirect arm at each $x$ by
$$
 H_i(x)=\sum_{a}\sigma_i(a)\,1_{ax-}\min\left(1,
          \sum_{y\in Y\cap N(a)\cap N(x)}m_y/u_y\right).
 \tag{36.1}
$$
There is no $m_y$ column cap now. The clipped native kernel at each $a,x$, trimmed to aggregate $\ell$ if $H_i(x)\ge\ell$, gives the required row and marker caps. At a hot $x$, a foreign indirect marker has conditional **unnormalized** mass at most $p^{-24L}$ on the neighbors of any selected $y$. The error fraction in the joint row is at most $p^{-24L}/\ell=p^{-12L}$, since the two arms are independently drawn at that $x$ before testing. Free direct markers are handled by the same $1/32$ deletion as in CP35. The own nonedge is already tested. All other error estimates and the displayed lower bound of §1 hold eventually. Thus (35.2) holds anew for this test. Partition the complement of the common hot set in the new $Y$ by choosing any cold class $E_i$ at each label. Use the same definition of $Z_i$ as in CP35, now with these classes and this $Y$. In (35.3) a restricted first-edge flow could use $ax+$, which now costs at most $\epsilon$ after integration over $x$ by the source cap. The bound becomes $p^{-8L}+p^{4L}\epsilon$.

Let $\sigma_i$ be the restricted marker prior on an indirect arm. Let $K$ be a single random original saturated stable set, $u_z\Pr(z\in K)=m_z$. Then on every cold $x$ we have
$$
 \sum_a \sigma_i(a)1_{ax-}\Pr\big[K\cap Y\cap N(x)\cap N(a)\ne\varnothing\big]\le\ell .
 \tag{36.2}
$$
This follows by the union bound capped at one. Thus almost every marker has, simultaneously for almost all points of its failed class, an **entire** stable packet $K\cap Y\cap N(a)$ missed by those points. Indeed the expected missed-test failure mass for the marker and packet draw is at most $\ell+\epsilon$ by integration, including the $ax+$ error. This packet has not yet been tested against the opposite marker. Its rank need not be large. The next construction ensures rank in the original marker position itself.

## 3. Large packets at all three sources on the same physical receiver

For a direct source use $\rho_i=\lambda_i/|\lambda_i|$ from §1. For an indirect source use the normalized residual of the expanded cut with **symmetric** tariff from CP35. For the latter, discard also columns of rate $>p^{-4L}$, using at most $3p^{-4L}$ column mass. Write $T_i$ for the retained stock. In all three cases $|\lambda_i|\ge1-2p^{-8L}$, and for $z\in T_i$,
$$
 \sum_{a\sim z}\rho_i(a)/\max(u_a,u_z)\le 2p^{-4L}.         \tag{36.3}
$$
On direct positions the denominator may be replaced by $u_a$.

Choose independent source stable packets $I_i$ maximizing expected old weight under weighted inclusion at most $p^{2L}\rho_i$. By (14) of R35 their mean weights are at least
$h_i=(1-p^{-L})\alpha_u(S_i)$ for some $S_i$ of source mass at least $1-3p^{-L}$, as in CP35. Thus $h_i\ge p^{-o(1)}$. Put
$$
 B_i(z)=\sum_{a\in I_i\cap N(z)}\min(1,u_a/u_z)
$$
on the disjoint receiver stock $T_i$. By (36.3), $E B_i(z)\le2p^{-2L}$. On direct positions also $\Pr(B_i(z)>0)\le2p^{-2L}$ by the stronger one-sided estimate. For an indirect position at any $z$, a neighbor with $u_a\ge u_z$ pays one, so the same probability bound applies to the presence of such a neighbor. No conclusion that cheaper neighbors are absent is valid from (36.3).

For simultaneous comparison sample one independent old saturated stable set $J$. Then
$$
 E\left[\sum_{z\in T_i}m_z B_i(z)+
         \sum_{z\in J\cap T_i}u_z B_i(z)\right]\le4p^{-2L}.
$$
For direct positions replace $B_i$ by the **indicator of any contact** in this estimate, which is what we use below. Since $0\le u(I_i)\le1$, the probability of weight at least $h_i/2$ is at least $h_i/2$. By independence the three weights qualify with probability at least $\prod_i(h_i/2)=p^{-o(1)}$. Markov on the total of the three costs gives probability at most $12p^{-L}$ of exceeding $p^{-L}$. Fix one successful tuple, also requiring $u(J\cap (V\setminus Y))\le p^{-c'/2}$ and $u(J\cap W)\le p^{-L/2}$ by the exact $m$ marginals and Markov. These further failures have polynomially small probability. Use the $c'$ of CP35 decreased slightly if necessary.

For every direct position remove from $T_i$ every label meeting the packet. This costs at most $p^{-L}$ **both** in old mass and in actual $J$ weight. The remaining cut is exactly anticomplete to $I_i$. At each indirect position remove all $z$ with $B_i(z)\ge p^{-L/2}$ at cost at most $p^{-L/2}$ in both measures. At every remaining $z$ only cheaper contacts can occur and their **total** old price is below $p^{-L/2}u_z$. Denote the retained sets by $T_i'$.

There is a useful exact repair on the selected common receiver. For an indirect arm delete from $I_i$ **all** neighbors of $J\cap T_i'$. Their combined price is at most
$$
 \sum_{z\in J\cap T_i'}p^{-L/2}u_z\le p^{-L/2}.
$$
The same repair works for any specified stable receiver in $T_i'$, with deletions depending on that receiver. Let $I_i'$ be the repaired packet for the one common $J$, unchanged on direct positions. Then $I_i'$ is literally anticomplete to $J\cap T_i'$ in all three cases.

Match each actual $I_i'$ into the one $J$ by closed positive contacts using capacities $u$ on both sides. For a subset $R\subseteq I_i'$ the stable union of $R$ with $J\setminus N[R]$ proves Hall. There is no delivery into $J\cap T_i'$ by the exact repair. There is no equality in these cuts since the domains are disjoint. The three matchings are separate, so their unscaled total capacity at one receiver need not be $u_z$. They can actually be charged together as follows.

Delete all deliveries outside $Y\setminus W$, and all deliveries into any of the three exceptional sets $E_j\setminus T_j'$ (use also $E_j\setminus Z_j$ and $Z_j\setminus T_j$). The latter two types of deterministic deletions have $m$-mass $O(p^{-2L})$ per class by CP35, so when fixing $J$ above require also that their total $J$ weight be at most $p^{-L/2}$, by the same Markov argument. Finally delete deliveries into the arm's own retained class. Each arm still has mass at least $h_i/2-O(p^{-c'/2}+p^{-L/2})$. Every remaining receiver belongs to some retained class and cannot serve that class's arm. Divide the three deliveries by **two**, so their sum uses each actual receiver at most once in weight. The surviving contacts are open. Indeed indirect sources lie outside $D$ and direct sources outside $Y$.

This produces one original simultaneous receiver with explicit positive masses from all three sources, and at most two of the three colors delivered to any one label. It does not convert the split receiver into a common apex. The result on direct positions is exact anticompleteness after small physical deletions. For indirect markers exact anticompleteness is obtained on the common stable receiver, with only the cheaper-contact estimate on the whole retained stock. (36.2) is exact at the middle position.

## 4. Uniformity over receiver laws and an actual marginal bound

The packets and the exceptional **vertex sets** can be fixed before choosing the receiver law. To see this, in §3 use just the $m$ term in the cost. The same probability estimate fixes the three $I_i$ and $T_i'$ with the stated mass errors. Define
$$
 D_*=(V\setminus Y)\cup W\cup\bigcup_i(E_i\setminus T_i').
$$
Here $D_*$ denotes an exceptional set, unrelated to the width exponent of R35. Its mass is $O(p^{-c'}+p^{-L/2})$. Now take **any** saturated stable receiver $J$, without sampling it first. The repair for that $J$ and all the Hall matches above give, before division by two, retained weight at least
$$
 u(I_i)-p^{-L/2}-u(J\cap D_*)
$$
for each arm. This uses only the single combined exceptional set. In particular for every original matched law of $J$ the mean $u(J\cap D_*)$ is exactly $m(D_*)$. The source packets and the exceptional set are independent of which such law is used. The repaired subpackets may depend on $J$.

Averaging the halved deliveries gives enough capacities for **one** measure $F(i,a,z)$ of actual positive source-to-receiver edges with
$$
 \sum_{i,a} F(i,a,z)\le m_z,\qquad
 \sum_z F(i,a,z)\le\tfrac12 u_a 1_{a\in I_i},\qquad
 \sum_{a,z} F(i,a,z)\ge \tfrac12\big(u(I_i)-p^{-L/2}-m(D_*)\big).
$$
All deliveries into each retained failed class exclude its assigned color. This also shows precisely why the receiver law cannot be used directly for the required scalar: at the chosen sources the bound is in old packet prices and the common marginal on $z$ is only an upper bound. It gives no event with all three marks at the same $z$.

## 5. Audit and first gap

The two Paley-13 experiments of R35 §7 give neighbor counts $(110,101,021)$ and $(101,200,110)$ in the three columns, hence zero $J$ in both. The regular bipartite R106 CP03 graphs with $(K,a)=(6,6),(8,8)$ have zero $J$ on all 36 and 64 prescribed pairs respectively. Neither is used as a hard optimizer. Exact rational checks on all 1,024 graphs on five labels, three mass vectors, three source labels and two receiver labels verified the directed allocation bounds on 6,144 processed rows and the elementary packet contact inequality on 5,148 packet/column cases. A further 56,075 exact cases on the same graph list verified all subset Hall inequalities for each tested saturated receiver and the integral deletion estimate for the cheaper contacts at threshold $1/2$. These checks do not prove the asymptotic assertion.

The missing step is to exclude the simultaneous cold classes even when the real source ranks are small, or obtain other contacts in the actual cells. In particular the existence of one common saturated receiver **set** never implies that one of its members has all three incoming colors. The checks are reproduced in the appended script. No unconditional lower bound on $E_{R_{\rm orig}}J$ has been proved.

## Finite verification

```python
from fractions import Fraction as F
from itertools import combinations, product
def paley():
    pos=lambda i,j: (i-j)%13 in [1,3,4,9,10,12]
    for Q,P,R in [([10],[9,12],[11]),([4,10],[12],[2])]:
        counts=[[sum(pos(x,y) for y in B) for B in (Q,P,R)] for x in (6,7,8)]
        assert all(0 in c for c in counts)
        print('Paley',counts)
def prime(K,a):
    # R106 CP03.  Compute the adjacency lists, then the actual three inventories.
    n=4*(K+1)*a
    A,B,X,Z,Q,Y,W=[],[],[],[],[],[],[]
    offset=0
    for part,size in zip((A,B,X,Z,Q,Y,W),(a,a,K*a,K*a,2*a,K*a,K*a)):
        part.extend(range(offset,offset+size))
        offset+=size
    assert offset==n and a%K==0
    N=[set() for _ in range(n)]
    def edge(i,j):
        N[i].add(j)
        N[j].add(i)
    for j,q in enumerate(Q):
        for i in A+B: edge(q,i)
        for t in (X,Z):
            for i in range(a):edge(q,t[(j*K//2+i)%(K*a)])
    for M,L,D in [(A,X,Y),(B,Z,W)]:
        for i,x in enumerate(L):
            for j in range(4*a-2*a//K):edge(x,D[(i+j)%(K*a)])
        for i,u in enumerate(M):
            for j in range(2*a):edge(u,D[(K*i+j)%(K*a)])
    assert all(len(s)==4*a for s in N)
    D=set(range(n))-set(A+B)
    for i,j in product(A,B):
        banks=(D&N[i]&N[j],D&N[i]-N[j],D&N[j]-N[i])
        assert banks[0]==set(Q)
        assert not any(all(N[x]&S for S in banks) for x in D-N[i]-N[j])
    print('R106',n,len(A)*len(B),'zero J')
def checks():
    # A finite row may require many fractions if m_x>u_y.
    rows=packets=0
    n=5
    pairs=list(combinations(range(n),2))
    for mask in range(1<<len(pairs)):
        N=[set() for _ in range(n)]
        for t,(i,j) in enumerate(pairs):
            if (mask>>t)&1:
                N[i].add(j); N[j].add(i)
        S=(0,1,2)
        X=(3,4)
        stable=[J for l in range(4) for J in combinations(S,l)
                if all(j not in N[i] for i,j in combinations(J,2))]
        for w in ([1,1,1,4,8],[1,3,7,11,19],[8,1,3,7,16]):
            m=[F(i,sum(w)) for i in w]
            u=m[:]
            sigma={i:m[i]/sum(m[t] for t in S) for i in S}
            lam=sigma.copy()
            l=F(1,5)
            cold=set()
            sent={i:F(0) for i in S}
            for x in X:
                need=l*m[x]
                got={i:F(0) for i in S}
                while need:
                    d=sum((lam[i]/u[i] for i in S if i in N[x]),F(0))
                    if d<l:break
                    q=min(need,d*min(u[i] for i in S if i in N[x] and lam[i]))
                    for i in S:
                        if i in N[x]:
                            b=q*lam[i]/(d*u[i])
                            lam[i]-=b
                            got[i]+=b
                            sent[i]+=b
                    need-=q
                if need:cold.add(x)
                for i in S:
                    assert 0<=got[i]<=m[x]*sigma[i]/u[i]
                    assert lam[i]>=0 and sent[i]<=sigma[i]
                rows+=1
            assert sum(lam.values())>=1-l
            assert all(sum(lam[i]/u[i] for i in N[x] if i in S)<l for x in cold)
            # Exact elementary packet expectation inequality, arbitrary uniform
            # distribution on stable packets restricted to residual support.
            sets=[J for J in stable if all(lam[i] for i in J)]
            c=max([F(0)]+[u[i]*sum(i in J for J in sets)/len(sets)/lam[i] for i in S if lam[i]])
            for x in cold:
                assert F(sum(bool(N[x].intersection(J)) for J in sets),len(sets)) <= c*sum(lam[i]/u[i] for i in N[x] if i in S)
                packets+=len(sets)
    print(rows,'rows;',packets,'packet/column cases')
paley()
prime(6,6)
prime(8,8)
checks()
def receiver_test():
    n=5
    pairs=list(combinations(range(n),2))
    count=0
    for mask in range(1<<len(pairs)):
        N=[set() for _ in range(n)]
        for t,(i,j) in enumerate(pairs):
            if (mask>>t)&1:
                N[i].add(j); N[j].add(i)
        def subs(S):
            for l in range(len(S)+1):
                for C in combinations(sorted(S),l):
                    yield set(C)
        stable=[J for J in subs(range(n)) if all(j not in N[i] for i,j in combinations(J,2))]
        for w in ([1,1,1,1,1],[1,2,4,8,16],[1,1,2,3,5]):
            wt=lambda C:sum(w[i] for i in C)
            rank=max(map(wt,stable))
            for J in stable:
                if wt(J)!=rank: continue
                for I in stable:
                    for R in subs(I):
                        assert wt(R)<=wt(J.intersection(R.union(*(N[j] for j in R))))
                    good={z for z in J-I if 2*sum(min(w[a],w[z]) for a in I&N[z])<w[z]}
                    removed=I.intersection(set().union(*(N[z] for z in good)))
                    assert 2*wt(removed)<=wt(good)
                    assert not any(N[z]&(I-removed) for z in good)
                    count+=1
    print(count,'receiver cases')
receiver_test()
```
