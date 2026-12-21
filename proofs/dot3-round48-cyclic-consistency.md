# Round 48 — cyclic consistency on physical labels

**PARTIAL.** There is an exact finite cyclic coupling test, a quantitative sufficient information test for overlapping separators, and a constructive cyclic closure for majority-preserved sign systems. None is inferred solely from the current Erdős–Hajnal (EH) normalizer. All constraints in this note are on one set of actual labels. Fixing an abstract code is not fixing an actual vertex.

## 1. Maximum genuinely compatible mass and its two dual forms

Let V be a finite list of roles with actual finite label domains. Let \(\Omega\) be the actual simultaneous relation, including required signs, distinctions, pinned labels, and any other advertised physical tests; a tuple in \(\Omega\) uses one label per role. Bags \(B_i\) have prescribed subprobability laws \(P_i\) on their actual tuples. Define
\[
 b_*=\max\{|\Lambda|:\Lambda\ge0,\ \mathrm{supp}(\Lambda)\subseteq\Omega,\ 
                      \Lambda_{B_i}\le P_i\ \text{for all }i\}.             \tag{1}
\]
Every extra projection cap is simply another nonnegative constraint on its actual projection. Finite LP duality gives
\[
 b_*=\min\left\{\sum_i\langle P_i,c_i\rangle:
 c_i\ge0,\ \sum_i c_i(x_{B_i})\ge1\quad\text{for all real }x\in\Omega\right\}. \tag{2}
\]
These are prices on actual tuples; nothing equates them with feasible old stable or clique prices. The general packing on a measurement cover is known as the noncontextual fraction (cf. [Abramsky–Barbosa–Mansfield](https://arxiv.org/abs/1705.07918)); here the state space and budgets are the original physical graph data.

For probability input laws, \(b_*=1\) is equivalent to exact simultaneous feasibility. If \(b_*>0\), normalizing an optimizer gives total variation at most \(1-b_*\) from **each** \(P_i\); caps inflate by at most \(1/b_*\). Indeed \(P_i=b_*(\Lambda/|\Lambda|)_{B_i}+R_i\) with \(|R_i|=1-b_*\). Conversely if a legal probability \(L\) has errors \(e_i=d_{\rm TV}(L_{B_i},P_i)\), multiply its point masses by
\[
 \min\left(1,\min_i\frac{P_i(x_{B_i})}{L_{B_i}(x_{B_i})}\right)
\]
on its support. Every projection is now dominated by the specified input; \(1-b_*\le\sum_i e_i\) by the union bound on clipping losses. This last assertion is about a law already supported on the actual simultaneous relation. A law supported on merely locally legal tuples is not enough.

### One ring of actual separator states

For a cyclic sequence of actual state domains \(X_1,\ldots,X_\ell\), an edge table \(P_i\) on \(X_i\times X_{i+1}\) and no additional nonlocal tests, copy \(X_1\) to a final layer. For each actual starting state \(a\in X_1\), run a commodity from \(a\) to the **same** \(a\) in the final layer, conserving mass at intermediate states. Each physical transition \(x\to y\) has shared capacity \(\sum_a F_i^a(x,y)\le P_i(x,y)\). Maximizing total commodity mass gives precisely (1): decompose each commodity on its acyclic layers into paths, or sum a legal sublaw along transitions to obtain those flows. This is a linear program in actual pair-table sizes and the number of roots. A circulation that can wrap around repeatedly is not this program: it can return to a different root on the first lap. No nonlocal edge/chord or distinctness constraint may be ignored; retain it in \(\Omega\) or explicitly enlarge the state (possibly exponentially).

There is also a useful exact test when two actual partial laws meet on a fixed physical tuple \(S\). For each \(s\) let \(P_s,Q_s\) be the two finite unnormalized conditional fibers of records (so their masses are the corresponding \(S\)-marginals), and let \(R_s\) be the allowed relation **between the full two side records**, testing all foreign signs or collisions. Exact greatest compatible submass is
\[
 \sum_s\ \min_{A\subseteq\operatorname{supp}P_s}
   \big(P_s(\operatorname{supp}P_s\setminus A)+Q_s(N_{R_s}(A))\big).          \tag{3}
\]
This is finite max-flow min-cut for each physical separator value, with no transfer of measure. When \(R_s\) is complete the summand is \(\min(P_S(s),Q_S(s))\). Truth of all separate pair tests between side *labels* is not a robust subcut test between side *records*.

## 2. A finite-information shared proposal buys a quantitative cyclic bridge

For arbitrary overlapping bags let \(S\) be the actual roles shared between bags, \(S_i=S\cap B_i\), and assume the remaining private lists \(U_i=B_i\setminus S\) are disjoint **as role lists**. Their domains may overlap, in which case actual label collisions still require checking. Let \(\eta\) be one probability on real shared tuples, and \(\lambda_i=(P_i)_{S_i}\) for probability input laws. Suppose under \(\eta\), simultaneously supported separators have probability at least \(\delta>0\), and let
\[
 L=\sum_i\mathbb E_{\eta_{S_i}}\!\left[{\bf1}_{\lambda_i>0}
                       \log^+(\eta_{S_i}/\lambda_i)\right].
\]
Retain \(\eta\) only where all these densities are supported, and then thin by \(\exp(-\sum_i\log^+(\eta_{S_i}/\lambda_i))\). For each i this is at most \(\min(1,\lambda_i/\eta_{S_i})\) pointwise on the actual \(S_i\); the retained \(S_i\) marginal is therefore dominated by \(\lambda_i\). Jensen on the supported event of mass \(a\ge\delta\) bounds total retained mass below by \(a\exp(-L/a)\ge\delta\exp(-L/\delta)\). Now draw the \(U_i\)'s using the real \(P_i(\cdot\mid x_{S_i})\) conditionals, independent **only given the single complete shared tuple**. Each actual bag projection is dominated by \(P_i\). All internal signs and shared identities are true. This remains valid with cyclic separators as well as a tree. To impose additional signs or distinctness, reject using their actual joint failure mass in this constructed law. A sum of actual projected failures is a valid bound; unrelated marginal promises are not.

If all marginal KL divergences are finite, \(\delta=1\) and \(L\le\sum_iD(\eta_{S_i}\Vert\lambda_i)+m/e\) for m bags. The negative part of \(x\log x\) integrated against a probability is at most \(1/e\). Let \(E_*\) be the infimum of this sum over \(\eta\) on shared tuples satisfying any required shared-only tests. For the shared separator problem *without* additional private cross tests,
\[
 \frac{E_*}{m}\ \le\ -\log b_*\ \le\ E_*+m/e.                            \tag{4}
\]
The right bound is this construction; the left follows by taking a normalized legal packing of mass \(b_*>0\) and using \(\eta_{S_i}\le\lambda_i/b_*\). Infinite values have the usual interpretation; \(b_*>0\) yields finite debt. A fixed number of separator debts therefore admits polynomial-width gluing **iff** their joint optimal debt is \(O(\log p)\). In the edge-only ring every role is shared, so the existence of a cheap proposal is a genuine return test, not a way to assume the cycle. A long path's individual transition caps do not bound this debt or (3).

## 3. A constructive width-free sufficient criterion: physical majority and triple consistency

Let \(h\ge3\) and write \(R^0_{ij}\subset D_i\times D_j\) for the actual admissible binary relations, including each edge, each nonedge and each distinctness test. Suppose there are actual maps \(m_i:D_i^3\to D_i\) satisfying the majority identities (\(m_i(a,a,b)=m_i(a,b,a)=m_i(b,a,a)=a\)) which preserve every relation coordinatewise. This is automatic on **two actual states per role**, since the two coordinate-wise majority index sets among three pairs intersect. For actual larger domains it is an additional physical hypothesis, not a property of any arbitrary two-bit summary. Disjoint sign-pure twin fibers allow a type-level application followed by actual within-fiber sampling; no claimed sign follows from unsound types.

For each pair \(ij\) let \(\lambda_{ij}\) be a true canonical probability giving \(R^0_{ij}\) failure at most \(\delta\). For each triple suppose there is **one** true law whose three pair marginals are each within \(\epsilon\) TV of their canonical laws. These need not already be projections of any global law. Set
\[
 A=2h-3,\qquad T=(h-1)(h-2)/2,\qquad
 b_T=A^T\delta+\tfrac32(A^T-1)\epsilon .
\]
If \(b_T<1\), a globally legal physical assignment exists; for **any chosen single pair**, it extends a sublaw of its canonical law of mass at least \(1-b_T\). No loss depends on the bank size.

**Proof.** Iteratively delete from \(R^r_{ij}\) pairs that cannot extend via \(R^r_{ik},R^r_{kj}\) through some third role \(k\), obtaining \(R^{r+1}_{ij}\). For a fixed \(k\) each failure under the actual triple entails failure on one of the other two pairs. Three TV errors give lost \(\lambda_{ij}\)-mass at most \(2b_r+3\epsilon\) for this k, where \(b_r\) bounds every pair mass already lost. Hence \(b_{r+1}\le(2h-3)b_r+3(h-2)\epsilon\). Intersections and relational composition preserve the majority maps (combine three actual intermediate labels), so each \(R^r\) still does.

Claim: a consistent assignment on \(k\ge2\) roles at level \(q+k-1\) extends to a new role at level q. For \(k=2\) the extra pruning step gives the witness. For \(k\ge3\), omit in turn one of three different old roles. By induction at level \(q+1\), the remaining \(k-1\) roles extend with three values at the new role. For old role i, at least two trials retain its actual chosen value. In a trial omitting i, use any other retained old role \(i'\); its pair with the new role was at level \(q+1\), so there is an actual value at i compatible at level q with this trial's new value. Apply majority to the three actual pairs: the i value is the originally assigned value, and the same new majority value works for **every** i simultaneously. This proves the claim. Start with any pair in \(R^T\) and spend \(k-1\) levels when adding a role to k assigned ones, until all h signs have been checked. Choose an actual extension for each retained pair. \(\square\)

Even in this regime **all** canonical pair marginals need not be jointly retainable: on four two-state roles forbid \(11\) on every pair. Every triple can be sampled uniformly on its three one-hot tuples, exactly sharing pair marginals (each unary has mean \(1/3\)). Any global valid law has sum of unary means at most 1 rather than \(4/3\), so at least one unary TV error is \(\ge1/12\). This illustrates the difference between signed existence, a one-pair extension sublaw, and full marginal feasibility. The full old optimizer is not known to force majority preservation or the stated triple tests.


## 4. Dense signed completion with exact old unaries, including cyclic chords

Let \(\alpha,\beta\) be finite real probability measures and R their allowed physical relation. Suppose every row and column has forbidden mass at most \(d\le1/2\). There is an **exact** coupling supported on R with density at most
\[
 K(d)=\frac{4}{(1+\sqrt{1-2d})^2}\le4
\]
against \(\alpha\otimes\beta\). For any actual cut with masses \(s,t\) and \(s+t>1\), available product edge mass is at least \(st-d\min(s,t)\), using both bounds. With \(s\ge t\), the ratio \((s+t-1)/(t(s-d))\) increases with \(t\le s\). Maximization reduces to \(\max_{s\in(1/2,1]} (2s-1)/(s(s-d))=K(d)\), by differentiation (take a limit at \(d=1/2\)). Thus assigning capacity \(K(d)\alpha_x\beta_y\) to allowed arcs pays every Hall cut. The threshold cannot exceed \(1/2\): forbidding a rectangle with both masses \(d>1/2\) destroys exact feasibility while satisfying the row/column error premise.

At each step attach a new actual role to the **whole existing true history** by this result, with its old \(\beta\) and the existing actual history prior \(\alpha\). The forbidden relation is the union of every demanded wrong sign and each label collision involving the new role. A sufficient certificate is the two-sided row and column error bound \(d_i\le1/2\) at each step. Column mass may be bounded using a union of the **actual previously retained unary** errors (no history independence needed). Each step preserves the entire existing joint law and gives exactly the new prior. After h steps all closing signs are already literal, and the density multiplier is at most \(\prod_i K(d_i)\le4^{h-1}\) against the reference product (or against the initial block law times new priors). In particular this covers induced all-negative systems on sufficiently broad original stocks using actual closed sparse degree, and arbitrary mixed systems with verified dense signed residual pairs. Original robust both-sign transport is not such a density certificate for a sparse required positive sign. The result cannot be applied there just because separately achievable unaries are exact.


### Two actual states: one global sublaw with simultaneous pair caps

For two-valued physical roles there is also a cap-preserving strengthening of §3. Supply canonical probability pair tables \(\lambda_{ij}\), and for each triple a *signed real* sublaw of mass at least \(1-e\) whose three projections are dominated by the corresponding \(\lambda\)'s. An approximate signed triple law can be trimmed to these caps at loss at most the sum of its three TV excesses. Start at any designated pair's actual admissible sublaw of \(\lambda\) of mass \(\ge1-\delta\). Then a SINGLE signed global sublaw extends a sublaw of that designated pair, of mass at least
\[
 1-\delta-e\sum_{k=2}^{h-1} L_{k+1},\qquad L_j=3^{(j-2)(j-3)/2},
\]
and its **every pair** projection is at most \(L_h\lambda_{ij}\).

Proof by extending a k-role true sublaw \(Q\) with all pair caps \(L\lambda\) to a new role. When k=2, use the actual triple subkernel at the already chosen pair by dividing the true triple table by \(\lambda_{ij}\). Its failures cost at most \(Le\); new pair caps are \(L\lambda\). When k≥3, omit in turn one of three prior roles. The induction extends each of these (k−1)-role projections while only trimming its old mass, so each extension is a substochastic kernel on that same physical subtuple. Evaluate all three kernels conditional on the SAME old full tuple; union loss is at most \(L e\,3^{k-2}\). On success, use the majority new label. At least two trials output that **same label**, so for every old i at least one of these two included i. This proves correct signs to **all** old labels; the resulting new pair measures are bounded by the sum of the three corresponding trial measures, at most \(L\,3^{k-2}\lambda\). Old pairs only decrease. Iterate with \(L_2=1\) and \(L_{k+1}=3^{k-2}L_k\). This exact argument uses the repeated-value property at the **new** coordinate; abstract majority operations on arbitrary larger alphabets need not return a value repeated twice, so §3's general majority result does not by itself give these pair caps.


## 5. Original-price stationary circulation is easier than one-lap return

Suppose along a prescribed cyclic sequence of actual disjoint physical banks the directed interbank capacities \(c_i\) are supported on the required literal sign. Each actual bank has its old probability \(\nu_i\), and every physical subcut of both relative masses at least \(\delta<1/2\) has arc capacity at least 1. Then there is a circulation through these banks with total through-mass at least \(1-2\delta\) in **each** bank, each vertex throughflow bounded by its old \(\nu_i\), each arc by \(c_i\), and with identical incoming/outgoing marginals at every actual label. This has no dummy masses. The loss is independent of the number of banks.

**Proof.** Split each label into in/out nodes joined by an arc of cap \(\nu_i(x)\) and reward \(1/k\) where k is the number of banks; true sign arcs have reward zero. Finite max-cost circulation duality gives the infimum, over all real potentials \(A_i,B_i\) on in/out nodes, of
\[
 \sum_i \mathbb E_{\nu_i}(1/k+A_i-B_i)_+
   +\sum_{i,x,y}c_i(x,y)(B_i(x)-A_{i+1}(y))_+ .
\]
This follows also by maximizing each bounded real arc separately after imposing conservation with potentials. Let \(a_i\) be a lower \(\delta\)-quantile of \(A_i\), \(b_i\) an upper \(\delta\)-quantile of \(B_i\) (use weak level sets). The first term is at least \((1-2\delta)\sum_i(1/k+a_i-b_i)_+\), intersecting the two large level sets on each actual bank. The interbank term is at least \(\sum_i(b_i-a_{i+1})_+\), using the original true subcut hypothesis on the two small level sets of mass at least \(\delta\). Telescoping the signed arguments gives a lower bound \(1-2\delta\) on the dual. \(\square\)

In particular this applies to the actual coherent both-sign capacities in [Dot-1's refinement](https://github.com/redlydi/Erdos-Hajnal-Research/blob/a3db4f833444db2e5c2e659116d992883790b078/notes/dot1-coherent-both-sign-refinement.md) on any prescribed cycle of passing stocks. But a directed circulation can decompose into closed walks making **more than one lap**. It does not impose that a transition back to the first bank returns to the **same actual** first label on the first lap. Formula (1) imposes that condition; ordinary conservation does not.


### Exact endpoint optimization over all arc laws, not only the Markov choice

Split one ring into two physical arcs at two real roles. Assume each open arc's local tables are probabilities that match on every tree separator exactly, and all restrictions internal to each arc are encoded in its bags or its carried state. In particular residual tables must admit a genuine tree completion, not a completion that ignores a further nonlocal predicate. Let \(E_L,E_R\) be the two compact convex sets of JOINT endpoint-pair laws realizable with **all** the original respective arc tables, allowing arbitrary legal open-arc joint laws (not necessarily Markov). If there are no extra cross-arc tests other than equality at those two physical roles, then
\[
 b_* = \max_{e_L\in E_L,e_R\in E_R}\sum_s\min(e_L(s),e_R(s))
     = 1-\min_{e_L\in E_L,e_R\in E_R}d_{\rm TV}(e_L,e_R).              \tag{5}
\]
To prove “≥”, glue the actual side conditionals at the pointwise minimum. For “≤”, take any feasible cyclic sublaw, subtract all its bag projections from each given table, and tree-glue the residual open-arc tables. Their nonnegative same-separator marginals match because the subtracted global projections matched. If their residual mass is zero there is nothing to add. The resulting two *completed* endpoint laws each dominate the sublaw's endpoint projection. This also proves the minimum possible ratio does not depend on a chosen Markov replay. On splitting into \(k\) independent tree pieces with a common shared tuple \(S\) (use additional consistent isolated unary roles if a piece lacks a shared coordinate), the same proof gives \(\max_{e_j\in E_j}\sum_s\min_j e_j(s)\), provided all cross-piece tests are equality on S. If they are not, use (3) or (1) with actual tests, not (5).

For two arcs, by finite minimax the TV deficit in (5) equals
\[
 \max_{0\le h(s)\le1}
 \left(\min_{e_L\in E_L}\mathbb E_{e_L}h-\max_{e_R\in E_R}\mathbb E_{e_R}h\right).
\]
Functions \(h(x,y)=g(x)+f(y)\) contribute zero when the two endpoint unaries match. A real failure may therefore require an interaction price on the actual **pair** of endpoints; independent costs on either endpoint alone cannot witness it. Deriving an original-rank payment for such interaction prices is still open.


### Generalization: exact synchronization on an overlapping incidence hypergraph

Let the incidence graph of the variables \(i\) and local bags \(e\) be connected. Each variable is a **real state** with probability \(\nu_i\), possibly a complete physical separator tuple. A bag has an arc-capacity table \(c_e\) on genuine legal records and a specified projection \(\pi_{ei}\) to each shared variable \(i\in e\). Suppose
\[
 c_e\{z:\pi_{ei}(z)\in S_i\ \forall i\in e\}\ge\kappa_e
 \quad\text{whenever}\quad \nu_i(S_i)\ge\delta_{ie}\ \forall i\in e .
\]
Then there exist actual local sublaws \(q_e\le c_e\) and \(\lambda_i\le\nu_i\) with \((\pi_{ei})_*q_e=\lambda_i\) for **every** incidence, all of common mass at least
\[
 \Gamma=\min\!\left(\min_e\kappa_e,\ \min_i(1-\sum_{e\ni i}\delta_{ie})\right)
\]
if \(\Gamma>0\). Capacities and comparisons here are measured on the very same physical data.

Indeed maximize \(\sum_i a_i|\lambda_i|\), \(a_i\ge0,\sum_i a_i=1\). Conservation and connectedness give one common mass. Duality for the finite equalities with upper bounds yields infimum over signed functions \(f_{ie}\) of
\[
 \sum_i\mathbb E_{\nu_i}\big(a_i-\sum_{e\ni i}f_{ie}\big)_+
 +\sum_e\sum_z c_e(z)\big(\sum_{i\in e}f_{ie}(\pi_{ei}(z))\big)_+ .
\]
Choose an upper \(\delta_{ie}\)-quantile \(h_{ie}\) of each \(f_{ie}\). At variable i, the event all its \(f_{ie}\le h_{ie}\) has mass at least \(1-\sum_{e\ni i}\delta_{ie}\); at bag e use its actual high-value rectangle to bound the second term by \(\kappa_e(\sum_i h_{ie})_+\). Sum and telescope the thresholds, obtaining at least \(\Gamma\). Taking the dual infimum proves the claim. Ordinary cycle pass with \(\kappa_e=1\) and common \(\delta\) is the degree-two special case. For tuple separators the robust rectangle premise concerns the full physical tuple states. Unary or pair bounds for separate pieces of a separator do not supply it.

This solves the exact **local matching** of many overlapping old-price separator laws under a quantified physical test. It does NOT solve simultaneous global realization. On a running-intersection tree the resulting shared measures really glue; on cycles one must still pay (1), (4), or another valid return test.


## 6. Sharp forward-information threshold and its forest interpretation

The reverse-KL premise in §2 can be replaced by a **strict** forward-information budget. Given a proposal \(\eta\) on the shared tuple space and \(k\ge2\) normalized prescribed separator laws \(\lambda_i\ll\eta_{S_i}\), let \(T_i\) be the actual extension \(\lambda_i\eta(\cdot\mid S_i)\) to the shared space. Optional pre-existing shared constraints may be in the support of \(\eta\). Let \(L=\sum_x\min_i T_i(x)\) be their common submass. Then
\[
 \frac1k\sum_i D(\lambda_i\Vert\eta_{S_i})
 \ \ge\ \log\frac{k}{k-1} - h_{\rm bin}(L/k)+(L/k)\log(k-1).            \tag{6}
\]
Indeed \(D(T_i\Vert\eta)=D(\lambda_i\Vert\eta_{S_i})\). Sample \(I\) uniformly then \(x\sim T_I\); the average left side is at least \(I(I;x)\). The smallest posterior coordinate for I has expectation \(L/k\). Conditional entropy at any minimum \(a\) is at most \(h_{\rm bin}(a)+(1-a)\log(k-1)\) by maximizing entropy of the other \(k-1\) entries; Jensen yields (6). Thus if the measured mean is below \(\log(k/(k-1))\) by \(\epsilon>0\), then \(L\ge k\epsilon^2/4\) by \(h_{\rm bin}(a)\le2\sqrt a\). The strict threshold is sharp for general source laws: over k equal sectors, each law excludes its own one and is uniform elsewhere. Then \(L=0\) and each KL equals the threshold. On the common submass extend private roles as in §2 and test all foreign signs literally.

In an edge-only k-cycle, suppose deleting each single edge i yields a forest joint law \(Q^{(-i)}\) with all the other given edge marginals \(P_j\) exactly. Write \(R_i=Q^{(-i)}_i\) for its genuine unchecked return. The mixture proposal \(\eta=k^{-1}\sum_i Q^{(-i)}\) has \(\eta_i=((k-1)P_i+R_i)/k\). Then its forward-information slack below the threshold is exactly
\[
 \frac1k\sum_i \mathbb E_{P_i}\log\bigl(1+R_i/[(k-1)P_i]\bigr).
\]
In particular forest data alone reach the threshold, not a strict inverse-power gap. Zero-return parity yields equality; the rare affine returns in [the audit](../notes/dot3-round48-independent-audit.md) show how positive slack can be superpolynomially small. This explains why adding separate entropy bounds or treating a multi-lap circulation as a one-lap return would not close the gap.


## 7. A sharp universal dense-sign criterion preserving all old unaries

Let \(\Gamma\) be the actual graph of **tested pairwise constraints**, including all distinctness tests that matter. Role i has a real prior \(\nu_i\), and for each required neighbor j and every actual label at j assume its forbidden i-labels (wrong bit or collision) have \(\nu_i\)-mass at most \(1/(d_i+1)\), \(d_i=\deg_\Gamma(i)\). The hypothesis is two-sided since it applies to every incident orientation. Then there is a SINGLE law on fully legal physical tuples with exact unaries \(\nu_i\) and every nonempty projection bounded pointwise by
\[
             \prod_{i\in S}(d_i+1)\ \prod_{i\in S}\nu_i .
\]
This covers arbitrary induced H **if** every required signed interface is that dense, using \(\Gamma=K_h\) and threshold \(1/h\).

Proof: choose arbitrary signed unary separation prices \(g_i\). Take a uniformly random role order. At i with k earlier neighbors, at most \(k/(d_i+1)\) of the real \(\nu_i\) is forbidden by those actual labels. Among the remaining physical labels draw from the highest-priced \(1/(d_i+1)\) mass of \(\nu_i\); only the boundary **probability** may be split. For decreasing quantile \(Q_i\) of the price, the expected price, conditional on that physical history, is at least \((d_i+1)\int_{k/(d_i+1)}^{(k+1)/(d_i+1)}Q_i(t)\,dt\). Under a random order k is uniform on \(0,\ldots,d_i\). Thus total expected price is at least \(\sum_i\mathbb E_{\nu_i}g_i\). For any order all actual pair tests hold, and each actual conditional draw costs at most \(d_i+1\) against \(\nu_i\); summing skipped positions gives the displayed bounds on every projection. Finite convex separation of the achievable unary vectors of legal laws under those same caps gives the desired target vector. For \(\Gamma=K_h\) the threshold is sharp: in disjoint banks place a bad special set of mass \(\alpha>1/h\) in each and prohibit pairs of special labels. Every legal physical tuple uses at most one special label but exact target marginals would require expectation \(h\alpha>1\). This can be an actual signed graph (use all positive required bits, omitting only those special pairs). The full normalized optimizer is not known to force such high ordinary density for requested sparse positives.

### Exact repair of overlapping protected marginal scopes on one genuine product

A separate strengthening applies when a whole reference record first comes from a genuine product (or a product conditional on one fixed actual root). Protected scopes are sets of those independent coordinates; one coordinate may itself be a whole existing motif record. Let B be the actual unwanted-event union (closing wrong signs and collisions included), \(E_S\) conditional expectation on coordinates of protected scope S, and assume \(\|E_S{\bf1}_B\|_\infty\le\epsilon_S\). In a product the projections commute and \(E_S E_T=E_{S\cap T}\). Put \(\Pi=1-\prod_S(1-E_S)\) as an operator, and \(\kappa=\sum_{\emptyset\ne J\subseteq\mathcal S}\min_{S\in J}\epsilon_S<1/2\). The expansion and the tower property give \(\|\Pi M_B\|_{\infty\to\infty}\le\kappa\), with \(M_B f={\bf1}_B f\). Let \(u=\sum_{n\ge1}(\Pi M_B)^n1\), so \(\|u\|_\infty\le\kappa/(1-\kappa)<1\) and \(u=\Pi M_B(1+u)\). Then
\[
                    f={\bf1}_{B^c}(1+u)
\]
is nonnegative and at most \(1/(1-\kappa)\) against the true product. Since \(\Pi f=1\) and \(E_S\Pi=E_S\), it preserves **every** protected marginal exactly, without one deletion per overlap. It is not a gluing theorem on arbitrary incomparable inputs: the reference scopes must already be projections of the same product/conditional product, and columns of the original price table do not guarantee its conditional bad-event bound.


## 8. Exact protected-bag repair under a genuine tree reference law

The product repair of §7 has a nonproduct version for exactly the Round 39 junction-tree reference. Let P be a genuine law from a running-intersection tree of bags, built by conditional independence at their actual separators. Protect every bag marginal, let F be the union of real bad foreign tests, and assume \(\|E_b{\bf1}_F\|_\infty\le\delta_b\). Write \(E_b\) and \(E_s\) for conditional expectations on a bag and on an edge separator. The operator
\[
             \Pi=\sum_b E_b-\sum_{s\text{ tree edge}} E_s
\]
is a projection with \(E_r\Pi=E_r\) for every bag r. To see it, root the bag tree at r. For each child b with parent separator s, actual conditional independence along that edge gives \(E_r(E_b-E_s)=0\), by conditioning through s. Applying this to every root also gives \(\Pi^2=\Pi\). The conditional separator error is at most \(\min(\delta_b,\delta_{b'})\), hence \(\|\Pi M_F\|_{\infty\to\infty}\le\kappa=\sum_b\delta_b+\sum_{bb'}\min(\delta_b,\delta_{b'})\). If \(\kappa<1/2\), the same convergent series as §7 on this true tree reference preserves **all** exact bag marginals while avoiding all F, with density at most \(1/(1-\kappa)\). This can close arbitrarily many cyclic foreign tests when their *joint* per-bag failure is small, not by grafting arbitrary cyclic local laws.

If only the unconditional true error is \(\epsilon=P(F)\), iteratively remove a current bag value with conditional failure \(>\tau\) when present. Its full original deleted mass contains at least a \(\tau\)-fraction of actual bad mass, and these deleted records are never counted twice. Thus total original loss is at most \(\epsilon/\tau\). If positive mass remains, the normalized tilted reference is still junction-tree Markov: the indicators multiply by local bag factors; conditioned on an edge separator the factors split across its two sides, preserving their independence. Every surviving bag error is ≤\(\tau\), so use the exact repair if \((2k-1)\tau<1/2\) for k bags. This preserves the genuinely trimmed bag laws exactly. The cost is useful only when \(\epsilon/\tau<1\). The rare prescribed-positive case need not satisfy this premise.

## 9. Two-sided forward-entropy interface when every single deletion is exact

Use (1) with allowed injective shared tuples \(\Omega\), m given probability scope laws \(P_i\), and assume for each i an actual law on that same \(\Omega\) matching all other \(m-1\) scope laws exactly. This is automatic on a truncated simple ring only with the relevant disjointness and no unpaid foreign tests; for general scopes it is an explicit assumption. Set \(a=(m-1)/m\), \(b=b_*\), and let
\[
  \Gamma=\inf_{\eta\in\mathcal P(\Omega)} \frac1m\sum_i D(P_i\Vert\eta_i),
\]
where the proposal need not satisfy the scope tests. A uniform relative-entropy objective of this form is used in [Grudka et al.](https://arxiv.org/abs/1209.3745); the quantified delete-one threshold below is the needed physical application. Then
\[
 d_{\mathrm{Ber}}(b\Vert a b)\ \le\ \log(1/a)-\Gamma\
 \le\ h_{\rm bin}(b/m)-(b/m)\log(m-1).                              \tag{12}
\]
The right inequality follows from (6), because a common sublaw of the lifted \(T_i\)'s is allowable in (1), and the entropy slack bound in (6) increases in its overlap mass on \([0,1]\).

For the left inequality the average \(\eta_0\) of the deleted-one laws has \(\eta_{0,i}\ge a P_i\); this pays the threshold. If \(b>0\), let \(\nu\) be the normalized optimal common sublaw and \(r_i=\nu_i/P_i\) on their supports, with \(\mathbb E_{P_i}r_i=1\) and \(0\le r_i\le1/b\). For \(\eta_\theta=(1-\theta)\eta_0+\theta\nu\), apply the lower chord bound for the concave function \(\log(1-\theta+\theta r/a)\) on that interval. This gives slack at least
\[
 (1-b)\log(1-\theta)+b\log(1-\theta+\theta/(a b)).
\]
Choose \(\theta=b(1-a)/(1-a b)\); the expression is \(d_{\mathrm{Ber}}(b\Vert ab)\), with the endpoint cases following by continuity or the exact law. It is at least \(b[\log(1/a)-(1-a)]\) from \((1-b)\log((1-b)/(1-a b))\ge-b(1-a)\). Thus the strict gap in (12) is positive iff a real common submass exists, and a fixed-power gap is equivalent to fixed-power mass (fixed m). This is an objective over unconstrained proposals on actual candidates, not an assumption of compatibility. It gives the exact optimization target; it does not lower-bound the gap from the old optimizer.


If each “deleted-one” proposal matches just a completed edge law whose real signed subflow has mass \(g_i\), use \(P_i\) for the normalized REAL successful law. Suppose the completed proposals still use actual admissible candidates \(\Omega\) (flags allowed on the reference, not on the final law). Their average dominates \(\theta P_i\) pointwise on scope i, \(\theta=a\min_i g_i\). The left-bound argument in (12) then gives \(\Gamma\le-\log\theta-d_{\rm Ber}(b\Vert\theta b)\); the right-bound argument is unchanged for the genuine \(P_i\)'s. This records the actual price of near-unit edge completion and does not invent exact signed marginal matches.


## 10. Entire robust support is aperiodic in laps, but that is not short return

Under the physical robust-subcut assumption of §5, take \(\delta<1/5\) and use only whether each allowed directed arc has positive capacity. The directed bank ring has one strongly connected component of mass \(>1-2\delta\) in **every** bank, and its period is exactly k (the number of banks). In particular there is no nontrivial winding phase on the entire giant component. This conclusion is about the support of the actual relation used for the robust subcut test, not of an arbitrary nominated subflow.

Topologically order the SCCs and take an initial prefix. If its mass in bank i+1 is at least \(\delta\), then its bank i complement has mass below \(\delta\), since no later SCC has an arc into this prefix. Repeat backwards around the circle. Hence each prefix has all bank masses below \(\delta\), or all above \(1-\delta\); the jump is one SCC. A strong directed graph of period \(kd'\) has phase classes advanced by one on each arc (residue of path length modulo the period; k divides the period since banks advance each step). In a fixed giant-bank slice, if a union of phases and its complement in that slice both have mass \(\ge\delta\), robustness forces both the successor union and its complement in the next giant slice to have mass \(<\delta\), contradiction. If all phases have mass \(<\delta\), greedily form a union with mass between \(\delta\) and \(2\delta\), leaving mass \(>1-4\delta>\delta\), also impossible. Thus one phase in each bank contains all but \(<\delta\) of that giant slice. These dominant phases advance consistently by the same robust test. After k steps the phase must return to itself, hence \(kd'\mid k\) and \(d'=1\).

Period k means that sufficiently long returns can have all sufficiently large lap counts; it does not produce a first-lap return at any given actual vertex. The shift and affine counterexamples in the independent audit make the distinction quantitative. For instance the cyclic shifts yield absence of a growing range of short lap lengths while still having shrinking-scale robust subcuts. The unanswered step is to force short physical return with all prescribed signs, or an original-rank contradiction specifically from its absence.

## ULTRA continuation from 86018af

The [forest-flat packing and smoothing proof](dot3-round48-ultra-physical-return.md) gives a sharp universal coupling guarantee for physical motif incidence hypergraphs. A genuine local product component is allocated only to bags whose variables lie in distinct retained incidence components. For a ring the guarantee is \(\min(1,\sum\varepsilon_e/2,\sum\varepsilon_e-\max\varepsilon_e)\). Two real cuts also give \(t-\sum (t\pi_e-E_e)_+\) with original cap preservation. A separate sufficient input is a true feedback-anchor tuple with jointly wide signed fibers and robust residual forest tests. These inputs are not proved for arbitrary normalized banks.

The [whole-record replay](dot3-round48-ultra-atomic-replay.md) upgrades one paid signed return to simultaneous literal motif substitution, with every named full transversal dominated by the same input law and old all-projection caps. The unrestricted-atom ring proof does not use a common band. Proper residual (especially forest) currents give a fixed-power pin-cell budget, so every reachable order remains atom-viable. Positive trace itself is not original edge capacity; a true two-return moment bound supplies the missing comparison if established.
