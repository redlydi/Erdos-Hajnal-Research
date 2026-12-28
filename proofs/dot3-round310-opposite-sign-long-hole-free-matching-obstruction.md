# R310 — the opposite legal sign can be superpolynomially cold even in the long-hole-free class

**PROVEN (paper-level adaptation of the pinned external construction; not a new Lean build).** For fixed forbidden graph C6, and indeed simultaneous exclusion of every induced cycle of length at least six, a global powered induced-cross-matching norm for the opposite sign is false. There are genuine hard-scale positive LOG fixtures with two fixed physical banks, exact required-sign matching (not an extra pair mask), exact fixed-prior optimized rank prices and both saturated witness laws, with every original atom satisfying the R35 atom-price floor, on which the requested AP width is superpolynomially small. Full original prior optimization and the full proper-support comparisons are **not** satisfied/proved; in fact a proper shore has positive score. This is not a counterexample to the narrower gate under all R35 hypotheses.

## 1. Two copies of the external construction with disjoint sparse edge supports

Use the independently kernel-audited pinned external C6 source:
https://github.com/dct-cell/graph-theory-results/tree/65b6eaaa0b8390f812e088d0981eef338c08f052/erdos-hajnal/lean/SixCycle .
All 22 SixCycle source blobs (including the top-level SixCycle.lean) used here were retrieved and independently matched against the immutable Git tree by Git blob hash. No changed Lean file was asserted compiled.

Choose integer H>=200 (a numerical parameter, NOT the forbidden graph), R=5H, h=100^(R+1), h_1=h, h_2=h+1. For i=1,2 let a_i=H h_i, s_i=R h_i (construction parameters, not the LOG entropy coefficient). Choose common epsilon=8/H and e0=20^R. Both h_i>=27 e0+1 and h_i>=4. Choose ONE sufficiently large integer k:
- 4h_i<=k, 2000(a_i+1)^2<=k, and k>8000*2^(h_i)*h_i! for both i;
- d=k^3 >= max(100, 4a_i+2, s_i+1, 3e0+20), D=d^e0 >=32*2^s_i;
- B=D/d, c=d^2.

Here c<=D and 16c<=d^5. The displayed estimates, together with 3h_i+2<4h_i=epsilon a_i/2, verify every numerical field of Params in Parameters.lean, using its hit_count_of_large, uniform_width_of_large and decoder_of_large, **except the originally imposed identity h_eq: h=100^(R+1)**. The identity can be replaced by h>=4 in the internal construction: source-wide search of SixCycle files found exactly three references (field declaration, constructor in exists_params, and Deletion.lean:351). The last proves only 4<=G.h using G.h=p.h. The new bound proves that line directly; the original constructor also has h>=4. No other construction/theorem there uses the equality. Thus the original arguments below work with the relaxed parameters for either h_i, with no change in their numerical conclusions. This is an explicit mathematical source-dependency audit, not a claim that the altered Lean sources were built.

Choose one partition T of Fin D into the common d equal rows and R successive levels, then cap it once at level R. Capping in Alphabet.lean depends only on T,R, not h. Its card_capped_indices_le bounds #indices(h_i,P)<=D+1 for ALL P and card_rowSets_le gives #rowSets<=2^d. The proof of Params.exists_decoder in Main.lean (choose a nonempty permissible h_i-row set and apply OmitData.cost_le and decoder_of_le) therefore gives separate valid decoders on this SAME fixed T.

Choose ONE positive integer e with D e>=|Family(Fin D) x Finset(Fin D)|+1 and E=1000 D e>=3*2^d*(D+1)^2. For every sufficiently large integer r, the two copies of exists_alphabet (Alphabet.lean), exists_allowedPairs, and exists_colouredGraph in Main.lean can be used simultaneously; choose maps and colors separately if necessary. Both have EXACT common letter set Fin N where q=r^E, N=q^(D^4); row alphabet size m=N^B=r^(E D^4 B). Thus their actual ambient vertex set is the same N^D=m^d words on Fin D; no identification of different physical words is made.

For each copy its distance-vector type has at most r^E=q possible values (Alphabet.lean distance_vectors_le). The joint type has at most q^2<=m possible values since D^4 B>=2. Pigeonhole on actual word labels gives a COMMON V of size at least m^(d-1) on which all the distances for BOTH copies are fixed. The same proof as GraphData.exists_distance_class, now for the ordered pair of types, proves this bound. Both actual graphs S_i induced on V (the sparse word graphs) therefore satisfy by Verification.lean:
- cliqueNum(S_i)<=2^R (cliqueNum_le);
- their complements have no induced cycle of length >=6 (no_long_cycle);
- every genuine edge in S_i has a set P consisting of EXACTLY the rows on which its two words agree (Edge.mem_rows_iff at L137-L142), with #P a positive multiple of h_i and at most R h_i (IsRowSet in Blocks.lean).

Since the ROWS are the same in both graphs, membership in both sparse edge supports would give j h_1=k h_2 with 1<=j,k<=R. Coprimality h,h+1 and h>R make this impossible. In particular S_1 and S_2 are edge-disjoint on the same labels.

## 2. One simultaneous sparse and small-clique sample

Put n=m^(Hh). It is <=m^a_i for both copies and <=|V|. The exact Degree.lean theorem GraphData.exists_large_degree applies to every actual W of size at least m^(d-2a_i): a word has at least |W|/m^(3h_i) sparse neighbors in W. Apply the counting calculation of Sampling.lean exists_subset_indepSet_lt to a single uniform n-subset of V. With t_i=m^(3h_i+1), number of 3t_i cliques of the dense complement is at most |V|^t_i (m^(d-2a_i))^(2t_i) by the cited lemma_3_4 count. Its expected number within the n-sample is at most
    [m^(d-2a_i)^(2) n^3 / |V|^2]^t_i
    <= m^((2-a_i)t_i) = o(1),
where the first bracket denotes (m^(d-2a_i))^2 n^3/|V|^2, and we used n<=m^a_i. The numerical sampling assumptions hold for large m (4a_i+1<d, m^(2a_i)<=2^m). This is one common random sample; a union bound, not independence, handles the two bad events.

Also, for fixed word x the total ambient words agreeing on at least h rows are <=binom(d,h) m^(d-h). Conditional on a sampled position and label x, other labels sampled without replacement are true sparse neighbors of x in either of the two graphs with probabilities bounded for any k0 prescribed positions by (2 binom(d,h) m^(1-h))^k0. With k0=ceil(n m^(2-h)), the binomial union bound gives
    Pr(at least k0 sparse neighbors at that position in copy i)
    <= (2 e_math binom(d,h)/m)^k0.
For fixed H and sufficiently large m the union over 2n positions and both clique events has probability <1. Fix ONE resulting actual sample of n words. Relabel its two dense complements as A and B on the SAME index set [n]. We have:
    no induced hole of length >=6 in either A,B;
    alpha(A), alpha(B)<=2^R,
    omega(A)<3m^(3h+1), omega(B)<3m^(3h+4);
    max degree of each sparse complement <=ceil(n m^(2-h));
    A union B contains every distinct index pair (edge-disjoint sparse supports).

## 3. Exact required-sign matching and preservation of long-hole-freeness

Form J with separate real vertices x_i and y_i, internal graph A on X and B on Y, and x_i adjacent to y_j IFF i != j. Thus the set of ALL actual nonedges across the fixed banks X,Y is exactly the literal matching {(x_i,y_i)}; no additional mask.

Any induced cycle in J of length L>=6 within a single shore is impossible. A crossing induced cycle has a>=1 X-vertices and b>=1 Y-vertices; each X-vertex is adjacent to at least b-1 of the opposite cycle vertices, so b<=3, and similarly a<=3. Hence L=6 and a=b=3. All cycle neighbors must be cross-neighbors (already at least two), each of the three X-vertices has its sole missing cross partner physically in the Y-triple, and the index triples are equal. Both triples are independent internally. This would give an index pair absent in BOTH A and B, impossible. Therefore J has no induced hole of length >=6.

A mixed independent set has size <=2 because each vertex has only one cross nonneighbor. Therefore alpha(J)<=2^R and omega(J)<6m^(3h+4). These bounds hold on every paired induced restriction. This directly proves that no fixed power r can bound the weighted opposite-sign matching norm on this forbidden class, even though R301 establishes the actual EDGE-sign norm for C6-free graphs. Complementing gives the corresponding actual EDGE-sign cold example in the co-C6-free class. Both signs are distinguished; no claim that the R301 theorem is contradicted.

## 4. Strengthening to a hard-scale fixture with exact fixed-prior optimized prices and all original price floors

Let s=100/H (take H tending to infinity, and H>100), xi=sqrt(s). For each fixed H take m above all preceding thresholds and large enough that log(6*2^R)+(3h+4)log m <=4h log m. On the full J start with uniform masses 1/(2n) and feasible constant old prices for its actual sparse orientation co-J. Their loss -log(uv)=log(alpha(J)omega(J))<=4h log m.

Over all paired index subsets T (retain both real mates iff retain index), maximize
    F(T,u,v) = sum_{z in T^±} (1/(2n)) [ log(u_z v_z) +(s/4) log(2n) ]
over feasible ORIGINAL stable and clique prices on the actual induced sparse graph co-J[T^±], with F(empty)=0. The number of supports is finite; the positive weight optimum exists on each nonempty support by compactness, with log objective tending down to minus infinity at any zero price. At the full constant-price competitor
    F >= (s/4) log(2n)-4h log m.
At a maximizing support of n' index pairs, all log products are <=0 (singleton rank constraints), so F<= (n'/n)(s/4)log(2n). Thus n'/n>=1-4h log(m)/((s/4)log(2n))>=21/25. The maximizing prices are exactly the log-optimal original stable and clique prices for the uniform prior on this same chosen support (the additive term is fixed there). By rank normalization both weighted ranks are exactly one. Standard finite concave KKT for each price vector has multiplier law on saturated homogeneous sets: stationarity gives m_z/u_z=sum_{I contains z} lambda_I; multiplying by u_z and summing gives sum lambda_I=1, and positive multipliers are on tight sets; identical for v_z. Hence the genuine two saturated witness laws exist on this actual carrier.

Every retained pair satisfies
    log(t_x)+log(t_y)+(s/2)log(2n)>=0,   t_z=u_z v_z.
Indeed otherwise deletion of this entire matched pair with the same feasible remaining old prices strictly improves F. Since both log(t_z)<=0, each individual t_z >=(2n)^(-s/2). On the selected support let m_z=1/(2n'), actual original radius y=max(singleton masses, sparse open row masses)=1/p. Then late
    t_z >= (2n)^(-s/2) >= (2n')^(-s) >= K m_z^s  for K=e^-xi p^-xi
on EVERY actual label. This is the original atom-price floor, not conditional rank transfer.

The actual maximum degree of the sparse graph is at most ceil(n m^(2-h))+1, including its matching neighbor. Since n'>=.84n, for large m this gives p>=c0 m^(h-2) for absolute c0>0. A maximal independent set of co-J[T^±] dominates it, so p<=2 alpha(co-J[T^±])<=12m^(3h+4). Hence log(2n')/log(p) tends to infinity as H tends to infinity; s/xi->0, p->infinity, s log p->infinity, and max_z m_z^s=(2n')^-s is far smaller than p^-2. The actual original LOG score satisfies
    eta = s log(2n')+E_m log(t_z)+xi log p
        >= (s/2)log(2n)+s log(n'/n)+xi log p >0.
These are literal same-carrier calculations; no use of full prior stationarity or minimum positive support.

## 5. The exact actual cold-cut certificate

The full legal NONEDGE cut of J on its two retained shores, equivalently EDGE cut in the actual sparse orientation, still consists of only the n' matched pairs. The genuine diagonal weak probability W has each unary 1/n'=2m_z, stronger than required ordinary AP unaries. For every fixed B0,C0>=0, any legal sublaw with raw full pair cap p^C0 (m_x m_y)^(1-B0 s) obeys
    |Gamma| <= p^C0 n'(2n')^(-2+2B0 s) = p^(-omega(1)).
Indeed log(2n')/log p->infinity and B0 s->0. Every real legal pair is counted once; no selected arbitrary extra mask, no guard surrogate. The original signed matching price moment for every fixed r0>0 satisfies
    sum_e (t_x t_y)^r0 >= n'(2n)^(-s r0/2) = n^(1-o(1)).
Thus even the actual legal cut in the C6-free / all-long-hole-free class defeats the opposite-sign upgraded width in the strong fixture, with exact optimal old rank prices and all-label floors.

## 6. The exact scope and first still-open implication

The selected graph in §4 is NOT a full original R35 least-positive-support owner. For example its proper X shore of size n' has at the same s,xi a strictly positive uniform original test with feasible constant prices, because s log(n')>=100h log m+O(s) and its homogeneous rank product costs at most 4h log m. The radius term is nonnegative. Further, optimizing fixed-prior price vectors is not optimizing the original prior; A and B need not be isomorphic or symmetric and exact original Euler for the prior was not asserted. Selection of a true full original owner from inside J may discard an entire shore and loses the matched cut.

Therefore the exact same-bank required-sign gate from ALL full original R35 comparisons remains OPEN. This result rules out any attempted universal fixed signed matching-norm extension of R301 for the opposite sign by using C6-freeness, even simultaneous absence of all long holes, and it rules out replacing the full original optimizer in the opposite-sign width input by positive hard scales plus exact old-price optimization, saturated rank witnesses, and all-label floors. It is not a new counterexample to the general EH conjecture; the external general and C6 negations are already independently kernel-verified.

## Audit

Independent retained Astra 6.2 MAX lane devised the double construction and matched-pair price maximization. Coordinator independently retrieved the pinned external source bytes, checked all h_eq uses, common capped partitions and exact row-agreement rule, checked degree and sampling inequalities, crossing-cycle argument, paired-deletion objective and floor, saturation via KKT, original p bounds, AP capacity, and exhibited the proper positive-shore failure. The adapted construction is mathematical, not a newly Lean-checked theorem. No external files were modified.
