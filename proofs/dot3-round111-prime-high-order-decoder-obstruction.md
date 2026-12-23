# Round 111 — Prime fixed-P15-free high-order metric decoders, with exact hard-owner failure

**PARTIAL / Narrow-role width OPEN.** R110 separated affine exterior decoders from nonlinear Lipschitz decoders via four parity roles. A bounded-order replacement is not sufficient either. We construct a family for ONE FIXED forbidden graph P15, with PRIME physical hosts, stable old prices exactly log-optimal at the displayed original prior, arbitrarily small original atoms, a prescribed legal matching with native mass tending to zero, and perfect metric-decoder fit for all actual stable packets. Yet every polynomial on actual exterior label indicators of degree up to floor(k/10) has average and uniform interval error at least 1/20. We explicitly audit the precise original hard score/singleton failure; this is not a counterexample to the full optimizer or EH.

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 6584bd6c7b1419b348e0d4729dc3178ec4f37f83, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other three unchanged since R110. Use actual R109 metric interval criterion and R110 decoder/curvature distinction. No six-worker or Lean launch.

## 1. Two high-order indistinguishable and separated actual code stocks

Take even k sufficiently large, r=floor(k/10), and let C be a binary linear code of dimension k/2 in F_2^k such that C dual has no nonzero vector of Hamming weight <=r. Such a C exists: the number of binary vectors of weight <=r is at most 2^{k H_2(0.1)}<2^{k/2}, since H_2(0.1)<0.5. For a uniform k/2-dimensional subspace, a fixed nonzero vector belongs to it with probability (2^{k/2}-1)/(2^k-1)<2^{-k/2}; hence a random dual subspace has expected number of nonzero vectors of weight <=r below 1. Choose one with zero and take its orthogonal complement C. Separately, the union of Hamming balls of radius r about C has cardinality at most 2^{k/2+kH_2(0.1)}<2^k. Choose a outside this union. Thus
    d_Ham(c,c') >= r+1 > k/10 for all c in C, c' in a+C.     (111.1)
Uniform choices in C and a+C have EXACTLY identical uniform projections on every <=r coordinate subset: failure of full projection for a linear code would give a nonzero dual check supported on those coordinates. A coset only translates the uniform projection. This is a finite elementary coding construction; no asymptotic coding assumption or changing forbidden H.

## 2. PRIME actual graph, fixed H=P15 and prescribed legal matching

Let N>=2 be an independent integer scale and M=N |C|. The actual vertex labels are:

* Exterior: k physical coordinate cliques O_j, j=1,...,k, each of size 2N. Its two bit groups O_{j,0}, O_{j,1} each have N labels indexed by i=1,...,N. Distinct coordinate cliques are anticomplete.
* Bank X: labels x_{c,i}, c in C, i in [N].
* Bank Y: labels y_{c,i}, c in C, i in [N], assigned binary word a+c. Both X,Y are actual cliques.
* Cross bank edges: EXACTLY the perfect matching x_{c,i} y_{c,i} for all c,i. Required sign e=1; this is the specified physical cut.
* A bank label of binary word t and copy index i is nonadjacent to precisely the exterior labels in O_{j,t_j} of copy index different from i, for each j. It is adjacent to all other exterior labels.

The last copy-index guard deliberately breaks the large twin modules in the earlier code model. It only restricts compatible exterior choices, does not create new compatible labels.

**Lemma 111.1 (fixed-H and prime).** Every such graph is P15-free; for these k,N it is prime (no proper module with >=2 labels).

Proof of P15 exclusion. Any true induced path has at most two labels from X and at most two from Y: three in a clique would contain a chord. Remove those at most four bank positions; at most five contiguous exterior runs remain. Each lies in a single exterior clique, so an induced run has at most two labels. Thus the path has <=4+5*2=14 vertices. The forbidden induced graph P15 is fixed independently of k,N.

Proof of primeness. Suppose a module U contains x in X and y in Y. Each outside X label would be adjacent to x but to at most its unique Y partner; hence all X except possibly the partner of y belong to U. Similarly all Y except possibly the partner of x. Since M>=4, U then contains at least two labels of each bank, so any outside bank label has a mixed profile to U. Consequently all bank labels belong to U. Every exterior label has both a neighbor and a nonneighbor in the banks (uniform one-bit projection, N>=2 and copy guard). Thus all exterior belongs to U as well, so U=V.

If U contains a bank label x and exterior label z, every nonneighbor of z in x's bank must belong to U (a distinct one would distinguish x from z). There are (|C|/2)(N-1)>=2 such labels, using uniform one-bit projection. Thus U contains two distinct same-bank labels. Their distinct partners in the other bank distinguish them unless the partners also belong to U. Hence it meets both banks and the preceding proof applies. This also handles a module containing two same-bank labels initially.

It remains U contained entirely in exterior. If it meets two distinct coordinate cliques, any other label in a met clique distinguishes between these cliques, forcing the entire met clique into U. A bank label has mixed adjacency to that full clique, contradiction. If U lies in one coordinate clique and contains two labels of the same bit but different copy index, choose a bank word with that bit and copy index equal to the first label, distinguishing them by the copy guard. If the two bits differ, choose a bank word of the first bit and a different copy index from the first label, distinguishing them. All required bank words exist by uniform one-coordinate projections. Thus no exterior-only proper module of size>=2. QED.

## 3. Exact old prices, native coldness, and nonlinear fit on every actual packet

Set OLD stable prices
    b=1/20 at every bank label, and v0=(1-b)/k=19/(20k) at each exterior label.
In this section write w for this vector (v0 is a scalar, not the clique-price vector). True stable sets have old w-budget<=1. More strongly even the nominal edit allowing ANY cross X-Y edge conflict is feasible at the SAME old w:
a nominal stable set uses at most one label from each of X,Y and each coordinate clique. If it uses at most one bank label, old weight <=b+k v0=1. If it uses both bank labels, their words differ in >=r+1 coordinates by (111.1), so at most k-r-1 exterior cliques have any common compatible label. Its old weight <=2b+(k-r-1)v0<=1, since (r+1)v0>(1-b)/10>b. Copy guards only further reduce eligible labels. This argument concerns actual old label sets; nominal feasibility is used only to certify the absence of profitable packet exchange, not as a new score comparison.

Define the ACTUAL probability law lambda by choosing a bank label uniformly among all 2M real bank labels, of word t and copy i, independently choosing one physical label of O_{j,t_j} uniformly from the N-1 copies different from i at each coordinate j. Each such packet is an actual stable set of old weight exactly b+k v0=1. Its old weighted label incidences are
    m_z=b/(2M)   at bank labels,
    m_z=v0/(2N)  at exterior labels.
These sum to one; each is positive. For exterior uniformity, the one-bit projection and the copy index are uniform; the chosen different copy is also uniformly marginal. Thus w is the EXACT fixed-prior old stable log-optimum: any feasible trial w' satisfies E_m(w'/w)=E_lambda w'(I)<=1, so Jensen gives E_m log(w'/w)<=0. Max atom tends to zero as N grows (and k may also grow).

With actual uniform bank probabilities sigma,tau on their M labels, unit-native optimum on the required-sign cut is exactly
    n=1/(b M)
for M>=1/b: M matching arcs, each native cap 1/(b M^2), and unary 1/M is respected. There is a genuine weak pair law of mass one, the uniform matching. Hence coldness and the old-price incidence assertions are literal, not a count of nonphysical codes.

For every actual stable packet I define C_I,D_I,d_I exactly as R109. Old nominal feasibility proved above implies psi_IJ=D_I-D_J-d_I-d_J-dist_w(C_I,C_J)<=0 for EVERY ordered pair of actual packets: the literal recombined set from R109 is nominal-feasible at old weight <=1. By the exact metric interval criterion of R109 (apply finite widening feasibility to the FULL packet list, all weights positive if using a LP law), there is a genuine 1-Lipschitz function f on physical exterior packets with
    |D_I-f(C_I)|<=d_I
for EVERY actual stable packet, not just lambda's saturated support. This fit is exact. On the lambda-law stable packets with exactly one bank label, d_I=0 and D_I=+b when X is chosen, -b when Y is chosen; every exact decoder on these physical exteriors must realize these values.

## 4. Every bounded-order actual exterior polynomial fails, even with arbitrary coefficients

Let P be ANY real polynomial of total degree <=r in the actual exterior membership indicators 1_{z in C_I}. Weighted indicators w_z 1_{z in C_I} make no difference to degree. There is no coefficient-bound or linearity restriction. Under lambda conditional on the chosen bank being X or Y, the two expectations of P are EXACTLY equal.

Proof for each monomial: if it selects two distinct labels from the same exterior coordinate clique it vanishes in both branches. Repeated powers of a Boolean indicator reduce to itself. Otherwise it tests at most r coordinate bits, the specified copy labels and nothing else. The bit projection is uniform and identical in the two cosets by section 1. The bank copy i is uniform independent of the word in both branches. Conditional on it, the actual chosen exterior copies are independent uniform among those differing from i; hence their joint expectation for that physical copy word is also identical in both branches. By linearity this proves equality for every degree<=r polynomial, including the constant. In particular these are equal projections over ACTUAL distinct exterior labels, not just code bits. QED.

Since true D=+b or -b on the two equally weighted saturated branches and d_I=0,
    E_lambda [|D_I-P(C_I)|-d_I]_+ = E_lambda |D_I-P(C_I)| >= b=1/20.
Indeed test the difference by the parity-sector sign (+1 on X, -1 on Y): E sign*P=0 and E sign*D=b. Uniform excess error on the FULL actual packet family is also at least b, and the same lower bound holds on any near-saturated family containing these actual stable packets. Even strict separation of the two branches by the sign of a degree<=r polynomial is impossible by their equal polynomial means. Thus arbitrary bounded-order exterior moment reductions (or degree allowed to grow linearly as r) cannot characterize the required metric interval fit from mere fixed-H freeness and fixed-prior old rank optimality.

This is stronger than R110's linear parity fixture: here H is ONE fixed P15 independent of k, the hosts are prime, and the nonlinear order lower bound tends to infinity at constant absolute error. It rules out proposed reductions to bounded degree depending only on the fixed forbidden graph under those weakened hypotheses. The original FULL optimizer is NOT asserted, as audited next.

## 5. Exact quantitative failure of the original hard owner

The construction is not an EH counterexample: its coordinate and bank cliques alone yield large homogeneous sets. It also fails the full original rank-score/floor assumptions, even though its old stable price is exactly optimal for m and the graph is prime.

Let clique price v be ANY positive old feasible vector (in particular its fixed-prior log-optimum). Each bank is a real clique of size M, so at least one x in a bank has v_x<=1/M. Hence w_x v_x<=b/M while m_x=b/(2M). This violates the hard singleton floor K m_x^s for M large in the s->0 regime and bounded p, explicitly as M^{1-s}> b^{1-s} 2^s/K. The chosen sparse radius of this graph satisfies y>=b/4 for M>=2: max actual degree mass is >=b/2-b/(2M) from a bank clique, and max actual nondegree mass is >=(1-b)(1-1/k) from exterior vertices in distinct coordinate cliques. Both are >=b/4, so p<=4/b. For xi<=1 the original K=e^-xi p^-xi is therefore bounded below by a positive constant.

A stronger score audit: since every coordinate clique has mass v0 spread uniformly across 2N labels and each bank has mass b/2 uniformly across M, Jensen and true clique budget yield
    E_m log v <= -(1-b)log(2N)-b log M.
The true old stable log optimum is the displayed w. Therefore E_m log(w v)<=-H(m)+b log 2, by the explicit old atoms in section 3. Consequently the full objective with these exact fixed-prior optimized weights satisfies
    s H(m)+E_m log(wv)-xi log y
       <= -(1-s)H(m)+b log 2+xi log(4/b)<0
eventually as N or k grows, for s bounded away from 1, xi<=1. It fails the positive eta required of a hard owner. A new proof MUST use those quantitative full-original constraints or additional structure that actually follows from them. Prime fixed-H freeness, arbitrarily tiny atoms, exact stable price optimization and high-order projection equality by themselves are insufficient.

## 6. Audit and first remaining implication

Independent finite deterministic JS checks: binary linear-code/coset projection tests at k=12,16,20,24 with r=1,1,2,2 and actual coset distances 2,3,3,3 respectively; 542 complete small-degree projection comparisons and 4,000 sampled cross-code nominal-weight checks. Separate physical module-closure tests for coordinate-balanced example codes at k=4,6,8, N=2, verified every pair's distinguisher closure is the full vertex set (496, 1,540, 4,560 pair closures). The analytic primeness and LP/decoder proof above is uniform for all codes satisfying the stated conditions. Finite tests are not full optimizer verification or Lean certification.

New exact obstruction: moving from affine to any finite-degree decoder forestalled only by fixed H will not close R109. A proof must either rule out high-order exterior synchronization by actual old score/floor comparisons (the simple fixed-H/prime hypothesis cannot do so), or bypass the regression through a genuine native pair construction on the SAME fixed banks. The full atom-power cap and narrow-role width are still OPEN. General EH OPEN. No claim of an actual counterexample to the conjecture.
