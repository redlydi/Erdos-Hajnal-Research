# R64 — Hereditary fixed-EH motif sampling on truly ancient physical cofibers

**PARTIAL.** This is an adaptive same-cofiber motif law, not a prescribed cross-bank edge. Work in the selectable weighted owner of R63, with original atom probabilities (m_i), true feasible old stable/clique prices (u_i,v_i), and singleton floors (u_i,v_i\ge K m_i^\epsilon), where (K\to1), (max m_i=M\), and (\epsilon\log(1/M)\to\infty) along the R63 selection diagonal. No minimum atom, cardinal scale or bounded source entropy assumed. This is a new-law construction.

## 1. Minimal forbidden choice and actual one-bank motif

If general EH fails, choose a failing fixed graph H of minimum order, so for every proper induced F of H there is a fixed (delta_F>0) such that every finite induced-F-free graph on (N) vertices has a homogeneous set of cardinality at least (N^{\delta_F}). In fact the following holds for **any** fixed F with this established EH property. Let k=|F|, and write (0<\delta=\min(\delta_F,1)\). Fix (D\ge1), (0\le a<1/4), (\kappa>0\), and (c=3\epsilon/\delta) so (2c+\kappa+a<1). On any actual physical stock B of the old owner, let sigma be a probability on B satisfying (\sigma_i\le D m_i^{1-a}\).

Set (T=\log(1/M)\), (T_j=2^j T\), and partition the actual labels by ages (T_j\le-\log m_i<2T_j) (boundary assigned half-open). Let (r_j=\sigma(B_j)). Drop bins with (r_j<e^{-\kappa T_j}), losing at most (R=\sum_{j\ge0}e^{-\kappa 2^jT}\le e^{-\kappa T}/(1-e^{-\kappa T})\). This holds independently of count or distribution of grades. For every retained bin draw (N_j=\lceil e^{c T_j}\rceil\) iid from (sigma_j=\sigma|B_j/r_j).

**All signs:** On distinct draws, any actual homogeneous set has at most (K^{-1}e^{2\epsilon T_j}\) vertices, since each corresponding physical old price is at least (K e^{-2\epsilon T_j}\). For sufficiently large T with (e^{\epsilon T}>K^{-1}\), this is strictly less than (N_j^\delta\). Therefore the actual sample contains an induced F with exactly all its edge and nonedge signs, by the assumed EH theorem for F. Choose the lexicographically first ordered list of distinct sample positions realizing labeled F. If a collision occurs discard the draw. Collision probability is at most
[
\binom{N_j}{2}\max\sigma_j\le 2D\exp[-(1-a-\kappa-2c)T_j].
]
The output subprobability law on k original labels, obtained with input bin probability r_j and this selection, has mass at least (1-R-2D e^{-(1-a-\kappa-2c)T}\).

For every nonempty subset J of the k labeled roles, of size l, a fixed projected tuple has all labels in the SAME age bin, which is uniquely determined by any one of its labels. The probability of seeing that actual l-tuple in l distinct positions of the iid sample is at most (N_j^l\prod_{i\in J}\sigma_j(x_i)\) by a union bound, regardless of the choice of ordered motif. Multiplying by r_j and using (r_j\ge e^{-\kappa T_j}\), (N_j\le2e^{cT_j}\) and (e^{(c+\kappa)T_j}\le m_{x_i}^{-(c+\kappa)}\), gives the **all-face bound**
[
P_J(x_J)\le (2D)^l\prod_{i\in J} m_{x_i}^{1-a-c-\kappa}.
]
Thus on the R63 diagonal one may set (\kappa=\epsilon\), giving exponent loss ((1+3/\delta)\epsilon\), and total mass (1-o(1)\) for D bounded by any fixed inverse power of parameters. This covers arbitrary ancient age mixtures. No claim the extracted marginals equal the supplied sigma; the new law is on the SAME physical stock and satisfies the indicated full caps.

## 2. Conditional cofiber substitution with all physical guard signs

Let an existing lawful history h=(h_1,...,h_d) on original labels have p(h); actual next-role prior sigma_h is supported in its designated physical cofiber B_h, disjoint from guard labels, so every label in B_h has exactly the required signs to all guards. Assume all faces of the actual (h,x) law satisfy (L\prod m_i^{1-a}\). The cofiber bank need not be broad or comparable in atom ages. Choose (A\ge0\), (0<\zeta<1\). Retain only actual records with (prod_{i=1}^d m_{h_i}\ge m_x^A). Let total lost mass delta0; put (p'(h)=p(h)\sigma_h(\text{retained})\), normalize retained sigma. Drop histories with (p'(h)<\zeta\prod m_{h_i}\), losing at most zeta by summing the actual product measure. For each surviving history,
[
\sigma'_h(x)\le (L/\zeta)m_x^{1-(A+1)a}.
]
Assume ((A+1)a<1/4) and apply §1 with D=L/zeta, exponent (A+1)a, same original m and F. For each history select a new induced F entirely **inside that exact cofiber**. Every guard sign is preserved pointwise and all selected labels distinct. The combined law has mass at least (1-\delta_0-\zeta-R-2D e^{-(1-(A+1)a-\kappa-2c)T}\).

For a face containing l≥1 new roles and any subset of guards, the conditional §1 bound is independent of h. Multiply it by p'(h) and sum over unretained guards; old guard-face cap gives (L(2D)^l\prod m^{1-b}\) with (b=(A+1)a+c+\kappa). A face of only guards is dominated by the old guard law. This gives simultaneous genuine full-face width without independence of past and new labels, and without the old cardinal n bound. Choosing an adaptive finest role as the one to expand has A=d and no age loss delta0; a fixed source requires the stated measured relative-age stock, as in R141.

## 3. Limitation and research interface

For minimal bad H, every proper induced F can now be inserted within a paid true single cofiber, including very ancient sources. The proof uses fixed-H rigidity precisely through the known positive exponent for F, not a claim ordinary F density is large. It also builds labeled motifs in arbitrary individual paid banks, not rainbow copies across differing designated banks. Replacing a single role by F forces all external guard bits identical for all F labels; it cannot prescribe mixed foreign signs. Minimal bad H is expected prime (EH substitution closure is known, but not needed here). Thus this theorem does not prove H, or deduce a missing required cross-bank edge. It is a same-carrier seed / simultaneous re-entry theorem for already real cofibers, not the unresolved arbitrary fixed-bank gate.
