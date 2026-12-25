# R76 CP10 — actual averaged full-bag contraction and compulsory foreign impurity

R35 full original optimum, true original sparse physical sign. Dependencies R75 CP07 global near-profile contraction, R76 CP04/05 pooled rank invoice, Dot1 317e0982 original comparisons, Dot3 698046a2, Astra d4c0d12, Grok 02608ab. Rank agent proposed matched-packet proof; derivation below checks constants. Unlike a single chosen representative, average is over exactly the original conditional prior and uses actual local witnesses for both signs.

## Notation
A proper actual set A, q=m(A)>0, nu=m_A. Let y_A be R35 regularized radius under nu. For outside real y let b_y=nu(N_red(y)), d_y=b_y(1-b_y), and
D_m=sum_{y outside A} m_y d_y, D_pi=sum_{y outside A} pi_y d_y,
C_gamma=sum_{y outside A} m_y [min(1,2d_y/(gamma u_y))+min(1,2d_y/(gamma v_y))].
These include only true mixed external rows, not errors within A. All three vanish on any true exterior uniform guard word of A.

For 0<gamma,delta<1, 0<epsilon<1, the necessary original score inequality is
 xi q log(1/y_A)+2q log[(1-gamma)(1-delta)]
 <= log(1/delta) C_gamma +(s D_m+xi D_pi)/epsilon
     +xi log max(1+epsilon p q,pq).                         (1)
There is also a nonnegative expected positive eta term on the left. No original rank price silently replaced by a reoptimized global owner.

## Actual packet sampling on A
For each sign w=u or v, independently optimize local sum nu log a over actual sign-feasible weights a on A with floor a>=gamma w. KKT gives nu_x/a_x=sum_{J tight} lambda_J 1_{x in J}-l_x, where l_x>=0 is supported on floor coordinates. Dot with a-gamma w to obtain
 (1-gamma) sum lambda_J <= sum nu_x (a_x-gamma w_x)/a_x <=1
since tight a(J)=1 and old w(J)<=1. Make a probability on tight actual witnesses with mass (1-gamma)lambda_J, plus empty remainder. Thin each label independently within the chosen true homogeneous witness to make inclusion EXACTLY (1-gamma)nu_x/a_x (no larger than raw inclusion by KKT). Call the resulting true packet J. Thus E a(J)=1-gamma and a(J)<=1.

Size-bias the packet by a(J)/(1-gamma); select representative z from it with probability a_z/a(J). Its marginal is EXACTLY nu. For each sign sample this pair, and couple the two packets via their common physical representative z (conditional packet laws given z), preserving both pair laws. No separate representatives. Let W=w(J) be the actual old packet weight. By Jensen
 log W >= log a(J)+sum_{x in J} a_x/a(J) log(w_x/a_x).
Taking size-biased expectation, convexity of t log t gives
 E log W >= log(1-gamma)+E_nu log(w/a).

## Actual exterior debits and representative deletion
Contract A to z by deleting A\{z}, moving its mass q onto z. For each sign increase its new price to
 w'_z=(1-delta)W+delta w_z.
For every outside y compatible with z, debit its original price by (1-delta) times min(w_y,w(J intersect wrong-sign neighbors of y)); leave incompatible y unchanged. These weights are feasible on the ACTUAL induced quotient (no edge edit). Indeed for any actual target homogeneous I containing z, replace z by J. Cover each conflict by deleting y if its weight is smaller, otherwise all conflicting J labels for that y. Actual surviving old witness weight <=1 yields the proposed un-mixed prices feasible, and mix delta of the old prices. If I misses z all changes only decrease. All new prices positive >=delta old outside.

For example in stable sign, with A_0=A\N(y), A_1=A intersect N(y), size-biased expectation of 1_{z in A_0} w(J intersect A_1) <= E[a(J intersect A_0) a(J intersect A_1)]/[gamma(1-gamma)] <=min(b_y,1-b_y)/gamma <=2d_y/gamma. Clique sign symmetric. Divide by w_y, use min cap one, and concavity log(1-(1-delta)r)>=r log(delta) for 0<=r<=1. Thus expected total outside log-price loss is at most log(1/delta) C_gamma. The union of conflicts is charged through one actual packet for each sign, including all external labels; no internal A boundary appears.

Delete actual F_z={outside y: yz red and 1-b_y>epsilon}. Its expected old mass <=D_m/epsilon and expected original activity mass pi(F_z)<=D_pi/epsilon (since z~nu). For f=m(F_z), renormalize the actual surviving contracted prior by 1-f. An outside retained red row gains <=epsilon q in unnormalized mass; z's red row to retained outside was already bounded by 1/p, its new atom q. Thus actual radius <=max(1/p+epsilon q,q)/(1-f). Quotient is proper for |A|>=2; singleton case d_y=0 and log1/y_A=0, (1) trivial.

## Original score accounting
By old stationarity (Astra R35 eq(1)), the deleted contribution to sH+E log uv is f(eta-xi log p-xi)+xi pi(F_z). Compute new unnormalized entropy exactly: old remaining entropy minus q H(nu), plus (1-f)log(1-f). Substituting true new prices/radius and original proper-support score<=0 yields
 (1-f)eta+q[log(w'_z^u w'_z^v)-E_nu log(uv)-sH(nu)]
 <= actual outside price loss +s f+xi pi(F_z)+xi log max(1+epsilon p q,pq).
Here use (1-f)log(1/(1-f))<=f to combine entropy and radius normalizations; all deleted price terms are old ones. Averaging over common z and true packets, E log w'_z>=log(1-delta)+log(1-gamma)+E_nu log(w/a). The proper comparison on local A gives -E_nu log(a_u a_v)-sH(nu)>=xi log(1/y_A). Consequently (1), dropping only nonnegative E[(1-f)eta].

## Explicit compulsory mixed-exterior test
Suppose q<=1/p and L_A=log(1/y_A)>0. Set gamma=delta=g=min(1/8,xi L_A/16), epsilon=min(1/2,L_A/(8p)). Then 2log[(1-g)^2]>=-8g>=-xi L_A/2, and log max(1+epsilon p q,pq)<=epsilon p q<=q L_A/8. Therefore
  (3/8) xi q L_A <= log(1/g) C_g +(sD_m+xi D_pi)/epsilon.     (2)
This is a nontrivial exact original lower bound on true exterior mixedness, including old-price tariff and activity. It applies to arbitrary ancient A, no minimum cell-mass bound and no internal purity requirement. For a relative pure module all terms in (2) lie in its genuine uncovered exterior words. If their total is below the displayed threshold, strict original contradiction. No automatic upper bound on those FOREIGN terms is yet known. To force a direct physical cofiber extension, substantial (2) would have to yield a common eligible splitter with full all-face width and signs; native reciprocal-price concentration on tiny exterior atoms prevents inferring it from ordinary mixedness alone.
