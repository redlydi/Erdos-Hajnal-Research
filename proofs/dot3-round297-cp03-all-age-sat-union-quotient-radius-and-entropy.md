# R297 CP03 — Superpolynomial stable-packet union: exact original entropy cancellation after REAL quotient, with radius control

**PROVED conditional quotient interface; NRW OPEN.** Parent c0d0350324a6192f881d0a4322827af081936aa2. Changes the failed rare-mask comparison into a true smaller induced representative comparison; this avoids the homogeneous-mask obstruction CP02. It permits superpolynomially many sampled packets in an ultraancient Y without postulating atom-age bounds or union-bounding over the vertex count. The first unpaid item becomes the actual cross-cell discrepancy entropy, NOT the mask-reference entropy. No claim that a cold required cut forces this discrepancy small.

## 1. Original source, masks and actual edits

Use one global minimum-positive-order R35 LOG owner in a finite forbidden family (all stabilized absences included; see R216 and CP01), sparse red. Fix disjoint actual X,Y with required red. Let beta be maximum actual full+unary AP sublaw mass on that cut at exponent 1-Bs (B>=1, Bs<1). We work with an integer r>=p, possibly SUPERPOLYNOMIAL, with
  r max_{y in Y}(m_y/u_y)<=eps<=1,
  r K^-1 m_y^(1-s)<=L m_y^(1-Bs) for EVERY y in Y,
where L is fixed polynomial in p and K=e^-xi p^-xi. It suffices for the second to take r<=L K min_{Y} m_y^(-(B-1)s). The first holds for instance by r K^-1 max_{Y}m_y^(1-s)<=eps. These inequalities are measured on exact old atoms, not minimum atom assumption.

Sample r independent ORIGINAL saturated stable packets I_j (u-law). Set T=Y intersect their union. Assign each actual y in T to its FIRST sampled packet; the actual stable cells C_j so obtained are disjoint. Use raw reference d_y=u_y/r on T and d_i=m_i outside Y, deleting Y minus T from the trial. This reference is NOT exactly inverse-probability, but
  q_y=Pr(y in T)=1-(1-m_y/u_y)^r,
  d_y<=m_y/q_y,  (1-eps/2)m_y<=E[d_y 1_T]<=m_y.
The last follows from r t - binom(r,2)t^2<=q<=r t. Thus E raw total is in [1-eps m(Y)/2,1], and actual raw mass b=d(T)<=1 because each I_j has old u-weight one. Each stable cell has mass <=1/r. Every label belongs to at most one cell, including repeats.

Before deleting Y minus T or trimming, edit ANY subset of the original red X–T edges to blue (may adapt to all samples). Apply R296f–g with d above (zero on Y minus T, or solve on induced support). Consumed-rank repair and real forbidden-witness cover under deletion costs d_i are paid by beta, with
  E repair_log <= -ln(1-rho/2)+L beta ln((2-rho)/rho),
  E witness_deleted_raw_mass<=h L beta.
Here rho in (0,1) is repair mixing parameter, unrelated to number r. Zero d can simply be omitted in the LP on actual trial support. All actual forbidden types have order <=h. The other old price v stays feasible. Keep actual retained support and actual stable cells induced therein.

## 2. Radius without an owner-cardinality union bound

First trim actual pre-quotient rows (one may do this before witness cover). For any original z, each of r independent variables u(I_j intersect Y intersect N_red(z)) lies in [0,1] and has expectation m(Y intersect N_red(z)). Their average bounds the actual raw d red row contribution of T, since repeats only increase the counted multiplicity. For unchanged outside-Y contribution, original red degree <=1/p. For delta>1/r and r>=2, the expected raw mass of original labels whose raw d red row exceeds 1/p+delta is <=
  e^(-2r delta^2) + e^(-2(r-1)(delta-1/r)^2).
For z outside Y, use Hoeffding and sum old m weights. For z in T, bound d_z by (u_z/r) sum_j 1_{z in I_j}; conditional on membership in one packet, the other packets stay independent and the one exceptional summand costs <=1/r. Hoeffding and the original matched incidence u_z P(z in I_j)=m_z prove the second term by summing actual expected charges. No union over the number of labels. Red deletion only decreases those rows; further actual deletion decreases unnormalized rows.

Now select a real representative independently in each nonempty retained cell C_j in proportion to d, leave outside-Y singleton reps. Form the literal induced quotient Q in the actual allowed edited graph. Conditional on physical cells and on a fixed rep in its own cell, the random row change from other representatives is centered sum of independent variables with interval lengths W_j=d(C_j)<=1/r and sum W_j^2<=1/r. Its conditional expectation equals the actual old retained d red row at this rep; own cell contributes zero because it was stable. Outside singleton case is the same. Hoeffding gives probability <=e^(-2r delta^2) of upward increment >delta. Delete the REAL cells/singletons whose representative row exceeds 1/p+2delta. Expected raw mass of this extra deletion <=2e^(-2r delta^2), by summing within-cell conditional representative probabilities weighted by W_j. After deleting cells, the remaining Q is still a literal induced graph of the allowed edited support, and every remaining unnormalized red row <=1/p+2delta. New atoms <=max(M,1/r)<=1/p.

Let a=m(retained outside Y), b=d(retained T), W=a+b; W=0 terms are zero. Let E_loss be expected total raw mass deleted by witness, initial-row and final-row operations, bounded by
  E_loss <= h L beta +3e^(-2r delta^2)+e^(-2(r-1)(delta-1/r)^2).
Then
  1-eps m(Y)/2-E_loss<=E W<=1,
  m(Y)(1-eps/2)-E_loss<=E b<=m(Y).
The ACTUAL regularized y_Q<= (1+2p delta)/(pW). This bound is valid for this SAME selected quotient, not a second favorable representative draw. Whenever Q nonempty it is proper: if all Y retained but no contractions, that would require every cell singleton and T=Y; such exceptional full-order outcomes can be handled with score <=eta instead. For completely unconditional formula below use allowed same-order score bound eta on those outcomes. If desired enforce smaller size by deleting one actual cell (cost <=1/r) whenever all labels survive and no contraction occurs; since Y nonempty, delete one cell and add 1/r to E_loss. We shall do this. (If resulting Q empty, interpret W=0.)

## 3. Exact discrepancy entropy -- with literal allowed quotient

On the retained actual edited graph form nominal graph having CONSTANT intercell signs equal to those of the selected actual quotient and unchanged internal cell graphs. Outside Y cells singleton. Let H_err be any achievable raw discrepancy entropy invoice:
  H_err = sum_i d_i[-ln A_i-ln B_i],
where A_i, B_i are inclusion probabilities of actual independent-set laws in the two error graphs (missing actual red pairs in nominal; extra nominal red pairs respectively). Both error graphs refer to the SAME retained real labels and SAME Q; empty error graph has all inclusions one. The nominal graph need not be allowed. For every nominal stable packet, its intersection with an independent set of missing-red errors is old edited compatible, so multiply the repaired stable price by A_i. Analogously multiply old clique v_i by B_i. These are truly feasible on nominal graph, by averaging. This is the Dot2 R23 discrepancy argument, with no transfer of optimizer.

Use exact fixed-prior entropy factorization through the literal quotient: total optimum rank entropy on nominal graph equals quotient optimum rank entropy plus the weighted internal cell entropies. Every actual stable cell has total rank entropy equal to its within-prior Shannon entropy; singleton contributes zero. If R is the actual raw logarithmic consumed repair bill and W_j=d(C_j), one gets
  W LOG(Q,opt)
   >= sum_{retained i} d_i[s ln(1/d_i)+ln(u_i v_i)]
       +sW ln W -xi W ln y_Q -R-H_err
       +(1-s)sum_j W_j H(d_{C_j}/W_j).                   (297.9)
All signs outside T inherited from actual original G except explicitly edited real red X–T pairs. The quotient is allowed because it is an actual induced graph AFTER witness removal; nominal graph is used only for the rank-factorization inequality.

The PAYER ENTROPY cancels EXACTLY: on each cell d_y=u_y/r, so its contribution to (297.9) including internal rank recovery is
  sum_{y in C_j} d_y ln(r v_y)+(1-s)W_j ln W_j.
With at most r cells, sum W_j ln W_j>=b ln(b/r). The retained outside-Y terms are exactly the original Euler identity, no newly optimized old prices. Substitute the actual radius from section 2 to obtain
  **W LOG(Q,opt) >= a eta+xi(pi(S)-a)
       +b[s ln r+xi ln p+(1-s)ln b]
       +sum_{y in T retained} d_y ln v_y
       +(s+xi)W ln W-xi W ln(1+2p delta)-R-H_err.**      (297.10)
Here S is the retained outside-Y stock. No s ln(1/q) term: it was cancelled by the literal stable-cell entropy recovery. This formula even allows extreme varying grades within the same mask.

## 4. Quantitative necessary external discrepancy bill

Set b0=E b, w=m(Y), e_loss=E_loss+1/r with final forced proper trim, t=s+xi. Suppose actual Y has log(1/v_y)<=V0 for all its labels (no upper bound needed on atom ages). Full proper comparison gives W LOG(Q,opt)<=0. Use a eta>=0, E(pi(S)-a)>=w-pi(Y)-p e_loss, Jensen E b ln b>=b0 ln b0 and E W ln W>=E W-1>=-eps w/2-e_loss. Radius E W<=1. Thus
  **E H_err >= b0[s ln r+xi ln p-V0+(1-s)ln b0]
              +xi(w-pi(Y)-p e_loss)
              -t(eps w/2+e_loss)-xi ln(1+2p delta)
              -[-ln(1-rho/2)+L beta ln((2-rho)/rho)].**  (297.11)
Use measured b0 in [w(1-eps/2)-e_loss,w]; do not discard tiny errors multiplied by unbounded ages. If V0 or b0 replaced by a worse bound, explicitly check signs.

For example, conditional on w>=p^-Cw, V0<=Cv ln p, fixed Cw,Cv, the ultraancient range can admit r with s ln r arbitrarily larger than (Cw+Cv+1)ln p while still rK^-1 max m_y^(1-s)<=eps and r<=L K min m_y^(-(B-1)s). Choose r huge enough for delta=p^-E-1 and exceptional row charges negligible at measured polynomial w. Then (297.11) demands large actual discrepancy entropy, unless true AP repair/witness receipts already cost polynomial. The original radius and reference entropy do NOT prohibit this comparison; the previously missing contraction cancels the latter.

It is not proved that H-freeness or the original rank floors force low discrepancy on these r actual cells. Discrepancies touching the arbitrary outside-Y stock (AND between cells) may carry substantial entropy. Editing only X–T red edges does not erase those other signs; a witness to an exterior discrepancy is NOT an original required X,Y pair. General fixed-bank width remains OPEN. This result is an all-age conditional rank-payment interface, not an all-age extraction theorem.
