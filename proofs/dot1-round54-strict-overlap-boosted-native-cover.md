# Dot-1 Round 54 — Strict overlap below the bare income scale

**PARTIAL.** On the stabilized original optimizer, strict overlap holds at a bare packet-income scale that can be exponentially below s, using the final prepared source exponent itself. We also obtain an exact condition for unequal sources and a new randomized genuine failure-multicover radius gain. Neither implies universal strict overlap.

Notation and scope: [Astra R35–R36](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d42fb8596ab5119a2b3347cb5f644122070ff076/proofs/astra-round36-strict-overlap-final.md), actual marker priors tau_A,tau_B at an old plant, literal common stock U and source mu_U; \(P=\log p,\lambda=s/\xi\to0,t=s+\xi,K=e^{-\xi}p^{-\xi}\). For each source fix its **final prepared** domination \(\rho_i\le A_i\mu\) with \(A_i\le C p^{L_i}\), constants and exponents fixed. Target \(D_0=D\setminus U\) and sources are disjoint, and the original target hole is \(p^{-\Omega(1)}\). Use the same inherited original weights, original measure, and price caps throughout.

## 1. Exact harmonic replay of the stabilized rank dividend

The [verified Dot-2 LR theorem](https://github.com/redlydi/Erdos-Hajnal-Research/blob/60f1b4f067d89c61d5db97b471f8be6434dab3e4/notes/dot2-round37-local-rank-boost.md) applies in a chosen **stabilized hereditary class prior to picking the minimum-order owner**. Its input is a true present predecessor \(F=H^+-ij\) of an absent \(H^+\), with a fixed relative EH exponent for F-omitting graphs in that class. It uses the original (3), the atom bound \(M\le p^{-(1-o(1))/s}\), and \(\lambda P\to\infty\). The exact usable consequence, on ACTUAL U with \(\mu(U)\ge W_*=M\exp(C_H/(s\lambda))\), is
\[
 \alpha_u(U)\omega_v(U)\ge K\,\mu(U)^s\,e^{c_H/\lambda}.
\]
Outside that buffer use the old unboosted \(K\mu(U)^s\). The recurrence's constants \(c_H,C_H>0\) are fixed; no new predecessor class is selected after restricting a prior.

Let \(\sigma\le A\mu\) be any one of the true final priors, or a genuine residual source probability. Write \(q_*=\min(1,A W_*)\). For all literal subsets of sigma mass q, both individual old ranks are at least \(K A^{-s}q^s\), and at least this times \(e^{c_H/\lambda}\) if \(q\ge q_*\). Each individual rank is bounded below by the product since the other original budget is at most one. For a nonnegative test f, its descending quantile \(f^*(q)\) times the relevant bound is a lower bound for the true maximum old witness with the extra factors f (use the full level set in case of ties). Integrate the upper bounds on \(f^*(q)\) against Lebesgue measure on [0,1]. Downward closure of the convex hull of genuine witness incidence-price vectors now gives exact weighted inclusions \(b^\sharp(A)\sigma\), separately for stable and clique:
\[
 b^\sharp(A)=
 \frac{(1-s)K A^{-s}e^{c_H/\lambda}}
 {1+(e^{c_H/\lambda}-1)q_*^{\,1-s}}.                    \tag{54.1}
\]
Indeed separation from that downwards-closed hull can be done by a nonnegative test, and the quantile bound precludes every such separator. This expression integrates rather than pretending the boosted inequality holds on ultra-thin tails. For \(A\le Cp^L\), \(\log(AW_*)=-(1-o(1))P/s\), so the denominator is \(1+p^{-\omega(1)}\). If this proves income bigger than one, the full original budgets are already contradicted. Constant residual-domination losses give factors \(C^{-s}\) only, not a new exponent \(p^{-L's}\).

The weaker R46 energy improvement can also be integrated in the same manner by taking the larger of the two literal substock rank lower bounds on each quantile (not multiplying two independent bonuses).

## 1a. A finite-horizon strengthening of the same LR threshold

One need not discard the entire original atom budget in choosing the LR constant. In the actual pure split from the cited Dot-2 proof, with \(h=|F|\) and fixed replay sampling constant \(K_{\rm rep}\), set \(C=hK_{\rm rep}\), \(C_0=C+h\log2+\log8\). The exact log-width loss of one child is at most \(C d/\xi+C_0\) for the actual old \(d=\log[\alpha_u\omega_v/(K\,\mu^s)]\). Thus
\[
 d_{\rm child}\le(1+C\lambda)d-B,\qquad
 B=\log2-C_0s>0,\quad D_*=B/(C\lambda).
\]
If \(d\le D_*\), the bound stays \(\le D_*\) and the true width loss is at most \(\log2/s\) per step. The replay's maximum allowed sample logarithm in this range is \(\le K_{\rm rep}+\log2+B/(hs)\). With a sufficiently large fixed \(C_{\rm buf}\), the original buffer guarantees all
\[
 N(T)=\max\!\left(0,\left\lfloor
      \frac{s\log(\mu(T)/M)-C_{\rm buf}}{\log2}
   \right\rfloor\right)
\]
literal replays from T at this width cost. For instance choose \(C_{\rm buf}>(10h+20)(K_{\rm rep}+\log2+\log2/h)\), enlarge it for the original sampling constants, and use the exact buffer bound at each step. If \(d(T)\ge D_*\) there is nothing to prove; otherwise solve the one-sided affine recurrence and use \(d_{\rm last}\ge0\). This gives
\[
 d(T)\ge D_*\big(1-(1+C\lambda)^{-N(T)}\big).
\]
No continuous surrogate replaces a selected physical child. In particular every actual T with \(\mu(T)\ge\exp(-P/(2s))\) eventually has \(N(T)\ge \lfloor P/(3\log2)\rfloor\). One may replace \(c_H/\lambda\) in (54.1) by the resulting *uniform* boost
\[
 \Theta_p=D_*\left(1-(1+C\lambda)^{-\lfloor P/(3\log2)\rfloor}\right),
\]
now with rare-tail cutoff \(\min(1,A e^{-P/(2s)})\). Same quantile integral, same final source exponent, and no new constant-width step. For these fixed replay constants this is \((\log 2/C)/\lambda-O(\xi+\lambda^{-1}e^{-c\lambda P})\) for a fixed \(c>0\). The proof does not let H, the predecessor, or any of the prepared planting exponents vary with p. This sharpens the low-income threshold obtainable by this particular replay but does not permit the boost \(\Theta_p\) to exceed the real sparse toll arbitrarily.

## 2. Simultaneous flat receipt without changing any source exponent

Fix small row cutoff \(v_*\in(0,1/2]\), or use \(p^{-1/8}\), and common load \(\ell=v_*/4\). Greedily reserve one unused **actual** x whenever all residual-source rows
\[
 d_i(x)=\sum_{a:ax+}\sigma_i(a)/\max(u_a,u_x)
\]
exceed \(v_*\). Here \(\sigma_i\) is the normalized remaining supply from original \(\rho_i\). Buy \(\ell\mu_x\) on true edges of each arm in proportions \(\sigma_i(a)/\max(u_a,u_x)\), and subtract the used quantities before the next reservation. Each supply retains mass at least \(1-\ell\); since \(\mu_x\le u_x\) the purchases are coordinate-wise feasible, and the cumulative whole recipient pair cap uses at most the original \(\rho_i(a)\mu_x/\max(u_a,u_x)\). Thus every reserved x has all literal flat first receipts. Residual domination is only \(\sigma_i\le A_i\mu/(1-\ell)\). Denote by \(b_i\) the uniform exact stable income guaranteed by (54.1) at this last scalar; any stronger independently proved income is allowed.

At termination assign every unused x in \(D_0\) one truly failed arm, obtaining actual classes E_i with \(d_i(x)\le v_*\). For any original stable witness I in E_i append a genuine independent source packet of income \(b_i\) from that final residual supply. Delete cheaper endpoints of every actual conflict; the expected cost for each x in I is at most \(b_i v_*u_x\). Hence
\[
 \alpha_u(E_i)\le\frac{1-b_i}{1-b_i v_*},\qquad
 G_{E_i}\ge g_i:=\log\frac{1-b_i v_*}{1-b_i}.
\]
The right inequality holds for the full old price optimum (and the stable-only part) on the literal E_i and does not assume any special active vector there. If \(b_i=1\) and E_i is nonempty this immediately contradicts positive old ranks. We may set \(g_i=+\infty\) in odds formulas.

Write z for the mass of the true remainder O, which includes reserved W and the genuine outside D0 hole. Apply original proper comparisons on the actual partition \((E_i,O)\) and sum at their old probabilities. Let \(D_{\mathrm{rad}}=-\sum_B\mu(B)\log(p\,\mu(B)y_B(\mu_B))\ge0\), over the nonempty pieces. The old active vector sums out once. With \(q_i=\mu(E_i)/(1-z)\) and \(G_O\ge0\), log-sum gives
\[
 \sum_{\mathrm{used}\ i} e^{-g_i/t}
 \ \ge\ \exp\left[-\frac{h(z)}{1-z}
       +\frac{\eta+zG_O+\xi D_{\rm rad}}{t(1-z)}\right]. \tag{54.2}
\]
All pieces are genuine; if no E_i the desired reservation has already succeeded. In particular with slack \(\Delta=1-\sum_i e^{-g_i/t}>0\), the actual reserved stock has width at least \(c\,\Delta/\log(e/\Delta)\) minus the genuine target hole. This follows by the binary entropy inversion if \(z\le1/2\), and is immediate otherwise. The criterion even handles one genuinely weak source: if \(d=g_0/t\to0\) but \(d=p^{-o(1)}\) and both other true \(g_i/t\ge\log(8/d)\), then \(\Delta\gtrsim d\). It does not assert that the other two incomes are stronger in an arbitrary owner.

Also, irrespective of how warm sets intersect, each single tested cold stock has mass at most \(e\exp(-g_i/t)\), by summing just its original comparison and its literal complement. If \(b_i/t\to\infty\) for all three final sources, take constant \(v_*,\ell\). The common reserved W is then near-full, not merely a fixed-marginal transport whose support is inferred. If all \(b_i/t>\log 3\) with fixed margin, take v_* small enough for a fixed slack even without near-full width. Feed the resulting one real common W into [R53](https://github.com/redlydi/Erdos-Hajnal-Research/blob/3a90d0fed73532aa0ce2e7b34c1335c2a0b74760/proofs/dot1-round53-strict-overlap-shared-receivers.md): there \(D_A=D_B=W\) exactly on the same labels. Its real list refinements change the receiver space, not the source priors used to compute (54.1). All old plant restorations and true guard-sign scope restrictions still apply. The canonical unsigned case needs no extra sign restriction.

**Explicit income window below s.** Put \(b_{L_i}=(1-s)Kp^{-L_i s}\) at the **actual final** \(L_i\). For every fixed \(\varepsilon>0\), if
\[
  \log(t/\min_i b_{L_i})\le (c_H-\varepsilon)/\lambda,
\]
then \(b_i/t\to\infty\), and strict overlap holds in this range. In particular \(\min_i b_{L_i}\ge s\,e^{-c_H/(2\lambda)}\) suffices since \(s/t=\lambda/(1+\lambda)\). More finely any fixed positive margin above \(\liminf \min_i b_{L_i}e^{c_H/\lambda}/t>\log3\) suffices. For example, at the scalar level \(\lambda=P^{-a}\), \(0<a<1/2\), \(\xi P=c_H/\lambda+\gamma\log P\), \(0<\gamma<1-a\), the bare income is \(e^{-c_HP^a}P^{-\gamma-O(1/\log P)}\ll s\), but the enhanced income divided by t grows. This example only checks compatibility of parameters, not existence of hypothetical minimal owners. There is NO assertion about the much lower region where \(\xi P\) dominates \(c_H/\lambda+\log(1/t)\).

## 3. Genuine failure multicover with simultaneous radius gain

On one actual fixed stage (in particular the terminal one), suppose each real unreserved x has at least r genuinely failed arms, not merely one. On x choose independently a single failed arm, uniformly from its actual choices. More generally let the real selection probabilities \(p_i(x)\) be supported on the failures and satisfy
\[
 p\sum_{x\in N(v)\cap\mathrm{unreserved}}\mu_x p_i(x)\le a_i
 \quad\text{for every real row }v
\]
with fixed \(a_i\in(0,1]\). For r actual choices, \(a_i=1/r\) works. If only singleton-failure vertices have probability bigger than 1/2 and they contribute at most \(\theta/p\) in every true positive row, \(a_i=(1+\theta)/2\) works for the mixture using uniform choices among true failures.

Here is the weighted check of simultaneous radius. For any one original row and color, the assigned mass is a sum of independent variables bounded by M and variance at most \(M/p\). Bernstein for excess \(\varepsilon/p\), e.g. \(\varepsilon=1/P\), gives probability \(\exp[-\Omega(\varepsilon^2/(pM))]\) at that fixed row. Integrate over OLD \(\mu\) on the real rows and sum over a fixed number of colors; choose an assignment with negligible original mass of exceptional rows. There is no union bound over the number of vertices. Throw those real labels in the one remainder O. Now each remaining literal E_i has \(p\mu(E_i)y_{E_i}(\mu_{E_i})\le a_i+\varepsilon\) (atoms cost only \(pM\)), and every member is still a true failed row for its assigned source. Repeating the exact score sum with this measured radius yields
\[
 \sum_{\mathrm{used}\ i}(a_i+\varepsilon)^{\xi/t}e^{-g_i/t}
     \ge \exp[-h(z)/(1-z)].                             \tag{54.3}
\]
We dropped only favorable remainder terms, not any error transferred to another stock. For three sources, real duplicated failures and \(v_*=o(1)\), this lowers the common-receiver sufficient threshold to
\(b/t>\log3-(\xi/t)\log2+o(1)\) with fixed margin, where b is the actual older flat income in each residual source (including any legitimate boost). It would reduce the order to s with all three genuinely failed on a nearly-full stock, but that regime can also be rejected by the one-source near-full complement test. General failure of canonical J does NOT imply DUPLICATED native failure. The statement exposes a specific gain if real failure multiplicity or row-balanced failure is separately derived.

In the fully source-positive old-price regime of R53 one may also replace the constant 1/e by the slightly smaller \(\log3/3\), even without the multicover gain. Set \(q_i=e^{-G_i/t}\). The old clique cost lower is \( (1-o(1))(b/t)\sum_i 1/\log(1/q_i)\) and \(\sum_i q_i\ge1-o(1)\). For at most three terms the least possible limiting sum is \(3/\log3\). To check this, allow \(q_i=0\) with contribution zero and reduce to sum one by monotonicity and continuity away from q=1. The function \(\phi(q)=1/\log(1/q)\) is convex for \(q\ge e^{-2}\) and concave on the interval below, with \(\phi(0)=0\). If all three are in its convex range, Jensen is sharp at 1/3. If two are below it, the third is at least \(1-2e^{-2}\) giving more than \(3/\log3\) alone. For one small q use \(\phi(q)\ge(e^2/2)q\) and the tangent at 1/2 for the other two: the sum is at least \(2/\log2-(2/\log^22-e^2/2)e^{-2}>3/\log3\). Treat fewer terms by adding zeros or by Jensen for two. If real duplicated failures additionally give \(\sum q_i\ge2-o(1)\), the corresponding minimum is \(3/\log(3/2)\): either all q_i are in the convex range, or a small one forces another at least \(1-e^{-2}/2-o(1)\), whose cost alone exceeds that number. Thus \(\log(3/2)/3\) suffices in the latter actual geometry. These refinements still need genuine old negative source bill control (and, for the stronger one, actual duplicated failure), not merely ordinary positive density.

## 4. A near-full physical failure cover forced by canonical failure

This tests **first receipts**, not the final simultaneous tagged path. Unlike a nominated posterior obstruction, the cover is obtained from the full actual source neighborhoods and exempts a marker on its literal visible rows. Work on one R53-prepared slice. Let \(V_i=\{x:d_i(x)\ge p^{-H}\}\) for the two marker sides and \(V_U=\varnothing\). Fix an allowed polynomial native multiplier \(p^J\) and choose H,E beforehand large enough for R53 to handle receiver load \(p^{-J-1}\) and all original signs; L_i is recorded only after this preparation.

For source i define on real subsets \(B\subseteq D_0\)
\[
 f_i(B)=\mu(B\cap V_i)+
 \max\{\text{real native first flow into }B\setminus V_i\},
\]
with actual old source caps and pair caps \(p^J\tau_i(a)\mu_x/\max(u_a,u_x)\) on genuine positives, and no extra receiver cap in this auxiliary max. Let \(f_0(B)=\mu(B)\). Each f is normalized, increasing, and submodular. To see the only nontrivial point, the real flow term equals the minimum over retained source subsets S of
\(\tau_i(A_i\setminus S)+\sum_{a\in S,x\in B\setminus V_i}c_{ax}\).
For the union of two receiver sets use the intersection of their minimizing S's, and for intersection use their union. The source bills add exactly, and the two real edge sums do not increase. The visible contribution is modular, not a fictional positive edge.

A nonnegative common target load r can be physically supplied (with visible exemptions) iff \(r(B)\le f_i(B)\) for every genuine B and all four i. Indeed the i=0 constraints give the true receiver cap, and on invisible receivers the remaining constraints are exactly the mincut conditions for a real flow; visible receivers require no fabricated first receipt. Let m be its maximum total mass. If \(m\ge2p^{-1/3}\), keep the actual W of rows with \(r_x\ge(m/2)\mu_x\), of relative original mass at least \(m/2\). Downscale all necessary actual flows by \(p^{-J}\) and further to their common exact flat load \((m/2)p^{-J}\); this restores original physical pair caps. Visible exemptions are still actual. R53 then pays polynomial canonical J. Therefore on a failing sequence \(m<2p^{-1/3}\).

By finite LP duality there are nonnegative coefficients \(\lambda_{i,B}\) covering each x at least one time, with total cost \(\sum\lambda_{i,B} f_i(B)=m\). This fractional cover can be rounded to an actual partition \(D_0=E_0\dot\cup E_U\dot\cup E_A\dot\cup E_B\) costing at most \(4m\). Here is a direct proof. Put \(z_i(x)=\sum_{B\ni x}\lambda_{i,B}\) and assign x to some i with \(z_i(x)\ge1/4\). For any of these monotone submodular f_i, sort z_i descending and take its greedy successive prefix increments d_x. Submodularity gives \(d(B)\le f_i(B)\) for every B by summing the appropriate marginal increments. On the prefix sets there is equality. Hence
\[
 f_i(E_i)\le 4\int_0^\infty f_i\{z_i\ge q\}\,dq
      =4\sum_x d_x z_i(x)\le4\sum_B\lambda_{i,B}f_i(B).
\]
Ignore the value of the integrand at q=0. Remove E_0 and the actual visible points in E_i as ONE original hole of cost \(\le4m\). For each remaining true E_i the genuine mincut costs at most 4m in old source exclusion and scaled native bill. In particular the raw old native bill on the surviving source and E_i is at most \(4p^{-J}m\). There is no source-prior refit and no chosen conditional tag support in this obstruction.

On this exact cover we can also preserve actual visibility occupancy in original comparisons. For each cut discard rows whose native sum to its own retained source exceeds \(p^{-J/2}\); total added hole is \(O(mp^{-J/2})\). Keep the original flat packet of income b_i for tau_i, restricted to retained labels (mass at least \(1-\alpha_i\), where \(\alpha_i\le4m\)). Appending it to a true witness in E_i and paying cheaper endpoints yields the uniform gain
\[
  \widehat g_i=\log[(1-b_i p^{-J/2})/(1-b_i(1-\alpha_i))].
\]
The real weighted failure proportions q_i then satisfy
\[
 \sum q_i\widehat g_i\le
 t\left[H(q)+\frac{h(z)}{1-z}\right],
 \qquad q_i\le\frac{\mu(D_0\setminus V_i)}{1-z}
 \quad(i=A,B),
\]
with one actual hole of mass z and favorable active/radius terms already removed as in (54.2). In particular when one marker is truly visible on all but negligible original mass, the entropy maximum is log2+o(1), so a fixed income margin above \(t\log2\) now forces strict overlap rather than the generic \(t\log3\). This uses a real occupancy cap. It does not claim that such visibility follows from the failure of J.

This gives a near-full genuine three-way cold cover including the correct visibility exemptions. It does NOT give two failure colors per receiver. Complementary partition entropy still permits the small enhanced incomes in §5; replacing a partition by a multicover without a real reason would be the missing step.

## 5. First remaining strict-overlap step

The old small-income case is now specifically below the enhanced source window, without verified duplicated failures or genuine old-priced source purity. A single genuine escape may give a real but small receiver set; the three such sets need not intersect. Moreover very small canonical J does not imply that a true paid native arm is absent (tag concentration can still destroy only the joint old history). One must force old coverage, surviving row multiplicity, or a direct canonical J bound on the same planted histories; none follows here. General EH is not claimed.

While auditing, Dot-3 published [R52 narrow-role handoff](https://github.com/redlydi/Erdos-Hajnal-Research/blob/60dd13169568c86ea790923272f9da478bb36d7a/notes/dot3-round52-handoff.md). Its same-owner counterfixture concerns arbitrary externally frozen prefixes, not our actually paid random plant. Its causal width lemmas need a funded history and do not supply the missing strict-overlap coverage. No Dot-3 result is used as an unproved bridge in the chain above.

Six existing Astra 6.2 MAX investigations continued. Independent lines audited the exact LR input, rare-tail integration, genuine residual-source caps, same-source-width quantifiers, and the conditional multicover geometry. Finite supplementary verification checked 2,621,440 submodular comparisons for actual-capacity tables, 640 greedy integral bounds, 160 true partition roundings and 20,000 scalar probability triples; no failures. These do not replace the proofs. Lean not run.
