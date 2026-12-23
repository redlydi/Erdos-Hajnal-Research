# R71 — Co-hit restoration and global cross-laminar compression

PARTIAL, on the full original R35/R36 hard optimizer, same true marker law R and old u,v,mu. The restored R70 proof above is now in dot1-round70-rank-rebate-and-multistock.md. Here the number of sampled markers can be near or above p, even if the number of actual words is enormous. L is a deterministic integer, P=log p, t=s+xi.

## 1. Sparse co-hit repair on the same native flows
Keep exactly the true complement flow Lambda and loads d_j(x) from R70.recover.1. For a good panel, first delete x outside D. For each actual x delete only those complete word cells which share a positive panel marker with x: if xm+ and all z in C_j see m, delete j. This is legal before any pair test. Its expected total lost load is at most
    sum_m mu(N(m)) mu_Sraw(N(m)) <= W chi/p,
where mu_Sraw is the original unnormalized mu restricted to S, and chi=sum_m mu_Sraw(N(m))/W (the literal mean number of positive probes of an original donor on the 2L panel). Indeed d_j(x)<=c_j, so for each m charge the whole donor mass with m-positive bit times the x-positive original row mass; sum once as an upper bound. Every surviving word has bit zero on every x-positive panel marker. Therefore a pair involving such a marker cannot have all three words. For the other pairs both apex guards are correct and we may delete all cells of their least native word-load (as in R70), using J on EXACTLY that pair. The new total expected deletion is
    e <= W mu(D^c)+W chi/p+sum_{i,j}J(A_i,B_j)^(1/3).   (71.1)
The same true occupancy estimate (R70.recover.3) applies. This is strictly stronger than dropping every x which sees any marker. An actual prescribed ab guard is handled by the prepared cross-rectangle or separate measured L² error, not by ignoring it.

Let pi=(c_j/W). Since splitting a single class costs <=log 3 entropy, and full words are literal vectors of 2L bits with mean total positive count chi, subadditivity and concavity give
    H(pi)<=log 3+2L h_2(chi/(2L))
          <=log 3+chi log(e 2L/chi).                    (71.2)
At chi=0 the last summand is zero. In particular S=D with W=1-o(1) has chi<=2L/(pW) for EVERY panel by global sparse rows. Take
    L=floor(p min(t^(-1/2),p^epsilon)), 0<epsilon<1/4.
Then chi/p=O(p^(-1+epsilon)), t H(pi)=O(sqrt(t) log p)=o(log p), and the number of pair tests is a fixed polynomial. Cold original E_R J=p^(-omega(1)) makes the expected pair cost in (71.1) superpoly small. On an anchored narrower S use the actually measured chi,H, not this nearfull upper bound.

## 2. Entropy smoothing, no word-cardinality bound
For any 0<epsilon0,delta0<1, discard cells pi_j<exp(-H(pi)/epsilon0), losing at most epsilon0 relative mass by Markov on surprisal. Also discard e_j>delta0 c_j, losing relative mass <=e/(delta0 W). The remaining occupancy is bounded below by
    ell=(W exp(-H(pi)/epsilon0))^t/128-delta0.
If ell>0 take N=ceil(log(1/epsilon1)/ell) independent actual apices; some N restored whole-cell palettes cover relative mass >=1-epsilon0-e/(delta0 W)-epsilon1. If W>=p^(-B), e/W<=p^(-gamma), tH=o(log p), set epsilon0=sqrt((tH+1)/log p) (or a deterministic asymptotic upper bound), delta0=p^(-gamma/2), epsilon1=p^(-C). Then ell=p^(-o(1)), N=p^o(1), covered relative mass 1-o(1). Thus no need 2^(2L) to be subexponential in log p. The loss epsilon0 is o(1), not automatically a fixed inverse power. The anchor in R70 remains applicable only when the actual S was anchored.

## 3. New exact coarse partition of a literal no-cross palette
Let T be ANY one of the restored physical palettes. For every sampled marker m put T_m=T intersect N(m). Because there is no literal 11,10,01 triple for any A-marker a and B-marker b on T, the two real subsets T_a,T_b are disjoint, or one contains the other. Conversely this cross-laminar property excludes the triple. It does NOT assert laminarity within either single bank.

Order all 2L indexed markers by increasing mu(T_m), with deterministic ties; repeated labels do not affect the argument. Partition T by the FIRST marker seeing a donor label, together with the no-positive-marker class. For a class with first marker a in A:
- Every earlier B marker misses every label in the class, by definition.
- For each later B marker b, cross-laminarity says T_a and T_b disjoint or nested. Since mu(T_b)>=mu(T_a) and all original atoms positive, in the nonempty nested case T_a subseteq T_b (equality if equal width). Thus b either sees EVERY label in the class or misses every one.
So the entire B-panel word is literally constant on this class; the analogous statement holds for a first B marker. The all-zero class has both words constant. There are at most 2L+1 actual classes, regardless of word count or atom depth. Each nonzero class lies in a genuine N(m), and every class keeps the measured one-bank constancy after subtracting previous overlapping palettes.

Consequently the N palettes from §2 give a single disjoint cover by <=N(2L+1) physical coarse cells: assign each vertex to its first covering palette and its first marker within it. Each cell has one named bank with constant full-panel word, and either a literal positive-marker anchor or the zero-word type. In the nearfull regime of §1 this is a polynomial number of real classes (even though the full joint words can be exponentially many). If S anchored before the fresh panel, ALL cells inherit that actual anchor. Discard cells with conditional mass <epsilon2/[N(2L+1)], losing at most epsilon2. For polynomial epsilon2,W and deterministic polynomial upper bound k on class count, surviving widths are polynomial. The R70 simultaneous separator applies directly, with no ultrafine word-cell width assumption, to these actual anchored classes. Its real tester is still not necessarily a prescribed marker.

## 4. Population, same-posterior EXTERNAL test after arbitrary adaptive palette choice
Freeze q0 and S before the fresh panels. If using original anchor pair, condition also on its actual values; the remaining fresh marker slots are independent with the true fibers alpha,beta at q0. Let pi0=mu_S. For two fixed actual donors z,z' define the physical population mismatch
    d_A(z,z')=alpha(N(z) triangle N(z')),
and analogously d_B. For each bank the chance that z,z' have the same fresh word but d_bank>r is <=exp(-L r), by independent actual marker draws, even though no assumption is made about donor adjacencies to each other. Integrating pi0 x pi0 bounds the expected mass of such pairs by exp(-L r). This step precedes all adaptive class selection.

On a good panel choose the real disjoint coarse cells of §3 with one assigned bank per cell, and trim any with pi0 mass <epsilon2/k, k a deterministic bound >=N(2L+1). Draw one actual cell with its original pi0 mass (subprobability before normalization), then TWO labels independently from ITS actual posterior. This pair law on retained cells is <=(k/epsilon2) pi0 x pi0. Each assigned word is constant. Thus the averaged, unnormalized error in the actual assigned-bank external population distance is <=
    r + (2k/epsilon2) exp(-L r).                      (71.3)
The bound holds with an indicator of the good panel event; conditioning on that event divides by its true probability. Normalizing the retained donor mass divides by its measured mass, near one in the stated regime. A good event of probability 1-o(1) and the displayed expectation yield actual choices of panels/cells with the same bounds up to a constant by Markov. For nearfull S=D, L>=p, k<=p^C, epsilon2 polynomial, choose r=C' log(p)/L with C' sufficiently large to get an O(log(p)/L) actual external population mismatch. The low-rate cell code has entropy at most log k=O(log p), and both test donors use the SAME real posterior.

This is not Dot3 R98: the test label in (71.3) is from the named original **external marker bank**, not the internal donor posterior. The rate does not force local old stable/clique saving absent a proved internal tester transfer. Nor does it force relative error small compared with 1/p when t log p is large. It does not show both assigned banks constant on every class.

**Exact remaining issue.** Derive from the original full positive optimizer an eligible actual separator or ordered backward-bit donor on the same paid common chart. The global coarse classes have honest polynomial width and one-bank population profile, and old score pays exterior splitters, but splitters in the other original physical roles are not supplied by an external decoder alone. No general strict-overlap theorem is claimed.
