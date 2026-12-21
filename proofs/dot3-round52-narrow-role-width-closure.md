# Round 52 — Width for prescribed physical roles: the pointwise obstruction and an ordered replacement

**NARROW-ROLE WIDTH: OPEN** for the selected, funded histories needed by the program. The interpretation covering **every already fixed extendible physical prefix** is not a valid general width principle: we exhibit the obstruction *inside any hypothetical full asymptotic owner*. The example requires no modifications to that owner. It does not construct an asymptotic counterexample to Erdős–Hajnal.

Inputs: [Astra R28, §§1–3,7](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d42fb8596ab5119a2b3347cb5f644122070ff076/proofs/astra-round28-narrow-role-width.md); [Astra R35, (1)–(3)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d42fb8596ab5119a2b3347cb5f644122070ff076/proofs/astra-round35-strict-overlap-full-optimization.md); [Dot-2 matched normalizer](https://github.com/redlydi/Erdos-Hajnal-Research/blob/60f1b4f067d89c61d5db97b471f8be6434dab3e4/notes/dot2-round23-entropy-prime-cover-lift.md), [mixed scope](https://github.com/redlydi/Erdos-Hajnal-Research/blob/60f1b4f067d89c61d5db97b471f8be6434dab3e4/notes/dot2-round27-audited-universal-mixed-scope.md), and [weighted replay](https://github.com/redlydi/Erdos-Hajnal-Research/blob/60f1b4f067d89c61d5db97b471f8be6434dab3e4/notes/dot2-round39-weighted-motif-replay-and-composition.md); [Dot-1 R52](https://github.com/redlydi/Erdos-Hajnal-Research/blob/fdfa2183cab8dad9da11ac38d1ef9d7a05169409/proofs/dot1-round52-bulk-price-and-bridge-replay.md); [Dot-3 R51](https://github.com/redlydi/Erdos-Hajnal-Research/blob/948f48daaad9988293b57ec3ca74f38ea43248dd/proofs/dot3-round51-same-cut-receipt.md). These supply respectively a conditional re-entry theorem, same-owner saturated laws, internal extraction only inside a suitable new scope, measured bridge information, and paid replay on an already reached joint law. We do not import a wide assigned-bank conclusion from any of them.

Subsequent readback: [Dot-1 R53](https://github.com/redlydi/Erdos-Hajnal-Research/blob/3a90d0fed73532aa0ce2e7b34c1335c2a0b74760/proofs/dot1-round53-strict-overlap-shared-receivers.md) supplies a shared-receiver law in conditional prepared visibility regimes. Its polynomial width input and paid first receipts concern actual selected stocks, not arbitrary frozen suffixes. No other research branch changed during synchronization.

## 1. Notation and quantifiers

Use the genuine old graph, original probability \(\mu\), \(m_x=\mu(x)>0\), \(M=\max_x m_x\), old feasible \(u,v\) with budgets one, and \(P(T)=\alpha_u(T)\omega_v(T)\). The positive orientation has maximum open \(\mu\)-degree at most \(1/p\). In the hard sequence \(p\to\infty\), \(s,\xi,s/\xi\to0\), \(M\le p^{-(1-o(1))/s}\), \(P(T)\ge K\mu(T)^s\), \(K=e^{-\xi}p^{-\xi}\). For full old comparisons use \(\eta>0\), \(t=s+\xi\), \(\theta_{\rm act}\) and \(B_T(\rho)\) of Astra R35. A proper-support score is nonpositive for all feasible trials, not only the old weights.

Fix all pattern sizes and fixed exponents before the sequence. A stock is \(\vartheta\)-usable if for some \(0<a\le M\) its old mass at atoms at most \(a\) is at least \(a^\vartheta\). Astra R28 uses \(\vartheta=B s\) for fixed \(B\). A physical signed record is an injective list of true labels from the original specified banks satisfying all listed signs, including signs to external pins. Its law need not charge product-independently sampled tuples. A fixed pin is not a random label with a proved old-cap marginal.

## 2. Owner-internal obstruction even with many complete records

**Theorem 52.1.** Suppose an owner as in §1 has \(M=o(1/p)\), and a sparse row has mass \(1/p\), as is the case in the original normalized sparse orientation when \(y_V(\mu)=1/p>M\). Let \(h\) be fixed. For sufficiently late members there is a fixed physical external pin \(x\) and fixed disjoint banks \(B_i\) of mass at least \(1/(2h)\), \(1\le i\le h\), such that:
1. Each genuine required positive contact from \(x\) leaves exactly \(q=\lfloor M^{-\sqrt{s}}\rfloor\) labels in its bank, where \(q=p^{\omega(1)}\).
2. Some single prescribed induced signing among these \(h\) roles gives at least \(2^{-\binom h2}q^h\) distinct complete records. On a subsequence it is the same signing.
3. No residual bank is \(\vartheta\)-usable for any fixed \(0\le\vartheta<1\), or for \(\vartheta=Bs\) with fixed \(B\). Its conditional old unary cap costs at most \(2h qM\), and every full projection packing with unnormalized old caps \(m_y^{1-ds}\) and any fixed overall multiplier \(p^A\) has mass at most \(p^A qM^{1-ds}=p^{-\omega(1)}\) for fixed \(d,A\).
All statements hold on the very same owner, with every original score and rank comparison unchanged.

**Proof.** Pick the row \(x\) of mass \(1/p\). It has at least \(1/(pM)\) actual neighbors. From the atom bound, \(\log q/\log p\ge(1-o(1))/\sqrt{s}\), and \(hpM q=o(1)\). Choose disjoint \(q\)-subsets \(S_i\subseteq N(x)\). Partition the original nonneighbors outside \(\{x\}\) into sets \(D_i\) of mass at least \(1/(2h)\): the total is \(1-1/p-m_x\), and greedily filling \(h-1\) equally targeted parts overshoots by at most \(M\) per part. Declare \(B_i=D_i\cup S_i\) before exposing any remaining role. Their respective actual positive cells are \(S_i\). They initially pass the old width test since \(M^{Bs}\to0\). Distinctness is automatic; the sign vector among the \(h\) roles partitions the \(q^h\) tuples into at most \(2^{\binom h2}\) classes. Finally, for every \(0<a\le M\),
\[
 \mu(S_i\cap\{m\le a\})/a^\vartheta
   \le q a^{1-\vartheta}\le M^{1-\vartheta-\sqrt s}=o(1).
\]
The unary cap alone gives all stated capacity upper bounds; deleting these actual receivers is a literal cut, not an analysis of an arbitrary subflow. No alteration of the graph or its weights is involved. \(\square\)

**A fixed signing, with broad reached histories.** For a simpler family independent of any pigeonhole choice, use one \(S\) of \(q\) neighbors of \(x\). Split the nonneighbors of \(x\) off \(x\) into \(k+1\) disjoint macroscopic parts \(A_1,\ldots,A_k,D\), take \(B=D\cup S\), and require the **only** positive edge to be \(xy\) with \(y\in B\). The others, including the \(k\) labels \(a_i\in A_i\), must be mutually nonadjacent and nonadjacent to \(x\) and \(y\) as appropriate. Independently sample \(a_i\) from the respective original conditional bank laws. The chance of an edge among the \(a_i\) is at most \(\binom k2/(cp)\) if their bank masses are at least \(c>0\); the \(x a_i\) signs are automatic. For every fixed \(y\in S\) the chance some \(a_i\) hits it by an edge is at most \(k/(cp)\), using the *symmetric* open-row bound at \(y\). By linearity and Markov, for all but \(2k/(cp)\) of the prefix mass at most half the genuine \(S\) is lost. Thus old-product-capped reached prefixes of probability \(1-O_k(1/p)\) have at least \(q/2\) real completions, but their final cells are subsets of \(S\) and fail every fixed \(\vartheta<1\). This does **not** make a Dirac mass at the external \(x\) a paid original marginal.

**Sign and input-width boundary.** If the only requirements are sparse nonedges to \(r\) distinct fixed pins, any assigned \(B\) retains at least \(\mu(B)-r(1/p+M)\), since the excluded union is one set of actual rows and their self-labels. Thus a macro bank does not have the same negative-only problem. At width \(1/p\) this threshold is real: pick the same maximal row \(x\), choose \(q\) true nonneighbors of \(x\) distinct from \(x\), and set \(B=N(x)\cup S\). The initial mass is at least \(1/p\) but the required nonedge has legal stock exactly \(S\), with the identical atom obstruction. This uses a genuine polynomial initial old width, not an already microscopic nominated bank.

**Even support of a real old-funded law does not make every prefix wide.** In the singleton case split the nonneighbors of \(x\) into two disjoint macro fillers; put \(x\) in source \(A\), \(y\) in receiver \(B\), with \(A\cap B=\varnothing\). The Lorentz argument at exponent \(t\) gives genuine old stable packets on \(A,B\) with weighted inclusions \(a_A\mu_A,a_B\mu_B\), \(a_A,a_B\to1\). Independently draw one packet from each; weighted bipartite matching at original vertex costs on their true positive conflicts gives mass at least the sum of the realized stable weights minus one (minimum vertex cover, whose deletion leaves a true stable set). Averaging supplies positive old mass \(\ge a_A+a_B-1\), with genuine unary caps \(\mu_A,\mu_B\) and pair cap \(\mu_A(x')\mu_B(y')/\max(u_{x'},u_{y'})\). Mix it with any positive legal submass at \((x,y)\) within these same caps. The resulting law still has constant mass and admissible old caps, and \(x\) is a reached prefix with positive probability, yet its only physical continuation is \(y\). It may legitimately be pruned; one must not promise pointwise width on the entire unpruned support.

**Finite exact check.** In [the Astra R35 Paley(13) full finite optimizer](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d42fb8596ab5119a2b3347cb5f644122070ff076/proofs/astra-round35-strict-overlap-full-optimization.md#7-a-finite-optimizer-with-incompatible-pairwise-successes), take \(x=0\) and \(B=\{1,2,5,6,7,8,11\}\). The positive stock is exactly \(\{1\}\), which violates the test for every \(\vartheta<1\). This argument does not infer a hard asymptotic optimizer from finite data.

**Logical scope.** Even if “admissible” means *extendible by a complete genuine record*, it cannot mean automatic width at every arbitrary external pin under these hypotheses. If a disjunction for all such adversarially chosen banks yields a strict original score improvement whenever width fails, it must itself rule out the entire putative optimizer sequence; the capacity or rank-floor test alone cannot do so. We do not assume that sequence actually exists. If “admissible” means a retained prefix of a separately certified old-funded policy, §4–§6 below give the precise quantitative replacement.

## 2a. A genuine asymptotic countermodel to the optimizer-only implication

**Theorem 52.2.** There is an unconditionally existing sequence of actual full minimum-support positive optimizers (of the exact Astra R35 score, in their respective finite induced ages), with
\(s=k^{-2},\ \xi=k^{-1},\ \log p=k^3+O(1)\), the old matched stable/clique laws and all the original atom, rank, active-row and proper-support comparisons. In particular \(s\log p\sim k\gg\log(1/s)\) and \((s/\xi)\log p\sim k^2\gg\log\log p\). Each satisfies the entire punctured-bank obstruction of Theorem 52.1. In addition every fixed unmarked type \(F\) occurs for all sufficiently late members, and its actual \(F\)-omitting subsets satisfy an omission moment \(\sum_{x\in U}(u_xv_x)^{q_F}\le1\) for a fixed \(q_F\). In particular this is an **asymptotic obstruction to using the full optimizer and the unmarked omission moment alone, even at the hard numerical scales**. It is not in a class with a fixed forbidden \(H\), and is not a counterexample to Erdős–Hajnal.

**Step 1: genuine finite hosts.** Take \(G(N,q)\), \(N=\lceil e^{k^7}\rceil,\ q=e^{-k^3}\). For all sufficiently large \(k\) there is a host with each of the following properties:
- \(\alpha\le\lceil 4q^{-1}\log N\rceil,\ \omega\le\lceil4\log N\rceil\). For the first bound of size \(j\) use \(N^j e^{-q\binom j2}\) as a union bound, and for the second use \(N^j q^{\binom j2}\); at the stated choices both tend to zero.
- For every \(S\), \(e(S)\le2q\binom{|S|}2+10|S|\log N\). For a fixed \(S\) use Markov on \(2^{e(S)}\), with mean \((1+q)^{\binom{|S|}2}\le e^{q\binom{|S|}2}\). Union over \(N^{|S|}\) sets of each size gives \(o(1)\).
- Each pair of disjoint equal \(\ell\)-sets, \(\ell\ge 64\log N/q\), has at least \(q\ell^2/2\) real cross-edges. The elementary binomial lower-tail bound is \(\exp(-q\ell^2/8)\) per pair; union over at most \(N^{2\ell}\) pairs and all \(\ell\) gives \(o(1)\).
- Every \(T_h\)-subset contains every induced \(h\)-vertex graph for \(2\le h\le\lfloor k^{1/4}\rfloor\), where \(b_h=\binom h2,\ T_h=\lceil q^{-(b_h+1)}\rceil\). In a fixed \(T_h\)-set greedily take at least \(\binom{T_h}{h}/[b_h\binom{T_h-2}{h-2}]\ge c T_h^2/h^4\) \(h\)-sets sharing at most one label pairwise: each chosen set excludes at most \(b_h\binom{T_h-2}{h-2}\) candidates. On this family the actual internal edge tests are independent. In increasing order on the selected labels the probability of any specific signed pattern is at least \(q^{b_h}\), since both bits have probability at least \(q\). The chance the pattern never occurs is at most \(\exp(-c T_h^2q^{b_h}/h^4)\). Union over the \(T_h\)-sets, all patterns and these sizes is \(o(1)\), since \(T_h q^{b_h}/h^4\ge e^{k^3}/k\gg\log N\). All tested set sizes are at most \(N\).
No random host property in this proof refers to the minimum-order selected owner before it is selected.

**Step 2: exact optimizer.** The uniform law on this host, with constant feasible \(u=1/\alpha,\ v=1/\omega\), has score at least \(s\log N-\log(\alpha\omega)>0\) (the real regularizer contributes nonnegatively). In its actual finite induced age choose minimum vertex number permitting positive score, then an exact maximizing prior and prices on such a graph. Existence follows by compactness of the simplex and two feasible price polytopes; weighted log is upper semicontinuous on these domains, assigning zero contribution to zero mass and \(-\infty\) to a zero price at positive mass. Every atom is positive by minimality: restriction to positive support preserves the price/entropy contribution and does not increase the actual regularizer. Prices are now positive and budgets saturated (otherwise scale). All proper induced supports have nonpositive score for every prior and feasible price. At the maximum the two matched laws and old stationarity formula follow exactly as in Astra R35 §1 (only the finite constraints and the proper comparisons enter, not any fixed hereditary exclusion). The consequent bounds \(P(U)\ge e^{-\xi}\mu(U)^t\), \(u_xv_x\ge Km_x^s\), and \(y_U(\mu_U)\ge e^{-1}y_V(\mu)\mu(U)^\lambda\) hold on the actual owner.

**Step 3: its actual \(y\) has order \(q\).** Write \(y=y_V(\mu)\) and \(M=\max m_x\). First \(M=O(t)\): for an atom \(m_x=c\), one strict-sign side has mass at least \((1-c)/2\); appending \(x\) to the opposite consuming budget bounds its old product rank by \(1-c\), since both old costs at \(x\) are at least \(m_x\). Comparing with the previous floor gives \(c\le1-\exp[-(\xi+t\log 2)/(1-t)]\). Matched-law exchange gives \(u_x\le\mu(N[x])\), \(v_x\le\mu(N_{\rm comp}[x])\), so \(u_xv_x\le(1+m_x)^2/4\).

Let \(L=\min(\lfloor1/M\rfloor,\lfloor N/2\rfloor)\), so \(1/L\le3M\) eventually. Here \(L\) does not exceed the actual owner size and \(\mu_x\le1/L\). Any probability on this physical support with maximal atom \(\le1/L\) is a convex combination of uniform \(L\)-subset laws: the vertices of the polytope \(\{a_i\in[0,1/L],\ \sum a_i=1\}\) have no two fractional coordinates, hence none. For two \(L\)-sets their directed cross incidence in the host orientation is at most twice the edge number of their union, hence bounded by \(C(qL^2+L\log N)\) by the true all-sets host upper bound. Average twice with the mixture to get \(\mathbb E_\mu\mu(N_{\rm host}(x))\le C(q+M\log N)\). Keep the genuine \(U\) of rows whose old host degree is at most twice this, of mass at least \(1/2\). Its normalized actual degree and atom regularizer are at most \(C'(q+M\log N)\). The real inherited \(y_U(\mu_U)\) lower bound implies
\[
 y\le C''(q+M\log N).
\]
If \(y\ge1/k\) then \(K\ge e^{-\xi}k^{-\xi}=1-o(1)\); the singleton bound and the product upper bound give \(M\le e^{-c_0k^2}\), yielding a contradiction to \(y\ge1/k\) by this display. Thus \(y<1/k\). In the actual sparse orientation the stable cost \(u_x\le\mu(N[x])\le2y\); hence
\[
 M\le[2e^\xi y^{1-\xi}]^{1/s}\le y^{1/(2s)}.
\]
Now \(M\log N=o(y)\) uniformly for \(y<1/k\), so the last \(y\)-bound absorbs this term and \(y\le C_0q\). In particular \(L\gg q^{-1}\log N\). Any two \(L\)-sets (even overlapping) have disjoint subshores of size \(\lfloor L/2\rfloor\), by choosing the first subshore and avoiding it on the other side. The host lower bound on these disjoint subshores gives at least \(qL^2/18\) directed cross-edges between the initial two sets, for large \(L\). The same mixture proves mean old host degree at least \(q/18\), and the mean old complementary degree is at least \(1-M-C(q+M\log N)\ge1/2\). Both maximum open degrees are thus at least \(q/18\), giving \(y\ge q/18\). We have \(\log p=k^3+O(1)\) and \(M\le p^{-(1-o(1))/s}\) by the sharper first inequality in the last display. Consequently \(M=o(1/p)\), a real sparse row of mass \(1/p\) exists and the owner size is at least \(\exp(c_1 k^5)\). All hypotheses of §2 now exist unconditionally at the asserted scale.

**Step 4: exact age distinction.** For each fixed \(F\) of order \(h\ge2\), the owner has more than \(T_h\) labels eventually; it has a literal \(F\), by the actual host property. Every \(F\)-omitting true stock \(U\) has fewer than \(T_h\) labels, and \(u_xv_x\le2y=O(q)\). With \(q_F=b_h+2\) fixed, \(T_h(O(q))^{q_F}\to0\). For \(h=1\) omission means the empty stock. Thus even the unmarked omission moments are available eventually for every finite list of present types. What is absent is exactly the required *fixed omitted* graph. All obstructing physical banks from §2 are now in actual optimized graphs, but one cannot invoke this construction as an optimizer in a prescribed \(H\)-free age. \(\square\)

## 3. What the old score does pay on the exact frozen interface

### 3.1 Pointwise signed exchange, with no arbitrary bank

Let \(w=u\) for requested sign \(+\), and \(w=v\) for requested sign \(-\). Let \(I\) be a random original saturated stable set in the first case and clique in the second, so \(w_y\Pr(y\in I)=m_y\). For any actual fixed vertex \(x\), write \(N_\sigma[x]\) for the sign-\(\sigma\) closed neighborhood. Replacing \(I\cap N_\sigma[x]\) by \(x\) is feasible; hence every sample has \(w(I\cap N_\sigma[x])\ge w_x\). In particular \(w_x\le\mu(N_\sigma[x])\). On that sample draw \(y\) from the intersection with weights proportional to \(\min(w_x,w_y)\). The denominator is at least \(w_x\). The resulting genuine row law, off self a true sign, is bounded by
\[
  K_\sigma(x,y)\le m_y/\max(w_x,w_y)\le K^{-1}m_y^{1-s}.
\]
It has mass one on the closed row. Removing \(r\) distinct earlier collision labels loses at most \(rK^{-1}M^{1-s}\). More generally if the original capped bill \(\sum_{y\in N_\sigma[x]\setminus U}m_y/\max(w_x,w_y)\) of all forbidden labels is at most \(1-b\), a real sublaw of mass at least \(b\) remains on the specified stock \(U\subseteq N_\sigma[x]\). One can also use a deterministic removed old sign-rank bound: if any old witness on the excluded row has weight at most \(d<w_x\), the deletion loses at most \(d/w_x\) in each sample. By the tail bound in §4, \(b\ge p^{-D}\) forces usability for fixed \(B>1+D+1\) at exponent \(Bs\). This works for an arbitrary *fixed parent* and one designated sign on the whole row. It does not force the bill bound in a preassigned bank or through other pins.

For a stronger pointwise mixed word, let \(A\cup\{x\}\) be a true stable prefix with \(x\notin A\). Set \(d(A)=\mu(N_+[A])-u(A)\ge0\), where \(N_+[A]\) is the union of closed neighborhoods. For every saturated \(I\) its slack on \(A\) is \(u(I\cap N_+[A])-u(A)\ge0\). Replacing old conflicts by the larger stable prefix proves \(u(I\cap(N_+[x]\setminus N_+[A]))\ge u_x-\mathrm{slack}_I(A)\). Truncating each term at \(u_x\) preserves the lower bound with its positive part. Average, using the old matched witnesses, to get
\[
  \sum_{y\in N_+[x]\setminus N_+[A]}\frac{m_y}{\max(u_x,u_y)}
  \ \ge\ [1-d(A)/u_x]_+ .
\]
Remove \(x\) and unwanted bank labels at their actual charges. A remaining inverse-power margin forces atom usability for the **specified** 'positive to \(x\), negative to all of \(A\)' word. The dual uses a genuine clique and reverses signs. Neither the needed slack bound nor a generic simultaneous positive word is forced.

A sharper actual outside debit for an arbitrary bank and other frozen signs is
\[
  D_x(U)=\mathbb E_I\min(1,w(I\cap(N_\sigma[x]\setminus U))/w_x).
\]
Since every real saturated \(I\) has at least \(w_x\) in its closed conflict row, subadditivity of \(\min(1,a)\) implies the sum of clipped *inside* weights divided by \(w_x\) has mean at least \(1-D_x(U)\). Using the actual matched marginals,
\[
 \sum_{y\in U}\frac{m_y}{\max(w_x,w_y)}\ \ge\ 1-D_x(U),\qquad U\subseteq N_\sigma[x].
\]
If \(U\) is the holder of all already required physical signs and fails the width test at exponent \(Bs\), the left side is at most \(\epsilon_B\) by §4, so the outside debit is at least \(1-\epsilon_B\). This debit is realized on one genuine old whole packet, not on independent endpoint marginals. It need not overrun its budget. In the obstruction it nearly saturates rather than violating it. If the measured margin \(1-D_x(U)\ge p^{-D}\) holds, \(B>D+2\) now certifies usability without a flat incoming bank-width assumption.

### 3.2 Old payment for exceptional sources and for a fixed prefix

For a fixed receiver \(L\) and sign \(+\), let \(E\) consist of all \(x\) whose genuine \(N(x)\cap L\) fails usability at exponent \(Bs\), \(B>1\). Set \(\epsilon_B=K^{-1}\tfrac{B}{B-1} M^{(B-1)s}\) and \(\epsilon_{\rm atom}=K^{-1}M^{1-s}\). For any true stable \(I\subseteq E\), draw the global saturated stable law and retain its intersection with \(L\). Append \(I\), removing conflicts from the random part. The expected collision and edge loss is at most \((\epsilon_B+\epsilon_{\rm atom})u(I)\): cover all cross-edges by the union of cheaper endpoints; each expected charge equals \(\min(u_x,u_y)m_y/u_y\). Count repeated labels separately, costing \(m_x\le\epsilon_{\rm atom}u_x\). The result is a real stable set, so
\[
 (1-\epsilon_B-\epsilon_{\rm atom})\alpha_u(E)\le1-\mu(L).
\]
Here the atom term can be omitted for disjoint domains; the symmetric result uses cliques for sign \(-\). By the original floor, if the denominator is positive then
\[
 \mu(E)\le\left[\frac{1-\mu(L)}
 {K(1-\epsilon_B-\epsilon_{\rm atom})}\right]^{1/s}.
\]
In particular a near-full target with \(1-\mu(L)\le p^{-D}\), \(D>0\) fixed, leaves only \(p^{-(D-o(1))/s}\) old mass of bad sources. This is a genuine existential/typical-root theorem with a fixed target, not a way to include an adversarial pin in the good set. For arbitrary narrow \(L\) it gives no useful estimate.

A stronger bound for a macro receiver does not require near-full \(L\). For disjoint \(E,L\), set \(b=\mu(L)>0\), \(c=(1-t)e^{-\xi}\), \(a_b=\max(b,c b^t)\). The full old proper comparison gives \(P(U)\ge e^{-\xi}\mu(U)^t\) (and also on all of \(V\)). Applying the Lorentz argument of Astra R28 (2) at exponent \(t\), a real old sign packet on \(E\) has weighted marginal \(c\mu(E)^t\mu_E\); on \(L\) one may choose the analogous packet or the global matched packet restricted to \(L\), giving income \(a_b\) in the same sign. Instead of sampling the source packet, fix an actual original maximum sign-consuming homogeneous witness in \(E\). The expected charge in the true receiver packet is at most \((a_b\epsilon_B/b)\alpha_u(E)\) in the positive case, with \(\omega_v(E)\) for negative, by the failed-row bound in §4. Thus, for \(a_b\epsilon_B<b\), the actual sign-consuming rank of \(E\) is at most \((1-a_b)/(1-a_b\epsilon_B/b)\). In particular the original product floor gives
\[
 \mu(E)\le \left[\frac{1-a_b}{e^{-\xi}(1-a_b\epsilon_B/b)}\right]^{1/t}.
\]
For \(b\) bounded below by a positive constant, this is at most \((C_b t)^{1/t}\) eventually, since \(a_b\ge(1-t)e^{-\xi}b^t\) and \(c\to1\). This is \(p^{-\omega(1)}\) if \(t\log p=o(\log(1/t))\), or \(p^{-1/\kappa+o(1)}\) as an upper bound if \(t\log p\sim\kappa\log(1/t)\), \(0<\kappa<\infty\). For several such one-positive requests, background sparse-nonedge pins may shrink a macro target by at most \(O_h(1/p+M)\); the exception estimate is uniform over those pins **conditional on each actual predecessor history**. An actual source density multiplier \(p^A\) and a union bound can pay the finite family when the resulting exception bounds tend to zero relative to retained mass. It does not pay additional jointly required signs or a prescribed thin target.

A common source for several fixed banks can be paid **without** converting the bad-set rank bound to an absolute mass bound. Let each actual signed target packet on \(L_j\) have income \(b_j>0\) and weighted marginal \(b_j\rho_j\), where \(\rho_j(y)\le C_j m_y^{1-d_js}\). Use real disjoint source/target banks. A failed \(Bs\)-fiber then costs at most \(E_j=C_jK^{-1}\frac{B}{B-d_j-1}M^{(B-d_j-1)s}\) in the true native row for the target prior \(\rho_j\); test \(B>d_j+1\). Fixing the original optimal same-sign witness on the bad source set and deleting its actual conflicts with a drawn target packet yields bad-source rank at most \((1-b_j)/(1-b_jE_j)\) when \(b_jE_j<1\). If a **single** source prior \(\rho\) has genuine stable and/or clique packets with unaries \(a_\sigma\rho\) for the signs being used, each bad-set rank is at least \(a_{\sigma_j}\rho(\mathrm{bad}_j)\), by expected old weight on that same set. Hence
\[
 \rho(\text{all literal one-hop fibers usable})\ \ge\
 1-\sum_j \frac{1-b_j}{a_{\sigma_j}(1-b_jE_j)} .
\]
This is a simultaneous first-step guarantee, e.g. \(1-o(1)\) for any fixed macroscopic disjoint source and targets with uniform old conditional priors (equalized Lorentz packets in both signs); also valid for genuinely income-rich supplied thin priors. It does not show that the conditioned recipient fibers again have near-unit packet incomes or that all future cross signs are legal. No independence of the different failed-row events is taken.

**Exact capped target income at the original score.** On an actual target \(L\) use the old sign cost \(w\) and actual sign-consuming rank \(A\). Let \(r_L(D)\) maximize expected old weight of one genuine homogeneous target packet subject to \(w_y\Pr(y\text{ is in the packet})\le Dm_y\). Its exact finite LP is
\[
 r_L(D)=\min_{0\le f\le1}\left[\operatorname{rank}_{wf}(L)
                   +D\sum_{y\in L}m_y(1-f_y)\right].
\]
Indeed a probability law on actual homogeneous sets, including the empty set, is the primal; the shared probability constraint dualizes to the maximum over those sets. Cap multipliers can be truncated at one because a negative adjusted coefficient can be omitted from every actual homogeneous set. For the genuine union of a disjoint source \(C\) and \(L\), put \(A_{\rm union}=\operatorname{rank}_w(C\cup L)\). If \(E\subseteq C\) has every true target row \(\sum_{y\in L\cap N_\sigma(x)}m_y/\max(w_x,w_y)\le\epsilon/D\), then the same fixed-source union and actual cheaper-end deletion gives
\[
 \operatorname{rank}_w(E)\le\frac{A_{\rm union}-r_L(D)}{1-\epsilon}\quad(0\le\epsilon<1).
\]
The bound uses the real union, not the global budget if a stronger local one is already known. Several actual \(L_j\) with small enough total such deficits on the **same** \(C\) force one genuine common source, by rank subadditivity for one sign or by a separately proved relative rank floor for each sign. To obtain usable width of the good-source set as well, a rank margin alone is not enough; e.g., use such relative floors to control actual old mass of the union of bad sets. All unresolved foreign signs remain subject to the given record relation.

There is an original-optimizer lower bound on this cap income even for a nonflat \(L\). Put \(\nu=\mu_L\); normalize the old target weights by \(A\) only for the following witness-polytope calculation. Let \(\mathcal P\) be the downward closed convex hull of normalized incidences, and \(g_w=\min_{r\in\mathcal P}D(\nu\Vert r)\) (Astra R35 (6), one actual target). Put \(d=D\mu(L)/A\). Clip a minimizing vector \(r\) to \(r'=\min(r,d\nu)\), which remains in \(\mathcal P\) by thinning. Jensen and \(\log_+(r/(d\nu))\le r/(ed\nu)\) give
\[
  r_L(D)\ge A|r'|
  \ge A\exp\!\left[-g_w-\frac{A}{eD\mu(L)}\right]
  \ge \frac{\exp[-B_L(\mu_L)]}{\operatorname{rank}_{\rm opposite}(L)}
        \exp\!\left[-\frac{A}{eD\mu(L)}\right]
\]
on an actual proper \(L\). The last step is precisely \(g_w+g_{\rm opposite}=G_L+\log P(L)\le B_L(\mu_L)+\log P(L)\) with nonnegative single-sign gains and the original full comparison. With atoms \(\le a_L\) and \(\mu(L)\ge a_L^\vartheta\), choose \(D=a_L^{-\kappa}\), fixed \(\vartheta<\kappa<1\). The clipping loss in the exponent is \(o(1)\). A real row disproving exception at level \(\epsilon/D\) with \(\epsilon\ge a_L^{o(1)}\) yields usable width for any fixed \(\vartheta'>\kappa\), by the same cutoff integral with \(\gamma=s\). This gives an explicit narrow-bank budget from the old optimizer, but no guarantee that the true union rank surpluses are jointly below a fixed-source budget. It is not a strict global score contradiction.

Also let \(r\) be any fixed real prefix disjoint from \(B\) and consider each of the actual physical word cells \(T_\sigma\) of \(B\) on \(r\). For each wrong word pick a stable subset \(I_\sigma\) of the roots that require positive but get negative, and a clique \(C_\sigma\) of the roots that require negative but get positive. They respectively append to every stable or clique witness in the cell (these are separate budgets). With \(\eta,t\) from the full old score, proper nonempty \(T_\sigma\) satisfies \(P(T_\sigma)\ge e^{\eta-\xi}\mu(T_\sigma)^t\): put the old restricted weights into Astra R35 (2), and use \(p y_{T_\sigma}(\mu_{T_\sigma})\le1/\mu(T_\sigma)\) and \(\theta_{\rm act}\ge0\). Hence for the one desired word,
\[
 \mu(T_{\rm desired})\ge \mu(B)-e^{(\xi-\eta)/t}
  \sum_{\sigma\ne {\rm desired}}[(1-u(I_\sigma))(1-v(C_\sigma))]^{1/t}.
\]
A nonempty wrong cell costs at most the corresponding summand; empty cells can simply be omitted. This is a quantitative same-owner sufficient test, not a uniformly positive right side. For only positive requirements from a fixed \(h\) roots, old stable append credit alone is bounded by \(-\log(1-h(1/p+M))\) by §3.1, so it cannot be treated as a fixed positive multiple of \(t\) when \(1/p=o(t)\).

For soft aggregation instead of partitioning, take a genuine stable seed \(I\) outside \(B\); put \(U=u(I)\) and \(d_I(y)=\min(1,u(I\cap N(y))/u_y)\). For any real stable \(J\subseteq B\), cover \(I\)–\(J\) conflicts at each \(y\) by \(y\) or all its neighbors in \(I\), whichever costs less; the actual total cover costs at most \(\sum_{y\in J}u_y d_I(y)\). Average this inequality over one actual law of stable seeds (not independent marginal vertices), with mean \(U,d\). For \(0\le r<1\), \(u_y(1-rd(y))/(1-rU)\) is feasible; use an analogous clique law with \(V,e\) and its own scalar. Thus (2) requires the sum of the two gains
\[
 \sup_{0\le r<1}\{\mathbb E_\rho\log(1-rd)-\log(1-rU)\}
 +\sup_{0\le z<1}\{\mathbb E_\rho\log(1-ze)-\log(1-zV)\}
 \ \le\ B_B(\rho).
\]
Each term dominates the one-sided binary divergence with arguments \((\mathbb E_\rho d,U)\) or \((\mathbb E_\rho e,V)\) when the first is below the second, and zero otherwise: use \(\log(1-rd)\ge d\log(1-r)\) and optimize. No gain guarantee follows from an unmeasured soft charge.

**A limitation even on polynomially reached histories.** For every fixed \(\epsilon>0\), the old \(\mu\)-mass of either price stock \(\{u\ge(1+\epsilon)s\}\) or \(\{v\ge(1+\epsilon)s\}\) is at most \(p^{-c_\epsilon/s}\) eventually, where \(c_\epsilon=\epsilon/(4(1+\epsilon))\). For \(T=\{v\ge(1+\epsilon)s\}\), its clique number is at most \(k=\lfloor((1+\epsilon)s)^{-1}\rfloor\). For \(0<r\le1\), labels of \(T\) with \(u\ge r\) have independence number at most \(\lfloor1/r\rfloor\); the elementary binomial Ramsey upper bound gives their count at most \(\binom{k+\lfloor1/r\rfloor}{k}\le(2/r)^k\). Integrate at \(q=(1+\epsilon/2)/((1+\epsilon)s)>k\): \(\sum_T u_x^q\le 2^k q/(q-k)\). Since \(u_x\ge Km_x^s\), multiply by \(K^{-q}M^{1-sq}\) to bound \(\mu(T)\). The main negative log term has coefficient \((1-sq)/s=\epsilon/(2(1+\epsilon)s)\) times \((1-o(1))\log p\); both \(q\log(1/K)\) and \(k\log2+\log(q/(q-k))\) are \(o((\log p)/s)\). This yields the claimed bound; use complementation for \(u\). Under polynomial old unary density caps and after retaining polynomial mass, all fixed \(h\) actual roots thus have each price at most \((1+\epsilon)s\), except for superpolynomially small probability. The maximum possible append-only credit from those \(h\) roots is then bounded by \(-2\log(1-h(1+\epsilon)s)=O_h(s)=o(t)\); the same is true of the soft append formula above. This does not bound arbitrary feasible repricing on a genuine bank and cannot exclude a comparison with an even smaller charge.

## 4. Exact prescribed-order capacity and simultaneous pruning

Let \(R\) be the actual complete record relation in the given remaining \(h\)-role order after any external pins. At every physical prefix \(b\) of length \(i-1\) prescribe a finite nonnegative cap \(c_i(b,z)\). The score \(V_i(b)\) is the maximum chance of landing in \(R\) with real conditional selection kernels \(k_i(b,z)\le c_i(b,z)\), \(\sum_z k_i(b,z)\le1\); missing mass means abort. Normalize nothing after filtering. Set \(V_{h+1}(b)=1_R(b)\). Then
\[
 V_i(b)=\max_{0\le k(z)\le c_i(b,z),\ \sum k\le1}\sum_z k(z)V_{i+1}(b,z)
       =\min_{0\le q\le 1}\left[q+\sum_z c_i(b,z)(V_{i+1}(b,z)-q)_+\right].
\]
The recursion is exact by backward induction, branches using the same actual earlier labels. The second equality is fractional knapsack: fill in decreasing continuation value until cap or total budget is exhausted; a threshold value of the last used label is a minimizing dual, or use \(q=0\). This optimizes pointwise causal kernel caps, by itself **not** arbitrary global pair constraints. If an additional genuine old cap is separately known for the successful sublaw, the following deletions preserve it.

Suppose \(c_i(b,z)\le L m_z^{1-\gamma}\), with \(0\le \gamma<\vartheta<1\). For any failed stock \(F\) (its \(\vartheta\)-test fails at every \(a\le M\)),
\[
 \sum_{z\in F}m_z^{1-\gamma}
  =M^{-\gamma}\mu(F)+\gamma\int_0^M a^{-\gamma-1}\mu(F\cap\{m\le a\})\,da
  \le \frac{\vartheta}{\vartheta-\gamma}M^{\vartheta-\gamma}. 
\]
At step \(i\) cull all records of a prefix \(b\) whose **current viable** next fiber fails the test, where viable means extendible in the current record relation. In the fixed original kernel law the charge is at most its unconditional prefix mass times \(L\) times the displayed bound. Each prefix is charged once; over distinct prefixes at one level the weights sum to at most one. Iterating finitely many deletions therefore costs at most
\[
 hL\,\frac{\vartheta}{\vartheta-\gamma}M^{\vartheta-\gamma}.
\]
If less than \(V_1\) (or the known initial successful mass under such a law), a nonempty retained sublaw remains. In its support **every** viable prefix has a usable set of next labels, and **every** next label is physically extendible in the same pruned relation. If several compatible laws track original caps, use the actual supplied common funded measure for the pruning, not separate optimizers of each projection. For a law that must serve externally sampled histories, average bounds under their *actual* law rather than replacing it by a product prior. If every fixed external history must be served, an average does not prove a pointwise statement.

For exactly one remaining role \(i\) at a **fixed** physical prefix \(a\), there is also a closed form in terms of every given old cap \(C_J\), with no asserted renormalization. Let \(F(a)\) be the true legal fiber, and include the total cap one among the constraints not involving \(i\). Maximum possible old sublaw mass on this specific prefix is
\[
 \min\left\{\,\min_{i\notin J} C_J(a_J),\
       \sum_{y\in F(a)}\min_{i\in J}C_J(a_{J\setminus i},y)\right\}.
\]
Each projection omitting \(i\) bounds total mass on this prefix, and each projection including \(i\) independently bounds the mass of each individual \(y\). Scale the pointwise minimum to attain this expression. The formula generally cannot be summed over prefixes because it would spend shared projection caps again. In §2 even when the external pin is free, the row budget is \(\le K^{-1}qM^{1-s}\), and any law supported on the residual stock has KL at least \(\log(\mu(B_i)/(qM))\) vs. the conditional old bank by log-sum. Thus the failure is simultaneously visible in actual atomic, flat, native and conditional information scales.

A valuable relaxed choice is **fixed** \(0\le\gamma<\vartheta<1\) (instead of \(\vartheta=Bs\)). Its loss under fixed-power \(L\) is \(p^{-\omega(1)}\). A surviving \(\vartheta\)-usable actual stock does permit local same-owner re-entry for fixed finite replay, though not a new unproved cross-bank sign. Indeed set \(W=\{x\in F:m_x\le a\}\) with \(\mu(W)\ge a^\vartheta\), choose fixed \(d>1/(1-\vartheta)\), and minimize \(P(T)/\mu(T)^{ds}\) on \(W\). Old floor and comparison with \(W\) give
\[
 \mu(T)\ge K^{1/((d-1)s)}\mu(W)^{d/(d-1)}
       \ge a^{d\vartheta/(d-1)+o(1)}.
\]
Use \(\log(1/K)=O(\xi\log p)\) and \(\log p\le(1+o(1))s\log(1/a)\). Thus \(a/\mu(T)\le a^\epsilon\) for fixed \(\epsilon>0\) eventually. Dot-2 R27 §3 applied within \(T\) at exponent \(ds=o(1)\), with the final \(4ds/3\) minimization, works at \(k=\lfloor\exp(c/(ds))\rfloor\); the normalized atom is \(o(k^{-L_0})\) for every fixed \(L_0\). Retain at least \(e^{-12}\mu(T)\) for exact local relative rank and internal mixing. On this actual \(T'\) the effective inverse-degree \(p\mu(T')^{-s/\xi}\) has logarithm \(o(\log(1/a))\), so all fixed-power sample sizes thereof have collision probability \(o(1)\); the old omission criterion for justified present types also follows as in Astra R28, since \(\mu(T')\gg K^{-q_F}a^{1-sq_F}\) for fixed \(q_F\). This checks real re-entry, not old-\(p\) flat caps on the new stock. The obstruction in §2 fails even this relaxed width.

**A weaker finite-horizon trigger in measured old quantities.** Let \(W\) be a true cutoff stock of mass \(w\), atoms \(\le a\), \(G=\log(w/a)\), \(L=\log(1/a)\), and let \(\beta=P(W)/(Kw^s)\). For a real minimizer of \(P/\mu^{\theta_0}\) on \(W\) at \(\theta_0>s\), the same comparison gives
\[
  \mu(T)\ge w\beta^{-1/(\theta_0-s)},\qquad
  \log(\mu(T)/a)\ge G_0:=G-\log\beta/(\theta_0-s).
\]
Choose a fixed desired finite branching bound and take \(k\) larger by the fixed final rescaling factor of Dot-2 R27 §3. Choose \(\theta_0>s\) below \(r_k/4\) there. With \(C\) the selected target width factor of that result and \(M_0=\max(C,4)\), \(G_0\ge \log(400M_0 k^2)+3\) suffices for the atom rounding at every permitted local scope of relative width \(\ge e^{-3}\). The final \(4\theta_0/3\) minimization gives \(T'\) of mass \(\ge e^{-12}\mu(T)\), exact relative ranks there and the smaller \(k\) scope stated by Dot-2. For every justified present unmarked motif with omission exponent \(q_F\), it certainly occurs on \(T'\) if \(G_0-12>q_F(sL+\log(1/K))\): omission and old singleton floor together would give \(\mu(T')\le K^{-q_F}a^{1-sq_F}\). Thus this finite-horizon **local** trigger can use a mass far smaller than \(a^\vartheta\) for any fixed \(\vartheta<1\). For all fixed powers of the effective inverse-degree \(Q=p\mu(T')^{-s/\xi}\) to have collision probability \(o(1)\), a sufficient stronger condition is \(G_0\gg \log p+(s/\xi)L\), since \(\log Q\le\log p+(s/\xi)(L-G_0+12)\). There is no inferred width or absolute source-law claim on another or arbitrarily pinned bank.

For an explicit trigger near the original atomic scale, fix a finite target count, maximum omission exponent \(q_*\), and replay maximum power \(A_*\). Pick small fixed \(\theta_0>0\) for the stated mixed-scope target count, \(D>2/\theta_0+q_*+2\), \(J>2A_*+2\), and set \(\theta_*=1-Ds-Js/\xi\). The condition
\[
  w=\mu(F\cap\{m\le a\})\ \ge\ e^{20} p^J K^{-D} a^{\theta_*}
\]
implies the finite-horizon trigger. Indeed \(w\le1\), \(P(W)\le1\) and \(w\ge a\) in the nonempty cutoff being tested; hence \(\log\beta\le sL+\log(1/K)\). The displayed condition gives
\[
 G_0-12\ \ge\ 8+J(\log p+(s/\xi)L)+q_*(sL+\log(1/K))
\]
eventually, since \(1/(\theta_0-s)<2/\theta_0\). This checks all finite omissions, mixed-scope atom cutoffs (the margin grows with \(\log p\)), and every sample collision test up to \(Q^{2A_*}\). For a real fixed-order law with pointwise caps \(\le p^{A'}m_y^{1-\gamma}\), \(\gamma=O(s)\), prune using **this** specific test: the §4 tail charge is at most \(h e^{20}p^{A'+J}K^{-D}\frac{\theta_*}{\theta_*-\gamma}M^{\theta_*-\gamma}=M^{1-o(1)}\). Consequently already funded compatible mass \(\ge M^\sigma\) for any fixed \(0<\sigma<1\) suffices for this finite-horizon local width. This can be much smaller than every inverse power of \(p\); the atom lower bound itself is not a lower bound on that funded mass. In particular a genuine singleton is not promoted to reusable width.

## 5. All-projection caps without sorting: a paid atom-inversion test

Suppose an actual sublaw \(\pi\) on fully signed, distinct records has mass \(\ge p^{-D}\) after retention, and every nonempty projection is bounded by \(L\prod_{j\in J}m_{z_j}^{1-ds}\), \(L\le p^A\), fixed \(d,A,D\ge0\). For the prescribed order, assume each retained record satisfies the measured atom constraint
\[
 m_{z_i}\le p^{C/s}\left(\min_{j<i}m_{z_j}\right)^{1/\kappa},
 \qquad i>1,\quad \kappa\ge1,\ C\ge0\quad\text{fixed}.
\]
Then with a fixed \(B>d+\kappa d(h-1)+C\kappa d(h-1)+A+D\) with a positive margin, all viable prefixes of the given order can be made \(Bs\)-usable by removing \(o(p^{-D})\) mass. No change of order or bank, and no independence assumption.

For a typed earlier context \(b\) on \(r\) positions, use \(a=\min(M,p^{C/s}(\min_jm_{b_j})^{1/\kappa})\), or \(M\) for the empty context. The same test applies to all subsets of the earlier positions if desired, because dropping past positions increases the RHS. For failed fibers the integral above with \(\gamma=ds,\ \vartheta=Bs\), stopping at \(a\), gives charge in the next coordinate at most \(\tfrac B{B-d}a^{(B-d)s}\). The past density costs at most \(p^{C\kappa dr}a^{-\kappa drs}\) times genuine old product mass. Summing the latter over distinct contexts gives at most one, so even all earlier subsets cost at most
\[
 h2^{h-1} L\frac B{B-d}p^{C\kappa d(h-1)}
                         M^{(B-d-\kappa d(h-1))s}.
\]
This is \(o(p^{-D})\) by the original atom ceiling. Conditions on external Dirac pins are not automatically caps; start a policy at those fixed labels only if its subsequent funded relation has actually been proved. A second proof of this test was obtained independently by the audit worker.

**Counterexample to removing atom comparability when using only full projection caps.** Let two disjoint roles \(X,Y\) each have original mass \(1/2\), with \(n\) equally weighted \(Y\)-labels, and \(nt\) equally weighted \(X\)-labels partitioned into \(n\) groups of \(t\). Join each \(X\)-label only to its own \(Y\)-label. Take the uniform probability on those \(nt\) actual edges, with \(s\to0\), \(n=\lceil p^{1/s}\rceil\), \(t\) arbitrarily large subject to \((2nt)^{ds}\ge 2(2n)^{1-ds}\) for some fixed \(d>0\). Then \(M=1/(2n)\), the sparse degree is at most \(1/(2n)\le1/p\), and all nonempty projections are bounded by the stated caps with \(L=1\): the joint density ratio is \(2(2n)^{1-ds}/(2nt)^{ds}\le1\); both unary ratios are at most \(2/(2n)^{ds}\) if \(d\) fixed, eventually \(\le1\). In order \(X,Y\), each genuine positive next fiber is a singleton of mass \(M\); there is no nontrivial \(\vartheta\)-width for any \(\vartheta<1\). In the opposite order the first \(Y\)-bank is usable; choose \(t\) large enough that \(m_X^{Bs}\le1/(2n)\) in the second step. Thus all-projection capacity can be one while the fixed-order Bellman value with uniform unary receiver cap \(m^{1-ds}\) is at most \(M^{1-ds}\). This explicit graph is **not** a full old optimizer; it isolates a gap between the two types of capacity.

## 6. Measured joint information, native replay, and completed narrow roles

For any given finite family of original projection measures \(C_J\) on \(R\) (including any desired unary/pair caps), let \(c_*\) maximize actual mass under these caps and total cap one. For a probability \(Q\) on one complete physical relation \(R\), put \(T_Q(r)=\max(0,\max_J\log[Q_J(r_J)/C_J(r_J)])\) with the usual infinite cost if a positive marginal is forbidden. Then \(Qe^{-T_Q}\) obeys every original cap simultaneously by integration over the tested projection. Conversely an optimal legal mass \(c_*>0\) normalized to \(Q\) has \(T_Q\le\log(1/c_*)\). Consequently
\[
 c_*=\sup_Q\mathbb E_Q e^{-T_Q},\qquad -\log c_*=\inf_Q\mathbb E_Q T_Q.
\]
The second identity uses Jensen for every \(Q\), with equality of the infimum from the normalized optimizer; if \(c_*=0\), every \(Q\) has infinite mean. For finite histories this gives both a true common budget and the sharp obstruction. It does not derive \(Q\) or bound its information using separate actual marginals.

There is an exact causal version. For earlier observed indices \(S_i\subseteq P_i=\{1,\dots,i-1\}\), let each substochastic kernel on the given bank range independently in a compact convex cap set \(\mathcal K_i(x_{S_i})\). Take the supremum \(V\) of the mass assigned to \(R\) by the product of those actual conditional kernels. Gibbs' finite variational identity for each sublaw, then minimization over the independent kernels and the entropy chain rule, give
\[
 -\log V=\inf_{Q(R)=1}\sum_i \left[I_Q(X_i;P_i\setminus S_i\mid S_i)+
 \mathbb E_{X_{S_i}}\inf_{k\in\mathcal K_i(X_{S_i})} D(Q(X_i\mid X_{S_i})\Vert k)\right].
\]
Here \(I_Q\) refers to the variables indexed by the displayed sets, not to the indices themselves. KL against a subprobability is unnormalized. Conditional kernels off the support of \(Q\) can be arbitrary. The equality introduces no assumption that the successful \(Q\) factors; the first cost charges precisely its residual memory. Extra nonlocal cap constraints are not encoded automatically; use the previous projection identity or certify them directly.

There is also a simple finite shortcut for **completed** pins: if the remaining real joint sublaw of mass \(m\) has unary \(\pi_j\le L_j\mu\) and the only new incident requirements to \(r\) fixed exact pins are \(k_j\) nonedges in the sparse orientation plus collision exclusion, delete actual failures. The loss is at most \(\sum_j L_j(k_j/p+rM)\); with disjoint banks/pins the collision term is zero. This uses a union bound on the same sublaw and preserves every original cap. A completed narrow role therefore needs no new re-entry in that regime. A single genuine sparse-positive future requirement is enough to invalidate this shortcut, by §2.

**A still-frozen prefix can use a finer atom scale.** Suppose a fixed prefix \(a_P\) is of mass \(Z=\pi_P(a_P)>0\) in a real record measure whose projection caps are \(L\prod_{i\in J}m_{z_i}^{1-\gamma_i}\), fixed \(0\le\gamma_i<1\). In its actual slice the remaining projection cap multiplier is
\[
 L_P=L\prod_{j\in P}m_{a_j}^{1-\gamma_j}/Z.
\]
Let \(M_P\) be the largest remaining original atom used in that slice. If \(L_P\le M_P^{-c}\) for \(c\ge0\) and \(c+\sum_{i\notin P}\gamma_i<\vartheta<1\), the conditional law loses at most \(O_{h,\vartheta,\gamma}(M_P^{\vartheta-\sum_{i\notin P}\gamma_i-c})\) when pruned in nonincreasing remaining atom order. Proof: partition by actual atom permutations; at each priced context with smallest earlier atom \(a\), every next atom is at most \(a\). The partial projection price is bounded by the old prefix product times \(L_P\, \vartheta/(\vartheta-\gamma_i)\, a^{\vartheta-\sum_{\rm tested}\gamma_j}\) by the tail integral. Sum as in §5 and use \(a\le M_P\). On success, the weaker \(\vartheta\)-test gives the actual re-entry of §4. This can afford losses larger than fixed powers of \(p\); it does not prove a lower slice mass \(Z\), fixed order if sorting is forbidden, or flat future caps.

## 7. Two actual ways to supply the causal width budget

**Old Hall deficiency of a funded group at the same role.** For the requested sign, take a genuine old sign-consuming homogeneous source \(S\) of positive old weight \(W=w(S)\) and draw one global saturated homogeneous packet \(I\) of that sign's budget. Use closed sign conflicts as true flow arcs from \(S\) to \(I\). Replacing conflicts by an arbitrary physical \(X\subseteq S\) gives \(w(I\cap N_\sigma[X])\ge w(X)\). Thus weighted Hall gives a flow of the full \(W\) for every \(I\), with source and receiver weights those of their actual vertices. Let \(U\) be the actual next legal cell after **all** earlier signed and distinctness tests, not a surrogate; define
\[
 b(S,U)=W^{-1}\mathbb E_I\max_{X\subseteq S}[w(X)-w(I\cap N_\sigma[X]\setminus U)]_+ .
\]
This is the normalized true maxflow deficit after removing the allowed receivers \(U\), by the finite bipartite cut formula. Any full flow sends at least this fraction into \(U\) in expectation. Average, divide by \(W\) and trim to mass \(b(S,U)\). This yields an actual next-label subkernel on \(U\), capped at \(m_y/\max(w_y,W)\le K^{-1}m_y^{1-s}\), since any single packet sends at most \(\min(W,w_y)\) to the genuine label \(y\). A bit on another marked port is used only if it was tested in the definition of \(U\). To repeat for \(h\) roles, it suffices that at each step the mean \(b(S,U)\) under the *actually reached normalized prefix law* is \(\ge p^{-D_i}\), fixed \(D_i\). Then the one actual full record mass is \(\ge p^{-\sum_i D_i}\), by the conditional multiplication rule. Successive kernels have the pointwise cap above and every joint projection inherits its product by integrating out coordinates in reverse order. Section 4 then gives width in the prescribed order, with no atom comparison (choose \(B>1+\sum_iD_i+1\) eventually). Additional original pair resources are not free: if they are required beyond these product caps, certify them on that same law. On a universally nonusable \(U\), §4 bounds \(b(S,U)\le\epsilon_B\) for every genuine source \(S\). Such low Hall deficiency is not by itself a rank contradiction.

**A truly accepted forest envelope gives *all* exposure orders without atom inversion.** Take a fixed directed rooted forest on the roles and suppose a genuine record sublaw \(\pi\) of mass \(\ge p^{-D}\) is dominated by
\[
  \prod_i \eta_i(x_i)\prod_{e:j\to k} k_e(x_j,x_k),
\]
where \(\eta_i\) are old bank probabilities with \(\eta_i\le H_i\mu\), each \(k_e\) is sub-Markov against \(\eta_k\) at its child, and \(k_e(x,y)\le L_e/\max(w^e_x,w^e_y)\), \(w^e=u\) or \(v\), all constants \(H_i,L_e\) inverse-power bounded in the sense \(\le p^{O(1)}\). Any signs not encoded by the forest must already be paid in the successful support of \(\pi\). For any next role \(i\), charge every incident factor to the same physical endpoint \(x_i\) via \(w^e_{x_i}\ge Km_{x_i}^s\). Delete \(i\) and those incident factors from the envelope. The remaining factors on the resulting rooted forest have total mass at most one by summing leaves. Write \(\sigma^i_S\) for its genuine subprobability projection on any earlier \(S\) not containing \(i\). Then
\[
 \pi_{S\cup\{i\}}\le
   H_iK^{-\deg(i)}\left(\prod_{e\ni i}L_e\right)
   \sigma^i_S\otimes\left(m_{x_i}^{1-s\deg(i)}\right).
\]
In fact use only the \(h\) types \(S=[h]\setminus\{i\}\), deleting every full fiber through a fixed assignment of all other coordinates whenever its current nonempty fiber fails width. Once deleted that context never reappears. If the remaining relation is nonempty, every partial prefix can be extended to a full record of it; its next fiber contains that record's surviving full cofiber for the requested role, so is also usable by monotonicity. Using the failed-fiber tail at \(a=M\), summing original \(\sigma^i_{-i}\) once, the cost is at most
\[
 \sum_i H_i K^{-\deg(i)}\prod_{e\ni i}L_e\,
 \frac{B}{B-\deg(i)} M^{(B-\deg(i))s}.
\]
It is \(o(p^{-D})\) for one sufficiently large fixed \(B\). Thus in the same pruned relation all genuinely viable prefixes in every order are atom-usable. This is a width theorem for a supplied, already successful history law; a separate pair-flow from each bank does not constitute that envelope with successful joint mass.

The same cofiber argument gives an **all-orders width-only capacity** without any forest. For one real law \(\pi\) and \(d_i\ge0\), write \(L_i=\sum_z\max_y \{\pi(z,y)/m_y^{1-d_is}\}\) over contexts \(z=x_{-i}\). It deletes at most \(\sum_i L_i\frac{B}{B-d_i} M^{(B-d_i)s}\) with \(B>\max d_i\). Equivalently a finite linear packing program uses certificates \(\pi(z,y)\le\lambda_i(z)m_y^{1-d_is}\), \(\sum_z\lambda_i(z)\le1\) for each \(i\). Polynomial optimum implies all-orders width with a larger fixed \(B\). Conversely, on a nonempty subrelation where every full cofiber is \(Bs\)-usable, put the normalized product of \(m_y^{1-Bs}\) on that relation. Its conditional next law given \(z\) is at most \(m_y^{1-Bs}\), because the cofiber has total exponent-weight at least one: sum only over atoms \(m_y\le a\) in its width certificate. Thus capacity with \(d_i=B\) is one (include total cap one). This reverse implication certifies width, not arbitrary preexisting native cap tables. A simple measure of existence of a wide subrelation must not be used as if it were the original law extracted by the optimizer.

**Exact joint certificate with both original caps and all-orders costs.** Keep the original cap tables \(C_J\) on their actual projections, including a total cap. Append the cofiber constraints \(\pi(z,y)\le\lambda_i(z)\nu_{d_i}(y)\), \(\sum_z\lambda_i(z)\le1\), where \(z=x_{-i}\), \(\nu_{d_i}(y)=m_y^{1-d_is}\). Let \(v_*\) be the optimum actual record mass with all of these constraints. Its finite LP dual is
\[
 \min\ \sum_{J,b} C_J(b)\ell_J(b)+\sum_i b_i,\qquad
 \sum_J\ell_J(r_J)+\sum_i t_i(r)\ge1\quad(r\in R),\qquad
 \sum_y\nu_{d_i}(y)t_i(z,y)\le b_i\quad(i,z),
\]
with nonnegative entries (zero costs use the usual exact LP convention). Each \(\pi(r)\) gives the cover constraint; each \(\lambda_i(z)\) gives the last bound. This is a joint certificate, not a sum of unrelated slice prices. In particular let an integral deletion mean deleting projections at total original \(C_J\)-cost, or deleting individual entries of cofiber \(i,z\) at old \(\nu_{d_i}\) cost with budget the **maximum over** \(z\) for that \(i\), and require every genuine record to be hit. The minimum integral bill \(\tau\) satisfies \(v_*\le\tau\le(\#J+h)v_*\): any cover gives a dual, and threshold each contributor of an optimal fractional dual at \(1/(\#J+h)\). Every record has some contributor at least that threshold and each original bill scales by at most \(\#J+h\). This exact obstruction permits a common old price audit; it does not assert such deletion prices give a strict score improvement.

**Within a factor \(h\) of the thickest physical core, in the width-only capacity.** Define \(\delta_*=\max_{\emptyset\ne R'\subseteq R}\min_{i,z\text{ present}}\nu_{d_i}(F_{i,R'}(z))\), setting it to zero for an empty relation. With no native tables beyond total mass one, the above cofiber packing optimum lies between \(\min(1,\delta_*)\) and \(\min(1,h\delta_*)\). For the lower bound scale the Gibbs law on the maximizing core by \(\min(1,\delta_*)\) and use its actual marginals as certificates. For the upper bound peel full cofibers of weight at most \(\delta_*\); all records eventually disappear by the definition of \(\delta_*\), and each of the \(h\) families charges at most \(\delta_*\sum_z\lambda_i(z)\). For two uniform roles of \(n\) labels on each side and a true bipartite path with \(2n-1\) edges constituting the legal relation, \(\delta_*=1/n\) because every nonempty subgraph has a leaf, while mass \(1/n^2\) per edge is feasible. The upper factor two is approached. All the labelled endpoints are actual; nothing here claims a wide path-relative graph owner or the original cap bound when extra \(C_J\) are present.

**Operational fresh-panel version of the fixed-order test.** At each real prefix \(b\), independently reveal each actual eligible next label with probability \(\min(1,c_i(b,y))\) in a *fresh* panel; the policy must choose now without looking at future panels. Let \(P_i(b)\) be its optimal success probability and \(V_i(b)\) the Bellman value from §4 using \(c_i\). Then
\[
  (1-e^{-1})^{h-i+1} V_i(b)\le P_i(b)\le V_i(b).
\]
The upper bound follows from the actual reveal marginals. For the lower, greedy takes the highest next value on the revealed candidates. For each upper level set \(S\) of those values, the chance the panel meets it is at least \(1-e^{-\sum_{y\in S}c_i(b,y)}\), since a coordinate with cap \(\ge1\) is always revealed, and otherwise multiply failure probabilities and use \(1-c\le e^{-c}\). This is at least \((1-e^{-1})\min(1,\sum_{S}c_i)\), the constant comparison to the fractional knapsack integral over levels. Induct. This gives a finite physical success assay for a charged causal input in the appointed order, not a simultaneous independent product law on final labels. The offline case in §5's star fixture (one panel and both endpoints chosen *after* observing it) can be much easier. For example take \(p=2^k\), \(s=1/k\), \(n=2^{k^2}\), \(t=n^{2k-1}\), \(c=m^{1-s}\). An offline panel hits the \(Y\)-bank with probability \(1-e^{-\Omega(p)}\), and every distinct \(Y\)-group has a revealed \(X\)-label except with probability \(\le n e^{-\Omega(n)}\). Yet causally exposing an \(X\) first forces one \(Y\) next, whose panel probability remains \(p^{-\omega(1)}\) under any polynomial multiplier with fixed inverse atom exponent \(d s\). This audits precisely the order obligation.

## 8. First unresolved inference

Neither the full old pair of matched laws, the rank floors, the measured bridges of Dot-1/Dot-3 nor the internal mixed-scope theorem of Dot-2 supplies the **initial** surviving old-funded relation on the specified banks after an admissible, controllably selected prefix. In a correct formulation the prefix law must itself be generated/paid or the fixed suffix must already have positive funded reuse. The unknown is whether, under the original hypotheses and the actual construction's selector law, one can retain polynomial mass of such histories with enough remaining original capped capacity (equivalently an appropriate ordered kernel budget or a sufficiently cheap full-projection law), **or** violate the strict old comparison on the same carrier. For arbitrary externally pinned histories §2 prevents simply postulating it. Fixed finite width propagation, once its exact measurable input is paid, is not the source of the remaining gap.
