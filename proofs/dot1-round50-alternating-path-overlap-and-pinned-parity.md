# Round 50 — true endpoint overlap of opposite-sign paths

**PARTIAL.** Construct a genuinely shared, original-cap alternating cycle from two directed mixed paths. There is a quantitative result inside one true original stock, and a separate criterion on four prescribed banks. These are not a proof of arbitrary fixed-bank cyclic closure or general EH.

## 1. Four fixed banks and a genuinely common endpoint law

Let \(X,B,Z,D\) be four disjoint physical banks with actual old priors \(\rho_X,\rho_B,\rho_Z,\rho_D\). The requested paths on the SAME endpoints are \(X+B-Z\) and \(X-D+Z\). Fix \(\eta_B,\eta_D>0\). Pay the first positive arc of each path, respectively \(X B\) and \(Z D\), by the ordinary old product times \(\eta_B,\eta_D\) on their actual positive entries. Suppose in each of these two paid kernels both original relative row and column masses are at most one. For negative arcs use the actual nonedge restriction of the ordinary old product. There is no assumption of independence between endpoints after producing a path.

For the actual endpoints \(x,z\), put
\[
  r_B(x)=\eta_B\rho_B(N(x)),\qquad r_D(z)=\eta_D\rho_D(N(z)),\qquad
  a=E_{\rho_X}r_B,\quad c=E_{\rho_Z}r_D .
\]
The two real endpoint densities with respect to the SAME \(\rho_X\rho_Z\) are
\[
  Q_B(x,z)=r_B(x)-\eta_B\rho_B(N(x)\cap N(z)),\qquad
  Q_D(x,z)=r_D(z)-\eta_D\rho_D(N(x)\cap N(z)).
\]
There are no equality corrections since the role banks are different actual stocks. Write
\[
   e_Z=\sup_{u\in B}\rho_Z(N(u)),\qquad
   e_X=\sup_{u\in D}\rho_X(N(u)).
\]
On any actual desired endpoint mask \(W\subseteq X\times Z\), the common endpoint sublaw (pointwise minimum of these two paths, gated by W) has mass at least
\[
  \int_W r_B(x)r_D(z)\,d(\rho_X\rho_Z)
                   -a e_Z-c e_X .                                  \tag{50.1}
\]
Indeed \(r_B,r_D\in[0,1]\), so their minimum is at least their product, while the two integrated codegree bills are at most \(a e_Z\) and \(c e_X\) by integrating through the actual middle labels. With no extra endpoint test this gives \(ac-ae_Z-ce_X\). All signs and all μ-conditionals are on these named banks.

At each retained physical pair \(x,z\), independently choose the two **actual paths conditional on that SAME pair**. Each of the four original edge projections is then below its own original paid path marginal. The endpoint extra sign W, if required, is paid by ordinary product: the common density is \(\le1\). The positives also fit an original native multiplier \(1+pM\) whenever \(\eta_B,\eta_D\le p\), because the old original stable price satisfies \(u_x\le\mu(N[x])\le1/p+M\). To see this old price bound, replace actual conflicts with x in each globally saturated stable witness and average using the true matched weighted inclusions; the closed row handles witnesses containing x. Uniformly choose \(\eta_B\) as the reciprocal of the maximum of \(1/p\), the exact positive max row of \(\rho_B\) on X, and the exact positive max row of \(\rho_X\) on B. Then both caps on that sign-pair hold. Choose \(\eta_D\) in the same manner for Z,D. No such lower bound on \(a,c\) under arbitrary fixed banks follows from native maxflow alone.

**Optional second diagonal, actually paid.** Reject endpoint pairs where \(\max(Q_B,Q_D)<\theta\), losing at most \(\theta\) absolute old law mass. The full physical two-path record then has density \(\le\theta^{-1}\) times the product of its two original path factors: the conditional join divides by \(\max(Q_B,Q_D)\) on \(W\). After integrating over \(x,z\), its actual pivot-pair marginal is \(\le\theta^{-1}\rho_B\rho_D\), since the respective positive factors integrate to \(\le1\) against their old opposite endpoint priors, and the other factors are literal indicators. Thus a genuine desired pivot sign with ordinary wrong mass \(\delta_{\rm pivot}\) costs at most \(\delta_{\rm pivot}/\theta\); the retained pivot budget is paid after the indicated common scale. This is a closure test with two optional real diagonals, not an assurance of a desired positive diagonal with too little genuine acceptance.

A concrete positive entry into (50.1) comes from an already paid original positive receipt of mass m (cap multiplier L) on the literal first edge, if its actual retained arcs have \(\max(u_x,u_b)\ge v_*\): their ordinary density is at least \(m v_*/L\), hence \(a\ge\eta_B m v_*/L\). The analogous result for the other edge gives c. In the hard cold-price case \(v_*\) need not be inverse-power on any funded substantial stock. The exact unresolved same-bank inequality is \(ac\) above the two actual codegree/endpoint mask bills, not existence of two flows on other stocks.

## 2. A single actual stock: exact overlap estimate without guessed loops

Let \(\nu\) be a true probability on one actual stock and \(y\ge\max_x\nu(N(x))\), \(0<y\le1\), \(b=\max_x\nu_x\). Put \(d_x=\nu(N(x))/y\) and \(r=E_\nu d_x\). Use only strict signs. On the same mathematical carrier, construct the two literal paths \(+\!-\) and \(-\!+\) using positive off-diagonal transition \(\nu_z1_{x\sim z}/y\) and negative off-diagonal transition \(\nu_z1_{x\not\sim z,\ x\ne z}\). Their endpoint densities on \(\nu\times\nu\) are
\[
 \begin{split}
 Q_1(x,z)&=d_x-\nu(N(x)\cap N(z))/y-\nu_z\,1_{x\sim z}/y,\\
 Q_2(x,z)&=d_z-\nu(N(x)\cap N(z))/y-\nu_x\,1_{x\sim z}/y .
 \end{split}
\]
Consequently on any true endpoint mask W their common endpoint mass is at least
\[
    \int_W \min(d_x,d_z)\,d(\nu^2)-r(y+b).                         \tag{50.2}
\]
For the codegree term use \(\int\nu(N(x)\cap N(z))\,d\nu_xd\nu_z=E_\nu[\nu(N)^2]\le y^2 r\). For the possible endpoint-equality exclusions use \(\max(\nu_x,\nu_z)\le b\) and actual positive pair density \(yr\). In particular full overlap is at least \(r^2-r(y+b)\). This direct calculation improves merely completing the kernels with diagonal loops and discarding both loop fees: no synthetic label is ever used in the proof. Equivalently the two filled kernels would be \(P_+=A/y+\operatorname{diag}(1-d)\), \(P_-=J+yI-yP_+\); the commutator after dropping positive loops is controlled by the same measured grade \(d\), not by an assumed mean-degree threshold.

Couple the actual two paths once at the common actual endpoints, keeping their own old projections. All four labels are different automatically: an equality of endpoints or of the two middle labels would demand both true signs on the same pair; other collisions were excluded by strict signs. The output signs alternate. To choose another literal pair sign, use W for the endpoint diagonal; for the pivot diagonal, clipping small \(\max(Q_1,Q_2)\) again gives old ordinary domination \(\nu^2/\theta\), now because each positive kernel has old columns and rows \(\le1\). No fixed caller-provided four-bank system is produced by co-locating these roles; a subsequent random disjoint role split is prospective, not a transfer between assigned banks.

### Consequence on an actual moderately narrow original stock

Take \(\nu=\mu_T\), \(w=\mu(T)\ge p^{-c}\) for fixed \(c<1/2\), and \(y=1/(pw)\). The original proper-support two-sign row lower floor applied at every genuine residual inside \(T\) before half its mass is removed gives a positive raw maximum \(\ge(e p)^{-1}(w/2)^{1+\lambda}\) (atoms cannot supply it). Peel actual maximum rows, charging each unordered positive pair once. This gives
\[
    r=\nu^2(E^+)/y\ \ge\ c_1 w^{1+\lambda}
\]
for a fixed absolute \(c_1>0\) eventually; the first vanishing overshoot is immaterial. Hence \(y+b=o(r)\), using \(\lambda=o(1)\), and (50.2) supplies a genuine alternating law of mass \(\Omega(w^{2+2\lambda})\) before a fixed shared-resource factor. The old positive factor \(1/y=pw\) is within multiplier \(w(1+pM)\) relative to native prices at the original actual conditional prior. Negative factors are ordinary. On the full original world or on a near-full stock the mass is bounded below by an absolute positive constant; no mean-degree \(>1/(2p)\) hypothesis is needed. This statement concerns an unconstrained tuple inside the one actual measured stock; existence in an arbitrary assigned private role remains open.

## 3. All fixed polynomial-width SINGLE stocks admit such an actual alternating law

The width \(p^{-c}\) with \(c<1/2\) above is only needed to use the whole chosen stock without preparation. In ANY given true original stock S of polynomial old width, there is an actual substock T of polynomial old width and alternating-circle mass bounded below by an absolute constant before polynomial native scaling. The signs inside the two shore pairs need not be prescribed.

First obtain a literal substock of constant relative width with one genuine sign of conditional average density at most \(1/512\). For any original width \(\ge p^{-c}\), \(c<1\), use the original positive row bound directly for sufficiently large p. For general polynomial S use the fixed-tolerance weighted quantitative Rödl transfer in [R47 (47.1a)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/5f08088dc29b70c449645136c8793224d335aa00/proofs/dot1-round47-same-bank-original-rank-closure.md): it gives a fixed relative-mass submeasure with small actual signed energy. Independently retain physical labels with the submeasure-to-original ratios. Vanishing maximum old conditional atom gives width concentration and Markov controls the total actual signed edge mass, so a literal restriction with its ORIGINAL conditional prior has density below the stated constant (choose fixed tolerance sufficiently small). No synthetic graph becomes the owner.

On the current actual substock let \(d_j\) be that same sign's average. Delete rows of conditional degree \(>2d_j\); at least half the actual stock remains. Its genuine max row is \(\le4d_j\) under the newly conditioned original prior. If its new mean is at least \(d_j/2\), stop: choosing \(y=4d_j\) gives \(r\ge1/8\), \(y\le1/128\), and (50.2) (with the roles of the signs interchanged if needed) pays a constant mass. Otherwise \(d_j\) halves. If this continues for \(\lceil2\log_2p\rceil\) stages, the surviving real width is still \(\Omega(\mu(S)p^{-2})\), but its chosen-sign mean is \(\le p^{-2}/512\), contradicting the original two-sign row lower floor and the genuine peeling average bound on that same polynomial-width residual. Thus this is a finite actual process. The chosen native scale \(1/y\) is at most \(p^{1+o(1)}\) by that very same mean floor. This is a fixed SINGLE original scope result; it is not an arbitrary four-preassigned-bank theorem.

## 4. One completely prescribed four-bank parity gate

Suppose \(B_1,\ldots,B_4\) are disjoint actual role banks with original priors \(\rho_i\). All four adjacent interfaces have their full actual binary sign tables \(\chi_i(x_i,x_{i+1})\in\{\pm1\}\). If ONE named adjacent interface has the following true robust both-sign property, there is a paid odd-parity actual square (not any prescribed odd sign vector): on every genuine subcut of both relative widths \(\ge1/3\), the native maxflow of either actual sign is at least a fixed inverse power, with a fixed polynomial multiplier.

**Proof.** Write \(e\) for the actual original product probability that \(\prod_i\chi_i=-1\). If \(e\) is at least a small fixed constant, one of the eight odd profiles already has constant ordinary product mass. Otherwise choose a literal even anchor tuple \(u\) by averaging the four single-coordinate and four adjacent-two-coordinate odd-product slices under the true old priors. Their sum of means is \(8e\); on even anchors one has sum \(\le 8e/(1-e)\). Set \(g_i(x)=\chi_i(x,u_{i+1})\chi_i(u_i,u_{i+1})\). The single-replacement slices say the analogous left variation equals \(g_i\) except on a true stock of error \(O(e)\); the adjacent-two-coordinate slices then give
\[
  \chi_i(x,y)=\chi_i(u_i,u_{i+1})\,g_i(x)g_{i+1}(y)
\]
except for total old ordinary error \(O(e)\). This follows by writing out the three varying signs in the even-product equation; the fourth stays fixed. Trim real row exceptions of total width \(O(\sqrt e)\) so each retained row has at most \(O(\sqrt e)\) wrong fraction on each adjacent actual interface, from both directions. Choose the largest gauge cell in each bank, fixing one literal bit per role: the retained cells have width \(\ge1/3\), and the predicted fixed sign vector on them has even product.

On the named robust interface buy the CONTRARY sign using its verified true old native mincut on these exact cells. Append the two remaining original labels independently in their corresponding retained cells. Each of the other three edges realizes the fixed predicted sign with joint conditional success at least \(1-O(\sqrt e)\): incident to one paid endpoint use its literal row control, and between the two fresh draws use the same old row control or the averaged ordinary error. Thus the original square really is odd. The original contrary native resource remains under its cap, all other pair projections follow from the old paid terminal unaries and fresh ordinary products, with one constant or polynomial rescaling for the old cell widths. The true joint law is one native factor and three actual sign/cell gates; no arbitrary forbidden diagonal was inferred. In the actual normalized optimizer two adjacent macro banks give the robust cut premise by the old stable/clique comparison of [R49 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90f229368af5b1ee3b7d0a532b627c73b2e9a264/proofs/dot1-round49-separated-majority-cycle-trace.md), while the other two actual banks need not be macro. This fixes the WHOLE frame, but does not choose which odd profile occurs. General pinned mixed-sign closure remains open.

### Stronger: one literal middle profile supports both closing signs

Under the same one-interface robust both-sign premise, some one fixed 3-bit path profile on the other three interfaces admits a polynomial paid closing law for EACH choice of sign on the named interface. This is stronger than obtaining some odd parity, and still does not select a preassigned profile.

Name the robust edge AB, the true alternate path A–D–C–B. Set a small threshold \(\kappa<\min(10^{-4},\,m/600)\) with \(m\) the guaranteed subcut native mass. If for every path profile one of the two AB signs has no paid cyclic product law of mass \(\kappa\), declare its opposite the default sign \(\phi\) for that profile. Testing the raw product on the original priors is among the allowable laws, so the actual prediction \(\chi_{AB}=\phi(\chi_{AD},\chi_{DC},\chi_{CB})\) fails with raw probability at most \(8\kappa\). Condition the two middle labels on the majority CD bit (probability \(\ge1/2\)), not independently after this conditioning. The real predictor now has form \(F(f_a(d),g_b(c))\), for one Boolean two-input map F and a fixed true conditional \((c,d)\) law; its average raw error across the unchanged independent \(a,b\) is \(\le16\kappa\).

There is one rectangle \(U\times V\) with both widths \(\ge1/3\), and one sign t, on which the predictor outputs t with conditional probability \(\ge1/4\) for EVERY \((a,b)\). For a constant F this is immediate. If F depends on one input, take the half of that bank with the same majority output. If exactly one input corner differs from the other three, take a \(\ge1/3\)-width stock where its triggering marginal has probability at most \(3/4\), if either bank has one; the common output then has probability \(\ge1/4\) everywhere on the resulting rectangle. Otherwise each bank has a \(>2/3\)-width stock with its trigger probability \(>3/4\); their simultaneous corner has probability \(>1/2\) by the true same-context union bound. The remaining Boolean maps are XOR and XNOR. Fix one actual \(b_0\) with mean error over \(a,(c,d)\) at most \(16\kappa\). For each a the actual \(f_a(d)\) is close in mean to one of \(g_{b_0}(c)\) and its opposite, with the choice determined by \(\chi_{AB}(a,b_0)\) and the XOR convention. Keep the larger sign class and discard rows with disagreement probability \(>1/8\); the retained width is at least \(1/2-128\kappa\ge1/3\). Now the approximate predictor depends on b and the genuine middle labels only. Choose a majority output t on a half-width stock of b; then for every retained \((a,b)\) the true predictor outputs t with probability at least \(1/2-1/8\).

On that same literal rectangle, buy the CONTRARY true AB sign under the actual conditional old subcut priors, then scale by \(\rho_A(U)\rho_B(V)\) so the original AB cap is respected with its stated multiplier and its mass is \(\ge m/9\). Independently sample the actual ORIGINAL middle proposals, gating on their majority CD bit. At least \(m/72\) of this raw law disagrees with the predictor. Some one path profile contributes at least \(m/576\). This contradicts its declared small alternative: the retained law uses ONE genuine native AB factor and three real old indicator masks, with every other pair projection under the old product by its actual unaries. Both choices of AB sign on one common path profile are therefore funded. This argument imports neither an assumed same-label identification nor independent replacement of the actual CD condition.

## 5. Two prescribed marker banks, one fixed near-full donor domain

Here the two external marker banks are prescribed; no guard–guard sign is asserted. Take actual disjoint A,B with old priors \(\tau_A,\tau_B\le p^C\mu\) outside one fixed D of width \(1-O(p^{-c_0})\), \(c_0>0\). There is a polynomial old-paid law with distinct real \(a,b,z,w\), \(z,w\in D\), and the actual four signed bits
\[
           a\sim z,\quad b\not\sim z,\quad b\sim w,\quad a\not\sim w .
\]
This theorem may use very thin actual private rows; its two pivot banks are not independently prescribed. It can in fact be supplied by a product of the two indicated positive factors and true old sign masks, enabling the conditional extension test from R48 after its old resource audit.

**Original escape-flow input.** For any original source \(S\) of polynomially dominated prior \(\sigma\), disjoint from an actual near-full donor stock \(T\), draw a true original flat stable packet of income \(g=p^{-o(1)}\) and weighted inclusion \(g\sigma\). Independently draw the original global saturated stable law and restrict it to T, of income \(\mu(T)\) and weighted inclusion \(\mu|_T\). The weighted actual conflict matching of these two old stable packets pays a positive subflow of mass \(\ge g+\mu(T)-1\), true unaries \(\le g\sigma,\mu|_T\), pair cap \(\le g\sigma_x\mu_y/\max(u_x,u_y)\). Existence of the flat source law is the original layer-cake packet bound using \(\alpha(F)\ge e^{-\xi}\mu(F)^t\) on true stocks. The source and receiver are disjoint, so conflicts are real positive arcs, not equality.

Buy two such actual positive escape flows into that SAME fixed D, one from each prescribed marker bank, and draw them independently. For a fixed genuine marker, the opposite flow has original donor marginal at most \(\mu\), so a wrong cross positive edge costs at most \(1/p\). The DONOR–DONOR positive bit costs at most \(1/p\) as well, by independence and both original donor marginals. Label coincidences between the donors are already impossible after the crossed negative bits are checked (they would force a true positive arc to be negative). Thus the original four-role law has mass at least the product of the two purchased masses minus \(3/p\), and also gives \(z\not\sim w\). Every new pair is one independent cross-flow pair, with the appropriate old ordinary bound; all original positive native caps are unchanged. The guard–guard sign is free. If two donor banks need to be named after this construction, a prospective random split of D retains a fixed fraction and then can itself be fixed before the draws; this does not authorize preassigned arbitrary donor banks.

### A paid private-pair prefix under the original planted history

If the original law already plants a genuine \(q\in D'\) and then independently draws the two genuine guards from its true old positive fibers, use the escape-flow argument at that SAME q with \(T_q=D\setminus(N(q)\cup\{q\})\), which is near-full uniformly. On each q use one actual positive old receipt from each true \(q\)-conditioned guard prior to \(T_q\), then take their product **conditional on the same q**. Both guarded source laws are polynomially dominated by the R35 verified planting margins; flat incomes can be chosen uniformly \(g=p^{-o(1)}\) by the same rank bound. Total actual mass before the next checks is at least \((g-\mu(T_q^c))^2\). The wrong cross positives cost at most \(2g/p\) because the opposite donor's true marginal is \(\le\mu\) given q; a donor–donor positive or equality costs at most \(1/p+M\) by the same true marginals. Thus polynomial mass remains on one shared original five-role law: q sees both guards, z,w have the exact private words, both miss q and each other. Its \(q,a,b\) projection is pointwise at most \(g^2\) times the original planting law. All old pair caps hold after one polynomial scale, using actual source fibers \(\tau_i(\cdot\mid N(q))\le p^h\tau_i\). A separately selected rare event in the guard pair law need not survive, and there is still no actual vertex that sees simultaneously q,z,w while missing both guards. This is the exact remaining apex gate, not separate private incidences any more.

## 6. Correct the unnecessary scale loss in R49

For the [exact aligned-class payment](https://github.com/redlydi/Erdos-Hajnal-Research/blob/90f229368af5b1ee3b7d0a532b627c73b2e9a264/proofs/dot1-round49-aligned-classes-original-rank.md), the condition \(Bt^2\log p\le(1-\zeta)\log(1/t)\) can be removed. After the macro-bank comparison, the two adjacent true small banks \(B_2,B_4\) have width going to zero. Pick S as the LARGER of those two physically retained banks, of width \(m\); the near-full opposite set Z loses at most \(2m+p^{-\Omega(1)}\), not twice a coarse upper bound expressed in t. The exact class case gives true anticompleteness to EITHER small bank, so its original stable weight satisfies
\[
   e^{-\xi}m^t \le 2m+p^{-\Omega(1)}.
\]
This is impossible: \(m^t/m\to\infty\), while \(m^t\ge p^{-Bt}=p^{-o(1)}\) retains the polynomial holes as negligible. In the robust version use the exact same actual old native discrepancy bound on the final chosen S to both opposite class pieces; it suffices to have it for BOTH possible choices of S. A bound verified only on the smaller small bank cannot be used by silently relabeling the budgets. The option to pick the larger bank is within the SAME original partition and does not change any original role labels. Near-full cover, actual aligned classes (or the separately verified approximation), and the native error bills are still essential.

**Open.** The new common endpoint calculation is exact and paid at its actual gates, but its degree-codegree slack on four preassigned banks is not forced by full optimizer comparisons proved so far. The broader EH conjecture remains open.
