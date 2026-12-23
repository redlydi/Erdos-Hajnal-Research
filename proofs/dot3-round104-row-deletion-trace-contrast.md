# Round 104 — Actual row deletion and random original-price trace contrast

**PARTIAL. Narrow-role width OPEN.** This round extends R103 finite curvature to arbitrary measured source stocks by allowing actual deletion of exceptional radius rows. It removes the near-active-cell condition for a *random contrast* theorem, not for simultaneous uniform trace replay. It does not force the required-sign native capacity on a prescribed cut.

Parent: 96875ddef165f42a885531b357c2f4232327ded3 (R103). Related verified heads: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b.

## 1. Exact deletion ledger

Use the full original R35/R103 finite physical optimizer: probability m, genuine feasible old stable/clique weights u,v, each rank budget 1, positive score eta, radius y=1/p in the chosen sparse orientation, and stationary field R=p theta, where theta is the old mixture of active atom/open rows. Thus E_m R=1, R>=0 and pi_z=m_z R_z is a probability. The original score is s H(m)+E_m log(uv)-xi log y and log(uv)=s log m+eta-xi log p+xi(R-1). Every actual proper induced retained support with feasible prices and normalized prior has score <=0; full owner trials have score <=eta. Assume 0<s<=1/2 and t=s+xi<=1, xi>0.

For E_m h=0, |h|<=1, 0<q<=1/2, let rho=m(1+qh). Choose j=1 or 2 original rank types J and A_w=max over actual w-homogeneous I of sum_I w(1+qh). Old saturation implies A_w>=1. Let P_w=max(0,max_{I:w(I)>=1-q} sum_I wh). R103 proves log A_w<=q P_w. Let E be a genuine set of deleted vertices such that all retained atom/open rows against rho restricted to V\E are <=(1+delta)/p, delta>=0. Then

    sum_{w in J} log A_w >=
      (j-s) D(rho||m) + xi q E_m(Rh) - xi log(1+delta)
      - [(j-s)log(1+q)+t] rho(E) - (1+q)xi pi(E).            (104.1)

Proof. Put r=1-rho(E). For r>0, the actual retained normalized prior is rho/r; selected price types are w(1+qh)/A_w restricted to V\E, others unchanged. All are feasible on that literal induced graph. Multiplying its exact score by r and substituting old stationarity gives

    r eta - xi r log p + xi sum_{V\E} rho(R-1)
     + (j-s)sum_{V\E} rho log(1+qh) - r sum log A_w
     + s r log r - xi r log y_ret.

Its score is <=eta, including the case E empty. Its actual two-sign radius is <=(1+delta)/(pr). Hence r sum log A_w is at least the retained contrast and KL terms, plus t r log r - xi r log(1+delta). Replace the retained contrast by q E_m Rh minus (1+q)pi(E), since sum_V rho(R-1)=q E_m Rh. Replace retained KL by full KL minus rho(E) log(1+q). Use r log r>=-(1-r), r<=1 and log A_w>=0. This proves (104.1). For r=0 the right side is nonpositive using KL<=log(1+q), q E_m Rh<=q, t>=xi q, and all other debits nonnegative. Substitution of log A_w<=q P_w yields the corresponding direct trace-support invoice. Every actual deleted label is charged once; no replacement prior or artificial vertex is introduced.

## 2. Random masks on any actual source bank

Fix actual B of mass c>0 and largest old atom a<=c/2. Draw independent fair signs eps_z on B, set epsbar=sum_B (m_z/c)eps_z and h_z=(eps_z-epsbar)/2 on B, zero outside. This is a true mean-zero bounded test for every outcome. The average test vanishes coordinatewise and

    E_mask E_m h^2 = c(1-sum_B (m_z/c)^2)/4 >= c(1-a/c)/4.

For an actual binary original atom or open row l, let t_l=E_{m_B}l. Its contrast E_m(lh)=sum_B m_z eps_z(l_z-t_l)/2 is centered with subgaussian variance proxy <= a c t_l(1-t_l)/4 <= a min(c,y)/4. Indeed sum_B m_z l_z<=y for each original physical row, and m_z<=a on B. The independent-sign exponential moment bound cosh(z)<=exp(z^2/2) therefore gives, conservatively,

    Pr_mask(q E_m(lh)>delta y) <= beta
    := exp[-delta^2 y^2/(q^2 a min(c,y))].                   (104.2)

Delete each actual label whose atom or chosen open row under rho exceeds (1+delta)y. Then every retained row satisfies the needed upper cap (restricting nonnegative rows only reduces mass). Each label has probability <=2 beta of deletion, so E rho(E)<=3 beta and E pi(E)<=2 beta. No union bound in the number of vertices is used.

**Theorem 104.1.** Put delta=q^2 c/(256 xi). If beta<=q^2 c/2048, for EACH old rank type w separately,

    E_mask P_w(q,h) >= q c/128.                               (104.3)

Proof. Use (104.1) for j=1. The original mean active contribution averages to zero. KL>=q^2 E_m h^2/[2(1+q)], so its coefficient (1-s) yields at least q^2 c/48 in expectation, since a<=c/2. The radius charge xi log(1+delta)<=q^2 c/256. The sum of expected deletion charges is <=9 beta (t<=1, q<=1/2). Hence q E P_w>=q^2 c(1/48-1/256-9/2048)>q^2 c/128. QED.

Let A_B denote the old homogeneous rank of B for w. As 0<=P_w<=A_B<=1, with probability at least q c/(256 A_B), an actual global packet I has w(I)>=1-q and original trace contrast sum_I wh>=q c/256. This is a positive-measure family of actual masks, not every mask and not a joint witness of both types.

The tail assumption is compatible with ultrafine paid grades. For instance suppose p tends to infinity, s tends to zero, a<=p^{-(1-o(1))/s}, and c,q>=p^{-C}a^{Ds} for fixed C,D>=0 (along with a<=c/2). Using xi<=1 and min(c,y)<=c, the exponent in (104.2) with the stated delta is >=q^2 c y^2/(256^2 a). This is >=a^{-1/2} eventually, since p^{-(3C+2)} a^{3Ds}=a^{o(1)} in the lower-bound sense. Consequently beta<=q^2 c/2048 eventually, uniformly for those fine grades. There is no comparability requirement between the bank's atom scale and other banks.

## 3. Weighted metric-complexity consequence

Let F_B be the family of vectors f_I(z)=w_z 1_{I intersect B}(z) over the actual near-saturated global packets of this sign. Let wmax=max_{z in B} w_z and

    V_B=(wmax A_B + A_B^2 a/c)/2.

**Theorem 104.2.** Under Theorem 104.1, if N actual trace representatives cover F_B in weighted-incidence l1 distance with radius lambda=q c/512, then

    log(N+1) >= q^2 c^2/(2*256^2 V_B).                       (104.4)

Proof. Each contrast Z_I=sum f_I h equals (1/2)sum_B eps_z(f_I(z)-|f_I| m_z/c). Its subgaussian variance proxy is at most V_B by (x-y)^2<=2x^2+2y^2, sum f_I^2<=wmax A_B and sum_B(m_z/c)^2<=a/c. Since |h|<=1, replacing a trace with its l1 representative costs at most lambda. Include the identically zero contrast in the maximum. Equation (104.3) yields an expected representative maximum >= q c/128-lambda >=q c/256. By the elementary subgaussian maximum bound, that maximum has expectation <=sqrt(2 V_B log(N+1)); square and rearrange. QED.

This is a necessary lower bound on actual near-saturated trace complexity at a measured resolution. It does not assert a small net from fixed H, and it does not turn a trace into a native common-exterior replay.

## 4. Audit, limits, and handoff

The proof uses the unchanged original owner, exact feasible perturbation prices, and a single actual deletion set in each trial. The active-row mixture stays the old one throughout. The random signs are merely an averaging device for deterministic true score comparisons; no independence between physical vertices or between rank packet laws is claimed. All concentration is over auxiliary signs, not actual adjacency samples. The estimates hold for either old rank type separately; they do not supply a simultaneously matched stable/clique witness or prescribed exterior coupling. Finite algebra checks in the original R104 run covered 420 small fixtures, 5,880 row-tail comparisons, 6,972 score comparisons, and 420 net checks. Those checks were not full optimizer verification, not Lean certification, and their original script is not included in this reconstruction.

R103's uniform prescribed trace replay still needs an appropriate near-active physical cell, or another uniform test mechanism. Random contrast under R104 is weaker than a uniform support-function lower bound. No claim is made that arbitrary H-free graphs force a small trace-compression net; a count of local row profiles cannot replace the weighted near-saturated trace metric. The first unproved implication remains: from fixed H and the full original optimizer, force polynomial paid legal replay on the specified cut (possibly by actual low-complexity trace compression and a verified common exterior), or a strict score violation. Narrow-role width OPEN. General EH OPEN. No additional workers or Lean run in this round.
