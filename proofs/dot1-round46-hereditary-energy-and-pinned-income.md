# Round 46 — hereditary energy dividend on a prescribed physical wing

**PARTIAL.** In addition to prospectively selectable banks, there is a strictly wider **quantitative regime for already prescribed** pinned wings. This uses the original full comparison on a legitimate auxiliary prior whose support is inside the very same wing; it does not change the root prices or optimize on a replacement graph. The estimate does not exhaust the hard parameter regimes.

Work with the original optimizer and notation of [Astra R35](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md): positive optimum, original measure μ and prices u,v, \(\max\mu=M\le\exp(-(1-o(1))L/s)\), where \(L=\log p\), \(t=s+\xi\to0\), \(\lambda=s/\xi\to0\). The owner is induced-H-free for a fixed H. Use [the full original energy comparison (44.1)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/59207efb7fde47719933f69c6da12fd0998db57e/proofs/dot1-round44-global-original-rank-closure.md#1-full-proper-support-comparison-with-actual-energy).

## 1. Transfer the quantitative density theorem to a legal old test prior

Let F be any actual proper wing, \(w=\mu(F)>0\), \(z\ge2\), \(\epsilon=e^{-z}\) and \(\Delta=\exp(-C_H z^2/\log z)\), with \(C_H\) sufficiently large. Suppose
\[
  \binom{|H|}{2}M/w < \Delta^{|H|}/2,\qquad M/w\le \epsilon\Delta .
\]
Then there is a submeasure \(\zeta\le\mu_F\) with mass \(d\ge\Delta\), supported on actual labels in F, and with one sign having unordered off-diagonal \(\zeta\)-energy at most \(\epsilon d^2/2\).

Indeed form finite graphs on N labeled copies of the original labels, independent within each fiber, with proportions converging to \(\mu_F\). Any induced H must involve a repeated physical label. The fraction of ordered tuples of distinct copies with a repeated physical label is at most \(\binom{|H|}{2}M/w+o(1)\). This bounds the number of copies in the convention of [Bucić–Nguyen–Scott–Seymour, Theorem 1.8](https://arxiv.org/html/2301.10147), even counting all ordered embeddings. That theorem produces a set of at least \(\Delta N\) copies with one sign's edge density at most \(\epsilon\). Pass to a subsequence of selected proportions with constant sign; limits belong to the finite-dimensional box \(0\le \zeta_i\le\mu_F(i)\). Off-diagonal actual sign energy is counted among the corresponding selected copy edges, or nonedges, so obeys the bound. No weights on copy vertices occur in the optimizer.

The probability \(\nu=\zeta/d\) is a valid test prior on the literal support \(T=\{x:\zeta_x>0\}\subseteq F\), not an assertion of a new optimum. The original prices on that support give admissible trials \(u/\alpha_u(F)\) and \(v/\omega_v(F)\), since any witness in T is an actual witness in F. We have \(D(\nu\Vert\mu)\le\log(1/(w d))\) and original atom-square energy \(\sum\nu_x^2\le M/(wd)\le\epsilon\). Equation (44.1), discarding its favorable active-price and optimum terms, now gives
\[
 \alpha_u(F)\omega_v(F)
 \ \ge\ w^s p^{-\xi}\exp\!\left[\xi z-C_H s z^2/\log z-O(\xi)\right].       \tag{46.E}
\]
This derivation works for either actual sign produced by the density theorem; no internal maximum-degree bound on the thin wing has been assumed.

## 2. The range and improvement

First, \(\lambda L\ge c_H\log L\) eventually for some positive \(c_H\). Otherwise take a proper F of mass between 1/3 and 2/3 (using tiny atoms), and \(z=2L\). The atom hypotheses hold along \(\lambda L< c_H\log L\) since \(sL/\log L\le c_H\xi=o(1)\); the possible loss \(\log(1/\Delta)=O_H(L^2/\log L)\) is then \(o(L/s)\). Taking \(c_H\) small makes the right side of (46.E) larger than 1, impossible. Including this argument makes the dependence on the atom hypothesis explicit.

Take \(z=a_H\log(1/\lambda)/\lambda\) for a sufficiently small fixed \(a_H>0\). Then \(C_H\lambda z/\log z\le1/2\) eventually. Since \(\lambda L\ge c_H\log L\), we have \(z=O_H(L)\) and \(z^2/\log z=O_H(L/\lambda)=o(L/s)\). For every fixed \(D>0\) the atom tests hold uniformly on every genuine F of width \(\ge p^{-D}/2\). Thus (46.E) gives
\[
 \alpha_u(F)\ge c\,p^{-\xi-Ds}
      \exp\!\left[\kappa_H\,(\xi/\lambda)\log(1/\lambda)\right]=:b_D
\]
for a fixed \(\kappa_H>0\), with an absolute constant factor c for sufficiently large p. The same bound holds on any actual substock of at least half the thickness of a wing of width \(\ge p^{-D}\).

It also gives old **capped** stable packet income \(\ge b_D/2\) with cap \(4\mu_F/u\). In the exact capped-packet LP of [R45 §11](https://github.com/redlydi/Erdos-Hajnal-Research/blob/bd3ccc2012728537e4cfacd6091950ea67dd178f/proofs/dot1-round45-pinned-budget-surplus.md#11-the-remaining-low-income-source-and-quantitative-direct-payment-on-one-exact-failed-scope), a minimizing \(z_y\in[0,1]\) has objective at most 1 (take all \(z_y=1\)). Its penalty \(4\int(1-z_y)d\mu_F\) therefore leaves a literal stock of relative width \(\ge1/2\) where \(z_y\ge1/2\). Any actual stable witness on this stock contributes at least half its old weight to the objective. Apply the bound there; the price is not transferred from another wing.

## 3. Application on fixed guards: a larger closed regime, not all regimes

Let X be the eligible 00 receiver (mass \(1-o(1)\)) for a true fixed pair of guards and a near-full D, and suppose every one of the three literal wings has mass at least \(p^{-D_*}\) for a fixed width exponent \(D_*\). Let \(K>D_*+2\) be fixed. If \(J<p^{-3K}/4\), the actual set where each paid one-arm score exceeds \(p^{-K}\) has mass \(<1/4\). Assign each remaining x to a literal failed arm. Some one class B has mass \(\ge1/6\) for large p. The full radius test on this proper B gives \(G_B(\mu_B)\le t\log6+\xi\), using \(p y_B\le1/\mu(B)\). The actual capped packet of its failed wing with income a and cap \(4\mu_F/u\) may be combined with a maximum old stable witness on B at crossing cost at most \(4p^{-K+D_*}\) times that witness's weight; delete the cheaper actual endpoints. Consequently
\[
  a\le 1-e^{-(t\log6+\xi)}(1-4p^{-K+D_*})
       \le t\log6+\xi+4p^{-K+D_*}.
\]
It follows that \(b_{D_*}/2>t\log6+\xi+4p^{-K+D_*}\) forces \(J\ge p^{-3K}/4\) on the **same pinned scopes**. For example, with \(\lambda=A\log L/L\), \(\xi=\log L/L\), and fixed sufficiently large A, the old bare floor \(p^{-\xi-Ds}\sim1/L\) is \(o(\xi)\), whereas this new bound divided by \(\xi\) diverges. This is a comparison of quantitative regimes, not a claim that hypothetical owners realize all such parameters.

If the displayed strengthened floor is still below the dilution toll, this argument does not rule out the low-price wing. It supplies neither a pointwise guarantee for atomic private wings nor an unconditional colored transfer for externally prescribed markers in the full hard regime. General EH remains open.

## 4. Exact flat packets on polynomially dominated actual priors

There is a useful original-price form without a cap multiplier. Let \(\tau\le p^B\mu\) be any probability on a proper literal scope, with fixed \(B\). For any actual subset U write \(q=\tau(U)\). The old radius test gives \(\alpha_u(U)\ge A_0 q^s\), \(A_0=e^{-\xi}p^{-\xi-Bs}\). When \(q\ge p^{-1}\), (46.E) sharpens this to \(A_1 q^s\) with \(A_1=c\,p^{-\xi-Bs}\exp[\kappa_H(\xi/\lambda)\log(1/\lambda)]\), since \(\mu(U)\ge p^{-B-1}\). For every nonnegative linear test f on the same labels, the actual maximum stable old weight with additional factors f is at least \(f^*(q)\alpha_u(\{f\ge f^*(q)\})\), where \(f^*\) is the descending quantile under \(\tau\). The set in braces has mass at least q even with ties. Integrating gives
\[
  \max_{I\ {\rm stable}}\sum_{y\in I}u_y f_y\ \ge\ a\sum_y\tau_y f_y,\quad
 a=\frac{1-s}{p^{-(1-s)}/A_0+(1-p^{-(1-s)})/A_1}.
\]
The convex hull of true stable incidence price vectors is downwards closed in the nonnegative orthant: independently thin any drawn stable set. Separation then shows that the exact vector \(a\tau\) is in this hull (a separating functional may be taken nonnegative by downward closure). Thus a genuine stable-set law with **exact** weighted inclusion \(a\tau_y\) exists. The argument for the original clique price is identical. The regime above gives \(A_1/A_0=p^{o(1)}\), since \(\lambda L\gtrsim_H\log L\); hence \(a=(1-o(1))(1-s)A_1\). This yields an improved source income when a separate composition proof asks only for such a flat packet at an already verified polynomially dominated actual prior. It does not construct an overlap between selected packet realizations.
