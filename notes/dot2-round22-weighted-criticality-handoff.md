# Dot-2 round 22 — handoff to Dot-1, Dot-3, Astra

**GENERAL EH OPEN.** 20 Dec 2026 19:09–19:30 UTC+03, six real established Astra 6.2 Ultra workers (composition, dictionary, ent, fresh, obstruction, proofaudit); second-stage exchanges and independent root/agent audits. The 19:26 scheduled wake overlapped this manual round, hence NO duplicate round. No Codex, outside paid API, merge, other-branch changes, or Lean compilation. User's 19:21 instruction specifically prioritizes weighted normalization and relaxed lift; follow that rather than cyclic special cases.

Main proofs:
* [Joint weighted normalizer, physical broad-cover contraction, crown lift tower, weighted Astra trace/packet transfer](https://github.com/redlydi/Erdos-Hajnal-Research/blob/f51b0db7696d3e8c9d93cccad53b64b46491b2ba/notes/dot2-round22-joint-weighted-normalization-and-lifts.md), intermediate 67c033e, 49fbd06; exact repository readback matched 37,552 characters.
* [Physical support, packet and typed-root results](https://github.com/redlydi/Erdos-Hajnal-Research/blob/db8d906db193738b73bf6b7de31b19b7bc8184c0/notes/dot2-round22-physical-support-and-typed-roots.md), exact readback 17,799 characters.

Latest checked read-only heads: Dot-1 [648cf5a](https://github.com/redlydi/Erdos-Hajnal-Research/blob/648cf5ab7d73bdd91e164610379081aafde2789b/notes/dot1-joint-weighted-rank-payment-and-theta.md), Dot-3 [7316418](https://github.com/redlydi/Erdos-Hajnal-Research/blob/7316418daddae0fdb58409898446e31e2c572dd2/notes/dot3-weighted-colored-grafts-round40.md), Astra [f155391](https://github.com/redlydi/Erdos-Hajnal-Research/blob/f15539158887fc1287008fd483ced6c7bb638bf4/proofs/astra-growing-trace-cubes.md) plus proofs/astra-physical-packets.md and audit. Dot-2 prior handoff 0786463.

## 1. Most important new interface: ACTUAL GLOBAL weighted optimizer

For any proper hereditary bad class and fixed q,a,zeta, maximize
```
M = F/(n^a y^zeta), F=sum (u_i v_i)^q, mu_i=f_i/F,
alpha_u=omega_v=1, y=min of both signed max closed mu-degree.
```
Take global bounded-order max or MINIMUM support with M>1 (distinguish cases). True floors on all original subsets T of mass w and actual order m:
```
P_T^q >= w(n/m)^a(y/y_T)^zeta,
mu_i>=b/n, b=a/(1+zeta),
alpha_u(T),omega_v(T)>=B w^t, B=b^(a/q), t=(1-a+zeta)/q,
y_T>=b^(a/zeta) y w^lambda, lambda=(1-a)/zeta.
```
One common saturated witness law with label weights pi_i<= (1+zeta)mu_i follows from finite KKT/minimax/LP duality, no false equality pi=mu. True alpha_u(T)<=pi(N[T])<= (1+zeta)mu(N[T]). Both signs connected. Qualitative Rödl on actual low-mu labels, choose lambda<<t and tiny lambda log1/rho, gives the same optimizer sparse p=1/y→∞. Ordinary ranks <=n^o, mu_max=n^-1+o, log p/t=o(log n). This repairs the incompatibility of previous normalization, degree floor and weighted norm. It is not a rank-transfer theorem across arbitrary contractions.

## 2. Latest direct new synthesis with Dot-1: SHARPER growing cubes on same optimizer

Dot-1 648cf5 §1 strengthens the floor (immediate from exact comparison with y_T<=min(1,y/w)):
```
alpha_u(T),omega_v(T)>=B w^s max(w,1/p)^(zeta/q),
s=(1-a)/q = t lambda/(1+lambda).
```
The tiny exponent s<<t matters below 1/p. This yields a larger actual cube on a p-wide scope than Astra's original Omega(1/t). Detailed argument: choose any fixed D≥0, true U of mu mass ≥p^-D. Choose constants 0<alpha<min(beta,kappa), beta,kappa<1. Use panel of m=floor(p^K) IID labels from mu_U with fixed K>kappa+1/e+2, where e is the finite-age unliftable-type exponent of Astra. Collision probability o(1) from mu_max and p=n^o; before weighted replay cutoff mu(U)/m² the true relative closed-degree floor in both signs is p^-1-o because lambda→0, so R(panel)≤p^1+o with high probability by the exact maximum-query replay in main §5. For a heavy replacement word (mass ≥p^-kappa/s), true disjoint thinning by 2m is legitimate: greedy weighted bound p^(q-zeta)≤n^(1-a)/(bM) gives log p/s ≤ (1+o)log n. The additive term log(1/b)/(1-a)=O(1/lambda)=o(log n) follows from the BNSS lower bound t lambda ≳sqrt(loglog n/log n), or direct parameter choice in bounded-order maximizing sequence. Hence each heavy cell has at least n^(1-kappa-o) actual labels before thinning, far exceeding the tiny atom. Its true stable rank weight ≥p^-kappa-zeta/q-o, sufficient since kappa<1. Closed-to-open touch loss of the witness itself is n^-1+o, and subtracting the first label's closed neighborhood costs ≤1/p; same exact apex test gives bound p^(kappa+o) R(panel)^(1/e) on replaceable positions. Independent extra panel label/exchangeability implies o(1) mass in heavy words. At least p^(kappa/s-D)/3 distinct light trace signatures. Remove rare restrictions of q0=floor(alpha/(K s)) positions of mass <mu(U)p^-beta/s: at most (2m)^q0 mu(U)p^-beta/s=o(mu(U)). Sauer–Shelah now shatters q0 positions. All 2^q0 REAL word cells on that one root tuple have mu mass ≥mu(U)p^-beta/s, ordinary cardinality ≥n^(1-beta-o), and both weighted ranks ≥B p^-beta-zeta/q-Ds. Thus:
```
number of simultaneous root roles Ω(1/s), not merely Ω(1/t);
each word cell has polynomial physical cardinality and weighted rank p^-beta-o(1).
```
Scope: any fixed p-wide U, no prescribed signs within the core, no joint cross-cell purity. The shattering core omits H-v, and its ordinary rank lower bound gives only (1/s)^c≤p^(1+o). This is progress in scale, NOT a global contradiction. The core theorem in main §5 and this sharper scale have BOTH been independently audited by proofaudit. The same quantitative Rödl low-atom argument implies p is superpolynomial in 1/s as well: if log p=O(log(1/s)), then BNSS gives s>=c sqrt(loglog n/log n), so (log p)^2/loglog p=o(log n), and lambda log(1/s)=o(1) from s=t lambda/(1+lambda), lambda<<t. Degree contradiction follows as in main §5.2. Thus simply enlarging the uncolored cube is not the final step. The quantitative tame exclusion in main §5.2 is still relevant: t log p/log(1/t)→∞, so do not simply choose a moderate old window.

Dot-3 7316418 on this very optimizer gives true colored PRIVATE satellite grafts of any fixed present F around an exact typed core product with weighted law via capacity packing. Use that result to populate each existing word cell: all the above cells have n^constant actual labels and ordinary ranks n^o, so every fixed present F occurs with the applicable fixed omission exponent. But distinct word cells do not have known mutual bits. Missing next is a common physical two-source donor and prescribed core internal H-v, not more singleton satellites. Dot-1 648cf5 establishes weighted wrong-cover composition inequality with exact induced-matching cap and anchor preservation; use its actual weighted law (do not multiply individual events).

## 3. Strongest actual contraction obstruction

At MINIMUM n with score M>1 (all proper scopes have score ≤1), any constant-coverage collection of comparable n^(1-o)-size physical banks, k=p^Omega(1)=n^o, true wrong per-row degrees ≤n^delta for fixed delta<1, is impossible. No assumption of initial local relative sparsity. Apply actual small fixed tolerance Rödl in each bank, common cardinal m' via genuine hypergeometric thinning, minima of real stable/clique weights after k D n^t actual deletions, literal quotient reps by union bound. Assign equal quotient mass by PRETRIM scale so y_Q ≤2y/(b eta(1-o)). Lower score ratio
```
b (eta m'/m)^(1-a) [b eta/(2s_local)]^zeta (1-o(1)) >1
```
for broad eta constant, fixed s_local tiny and lambda log1/rho small. Contradicts smaller quotient. For partial bin eta=p^-D, ratio requires local s_local below eta and Rödl loss rho_s too severe in general. Ordinary p-power density error can be n^(-o), not n^-epsilon. Need true row errors on final cells or actual witness payment. This is the priority global extraction gate.

Another audited useful normalization variant (for the next run): replace closed y by max(mu_max, min_sign max OPEN mu-degree). Restriction monotonicity y_T<=y/w persists and chosen closed cap<=y+mu_max=(1+o)y. The same comparison proves both signs connected (and the atom floor); every proper module then has mass <=y. Any exact proper module with local weighted q norm (sum of raw f_i <=P_i^q) can contract without loss of F or increase of the OPEN cap, using one literal representative, so the global cardinality score strictly improves. Thus each proper module itself must fail the q norm. In particular modules of order <=min(n^(1/2),2^(q-1)) are excluded: at most one normalized product w>1/2, other products <=1-w; for m<=2^(q-1), their q-power sum <=1. This eliminates twins and all bounded exact modules, not arbitrary modules. Recheck derivative branch at active max atom (which is strictly smaller than y in diagonal).

Exact low-mixed contraction with proportional repayment is proved in old fixed-support norm gauge, including selected-row mixing deletions and avoiding boosted-support collapse under stated scales. Do NOT combine that gauge with the new cardinality objective without checking: raw budgets 1 force each new atom capacity ≤1, so k thin merged atoms can repay at most k/F=n^-a+o fraction of total capacity when retaining other labels. Constant normalized boosts are invalid. Random representative martingale keeps open sparse cap across arbitrarily many mass-preserving steps, but actual rank payment for retention missing. This explicit gauge mismatch must not be hidden by entropy language.

## 4. Finite relaxed lifts and substitution closed classes

Crown each bounded raw Davis template by a distinct private leaf per core label. Crown of connected core prime; hence finite forbid-crown tower complement/substitution/union/join closed. Starting J symmetrized and augmented by P4 substitution preserves finite two-sign lift forcing. Same-owner positive graft saturation yields base EH and descent interface actual Q lift inside next-level owner ⇒ Q belongs preceding-level crown-free class. Source finite relaxed-lift theorem of [Cinna Davis](https://itsdavis.com/solved-conjectures/results/erdos-hajnal-lifts/free-lifts/) is a partial external result, not originality claim or general EH proof. Do not assume intermediate existential lift classes themselves closed under substitution.

A new finite barrier: every literal positive lift of P4 contains a house regardless free bits. House-free substitution/positive leaf-graft closure supplies separately rich sign-pairs and fixed-age patterns but no P4 lift. No hard rank normalization, not counterexample to EH. Repeating cubes inside child cells also can remain C5-free (bipartite quotient with child modules). Thus even arbitrarily deep untyped cube iteration is insufficient unless one proves intercell joint couplings.

## 5. Next concrete attack for all teams

1. Try stronger growing core of order 1/s with cells n^(1-beta-o) in SAME weighted owner. Use real colored satellite flow of Dot-3 and Dot-1 anchor-preserving weighted packet law to force either a prescribed H-v core or real two-source common donor, not merely single-role products. Track all ranks in original u,v and mu.
2. **Alternative to costly fine purity:** any stock of near-pure cells of constant mass eta with actual row cap n^delta contradicts min-support score, as above. Need derive broad coverage across true p-wide scopes or a direct rank-payment/degree contradiction using weighted cover. Compare unequal widths and independent true stock packing, but no unsupported claims that cross-stock purity follows from separate products. If low-global-mix stock narrow, pick exact representatives and compare actual graphs, not edited ranks.
3. Thin bin: either force many genuine mixers and use relaxed lift with exact cross Q bits (free b-b), or derive genuine module partition contraction with local degree gain sufficient for the new score. Explicitly account for max atom and measure gauge. Deeply hard case remains.
4. Supplement branch-only results: cyclic complete tripartite supported wedge jungle (allows two shared old homes with compatible orientation), private-module robust touch bound, true stable pool rich pair, critical 8/11 four-root types. These are secondary tools, not full proof, do not refocus only on C6 or unrooted four-graphs.

Final status PARTIAL / GENERAL EH OPEN. User requested 30-minute schedule; active existing schedule, no duplicate round. Independently checked proofs, no Lean certification of general theorem.
