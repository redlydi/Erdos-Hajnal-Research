# Round 39 · Independent audit of the implications

**PARTIAL.** This is a separate proof and computation pass by the same researcher, working alone. No external referee or Lean verification is claimed. [Proof](../proofs/astra-round39-unified-original-optimizer-closure.md) · [Handoff](astra-round39-handoff.md)

## 1. Two failures of converses

The statements tested here are implications from finite transport, original feasible prices, fixed-prior optimality and forbidden induced subgraphs. Neither example satisfies the positive full-score hypothesis. They are **not counterexamples** to the desired hard-owner implication.

### A. Exact marginals can destroy the certificate on the whole allowed relation

The [concurrent Dot-3 R60](https://github.com/redlydi/Erdos-Hajnal-Research/blob/ff856afb643ba3ccf4ad1a77b8b1c3aac271c721/proofs/dot3-round60-hall-slack-tolerant-rebuilding.md) independently identifies this triangular obstruction, derives its Hall bill, and treats all total-mass tolerances. We give the following version with both price optima at the same prior and literal pin cells. We claim no priority for the triangular idea or the one-system upper-unary harmonic dual.

Take $d\ge2$ disjoint copies of a component with cliques $X_1,\ldots,X_{n+1}$ and $Y_0,\ldots,Y_n$ (each symbol denotes one vertex). Put $X_iY_j+$ iff $i\le j$. Use uniform $\mu$ and
$$
 u=1/(2d),\qquad v=1/(n+1),\qquad p=d(n+1)/n.
$$
A stable set uses at most two labels per component. A clique there uses at most $n+1$ by the index order, also for a mixed clique. For a stable packet take a uniformly chosen pair $X_i,Y_{i-1}$ in each component. For a clique packet choose one whole shore uniformly among the $2d$ shores. Both laws are saturated and give incidence times the corresponding price equal to $m$. The log tangent proves both fixed-prior optima. The largest positive degree is $2n$, giving the stated radius. Every component has independence number two, so this graph omits the connected $P_5$.

Pin $X_{n+1},Y_0$ in one component. The exact $10,01$ cells are $X_1,\ldots,X_n$ and $Y_1,\ldots,Y_n$. Let $\sigma,\tau$ be their conditioned uniform probabilities and require an edge. All allowed arcs have $j-i\ge0$. With exact marginals the mean difference is zero, so the only law is the diagonal. Every nonempty source packet is a singleton. The optimized R58 squared affinity is $1/n$ by summing the squares of the $n$ equal coefficients $1/n$. By contrast the product on all allowed pairs is paid, of mass $(n+1)/(2n)$. It is itself an independent-singleton reference using the uniform source proposal. The partial affinity is at least this mass.

For a protected partial law $F$ at fraction $z$, let $N(U)$ be the whole allowed neighborhood. The R60 extension deficit is
$$
 \max_{U\subseteq X}\{zF(X\setminus U,N(U))-\tau(N(U))+\sigma(U)\}.
$$
Indeed subtract the protected unaries and apply the residual Hall cut, using that all arcs from $U$ end in $N(U)$. Positive off-diagonal entries here cross tight suffix cuts. The extension adds weak mass only. In R60 §3 the stable saturation example for its chosen inequality $i\le l$ should use the **last** X layer and **first** Y layer. Its affinity calculation and Hall argument do not rely on the reversed example.

### B. Even the flexible independent-master test can fail at native mass one

Take $n\ge3$ and $d\ge2$ disjoint components. Each has two shores with $n$ blocks each, $X_i,Y_i$ for $0\le i<n$, each block consisting of $n$ independent vertices. Distinct blocks on one shore are complete to one another. Across shores make precisely $X_i,Y_i$ complete to one another for each $i$. Use
$$
 m=1/(2dn^2),\qquad u=1/(2dn),\qquad v=1/n,\qquad p=2d.
$$
The positive degree is $n^2$. A stable set has at most $2n$ vertices per component and a clique at most $n$. Choose an ordered pair of different indices uniformly in each component and take all of the corresponding X and Y blocks for a stable packet. For a clique choose a component and shore uniformly and one vertex independently from every block there. Both are saturated, and both give the exact old inclusion equations. A $P_5$ cannot use two members of a block since they would be nonadjacent twins and $P_5$ has none. On contracting blocks the component has independence number two, so this too is $P_5$-free.

Pin one vertex from each of $X_0,X_1,Y_0,Y_1$ in a single component, in that order. The real $1100,0011$ cells are the X and Y blocks indexed by $2,\ldots,n-1$. Use their exact conditional probabilities. Put $r=n-2$. A unit paid coupling chooses one of these $r$ indices uniformly, then independent uniform vertices in its two blocks. Its entries are $1/(rn^2)$ and the old cap is $2d/(r^2 n)$, so all are affordable.

Every homogeneous source master meets at most one block. For any assignment of masters to any legal sublaw $Q$ and any independent proposal $B$, the relevant $(K,y)$ cells have total reference mass at most $1/r$. Cauchy gives
$$
 \widehat{\mathcal A}^2\le 1/r .
$$
Equality follows with the unit law above, assigning the whole corresponding X block, and reference uniform on those $r$ masters. This works even with exact endpoint marginals. Thus Dot-3 R60's $A_0$ need not be polynomial from native warmth alone. In particular removing the total-mass lower bound and allowing all true arcs does not fix this second loss.

In contrast the very same unit coupling qualifies as the **incidence** reference (39.2). Mix those same $r$ X packets uniformly. For each source vertex in the cell $a_x=u/r$, and the allowed entry bound in (39.2) is $\tau_y/r=1/(r^2 n)$, at least $1/(rn^2)$. Consequently $\mathcal A=1$. The numerical distinction comes from imposing the packet-target budget before or after averaging incidences. No scarce homogeneous master has been claimed to realize the latter array. The same example rules out always recovering a strong independent master via a R47/R59 panel certificate with polynomial parameters, since that certificate itself supplies such a reference on this orientation.

### Which owner comparisons fail

In both examples $uv=m$. With $n=\lceil 2^{d^2}\rceil$, $s=1/\log p$ and $\xi=1/\sqrt{\log p}$ the parameter and maximum atom limits hold and the displayed cells have polynomial old width. But $uv\ll e^{-\xi}p^{-\xi}m^s$ and the uniform score is
$-(1-s)\log |V|+\xi\log p<0$. These fail the stationarity floor for a positive hard optimum.

In fact for $s+\xi<1$ the ordinary nonpositivity test passes on **every** induced support in both examples. To see it, any feasible clique prices $v'$ extended by zero can be realized as stable inclusion probabilities. In A, place X intervals of lengths $v'_i$ from the left of the unit interval in increasing order and Y intervals from the right in decreasing order. For $i\le j$ the X prefix through $i$ and Y suffix from $j$ form a clique, so the relevant intervals are disjoint up to endpoints. In B, on each shore take block probabilities equal to the maximum $v'$ in each block, with any remaining probability assigned to a null block. These two distributions couple avoiding equal non-null indices. The only nontrivial Hall conditions are the same-index sums at most one, given by actual cross edges between maximizers. Within each selected block thin vertices to their required inclusion probabilities. Combine across components. Hence for any feasible $u'$, $\sum u'v'\le1$. Log-sum gives $E_\rho\log(u'v')\le-H(\rho)$, and $-\log y_C(\rho)\le H(\rho)$ completes the check. The proper nonpositivity tests alone therefore cannot repair either converse.

## 2. Logical pass on the proposed implications

| Test | Result |
|---|---|
| Prescribed banks | The incidence hull uses subsets of the declared first bank. Unused source mass is discarded. Panel allocation with a zero target coordinate excludes the panel on that coordinate. No bank search is substituted. |
| One history | The minimum over arms is inside the terminal sum. Gluing uses the same $h$ and the original metadata conditional. The separate common-carrier construction still needs the measured width, planting and guard conditions. |
| Both signs | In (39.6) all three donor projections, including the negative guard, are in the weak LP. In (39.18) both positive signs come from the old common posterior. The new arc is a real nonedge, with equality forbidden. |
| Old prices | A kernel conditional on $K$ obeys the actual $w_x/d^0_{xy}$ bound. Scaling by $P$ is required exactly on retained pairs. The local opposite price and target denominator are score comparisons only. |
| Entropy and exterior | All panel comparisons use the support's own radius, active drift, normalization and proper margin. Equation (39.12) charges conditional information. Equation (39.17) shares the source payment once. It does not sum log gains from incompatible supports. |
| Saturated witnesses | $H_C$ uses a maximum after averaging over source packets. In (39.16) only one colored witness distribution is uniform over source laws. The order of maximum and expectation matters. In (39.17a) the partition is fixed before sampling. The target draw must be independent of each source draw for the product bound. |
| Fixed $H$ | The inequalities are finite. The income and core applications invoke their actual hard-owner hypotheses. No proof makes a missing fixed pattern imply a lower bound for the joint dual. Examples A and B have fixed exclusion and fail full positivity. |
| Scope of prior results | R38's directed splitter can miss the two required positives. Dot-2's pin-coded triangular matrix gives adjacency cut-rank, not either homogeneous price rank. A R58 exact transport or a R60 completion cannot be used to declare a common paid terminal. |

**Two further checks.** The backwards implication of (39.5a) shifts the power only in an existence test. The paid result still uses the forward inequality at its own specified exponent. For the rooted trial of §4 the log of a mean denominator is an upper bound on the mean log denominator, so replacing the latter by the former weakens the trial in the valid direction. A maximum over target packets containing a particular root is never charged as a different original optimum.

## 3. Reproducible checks

The following four blocks are independent. They test finite steps. They neither search for hard optimizers nor verify the universal positivity implication.

**Exact matching calculation and physical examples.** All 512 good relations on three labels per shore, all eight retained source subsets and all eight homogeneous target subsets gave 32,768 successful checks of (39.11) using rational arithmetic. The unnormalized units scale both sides by the same factor. All eight explicit pin-cell tests passed. The first implementation of the enumeration had omitted the final vertex on each shore of the chain. Restoring those two vertices made the code match the stated graph.

```python
from fractions import Fraction as F
from itertools import product
V = range(3)
sub = [tuple(i for i in V if a >> i & 1) for a in range(8)]
xw, yw = (1,2,3), (2,3,4)  # units 1/15
pk = (1,3,2,4,1,1,2,2)
assert sum(pk) == 16

def mass(U, w):
    return sum(w[x] for x in U)

count = 0
for g in range(512):
    def edge(x,y):
        return g >> (3*x+y) & 1
    def match(K,I):
        return min(mass(K,xw)-mass(A,xw)
                   + sum(yw[y] for y in I if any(edge(x,y) for x in A))
                   for A in sub if set(A) <= set(K))
    def cover(K,y):
        return min(1,sum(F(xw[x],max(xw[x],yw[y]))
                         for x in K if edge(x,y)))
    m = {(K,I):match(K,I) for K in sub for I in sub}
    t = {(K,y):cover(K,y) for K in sub for y in V}
    for S in sub:
        cut = [tuple(x for x in K if x in S) for K in sub]
        z = sum(p*(mass(K,xw)-mass(J,xw)) for p,K,J in zip(pk,sub,cut))
        tt = [sum(p*t[J,y] for p,J in zip(pk,cut)) for y in V]
        for I in sub:
            before = sum(p*m[K,I] for p,K in zip(pk,sub))
            after = sum(p*m[J,I] for p,J in zip(pk,cut))
            assert sum(yw[y]*tt[y] for y in I) >= after >= before-z
            count += 1
print("packet cuts", count)

for n in (3,4,7,10):
    for blown in (False,True):
        V0 = [(s,i,j) for s in (0,1)
              for i in (range(n) if blown else range(1-s,n+2-s))
              for j in range(n if blown else 1)]
        def adj(a,b):
            s,i,_ = a
            t,j,_ = b
            if s == t:
                return i != j
            return i == j if blown else (i <= j if s == 0 else j <= i)
        pins = ([(s,i,0) for s in (0,1) for i in (0,1)] if blown
                else [(0,n+1,0),(1,0,0)])
        def bank(s):
            return [z for z in V0 if z not in pins
                    and all(adj(z,p) == (s == p[0]) for p in pins)]
        X, Y = bank(0), bank(1)
        assert len(X) == len(Y) == (n*(n-2) if blown else n)
        assert max(sum(adj(a,b) for b in V0) for a in V0) == (n*n if blown else 2*n)
        assert all(adj(a,b) == (a[1] == b[1] if blown else a[1] <= b[1])
                   for a in X for b in Y)
        if blown:
            assert all(sum(adj(a,b) for b in Y) == n for a in X)
        else:
            assert sum(adj(a,b) for a in X for b in Y) == n*(n+1)//2
print("physical bank pairs", 8)
```

**Three-system primal versus dual.** The next block constructs the actual common-load LP and, independently, the linearized expression (39.17). It also solves the per-packet common matching problem on every nonempty target subset. For 100 seeded systems, all 100 primal-dual comparisons and 700 witness inequalities passed. The maximum absolute gap was below $10^{-15}$ in this run. The tolerance for the numerical test is $10^{-8}$.

```python
from itertools import product
from random import Random
from scipy.optimize import linprog
rng = Random(3905)
V = range(3)
K = [(0,1),(1,2),(0,2)]
B = [.2,.3,.5]

def solve(obj, rows):
    keys = sorted(set(obj).union(*(set(d) for d,b in rows)))
    M = [[d.get(j,0) for j in keys] for d,b in rows]
    sol = linprog([obj.get(j,0) for j in keys], A_ub=M,
                  b_ub=[b for d,b in rows], method="highs")
    assert sol.success
    return sol.fun,dict(zip(keys,sol.x))

def primal(I,physical):
    # physical=True for N, False for J(I)
    obj = {("d",y):-1 for y in I}
    rows = []
    for i in V:
        ids = [("a",i,j,x,y) for j in V for x in K[j] for y in I if G[i,x,y]]
        for x in V:
            if physical:
                rows.append(({a:1 for a in ids if a[3] == x},s[i,x]))
            else:
                for j in V:
                    rows.append(({a:1 for a in ids if a[2:4] == (j,x)},B[j]*u[i,x]))
        for y in I:
            d = {a:-1 for a in ids if a[4] == y}
            d["d",y] = 1
            rows.append((d,0))
            for j in V:
                rows.append(({a:1 for a in ids if a[2] == j and a[4] == y},
                             B[j]*(tau[y] if physical else v[y])))
        if physical:
            for a in ids:
                _,_,j,x,y = a
                rows.append(({a:1},B[j]*tau[y]*ratio(i,x,y)))
    return -solve(obj,rows)[0]

def dual():
    # Linearize the conditional fractional knapsack by its own LP dual.
    obj = {("f",i,x):s[i,x] for i,x in product(V,V)}
    rows = [({("l",i,y):-1 for i in V},-1) for y in V]
    for i,j,y in product(V,V,V):
        obj["h",i,j,y] = tau[y]*B[j]
        for x in K[j]:
            if G[i,x,y]:
                obj["p",i,j,x,y] = tau[y]*B[j]*ratio(i,x,y)
                rows.append(({("l",i,y):1,("f",i,x):-1,("h",i,j,y):-1,
                              ("p",i,j,x,y):-1},0))
    val,z = solve(obj,rows)
    Z = sum(s[i,x]*z["f",i,x] for i,x in product(V,V))
    t = []
    for y in V:
        t.append(sum(z[a]*c/tau[y] for a,c in obj.items()
                     if a[0] in ("h","p") and a[-1] == y))
    return val,Z,t

mx = 0
for rep in range(100):
    u = {(i,x):rng.randint(1,3)/36 for i,x in product(V,V)}
    v = [rng.randint(1,3)/36 for y in V]
    s = {(i,x):u[i,x]+rng.random()/6 for i,x in product(V,V)}
    tau = [rng.randint(1,7)/21 for y in V]
    G = {(i,x,y):rng.random()<.54 for i,x,y in product(V,V,V)}
    def ratio(i,x,y):
        return u[i,x]/max(u[i,x],v[y])
    N = primal(V,True)
    val,Z,t = dual()
    mx = max(mx,abs(N-val))
    assert abs(N-val)<1e-8
    for m in range(1,8):
        I = [y for y in V if m>>y&1]
        assert primal(I,False) <= Z+sum(v[y]*t[y] for y in I)+1e-8
print("common LPs",100,"witness tests",700,"max gap",mx)
```

**Joint clipping.** This test uses only nonnegative incidence vectors of total at most one, the precise part of the proof needed for the clipping estimate. All 1,500 seeded two-arm instances passed. Rational loads are exact, with a floating check of the square roots.

```python
from fractions import Fraction as F
from random import Random
from math import sqrt
rg = Random(391)
T = range(5)
nu = [F(1,5)]*5
for step in range(1500):
    bills = []
    for i in range(2):
        s = [F(1,5)]*5
        a = [F(rg.randint(1,20),100) for x in T]
        out = []
        for y in T:
            p = loss = F(0)
            aff = 0.
            for x in T:
                D = F(rg.randint(1,20),3)
                cap = s[x]*nu[y]/D
                allowed = rg.choice([0,1,1,1])
                q = allowed*F(rg.randrange(21),500)
                r = min(allowed*F(rg.randrange(21),500),a[x]*nu[y]/D)
                p += min(q,cap)
                if q:
                    loss += q*r/min(q,cap)
                aff += sqrt(float(q*r))
            assert aff*aff <= float(p*loss)+1e-14
            out.append((p,loss,aff))
        bills.append(out)
    P = sum(min(a[0],b[0]) for a,b in zip(*bills))
    L = sum(max(a[1],b[1]) for a,b in zip(*bills))
    A = sum(min(a[2],b[2]) for a,b in zip(*bills))
    assert L<=3 and A*A<=float(P*L)+1e-14
print("joint clipping",1500)
```

**The simultaneous matching calculation.** The symbol `good` in this program denotes the retained high-ratio diagonal list for Theorem 39.6. For each of 512 possible negative cross relations on two cliques, two greedy orders and a deliberately split fractional allocation test the last inequality of (39.20). All 1,536 exact rational tests passed. The deliberately split case checks multiple positive entries sharing one endpoint. The loss is checked before multiplying both sides by the common square of the sampling parameter.

```python
from fractions import Fraction as F
from itertools import product,combinations
V = range(3)
E = list(product(V,V))
v = [F(i,20) for i in [3,4,5]]
w = [F(i,20) for i in [4,2,6]]
ell = [F(3,5),F(2,5),F(4,5)]
n = P = 2
tests = 0
for mask in range(512):
    neg = {e for i,e in enumerate(E) if mask>>i & 1}
    den = lambda b,z:max(v[b],w[z],ell[z])
    bill = sum(v[b]*w[z]/den(b,z) for b,z in neg)
    good = sorted((b,z) for b,z in neg if ell[z]>P*max(v[b],w[z]))
    for mode in range(3):
        left,right = v[:],w[:]
        f = {}
        for b,z in (good if mode!=1 else good[::-1]):
            amount = min(left[b],right[z])
            if mode==2:
                amount /= 2
            left[b] -= amount
            right[z] -= amount
            f[b,z] = amount
            assert 0<=n*amount/ell[z]<=1
        loss = sum(f[b,z]*f[c,t]/max(ell[z],ell[t])
                   for (b,z),(c,t) in combinations(f,2)
                   if (b,t) in neg or (c,z) in neg)
        assert loss<=bill
        tests += 1
print("foreign conflict bills",tests)
```
