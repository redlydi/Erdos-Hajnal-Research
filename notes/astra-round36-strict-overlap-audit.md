# Round 36 · Adversarial audit of strict overlap

**OPEN.** This is a separate check by the same researcher, with independent finite implementations. No external referee, subagent or Lean verification. [Main proof](../proofs/astra-round36-strict-overlap-final.md)

## 1. Which quantifier can be true

The following strengthens the domain check of [Dot-1 Round 45 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/856bb6cd110398929f46d7a0a36266ee723abc9e/proofs/dot1-round45-pinned-budget-surplus.md). The obstructed pair can have **positive probability in an actual valid planting on one fixed domain**, even with polynomially wide banks and a polynomial-width plant set. This statement is conditional on the existence of the normalized owners. It does not construct an infinite family of such owners.

Use the actual seven-label pattern in that proof. Start from the path $A-q-B-r$, replace $A$ by the path $a-y-x$ and $B$ by two independent vertices $b,z$. The base path $P_4$ has the required omission exponent because graphs omitting it are cographs. Calling $P_4$ itself a cograph would be incorrect. The other substituted graphs have the omission property, so the cited substitution argument and the Round 35 sampling lemma apply. Fix $a,b,y,r$ with polynomial completing probability, then one $q_*$ with polynomial joint $x,z$ completion probability. Thus the original common word $Q$ and the two stocks of $00$ vertices with flags $110,101$ against $q_*,y,r$ have polynomial mass. The near-full domain in that proof keeps $Q,y,r$ and the $00$ labels outside $N(y)\cap N(r)$. Both private words are singletons and no common apex remains.

Now split $Q\setminus\{q_*\}$ to create the rest of the two assigned banks and the plant. On its conditional law the actual ordered positive edge density $d$ is polynomial by Round 35 (20) (the same peeling proof works at any fixed power width by (36.1) and the original row lower bound). Two independent neighbors of one sampled label occur with probability at least $d^2$ by Jensen, and coincidences cost $o(d^2)$ by the atom bound. Color the labels independently in three colors. Some partition $C_0,C_1,C_2$ retains at least $d^2/54$ mass of ordered positive forks with center in $C_0$ and leaves in $C_1,C_2$ respectively. Retain the centers with each conditional-original row into the indicated leaf class at least $d^2/216$ measured against the whole law on $Q\setminus\{q_*\}$. The retained centers still have polynomial mass by subtraction.

Take $A=C_1\cup\{a\}$, $B=C_2\cup\{b\}$, and remove $C_1\cup C_2$ from the earlier donor domain to obtain $D$. This extra loss is at most $1/p$. Take the retained centers as $D'$. All the original width and hit assumptions hold for some fixed exponents. The pair $a,b$ is positive in both fibers at every plant, so $R(a,b)>0$. The pair retains both partial stocks because $q_*$ stayed, and still has $J(a,b)=0$. Everything is fixed before sampling. The probability of this particular pair is superpolynomially small by Round 35 (4) and the atom bound. No claim is made that the singleton private donors have polynomial mass under the original unconditioned unaries. This precludes a per-supported-pair inference without further qualifications. It leaves the averaged problem intact.

For the finite unconditional check I also ran the [Cayley-13 exact integer certificate](https://github.com/redlydi/Erdos-Hajnal-Research/blob/856bb6cd110398929f46d7a0a36266ee723abc9e/experiments/dot1_round44_cayley13_certificate.js) from [Round 44](https://github.com/redlydi/Erdos-Hajnal-Research/blob/856bb6cd110398929f46d7a0a36266ee723abc9e/notes/dot1-round44-independent-audit.md). On connected nonbipartite proper supports of orders 5 through 12 the maxima of the rounded sums in millionths were 947325, 0, 815304, 931776, 956220, 931695, 939636, 989640. The flags on $2,6,7,10,11$ were $011,110,110,101,101$. The finite proof uses $s=13/16,\xi=1/48$, so it cannot replace the hard-limit argument.

## 2. Adversarial checks on the new proof

* **Original optimum.** The only packets used in the contradiction have weights measured by the original $u$. Restrictions of the trial vectors divided by their actual ranks are feasible. The use of the original score and matched laws is through Round 35 (1)–(3) and Round 31 §1. The proof does not postulate an improving perturbation of a nonsmooth maximum or use locally optimized weights as old ones.
* **The cell argument.** A color class is an actual subset of vertices, possibly very nonuniform. The transversal is chosen after deleting light cells. A center with neighbors in two other selected cells gives two different words even if the chosen donors are adjacent. A center with no such pair sees at most one foreign selected cell. This uses a transversal of both coordinates. Applying it to the whole grid would be false. The random subcollection keeps a vertex with probability at least a quarter, including a vertex with no foreign neighbor. Large total *relative* retention gives many cells, whereas a single large total mass might only give one. Summing the cross charges pays unordered pairs once. The fractional packing uses five resources, three vertices and two edges.
* **Lists and unary ceilings.** Every list has fixed length before it is drawn. Conditioning the lists on success and forgetting its cost would be invalid. The laws average submeasures against the original independent lists. Per-list adaptations can choose any valid cells or flows because the dominating list counting measure is fixed for that realization. The source labels $a,b$ are disjoint from all four donor-domain labels. The actual words prove all remaining distinctness.
* **Widths.** On the second scan the threshold is reduced after selecting a band. Otherwise another deletion of size $b/100$ could erase the first band. The $N^2$ loss includes both scans. Every occurrence of $p^{-o(1)}$ for these stocks uses a fixed $R_0,L$. Taking an arbitrary growing sampling exponent inside a single bound would be unjustified.
* **Projection distinction.** In §3 an ordinary return on a transported side is essential to (36.5). In §7 we deliberately test the weaker goal with the full symmetric pair budgets. Multiplying two original inverse prices at a private label can violate the stronger conditional arm ceiling. A statement that (36.7) follows just from small $j_\sigma$ would have the wrong logical direction. Failure of the weaker signed packing suffices for §7.
* **Dual localization.** The shared threshold rounds the two unary dual prices in opposite directions. Independent thresholds need not leave the claimed cut. On a residual edge with cheap length, a mass of $p^{-R}$ outside the marker mask would be enough to renormalize an admissible choice. The second information bound is a lower bound against the actual product of the two marginals. It need not upper-bound any score term.
* **Earlier denial.** A negative denial at an already tested external prefix is different from the absence of an ordinary positive return across $Z,X$. The perfect-matching defect in the Round 47 audit explains why an unpriced substitution here would be invalid. The measured rank gains in Round 51 (51.7) and the hereditary lower bounds apply to their true priors. No lower bound on their net difference is assumed here.

## 3. Reproducible checks

Python counted 208 nonempty transversals, 4,448 center and neighborhood tests, 50,069 foreign-cell maps, 90 binomial endpoint checks, 10,000 mask allocations, and 13,451 weighted Hall inequalities on the 1,024 labeled five-vertex graphs. The two enumerations of the transversal step use different data representations. Neither is a verification of the asymptotic argument.

```python
from itertools import product,combinations
from fractions import Fraction as F
def matching(t):
    return len(set(i for i,j in t))==len(t)==len(set(j for i,j in t))
grid=list(product(range(4),repeat=2))
count=trials=0
for k in range(1,5):
    for t in combinations(grid,k):
        if not matching(t): continue
        count+=1
        for x in t:
            for mask in range(1<<k):
                n=[y for i,y in enumerate(t) if mask>>i&1]
                triple=any(matching([x,y,z]) for y,z in combinations(n,2))
                assert triple==(sum(y!=x for y in n)>=2)
                trials+=1
print('matching',count,trials)
# Each row i has one permitted color j besides its own. j=i means none.
# Weights are unnormalized. Sum actual retained masses over all fair subsets.
tested=0
for k in range(1,7):
    weights=[1+(i+1)**2 for i in range(k)]
    keep=[[sum(1 for m in range(1<<k) if (m>>i)&1 and (i==j or not (m>>j)&1)) for j in range(k)] for i in range(k)]
    for f in product(range(k),repeat=k):
        assert 4*sum(weights[i]*keep[i][f[i]] for i in range(k))>=sum(weights)*(1<<k)
        tested+=1
print('label maps',tested)
# Enumerate the finite Cayley pinned contact table independently
N=lambda i:{(i+j)%13 for j in (-1,1,5,-5)}
D=set(range(13))-{0,4}
w=[sorted({i for i in D if (i in N(0),i in N(4))==t}) for t in [(1,1),(1,0),(0,1),(0,0)]]
print(w,[''.join(str(int(bool(N(x).intersection(u)))) for u in w[:3]) for x in w[-1]])
# quantile list probabilities, two-sided marking and one-sided marking
for j in range(2,12):
    k=2**j
    for m in range(8,17):
        r=F(m,8*k)
        assert k*r*(1-r)**(k-1)>=F(1,32)
        assert (1-r)**k>=F(1,32)
print('binomial checks',90)
# Verify the dual mask alternative by exact support enumeration.
# K consists of 4 positive counts. The density multiplier here is 4.
tests=0
for a in product(range(1,6),repeat=4):
    n=sum(a)
    for mask in range(16):
        good=sum(v for i,v in enumerate(a) if (mask>>i)&1)
        if good*4>=n:
            t=[F(v,good) if (mask>>i)&1 else 0 for i,v in enumerate(a)]
            assert sum(t)==1 and all(x<=F(4*v,n) for x,v in zip(t,a))
        else:
            assert F(n-good,n)>F(3,4)
        tests+=1
print('mask checks',tests)
# Physical matching via weighted Hall in all graphs on 5 vertices.
# Test all pairs of stable sets when the second maximizes one fixed positive weight.
n=5
edges=list(combinations(range(n),2))
V=(1<<n)-1
w=[1,3,7,5,4]
cost=[sum(w[i] for i in range(n) if (t>>i)&1) for t in range(V+1)]
hcount=0
for g in range(1<<len(edges)):
    N=[1<<i for i in range(n)]
    for k,(i,j) in enumerate(edges):
        if g>>k&1:
            N[i]|=1<<j
            N[j]|=1<<i
    def neighbors(t):
        m=0
        for i in range(n):
            if (t>>i)&1: m|=N[i]
        return m
    ind=[t for t in range(32) if all((t & N[i])==(1<<i) for i in range(n) if (t>>i)&1)]
    vmax=max(cost[t] for t in ind)
    for J in ind:
        if cost[J]!=vmax: continue
        for I in ind:
            assert cost[J&neighbors(I)]>=cost[I]
            hcount+=1
print('weighted Hall',hcount)
```

A separate Wolfram evaluation returned transversal counts $(16,72,96,24)$, total tests 4448, and True.

```wolfram
cases = Rest[Subsets[Tuples[Range[4],2]]];
match[s_] := And @@ (DuplicateFreeQ /@ Transpose[s]);
tests = Select[cases, match];
ok[s_] := And @@ Table[And @@ Table[
 (Length[DeleteCases[f,x]]<2) ===
 (!AnyTrue[Subsets[DeleteCases[f,x],{2}], match[Join[{x},#]]&]),
 {f,Subsets[s]}], {x,s}];
{Table[Count[Length/@tests,k],{k,1,4}],
 Total[Length[#]*2^Length[#]& /@ tests], And@@(ok /@ tests)}
```

