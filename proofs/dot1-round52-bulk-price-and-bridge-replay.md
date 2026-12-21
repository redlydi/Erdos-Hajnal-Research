# Dot-1 Round 52 — Bulk old-price localization and exact bridge replay

**PARTIAL.** On the full six-budget obstruction from [Dot-1 R51](https://github.com/redlydi/Erdos-Hajnal-Research/blob/2e3ad680692c2a4d62d56a7615e17f65050d0a55/proofs/dot1-round51-full-marked-path-dual.md) we improve coldness of a particular transport to coldness of the *actual old marginal stocks*. The proof accounts for BOTH dual tag alternatives. We also give a sufficient repair on one real accepted history using three conditional information costs; and a moderate-marker regime where native last arcs suffice without an ordinary return. None supplies the missing bound under full old optimality.

## 1. Quantile theorem on the actual failed physical cut

Use the real retained banks X,Z, original positive prices u, normalized priors nu=mu_X and rho=mu_Z, marker prior tau and genuine first-tag laws K_z from (51A). In this section X,Z mean the **after-cut** banks. Assume
\[
 K_z(a)\le \frac{\tau(a)}{\ell\max(u_a,u_z)},\qquad
 \sum_z \rho(z)K_z(a)\le\frac{\tau(a)}{\ell\mu(Z)}.
\]
Write d(z,x)=rho(z)nu(x)1_{zx+}/max(u_z,u_x) for the conditional original native bill. Except on actual arcs of total bill epsilon_0, put
\[
 K_z(E_x\cup T_{zx})\ge 1-\epsilon_1,\quad
 \tau(E_x)\le p^{-2R},\quad
 T_{zx}=\{a:K_z(a)>p^{2R}\tau(a)\max(u_z,u_x)/u_z\}.
\]
In R51, epsilon_0=o(p^{-2R}), epsilon_1=p^{-R}+p^{-2R}. For every fixed cutoff theta>p^{-2R}/ell, the total native bill on all true arcs with max(u_x,u_z)>=theta satisfies the exact bound
\[
 D_\theta\le \epsilon_0+
   \frac{p^{-2R}}{(1-\epsilon_1)\ell\mu(Z)\theta}.       \tag{52.1}
\]
Indeed T_zx is empty on such an arc: by the first receipt ceiling, membership requires
max(u_a,u_z)max(u_x,u_z)/u_z<p^{-2R}/ell.
This effective old price dominates u_x and u_z separately. Therefore every nonexceptional high-price arc has K_z(E_x)>=1-epsilon_1. Sum over z using the *true* first source marginal bound separately for each x, then use 1/max u<=1/theta on these arcs. This proves (52.1) before selecting any new transport. It does not import the sparse ordinary cut (36.2) or an information bound.

For any actual bank F use the available [Astra R36 flat old stable packet](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d42fb8596ab5119a2b3347cb5f644122070ff076/proofs/astra-round36-strict-overlap-final.md), with exact weighted inclusions a_F mu_F where a_F=(1-t)e^{-xi}mu(F)^t. Let X_theta be the real subset of X with u_x>=theta, and f=nu(X_theta). If f>0, take independent stable packets on X_theta,Z, whose incomes are a_X f^t and a_Z. Delete the cheaper endpoint of every actual cross positive conflict. Expected total loss is at most a_X f^t a_Z D_theta/f: the two actual inclusion probabilities times the smaller old weight give exactly the inverse-max price. Hence their remaining union cannot have expected weight greater than one, and
\[
 f-\frac{1-a_Z}{a_X}f^{1-t}\le a_Z D_\theta.             \tag{52.2}
\]
The same conclusion holds for the high Z-stock after exchanging X,Z. This is an exact paid rank statement at any cutoff, not a transfer of an optimized price from another support.

In particular for 0<d\le1,
\[
 f\le\max\!\left\{D_\theta/d,\
 \left[\frac{1-a_Z}{a_X(1-a_Zd)}\right]^{1/t}\right\}
 \quad \text{if } a_Zd<1.                              \tag{52.3}
\]
If f is greater than the first term, the expected deletion argument yields a_X f^t(1-a_Zd)<=1-a_Z. No division by a vanishing t is needed in the error term. In R36's moderate window kappa=limsup t xi log p<log2, its actual width guarantees imply limsup(-log a_X),limsup(-log a_Z)<=kappa. Fix c>0 and take theta=p^{-2R+c} (one may restrict to c<2R), ell mu(Z)=p^{-o(1)}, d=1/log p. Each bank then has old relative high-price mass at most
\[
 \max\left\{p^{-c+o(1)},\,
       \exp\big[-(-\log(e^\kappa-1)-o(1))/t\big]\right\}. \tag{52.4}
\]
At kappa=0 the second term may be replaced by exp(-A/t) for any fixed A>0, eventually. Thus price localization holds for the old bulk itself, not just for a conveniently selected constant-mass transport. Quantifiers: fixed c,R; the original cuts may depend on R, and (52.4) need not hold on the containing bank before a dual cut. For a finite check where one of the packet incomes is missing, (52.1) still holds but (52.2) cannot be asserted.

As a literal rank consequence, every old-correspondingly wide substock with most of its actual mass below the cutoff has a large cardinal stable witness. Indeed the original global saturated stable law has E|I intersect S|=sum_{z in S}mu_z/u_z, so the part below the cutoff contributes at least mu(S_below)/theta. Alternatively use the flat packet on S_below itself; its expected size is at least a_{S_below}/theta. These are p-scale statements, not n-scale. Original stationarity's floor u_z>= e^{-xi}p^{-xi}mu_z^s implies only an upper bound on the genuine atoms, \(\mu_z\le e^{\xi/s}p^{-(2R-c-\xi)/s}\) on the cold bulk. This is lower entropy information, not a positive proper-support score.

## 1a. Amplification to the exponent that was actually paid

If the six-resource program has common multiplier \(L=p^{\ell_*}\) with fixed exponent \(\ell_*>0\), one can use the same dual certificates and opposite unary threshold as in R51 to reach almost the full exponent. No growth of the exponent with p is asserted. For \(0<r<\ell_*/3\), put \(K=\ell_*-2r\). In the row tests keep only \(\tau(E_x)\le p^{-K}\) and \(K_z(J_z)\le p^{-r}\). Their original extra width losses are \(O(p^{-2r})\) and \(O(p^{r-\ell_*})\), respectively. In the actual arc test take \(B_{zx}\le p^{-K-r}\). Its conditional native exceptional bill, with the original high h_zx exception, is \(O(p^{-r})\) after paying the same constant widths. Raise the relative density threshold defining T_zx to \(p^K\max(u_z,u_x)/u_z\). On the remaining edges the total K_z mass outside E_x and T_zx is at most \(p^{-r}+p^K p^{-K-r}=2p^{-r}\) by the same genuine dual lengths. This recuts only by the stated row trims on the original dual banks. Formula (52.1) with \(p^{-K}\) in place of \(p^{-2R}\) therefore gives \(p^{-r+o(1)}\) high bill at \(\theta=p^{-\ell_*+3r}\). The odds argument then replaces \(p^{-2R+c}\) in (52.4) by this colder cutoff. The success-side wrong-sign tests still require a FIXED polynomial multiplier that is compatible with the original preparation. Redefining it to be superpolynomial is not a solution.

## 2. A measured full-history repair, without reselecting any roles

Let L=mP be an actual legal sublaw on one physical marked history H=(a,b,x), with private donors z_A,z_B and common donor q, where P is normalized and m>0. All the prescribed signs already hold on L; no signed filtering is moved into an independent law. Suppose, at polynomial cost C, that L_H<=C tau_A tau_B mu_x, and the original own-marker/donor pairs in L satisfy
L(a_i,z_i)<=C tau_i(a_i)mu_z/u_z. For the common donor assume L(x,q)<=C mu_x mu_q/u_q. The usual original symmetric pair caps imply these looser bounds, but are retained if present. Define three genuine \(P\)-informations
\[
 D_A=I_P(Z_A;(B,X)\mid A),\quad
 D_B=I_P(Z_B;(A,X)\mid B),\quad
 D_Q=I_P(Q;(A,B)\mid X),\qquad D=D_A+D_B+D_Q.
\]
These are computed AFTER all required signs, on this one history law.

For each record multiply its weight by the product of the three factors
\[
 \min\{1,P(z_A\mid a)/P(z_A\mid H)\},\quad
 \min\{1,P(z_B\mid b)/P(z_B\mid H)\},\quad
 \min\{1,P(q\mid x)/P(q\mid H)\}.
\]
Zero conditional events off the support cause no issue. Each denominator is for the same real history; the multiplications only remove mass. For a normalized law compared to a normalized reference the integral of the negative part of its log density, against the law, is at most 1/e. Jensen therefore leaves mass at least \(m\exp(-D-3/e)\), because each mean positive log factor is bounded by the respective divergence plus 1/e. In particular no independence of the three factors is claimed.

Now discard histories with P_A(a)<epsilon tau_A(a), P_B(b)<epsilon tau_B(b), or P_X(x)<epsilon mu_x. These have total original P mass at most 3epsilon. For epsilon=exp(-D-3/e)/6, at least \(m\exp(-D-3/e)/2\) remains. On the surviving history, for example
\[
 L'(H,z_A)\le L_H(H) P(z_A\mid a)
  \le \frac{C^2}{m\epsilon}\,\tau_A(a)\tau_B(b)\mu_x\,\mu_z/u_z.
\]
The two other leaf bounds are identical with their actual reference conditionals. All original pair inequalities survive since L'<=L. If m is polynomially large and D=O(log p), this pays (36.5) on the original histories at polynomial cost. Conversely failure of that full cap while an actual legal pair-paid law exists above polynomial mass requires superlogarithmic bridge information (along a failing sequence, not a pointwise claim for every finite graph). Small I(A;X) alone is irrelevant: in the R51 affine example \(P_{AX}\) is exactly product, but for the single private arm \(I(Z;X\mid A)=\log q\). Indeed given A the line has q equally likely slopes and is uniquely fixed by X. This separates relay cost from bridge cost.

## 3. A contained moderate-marker window

In R36's prepared product prior, assume both genuine marker sources to be used in transported arms are supported on \(u_a\ge p^{-B}\) for fixed B. A sampled arm does not require this assumption. For a restriction supplying this premise, pay the actual old history mass and check the prepared signs on that restriction: in particular a rare unrelated pair event cannot be substituted for a product prior. A fixed inverse-power product restriction multiplies the pre-existing product error by at most its reciprocal and leaves per-marker misses unchanged. Choose the preparation precision accordingly.

Use \(H>B+10\) and sufficient fixed marker/stock precision. On each real arm's selected stock and the same common-receiver bank the R36 moderate gap gives a fixed-multiplier native return of mass >=15/16 using the actual original flat packets on every fixed relative subcut. For completeness, on any real subcut of both relative widths >=1/16, the sum of original packet incomes is \(>1\) by a fixed margin; hence capacity at unit multiplier exceeds a fixed constant after restoring the true subcut widths. Multiply by a fixed factor to pay all such Hall cuts; the other cuts on a mass-one bipartite problem lose at most 1/16. This applies before assuming ordinary density or any upper bridge information bound.

At each retained real x the transported first kernel now obeys \(K_z(a)\le p^B\tau(a)/\ell\). Combine it with the native last spoke, whose conditional density is at most a polynomial times \(\mu(z)/\max(u_x,u_z)\). The full own-arm cap follows because the first factor has an ordinary ceiling and the last uses at most the single inverse u_z; the history-apex cap follows by integrating the real spoke. Wrong-sign filters are exactly the original ones: the conditional marker ceiling times p^{-H} or the prepared error p^{-E}, with independence only between distinct arms given their same retained apex. Increase fixed H,E if needed for the other stock-width bookkeeping. All original unaries and paid pair projections follow by the same R36 integration, so this gives original polynomial j_sigma without an ordinary-flow assumption. If the needed marker stock was selected before planting, the polynomial planted mass of the reduced product still requires an actual proof; raw bank mass is not that proof.

## 4. What a true proper-support contradiction would need

Let eta>0 and retain the exact [Astra R35 old proper comparisons](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d42fb8596ab5119a2b3347cb5f644122070ff076/proofs/astra-round35-strict-overlap-full-optimization.md) (1)–(2). For any genuine bank F and any positive stable-feasible trial a' on that bank, the actual set S={x in F: a'_x>=C u_x} satisfies, provided it is proper,
\[
 \mu(S)\le \exp((\xi-\eta)/t)\,C^{-1/t}.                  \tag{52.5}
\]
Restrict trial prices to the literal S, use f=log(a'/u), g=0, and test the original inequality at mu_S. Their rank normalizers are at most one. Since the old sparse open rows and old largest atom are at most 1/p, the actual \(p y_S(\mu_S)\le1/\mu(S)\); the remaining active-row term has favorable sign. Hence \(\log C\le t\log(1/\mu(S))+\xi-\eta\). The dual clique version is the same. This is a genuine sign-selective route to contradiction, not a local optimization replacing the original weights.

As an example of a checkable trial, for any positive probability rho on F write \(h_-(x)=\rho(N_{-}[x]\cap F)\), where the negative closed row consists of x and its distinct true nonneighbors. Then \(a'_x=\rho(x)/h_-(x)\) is stable feasible: for a real stable I, each such denominator on I is at least rho(I). The analogous positive closed-row formula is clique feasible. It would suffice to find an actual broad substock where one ratio exceeds the old price by a fixed power of p. Another exact case is a broad true cold stock S with ordinary stable number at most k: uniform trial 1/k gives \(\mu(S)^t\le e^{\xi-\eta} k\theta\) when all old u on it are at most theta. But the six-resource dual gives no ordinary upper rank on that stock, nor the claimed pointwise closed-row credit. Testing a p-power sample cannot bound the ordinary rank of the whole stock.

There is also a sign obstruction to an exponent-retuning shortcut. Every old proper score inequality does imply the comparison at \(s'\le s,\ \xi'=\xi+s-s'\), because
\[
 \mathcal L_{s',\xi'}(T,\rho)
 =\mathcal L_{s,\xi}(T,\rho)-(s-s')\big[H(\rho)-\log(1/y_T(\rho))\big]
 \le \mathcal L_{s,\xi}(T,\rho).
\]
Here \(H(\rho)\ge\log(1/\max\rho)\ge\log(1/y_T)\). But importing a stronger debit obtained at the new exponents into the original objective costs the same nonnegative entropy difference. Coldness from (52.4) supplies no upper bound for it. In particular it cannot be subtracted as a beneficial term, nor can a finite family of different R-cuts be counted as one budget.

## 5. Mixed-sign proper-score payment with no marker entropy toll

A different necessary test is available on an actual **unfiltered Markov** continuation from a native last flow: draw (z,x) from the normalized real flow, then a from K_z. Thus \(A\perp X\mid Z\), and az and zx are true positives. Distinct role banks are used. For each z let \(\rho_z=\mathcal L(X\mid z)\) on its actual support \(F_z\). For any actual a in this context define
\[
 e_+=E_{\rho_z}[1_{ax+}\min(1,u_a/u_x)],\qquad
 e_-=E_{\rho_z}[1_{ax-}\min(1,v_a/v_x)],\qquad b=v_a/(1-v_z).
\]
Here b<=1 since az is a real edge. Define \(D_{\mathrm{bin}}^-(e\Vert b)\) to be the binary divergence for \(e\le b\), and zero otherwise, with boundary values by limits. The exact local gain in the original proper comparison obeys
\[
 G_{F_z}(\rho_z)\ge
 -\log(1-v_z)+D_{\mathrm{bin}}^-(e_+\Vert u_a)
                   +D_{\mathrm{bin}}^-(e_-\Vert b).     \tag{52.6}
\]
To see this on the stable side, an actual stable witness on \(F_z\) can be combined with a after deleting the cheaper endpoints of its actual conflicts with a. The total old weight of these deletions is at most the sum of \(\min(u_x,u_a)\) over the conflicting labels. Interpolating with the old budget one makes the trial \(u_x(1-t'1_{ax+}\min(1,u_a/u_x))/(1-t'u_a)\) feasible for \(0\le t'<1\). On the clique side z appends to every real clique. Appending both z,a and paying the actual conflicts with a bounds the second trial \(v_x(1-t'1_{ax-}\min(1,v_a/v_x))/(1-v_z-t'v_a)\). The two trials use the two separate old budgets and one actual support. The inequality \(\log(1-t'h)\ge h\log(1-t')\) gives each asserted binary gain on optimizing t' (different scalars for the two signs). For \(0<b<1\) the optimum when e<b is \(t'=(b-e)/(b(1-e))\), otherwise zero; limits give the endpoint forms.

Average (52.6) over the actual a,z. The right side in the old comparison for \(G_{F_z}(\rho_z)\) includes
\[
 sE_ZD(\rho_z\Vert\mu)
 =s[D(\mathcal L(X)\Vert\mu)+I(Z;X)],
\]
along with the *true* conditional radius and active terms. It has **no term** \(sI(A;Z)\). This is an averaged valid inequality; it does not claim that a-dependent trials are one common price improvement. One can instead condition on the actual sign \(ax\), with an additional prior KL toll exactly \(sH(1_{ax+}\mid A,Z)\le s\log 2\). On the negative slice the available gain is at least \(-\log((1-u_a)(1-v_z))\) by appending a to the stable and z to the clique witnesses. On the positive slice append both a and z to clique witnesses to gain \(-\log(1-v_a-v_z)\). This second version still uses the genuine radius of each induced support. Neither comparison is known to force strict improvement: (52.4) allows all displayed prices to be small, and last-edge information \(I(Z;X)\) is a distinct possible cost. It is not permissible to apply the Markov calculation to a law already conditioned on other sign filters when that conditioning breaks \(A\perp X\mid Z\).

## 6. Literal single-deletion accounting for the original score margin

Under the exact R35 minimum-order assumption let \(\pi_x=p\mu_x\theta_x\) be the original active-row probability from (1), and eta the positive original score, with n>1. Removing one actual atom x and keeping the old trial prices feasible on the remaining induced graph gives
\[
 (1-\mu_x)\eta
 \le t(1-\mu_x)\log(1/(1-\mu_x))+\xi(\pi_x-\mu_x)
 \le s\mu_x+\xi\pi_x.                                  \tag{52.7}
\]
Indeed \(D(\mu_{V\setminus x}\Vert\mu)=\log(1/(1-\mu_x))\), true normalized sparse rows grow by at most \(1/(1-\mu_x)\), and \(pE_{\mu_{V\setminus x}}\theta=(1-\pi_x)/(1-\mu_x)\). The second inequality uses \((1-m)\log(1/(1-m))\le m\). In particular summation over ANY original stock S, with no stationarity transfer after restriction, gives
\[
 (|S|-\mu(S))\eta\le s\mu(S)+\xi\pi(S).
\]
On the full original carrier \((n-1)\eta\le s+\xi=t\). On a true cold bulk S of width w where every original atom is at most \(M_{\rm cold}\), this also gives
\[
 \eta\le\frac{(s w+\xi\pi(S))M_{\rm cold}}{w(1-M_{\rm cold})},
 \qquad M_{\rm cold}\le e^{\xi/s}p^{-(\ell_*-3r-\xi)/s}
\]
when using the amplified cutoff of §1a. This is a genuine necessary upper bound on the positive original margin. It also explains why a proof cannot assume a uniform lower margin at a minimum-order owner: even before its cold structure, (52.7) forces a vanishing margin. Minimizing above a threshold gives the same deletion inequality for the excess above that threshold, not a lower bound for the excess. No contradiction follows by merely making the fixed cold exponent large.

## 7. Direct canonical objective: no six-budget certificate required

For the unadorned strict-overlap objective, the words are distinct and donor chords are free. Let \(\nu\) be the original actual planted core law (including the plant if kept) times the original apex law, restricted to the required marker/sign and apex word; this can be a subprobability. At a real history \(h\) let \(M_{i,h}\) be the genuine inverse-price measure \((\mu_z/u_z)1_{\text{required word and positive spoke}}\) for arm i, and \(W_i(h)=\min(1,M_{i,h}(V))\). The desired integral is \(j_\sigma=\int\prod_i W_i\,d\nu\). For any actual probability Q on cores,
\[
 \log j_\sigma\ge -D(Q\Vert\nu)+\sum_i E_Q\log W_i .    \tag{52.8}
\]
This follows from nonnegativity of KL against the normalized tilted measure \(\nu\prod_i W_i/j_\sigma\) (use the trivial extended-value inequality when an old reference vanishes). Equality is obtained by that actual tilt whenever the integral is positive.

Suppose for each reached history there is an actual arm probability \(q_{i,h}\) supported on its true scope. Then
\[
 -\log W_i(h)=[-\log M_{i,h}(V)]_+
          \le [D(q_{i,h}\Vert M_{i,h})]_+ .
\]
This is log-sum against the actual scope measure, not a pointwise bridge budget. If an actual reference return kernel \(R_i(\cdot\mid x)\) has \(R_i(z\mid x)\le L_i\mu_z/u_z\) with \(L_i\ge1\) on that scope, then
\[
 \log j_\sigma\ge -D(Q\Vert\nu)-
       \sum_i\big(\log L_i+E_Q D(q_{i,h}\Vert R_i(\cdot\mid x))\big).
\]
Thus only measured polynomially bounded total information/cost is needed, with possible cancellation *inside each legal arm fiber*. There is no requirement of a pairwise cost across different donors. When an arm is given by an actual joint projection, the last expected divergence splits into its conditional information about the rest of the history given x and the measured drift of its own marginal given x from the actual return kernel. This is a more permissive route than §2, which constructively keeps all previously paid pair caps for other applications. Conversely, if \(j_\sigma\) is superpolynomially small but \(D(Q\Vert\nu)=O(\log p)\), for every fixed B the actual Q-mass of cores with \(\prod_i W_i\ge p^{-B}\) tends to zero: their old mass is at most \(p^B j_\sigma\) and binary log-sum bounds their Q-mass. No old comparison currently controls that width deficit in the full unresolved regime.

## Independent checks and first remaining gap

Six existing Astra 6.2 MAX workers supported the run. The two-alternative arc bound and exact odds equation were independently derived by the variation and adversarial-audit workers; the measured repair was checked by the relay- and selection workers. The source-temperature window was derived by the cycle worker and checked against the actual sign filters. The energy worker obtained (52.5), the variational worker checked the sign of the exponent-retuning transfer and the full-exponent amplification, and the selection worker obtained the mixed-sign test (52.6). Summing the variation worker’s literal deletion test gives (52.7) and the uniform n-scale margin bound. The cycle worker isolated the direct canonical objective (52.8). The previously saved affine fixture and a disjoint-clique fixed-prior example distinguish matched prices from proper-support optimality; neither is a counterexample to the full hypotheses. Exact algebra is given above. A deterministic finite sanity check exercised 100,000 numeric instances of the odds implication and 500 finite six-role laws for the three thinning factors and marginal caps; an additional independent test checked 2,060 pairs of feasible sign-trials and 824 binary optimizations on small graphs. No failures. This is supplementary, not a proof of the graph theorem. Lean not run.

Still open: on the same failed cut under the full original proper-support comparisons, exclude the cold marginal regime of (52.4), or control the actual conditional bridge information in §2, or construct a genuine alternative with the complete original price cap. The assignment's priority is that old-price implication, not treating any of these verified windows as strict-overlap closure.
