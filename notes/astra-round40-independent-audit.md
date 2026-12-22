# Round 40 · Adversarial audit

**PARTIAL.** This is a separate verification pass by the same researcher, working alone. No independent referee, second agent or Lean verification. [Main proof](../proofs/astra-round40-universal-positivity-gate.md).

## 1. Two exact separations at fixed-prior optimum prices

These examples distinguish the two alternatives of (40.17) even with full flexibility in the incident arrays. They use actual graphs, disjoint banks and the entire positive relations. They refute neither the positive full optimizer assertion nor the particular planted conclusion.

In each example let $d\ge 4$, $c=1-1/d$, $n=\lceil 2^{d^2}\rceil$. Give the main graph mass $c$. Add a disjoint $n$-vertex clique of mass $1/d$, uniform on it, with $u=1/d,v=1/n$. This sets the sparse scale independently of $n$. On the main graph use the prices below. All examples exclude the same fixed induced $K_{2,2,2}$. The priors in (40.2) are the conditional original probabilities on $A,Z,X$. Every $ax$ is a nonedge.

### The history ceiling alone can destroy the return

Take $n$ disjoint complete bipartite components with shores $\{a_i,x_i\}$ and $Z_i$ of size $k=8n$. The three banks are all $a_i$, all $z\in Z_i$, all $x_i$ respectively. Assign half the mass of each component to either shore, uniform within each shore, and use
$$
 u_a=u_x=c/(2n),\quad u_z=c/(nk),\qquad
 v_a=v_x=v_z=1/2.
$$
A stable set has budget $c/n$ per component and an edge has clique budget one. A component stable price optimum splits its assigned budget uniformly on each shore, with the whole budget on either shore. Global allocation of the stable budget across components in proportion to component mass is optimal by the log tangent. For the clique optimum average by shore symmetry. The two constant prices sum to at most one, so the optimum uses the two shore probabilities. The extra clique uses the indicated optimal prices.

Every $z$ has unique incident marker and apex. Both unit edge laws fit the original caps, and their product $J$ at $z$ fits the full triple cap since $1/(n^2u_z)=8/c$. The ratio in (40.11) is $1/(2c)<1$. Yet the only histories are $(a_i,x_i)$, of total product probability $1/n$. Thus $L=1/n$, achieved by scaling $J$ by $1/n$. The two incident laws are forced at unit mass. The common relation in (40.3) can consist of those histories alone. Both normalized matrices have rank $n$, with $\|ST\|_{\rm F}=\sqrt n$. The history term of (40.18) is sharp.

### The triple ceiling alone can destroy the return

Take $A\cup X$ independent with $n$ labels each. On the $n^2$ vertices $z_{ij}$ put $n$ disjoint row cliques. The only edges out of $z_{ij}$ to the independent part are to $a_i,x_j$. Use
$$
 u_a=u_x=c/(2n)=a_*,\quad u_z=(1+1/n)a_*,\qquad
 m_a=a_*/2,\quad m_x=(1-1/(2n))a_*,\quad m_z=u_z/(2n).
$$
A stable set using $j>0$ donors loses at least $j$ different markers and one apex from the independent part. Its weight is at most $(2n-j-1)a_*+j u_z\le c$. For the saturated stable law take all the independent labels with probability $1/2$, and otherwise take a uniformly chosen whole column of donors together with all apices except the corresponding one. Always include a uniform extra-clique vertex. These inclusions multiplied by the prices give the stated probability, including normalization.

For the clique optimum, symmetry and strict log concavity give one price per type. The maximal cliques on the main graph are a row with its marker, or a donor and its apex. Thus $v_z=r,v_a=1-nr,v_x=1-r$ with $r$ the unique root in $(0,1/n)$ of
$$
 \frac{n^2m_z}{r}-\frac{n^2m_a}{1-nr}-\frac{nm_x}{1-r}=0.
$$
This specifies both fixed-prior optima.

Again the two incident laws of unit mass fit their native caps ($n u_z\le1$), and are forced. Now $J_{AX}=\tau\otimes\nu$ exactly. The full triple allowance at each $z$ is only $\rho_z/(n^2u_z)$, so $L=2/[c(n+1)]$ by summing and scaling the unit law. The price ratio is $1/u_z$. No change of the conditional tag can recover the loss. Here (40.3) can use just the full entries.

### Why these examples stop short of a refutation

In both cases all three bank masses are bounded below by an absolute constant, and the maximum atom is $O(1/n)$. Every main positive row has mass $O(1/n)$. The largest positive row comes from the extra clique for large $d$, so $p=d/(1-1/n)$ and the negative maximum is larger. For example $s=1/\log p,\xi=1/\sqrt{\log p}$ meet the limiting parameter and maximum atom tests, though the old price floor fails. One can also take $\xi=1/(2\sqrt{\log p})$ to lie inside (40.15).

Both graphs partition into an independent set and a disjoint union of cliques, and so omit induced $K_{2,2,2}$. Removing any independent set from that forbidden graph leaves an induced $C_4$ on two untouched parts. For any feasible prices at any induced support put $g_i=u'_iv'_i$. The independent part has $\sum g_i\le1$. On the cluster part sum the maximum stable price in each clique, using $\sum_{\rm clique}v'_i\le1$. This gives at most one more, so $\sum g_i\le2$. Also $g_i+g_j\le1$ for distinct labels by the budget for their actual sign. Consequently $\sum g_i^3\le1$. For maximum $b\le1/2$ use $2b^2$, and otherwise use $b^3+(2-b)(1-b)^2\le1$. Log-sum and $-\log y\le H$ bound every score by $-(1/3-s-\xi)H$ for sufficiently large $d$. This verifies every proper nonpositivity test and explains the fatal failure of the full positive comparison. There is also no specified R36 common plant. The examples concern the physical two-edge lifting step alone.

## 2. Logical checks

* **Cut or price trial.** A marked arm entry does not delete a graph edge for the score trial. Formula (40.8) adds back every removed incident edge on the two actual surviving stocks. The trial uses only one proper support at a time. A strict failure of the flat bound implies a failed subset rank inequality by separation. A small dual objective by itself need not give a strict price improvement.
* **Quantifiers.** $X$ is a part of the one partition for the complete private systems. It is chosen before the transported cut. The exceptional $E$ is chosen before the two test laws. The product in (40.11) is only a way to test this cut. The primal in (40.2) optimizes arbitrary arrays, including tags chosen after both other vertices.
* **Thresholds.** The proof uses $d=f/(2\log p)$, since $f$ need not tend to zero. Uniform lower bounds for the conditional incomes in (40.15) hold on fixed relative restrictions. The proof of $q=o(1)$ passes to a subsequence of fixed positive relative mass. No inverse-polynomial rate for $q$ is asserted.
* **One terminal.** Thinning to $d_x$ and normalizing at that $x$ preserves the arms upon marginalization. List counting is averaged on the original independent lists. Choosing a single list and then using its expected counting measure would be invalid.
* **Signs.** The enlarged LP temporarily includes $ax+$. Such mass at a transported side is bounded by the ordinary $ax$ resource and low visibility. The foreign donor guard uses the opposite conditional arm at the very same $x$. Two sampled sides use the R36 nonhit tests. The requested marker sign and common contacts are filtered on the real labels. No untested donor chord is needed.
* **Old priors and multiple uses.** The powers used in converting the already conditioned stocks back to $\mu$ are charged once at the end. Saturated packet matching is a comparison or a test law, never an additional rebate against the same source. The contracted matrix proof uses subprobability upper unaries, without exact Hall completion.
* **Earlier negative controls.** R39 audit A and Dot-3 R60 show why an exact weak extension can be costly. R39 audit B shows why a flexible independent homogeneous master can be weak even on a unit native law. Neither is required here. The two examples above test a different issue, the lifting of two incident native laws to one paid triple. Dot-3 R61 can certify all projections once its coherent affinity is large. It gives no positivity input for this step.
* **Internal option and double matching.** The extra private option uses donors in the very same $W\subset D$ with positive endpoints distinct. Its unary use is added, never treated as another gain. A low capacity of the original $Z_i$ option alone would not justify dropping diagonal $ax+$ from the product. The positive projection of the product on $AX$ has the inverse maximum cap by taking the better of the two separate estimates. The internal option consumes only its true restricted mass after both factors of $\mu_W(X)$. For foreign indices, use the unnormalized retained array and independent draws. The crossed triple $(a_i,z_i,x_j)$ costs the first edge cap times the last unary. The other crossing uses the other edge cap. Neither needs the full cap on $(a_i,z_i,x_i)$. A selected array need not itself carry a full paid law.
* **What remains.** There is no contradiction in deriving a very high matrix rank from a sparse history relation. The rank is of a transition on the actual labels, not a homogeneous budget. A fixed induced exclusion by itself has not removed either obstruction on a positive hard owner.

## 3. Reproducible checks

The following seeded SciPy test checked the dual rounding, restoration of the complement of the history relation, and the factor seven and both crossed-edge bounds before normalization on 236 nonempty boards out of 240. The other four had no legal triples. The random prices test the finite LP algebra only. Exact rational checks at six sizes per example checked the budget arithmetic and the indicated cap ratios. A symbolic real-inequality check verified the zero-history special case of the division in (40.9). None of these calculations establishes an asymptotic extraction.

```python
import numpy as np
from itertools import product
from scipy.optimize import linprog
rng=np.random.default_rng(4001)
n=4
V=range(n)
def prior():
    q=rng.integers(1,12,n)
    return q/q.sum()
seen=0
for rep in range(240):
    t,r,v=prior(),prior(),prior()
    a,z,x=[np.exp(-rng.uniform(.1,5,n)) for _ in range(3)]
    A,X=[rng.random((n,n))<rng.uniform(.15,.95) for _ in range(2)]
    L=[(i,j,k) for i,j,k in product(V,repeat=3) if A[i,j] and X[j,k]]
    if not L: continue
    def costs(i,j,k):
        return [t[i],r[j],v[k],t[i]*r[j]/max(a[i],z[j]),
                r[j]*v[k]/max(z[j],x[k]),t[i]*v[k],t[i]*v[k]*r[j]/z[j]]
    def keys(i,j,k):
        return [(0,i),(1,j),(2,k),(3,i,j),(4,j,k),(5,i,k),(6,i,j,k)]
    b={s:c for e in L for s,c in zip(keys(*e),costs(*e))}
    H=np.array([[int(s in keys(*e)) for e in L] for s in b])
    p=linprog(-np.ones(len(L)),A_ub=H,b_ub=list(b.values()),method="highs")
    assert p.success
    y=-p.ineqlin.marginals
    mask={s for s,q in zip(b,y) if q>=1/7-1e-9}
    assert all(mask.intersection(keys(*e)) for e in L)
    assert sum(b[s] for s in mask)<=-7*p.fun+1e-7
    # Delete whole relay or incident edges at marked unaries.
    for i,j in product(V,repeat=2):
        A[i,j] &= not bool(mask & {(0,i),(1,j),(3,i,j)})
        X[j,i] &= not bool(mask & {(2,i),(1,j),(4,j,i)})
    E={(i,k) for i,k in product(V,repeat=2) if (5,i,k) in mask}
    # Count uncovered products directly, not via a second LP.
    W=sum(t[i]*r[j]*v[k]/z[j] for i,j,k in L
          if A[i,j] and X[j,k] and (i,k) not in E)
    assert W<=sum(c for s,c in b.items() if s[0]==6 and s in mask)+1e-8
    # Crossed triples on independently drawn retained records.
    # A,X,L,b,mask,p are the variables of the previous trial, before the
    # next iteration. Rebuild legal records from the original L.
    from collections import Counter
    mA=Counter((i,j) for i,j,k in L)
    mX=Counter((j,k) for i,j,k in L)
    # cap both pair projections by scaling counts
    pa=np.zeros((n,n)); px=np.zeros((n,n))
    for i,j in mA:
        pa[i,j]=min(t[i]/n,r[j]/n,b[3,i,j])*rng.random()
    for j,k in mX:
        px[j,k]=min(r[j]/n,v[k]/n,b[4,j,k])*rng.random()
    law={(i,j,k):pa[i,j]*px[j,k]/r[j] for i,j,k in L if A[i,j] and X[j,k]}
    h=sum(b[s] for s in mask)
    for side in (0,1):
        val=sum(w*y for (i,j,k),w in law.items() for (l,m,o),y in law.items()
                if ((j,o) in mX if side==0 else (l,j) in mA))
        assert val<=h+1e-8
    seen+=1
print(seen)
```
