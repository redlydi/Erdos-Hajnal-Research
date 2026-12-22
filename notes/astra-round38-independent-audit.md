# Round 38 · Adversarial audit and finite tests

[Proof](../proofs/astra-round38-original-price-joint-closure.md) · [Handoff](astra-round38-handoff.md)

**PARTIAL — NEW VERIFIED MATHEMATICAL RESULTS.** This is a separate logical pass and independently implemented calculations by the same researcher, working alone. No external referee, separate agent or Lean proof is claimed. The calculations test proof ingredients. They do not prove an asymptotic implication by finite sampling.

## 1. Checks against the original score

| Claim | Adversarial check | Verdict |
|---|---|---|
| 38.1 | One saturated witness pays all sources. A shared physical label is matched to itself and removed. On a conflict, the target cannot equal the receiver. The target-receiver product bound would require an extra independence premise. | PROVEN |
| 38.2 | A singleton only gives a nonnegative margin. For at least two deletions the lightest **$\kappa$** label gives the factor $1/2$. Negative curvature of the exact log transfer controls the negative part, which can differ from the gross knapsack bill. Dropping the radius cannot exclude a win which uses the radius. | PROVEN in stated scope |
| 38.3, comparison | For slice mass $b_0$ the two normalization terms give $-t b_0\log b_0$, the active term sums to $\xi(\pi(U)-\mu(U))$. A coin ticket may retain full support, hence the comparison used $\eta$ as the common upper bound. Bad rows are split at their real masses. No union bound over the graph occurs. | PROVEN |
| 38.3, asymmetric coins | A virtual hub is added only when absent. At fixed leaf flags the unnormalized hub incidence is at most $2c_h$. Thus the lost term is at most $\sum e_i\,2c_h/(16k)\le a/(16k)$. Using the clipped low-ratio estimate on the inflated mass is essential. | PROVEN |
| 38.3, decoding | A charged receiver can be an original occurrence, a base or a virtual occurrence. Base and virtual shores are disjoint per group. A virtual receiver need not belong to the clipped packet, so the extra $c_z/c_b$ term is excluded there. Rounding a fractional vertex cover gives a factor two even with odd cycles. | PROVEN |
| 38.3, common payment | The cut chooses either a preliminary deletion or an ordinary receiving bill at a node. A record touching the deletion is charged only at an endpoint. Cut-dependent packets are allowed in proving a cut bound. A single final maxflow certifies simultaneous caps. | PROVEN |
| 38.4 | One partition is chosen from the **entire** paid problem. The posterior arcs fit after fixed polynomial scaling, because the pin allowance includes $m_i$. Foreign marks must obey the row-column maximum property. Distinct conflicts suffice in the alteration. The history, donor and sign witnesses remain actual on every sampled diagonal. | PROVEN |
| Closing the cut | Neither a full set of correctly directed pair inputs nor the deficient off-trace cut plus weighted matching bound is supplied for arbitrary fixed $H$. | OPEN |

The constants were checked independently by symbolic arithmetic and direct inequalities. In particular $2+6/k\le 4$ for $k\ge8$, $3/16-4/64=1/8$, and $x-2\log x$ is positive and nondecreasing from $x=2$. The last calculation proves the required log clipping bound for $x\ge2$. The small-ratio inequality uses $\log2-1/2>1/6$.

### Why the other current inequalities cannot be counted twice

* The old two-point bound in Dot-1 R65 §5 gives a real directional bill under its measured active-price or separation conditions. Its scale includes $c_i$, which may itself be negligible. The removed or retained atom in a two-point calculation is not an independent copy available to a second charge.
* In the accepted-face variation every tight constraint must be preserved, and all active sparse slopes must agree. Neither the indicator of a cut nor a random leaf flag satisfies these identities by definition. With $f,g$ genuine log-price tangents and $h$ the prior tangent, the coefficient is $-s\lVert h\rVert^2/2+\langle h,f+g\rangle-(\lVert f\rVert^2+\lVert g\rVert^2)/2+\xi(pd_h)^2/2$. Projecting in both spaces gives (65.3) with the positive radius term. No additional inequality for unsupported tangents follows.
* In (43.3) the entropy gain is at most the price of an actual cover of conflicts after lifting a true reduced packet, plus the radius error. The matched triples of (38.3) can use precisely the same exterior labels. The two lower bounds on what must be paid do not establish additivity. The low-complexity test (43.8) requires its own small rescaled blocks. Equation (38.10) uses the physical union, including its active measure.
* Dot-3 (54.1) controls the escape at an actual mixed cut. A tiny native cut forces small escape. The lower bound (54.2) includes $-t h_2(b)$ for the original width $b$ of the union. Neither a fixed local log debit nor an arbitrarily high ordinal cost at a different scalar implies $\Delta\Phi_{\rm original}>0$. All negligible losses used here are at the original $p$ scale.

## 2. Finite full optimizers and reversed alignment

**Cayley graph.** For differences $\{\pm1,\pm5\}$ modulo 13 use $m=1/13,u=1/4,v=1/2,s=13/16,\xi=1/48$. Re-running the [R44 integer certificate](https://github.com/redlydi/Erdos-Hajnal-Research/blob/91c5417acbca21d7efc303415eacc920be734d6d/experiments/dot1_round44_cayley13_certificate.js) gives proper upper sums in millionths for the tested connected nonbipartite orders 5–12 of $947325,0,815304,931776,956220,931695,939636,989640$. The full value is $1072110$ on this certificate scale. For $A=\{0,2\},B=\{6,9\},D=V\setminus(A\cup B)$ the independent Python enumeration and a separate Wolfram calculation give the same three wing counts for every candidate.

| $(a,b)$ | $(x,n_{11},n_{10},n_{01})$ |
|---|---|
| $(0,6)$ | $(3,0,1,1),(4,1,1,0),(10,1,0,1)$ |
| $(0,9)$ | $(3,1,0,1),(7,1,1,0),(11,0,1,1)$ |
| $(2,6)$ | $(4,0,1,1),(8,1,1,0),(12,1,0,1)$ |
| $(2,9)$ | $(5,1,0,1),(11,1,1,0),(12,0,1,1)$ |

No $x$ works. The graph violates the hard limit, in particular the small $ks\log(16k)$ hypothesis. Its exact full optimality alone cannot settle the asymptotic question.

**Paley graph.** For the quadratic residues $\{\pm1,\pm3,\pm4\}$ modulo 13 the [R35 check](astra-round35-independent-audit.md) was rerun. Its proper maxima in millionths are $1000000,0,0,0,992130,0,922923,0,860969,866319,880092,924492$ and its full value is $1001533$. Use $m=1/13,u=v=1/3,s=6/7-1/10000,\xi=1/10000$. On the R64 selected history rows $x=7,8$ and backed columns $z=9,6$ the backed pairs are diagonal but the positive edges are exactly $(7,6),(8,9)$. The code below checks the markers, both possible $q$'s and the other private leaf. Thus two matching marginal measures do not preserve a chosen phase. The selected rows are not a full hard sequence, and the original scalar on this example is positive.

**Fresh finite fold check.** For both graphs and both signs the program below uses all nonempty homogeneous sources and every nonempty disjoint target, with $q'=w|_T$. Since the old prices are $1/d$, the knapsack is a maximum over one conflicting label with receipt equal to a homogeneous cardinality divided by $d^2$. Multiplying (38.3) by $13d$ gives the integer assertion below. Counts were $259402,106457,159666,159666$, a total of **685191** successful inequalities. Separately, enumerating all $2^{15}$ labelled six-vertex graphs in both conflict conventions gives **49152** checked elementary decodings, including shared bases and repeated extra labels. These enumeration counts refer to the displayed loop, without a claim about all real parameters.

## 3. Copied and adaptive laws

* In the R64 deleted-coordinate fixture, on given $a_i,x_r$ the copied common column has uniform foreign excluded coordinate in $[g]$. Independent copying succeeds on each side with probability $1/g$ and jointly $1/g^2$. Choosing the actual excluded coordinate $j$ for marker $b_j$ preserves the pooled column law, has likelihood ratio $g$ and succeeds on that arm with probability one. The usual inner powers of $C_7$ make the inverse prices at least $g$. This exhibits the difference between copying and the adaptive network.
* In R65's second fixture, $q_r$ sees both markers and $x_r$, $z_{ir}$ only $a_i,x_r$, and $y_{jr}$ only $b_j,x_r$ at the macro level. The copied common stock has no successful private negative. On the full domain each private cell has mass $1/(8g^2)$ and event probability $1/g^2$. With the stated inner prices at most $g^{-3}$, its exact tariff denominator is $1/g^2$. This gives $1/8$ per arm and $1/64$ jointly on the actual histories. The program checks the counts for $2\le g\le9$.
* Both are fixed-prior tests. They do not supply the positive full maximum and all its inherited proper-support consequences. Neither demonstrates a failure of a theorem proved under those consequences.

## 4. A high-complexity obstruction to upgrading actual splitters

**Reduced counterexample (PROVEN).** Even a true planted three-wing arrangement, polynomially dominated ordinary unaries, a paid history and full-arm ceiling, true fixed-prior optimal prices, a fixed forbidden graph, and many distinct shielding blocks need not give the requested signed pair capacities.

Let $d$ run through large primes, $N=d^2+d+1$, $r=\lfloor\log d\rfloor$. Use $r$ disjoint copies of a bipartite graph between the lines and points of the projective plane over $\mathbb F_d$. A line is adjacent to a point exactly on **nonincidence**. Take uniform mass $m=1/(2rN)$. One can construct both sets by nonzero triples normalized to first nonzero coordinate one, with incidence given by zero dot product. Each line contains $d+1$ points and two distinct lines meet in one point, by the dimensions of the corresponding linear solution spaces. The graph is triangle-free, regular of degree $d^2$, and $p=2rN/d^2$.

Its actual fixed-prior optimum is
$$
 u=1/(rN),\qquad v=1/2.
$$
Indeed in each component the two sides have size $N$ and the regular bipartite graph has a perfect matching by counting edges from any subset. Thus a stable set has size at most $N$ there. Choosing one side independently in each component gives a saturated stable law. A uniformly chosen edge gives the saturated clique law. Both have the required weighted inclusions $m$. Feasibility and the supporting log tangent prove optimality. On the two full shores of one component with their normalized priors, the native negative cut is at most $2(d+1)/N$. The local clique optima on separate shores are one and the union optimum at equal mixing is $1/2$ by the same edge law. The local mean debit is exactly $\log2$, with $\Delta=0$ in (54.1).

**Actual planting and one apex.** In component one split the lines into $A,B,X$, the first two of size $h=\lfloor N/3\rfloor$. Use $D=V\setminus(A\cup B)$ and $D'$ all points of that component. Use the actual uniform plant point $q$ and independent uniform markers among the lines of their banks avoiding $q$. Their sign is negative. Draw $x$ among $X$ avoiding $q$. All three choices have at least $h-d-1$ possibilities. Thus the original planting, near-full domain, positive degree, individual unaries, history and common-arm bounds have polynomial constants. Now $x$ misses both markers and sees $q$. The actual $10$ donors seeing $x$ are the points on $b$ off $a$ and $x$, exactly $d-1$ or $d$ of them. The $01$ donors are the symmetric points on $a$. They are disjoint. There are at least $N-3(d+1)$ common neighbors in the component for every $x\in X$.

Hence $m/u=1/2$ and $j_\sigma\ge |X|m$ for large $d$. Uniform draws on both private cells give one real joint law. A point has private unary $O(1/N)$ by summing over at most $d+1$ incident marker lines, each having probability $O(1/N)$, then using the conditional $1/(d-1)$ bound. Thus even the private unaries, full-arm ceilings and positive pair ceilings fit after a fixed polynomial scaling. For a required negative pair $(b,z)$ every possible eligible $z$ is incident to $b$ in this one component. The total old native budget there is at most
$$
 2h(d+1)m^2=O(1/(r^2d))=p^{-\omega(1)}.
$$
This bounds every paid law, independent of how the apex is chosen, since $az+$ already forces $z$ to be a point in component one. The cold posterior bill also has the expected scale. Conditional on $a,x$, the common point law is $O(1/N)$ entrywise by the uniform plant and the lower bounds on the three fiber sizes. With $v=1/2$ the mixed negative bill is $O(1/d)$.

A pencil of lines through one point contains $\Omega(d)$ markers from $B$ for some center, by averaging. Fix $a,x$ and a plant point off them and different from the center. Drop the at most one line of the pencil through the plant. Choose one private point off $a,x$ and different from the center on each retained line. Each point works only for its own line among these histories. This is a true induced eligibility matching of size $\Omega(d)$, with the old negative pair prices $1/2$. It illustrates why the mark for the price network cannot simply be replaced by $u_z$ on the basis of sign existence.

**Shield complexity.** Pair $h$ distinct lines of $A$ bijectively to $B$ in this component. For each pair the directed splitter set on its $B$ line consists of $d$ points. For any partition into physical shielding blocks let $b_{\max}$ be the largest number of component-one points in one such block and $N_{iC}$ the count of these directed splitters of pair $i$ in block $C$. Then
$$
 \sum_{i,C}N_{iC}=hd,\qquad
 \sum_{i,C}N_{iC}^2\le N(d+1+b_{\max}).
$$
Indeed each point occurs on at most $d+1$ lines and two distinct points determine only one line. Cauchy gives mean number of hit blocks at least $h d^2/[N(d+1+b_{\max})]$. If all such blocks have mass $\le\tau=p^{-\omega(1)}$, then $b_{\max}\le2rN\tau$ and this mean is superpolynomial in $p$. Keeping every pair in its own marked block as in (43.8) does not hide any of the counted point splitters. This excludes the bounded-complexity explanation even after regrouping the exterior into arbitrary tiny blocks.

**Where full optimality fails.** With $s=1/\log p$ and $\xi=1/\sqrt{\log p}$ the parameter and atom limits hold. But $uv=m\ll K m^s$, and the displayed fixed-prior score is $-(1-s)\log(2rN)+\xi\log p<0$. More explicitly, on any bipartite support a uniform threshold on the two shores realizes feasible clique prices $v'_i$ as stable inclusion probabilities (use opposite ends of the interval). Thus $\sum u'_i v'_i\le1$. Log-sum and $y\ge e^{-H}$ give score at most $-(1-t)H\le0$ for every prior when $t<1$. This model meets raw proper nonpositivity and fails the required positive full maximum. It also fails the hard singleton floor. It is not a counterexample to strict overlap under the full hypotheses or to Erdős–Hajnal.

For an even simpler separation of (38.6)'s receiver budget from the native pair budget, take $r$ components $K_{n,n}$ minus a perfect matching, $n$ even, with uniform prior. The same calculation gives $u=1/(rn),v=1/2$. Pair the two halves of each left shore. For a negative pair with base in the second half, the unique directed splitter is the missing mate of the base. The normalized uniform record law has both unaries bounded by $4\mu$ and so does its forced splitter. The total negative pair budget is $1/(4rn)$, arbitrarily small at fixed $r$. Again the full positive optimum fails.

## 5. The late same-row price check

The exact tangent bound in §10 uses the fact that the ratio of old to comparison price has mean at most one. For $b=1/2$ the error after division by $b$ is $2e^{-2R}$. For general $b\le1$ the error before division is $e^{-R/b}$. In (38.18) the load $\ell_z$ stays at the original posterior, even after normalizing the surviving two priors. For (38.19) the thinning probability is small because the surviving conditional donor mass divided by its mark is at most $2m_z/u_z$. Replacing that calculation by a fixed-scale tail claim about a new scalar would leave a gap.

I ran the [R55 finite checker](https://github.com/redlydi/Erdos-Hajnal-Research/blob/b2a3619dd5cccaf2b439820000562732da25297f/experiments/check-dot3-round55.js) with the following extra assertions immediately before the pair counter increment. Its overlapping stocks include equality charges in $M$. The proof in §10 uses disjoint shores, where those charges vanish. With the original seed 17351 all 1200 trials and 6065 pair cuts passed both new inequalities. These use the actual one-sign gains in the finite packet calculation. The checker has no full optimizer hypothesis.

```js
    if(Math.log(2)-(A.g+B.g)/2>2*Math.exp(-2*R)+R*R*M+eps)throw Error('tangent');
    const tA=Math.exp(-A.g),tB=Math.exp(-B.g);
    if(tA+tB-1>Math.exp(-R/tA)+Math.exp(-R/tB)+R*R*M+eps)throw Error('asymmetric tangent');
```

## 6. Reproducibility

The first block tests the finite folds, decoder and reduced examples. The second checks projective incidence, all three lines in the chosen banks, private cell sizes, the common stock and pencil sizes. In order $d=5,7,11,13,17$ it returned minimum and maximum private counts $(4,5),(6,7),(10,11),(12,13),(16,17)$ and the total numbers of negative marker-point entries $60,152,528,854,1836$. These are checks on the finite formulas. The bounds for growing $d$ were proved above.

```python
from itertools import combinations as C, product
from fractions import Fraction as F
from collections import Counter

def adj(i,j,S=(1,5,8,12)): return (i-j)%13 in S
V=set(range(13))
D=V-{0,2,6,9}
for a,b in product([0,2],[6,9]):
    word=lambda z: 2*adj(z,a)+adj(z,b)
    W=[[z for z in sorted(D) if word(z)==i] for i in range(4)]
    out=[(x,)+(tuple(sum(adj(x,z) for z in W[i]) for i in (3,2,1))) for x in W[0]]
    assert sorted(t[1:] for t in out)==[(0,1,1),(1,0,1),(1,1,0)]
    print(a,b,out)
qr={i*i%13 for i in range(1,13)}
P=lambda i,j:adj(i,j,qr)
assert [[int(P(x,z)) for z in (9,6)] for x in (7,8)]==[[0,1],[1,0]]
for a,x,z,q1,q2,y in [(0,7,9,4,10,11),(2,8,6,5,11,4)]:
    assert not P(x,a) and not P(x,1) and P(z,a) and not P(z,1)
    assert P(y,1) and not P(y,a) and P(x,y)
    assert all(P(q,i) for q in (q1,q2) for i in (a,1,x))

# Both old signs, all S up to the exact homogeneous rank, all T in the complement.
# Unit uniform old prices give chi via a subset maximum table.
def folds(pos,rank,stable):
    G=[sum(1<<j for j in V if i!=j and pos(i,j)==stable) for i in range(13)]
    B=range(8192)
    I=[i for i in B if sum(bool(G[j]&i) for j in V if i>>j&1)==0]
    assert max(map(int.bit_count,I))==rank
    cnt=0
    alpha=[0]*8192
    for i in B:
        if i:
            a=(i&-i).bit_length()-1
            r=i^(1<<a)
            alpha[i]=max(alpha[r],1+alpha[r&~G[a]])
    for S in I[1:]:
        A=[a for a in V if S>>a&1]
        R=8191^S
        pairs=[(z,[a for a in A if G[z]>>a&1]) for z in V if R>>z&1]
        T=R
        while T:
            gross=sum(len(A)-len(J) for z,J in pairs if T>>z&1)
            bill=sum(max((alpha[T&~(G[a]|G[z])] for a in J),default=0) for z,J in pairs)
            assert gross-bill<=rank*len(A)
            cnt+=1
            T=(T-1)&R
    return cnt
print("fold checks", [folds(f,k,t) for f,k,t in [(adj,4,True),(adj,2,False),(P,3,True),(P,3,False)]])

# Check all decoder edges, allowing repeated bases or repeated extra labels.
cases=0
for mask in range(1<<15):
    edges={e for j,e in enumerate(C(range(6),2)) if mask>>j&1}
    for typ in (0,1):
        cf=lambda i,j: i!=j and (tuple(sorted((i,j))) in edges)==bool(typ)
        for B,A in [((0,1),(2,3)),((0,0),(2,3)),((0,1),(2,2))]:
            if cf(*B) or any(cf(b,a) for b,a in zip(B,A)): continue
            def decode(i,z):
                assert z not in (A[i],B[i]) and cf(z,A[i]) and not cf(z,B[i])
            if cf(*A):
                for i,j in [(0,1),(1,0)]:
                    if cf(A[i],B[j]): decode(i,B[j])
                    else: decode(j,A[i])
                    cases+=1
            for z in (4,5):
                if not any(cf(z,b) for b in B):
                    for i in (0,1):
                        if cf(z,A[i]): decode(i,z); cases+=1
print("decoder",cases)

for g in range(2,10):
    for i,j in product(range(g),repeat=2):
        private=[(u,j) for u in range(g) if u!=i]
        assert all(u!=i and v==j for u,v in private)
        assert F(len(private),g*(g-1))==F(1,g)
        assert F(1,g-1)/F(1,g*(g-1))==g
    histories=list(product(range(g),repeat=3))
    for role in [0,1]:
        counts=Counter((h[role],h[2]) for h in histories)
        assert set(counts.values())=={g}
        assert F(1,8*g*g)/F(g,len(histories))==F(1,8)
# Disjoint crowns. The native negative charge on the unique preferred arm.
for k,n in [(3,8),(5,32),(8,256)]:
    m=F(1,2*k*n)
    assert (n-1)*m==1/F(2*k*n,n-1)
    assert k*(n//2)*2*m*m==1/F(4*k*n)
    assert k*(n//2)*m==F(1,4)
print("Gibbs, private cells, crowns OK")
```

```python
from itertools import product
from fractions import Fraction as F
def plane(q):
    pts=[(1,x,y) for x,y in product(range(q),repeat=2)]+[(0,1,x) for x in range(q)]+[(0,0,1)]
    n=q*q+q+1
    assert len(pts)==n
    ls=range(n)
    at=[{i for i,y in enumerate(pts) if sum(a*b for a,b in zip(x,y))%q==0} for x in pts]
    assert all(len(row)==q+1 for row in at)
    assert all(len(at[i]&at[j])==1 for i in ls for j in range(i))
    h=n//3; A=range(h); B=range(h,2*h); X=range(2*h,n)
    for t in range(n):
        assert min(sum(t not in at[i] for i in S) for S in (A,B,X))>=h-q-1
    low=q+1; hi=0
    for a,b,x in product(A,B,X):
        pos=set(ls)-at[x]
        y=pos & (at[a]-at[b]); z=pos & (at[b]-at[a])
        common=pos-at[a]-at[b]
        assert len(common)>=2
        for w in [y,z]:
            low=min(low,len(w));hi=max(hi,len(w))
    assert q-1<=low<=hi<=q
    loads=[sum(i in at[b] for b in B) for i in ls]
    assert max(loads)>=len(B)*(q+1)/n
    print(q,n,h,low,hi,len(B)*(q+1),max(loads))
for q in (5,7,11,13,17): plane(q)
```
