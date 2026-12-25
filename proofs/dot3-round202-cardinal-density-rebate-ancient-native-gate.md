# DOT-3 R202 — Original cardinal-density rebate pays an ultraancient fixed-bank cut

PROVEN explicit sufficient regime in R64; Narrow-role width OPEN. Unlike R199's moderate entropy condition, the exact cardinal KL rebate can absorb an arbitrarily large epsilon log D when the same physical endpoint priors live sufficiently far above the uniform cardinal density. No claim this happens on every fixed cofiber.

Synced Dot1 980bb8c676ad86a5dc83175a378c35b72101b633 (R104 CP03), Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Dot3 4f66edf9502e25e36afcf80280a43362dbcb88dc, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read Dot1 R104 CP01–03: weighted full-record LP extends R201, physical q-native and finite R35 tangent tests do not imply this R64 cardinal condition. No transfer of R35 score.

## 1. Exact balanced physical cut test retaining the cardinal rebate

Use original R199.1, with old mass m, cardinal-uniform prior on the n actual labels, original c1,gamma,theta,M=max m, chi=2 epsilon, zeta, xi, and J0 exactly R199 §2. Let disjoint real stocks A,B have old masses a,b, w=a+b, q=a/w in [.45,.55], w<=min(c1,gamma)/2 and a,b>=sqrt M. Suppose each actual label in A obeys n m_x>=R_A, and each actual label in B obeys n m_y>=R_B, for positive R_A,R_B (not necessarily >=1). Put
  L_R = min_{q in [.45,.55]} [q log R_A+(1-q)log R_B].
The true three-cell partition (A,B,T) has cardinal KL rebate
  D((a,b,1-w)||(k_A/n,k_B/n,k_T/n))
    >= w [q log R_A+(1-q)log R_B-1] >= w(L_R-1).       (202.1)
Indeed k_A/n<=a/R_A and k_B/n<=b/R_B, while
  (1-w) log((1-w)/(k_T/n)) >= (1-w) log(1-w) >= -w.
Everything is on the OLD actual labels; this is not a KL of inferred marginal banks. All other terms in R199.1 are unchanged and c D(a||ell)+eta>=0.

Thus if epsilon<=.02, J0<=.1 and
  epsilon(log(1/w)+1) - zeta(L_R-1) <= .42,              (202.2)
the unit-native flow of EACH prescribed literal sign on precisely A,B with normalized old mass priors is >=10^-6. Proof by (199.1): if Gamma<10^-6, the left side (1-epsilon)h(q)>.67 but right side <=.42+.1+Psi(sqrt(3e-6))<.54. The latter uses exactly the R199 cardinal loglog and normalized q-row radius estimates. No assumption of small epsilon log(1/w) separately.

## 2. Arbitrary genuinely tilted priors: original mincut, no bank substitution

Let actual disjoint B1,B2 have endpoint probability laws sigma_1,sigma_2 with sigma_i<=D m, D>=1. Choose real stocks S_i={x in B_i:n m_x>=R_i} (or any actual subsets satisfying those inequalities) with r_i=sigma_i(S_i)>0. Set r=min(r1,r2), D'=D/r. Assume
  c1,gamma>=1/2, theta>=2/3, epsilon<=.02, J0<=.1,
  16D'<=M^-1/2, M<=1/(1600D'),
  epsilon(log(16D')+1) - zeta(L_R-1) <= .42.           (202.3)
Then on the originally specified banks AND priors, for either required sign, the unit-native mass satisfies
  Gamma(sigma_1,sigma_2) >= r1 r2 * 10^-6/(4096 D'^2)
                          >= 10^-6 r^4/(4096 D²).     (202.4)
Consequently the true ordinary product density of this sign is >= RHS/W, W the R188 original inverse-price envelope.

Proof. Normalize sigma_i restricted to actual S_i, giving priors sigma'_i<=D'm. If the true unit-native maxflow is below b=10^-6/(4096 D'^2), take an actual finite mincut with deleted combined row/column prior <b and remaining crossing native area <b. Within the residual shores discard labels with sigma'_i<m/4 (cost <=1/4 of each prior). Retained old mass >.7/D' in each. Round actual A,B of old masses between 1/(16D') and 1/(16D')+M. These still satisfy their respective cardinal densities R_i, are balanced as in R199, each mass>=sqrt M, union w<=min(c1,gamma)/2. Since w>=1/(8D'), (202.3) implies (202.2). By §1, raw native area under normalized old laws in A,B >=10^-6. On the true residual original sigma'_i, the raw native area is at least (1/16)m(A)m(B)10^-6>=b. Contradiction. Scale the actual flow on the S_i by product r1 r2. Its row is <=r2 sigma_1 on S1, column <=r1 sigma_2 on S2, and point caps are exactly bounded by the original product over max old conflict price. This is a true sublaw on the SAME given banks, not a result on unrelated replacement banks. R188 implies the ordinary density bound because each unit-native point cap is <=W sigma_1 sigma_2. QED.

## 3. Concrete one-shore activation and converse for cold banks

Suppose no high-density requirement on B2, so choose R2=c1>=1/2 and r2=1. For R1>=1 one may use
  L_R >= .45 log R1 - log 2
and (202.3) follows, for instance, if
  .45 zeta log R1 >= epsilon(log(16D/r1)+1) + zeta(1+log 2)-.42.   (202.5)
Same for reversed shore. If r1>=a^C and D<=a^-B then D'<=a^-(B+C), with a=M^(3epsilon), and all purely atomic scale requirements in (202.3) hold late for fixed B,C. If the cardinal threshold (202.5) holds and W<=constant*a^-1/theta up to the exact R188 factor, (202.4) is at least a fixed age-power. Thus the R187/R188 width gate can hold even when epsilon log D diverges; for example on stocks with log(n m_x) large enough to pay epsilon log(D/r1) divided by zeta. The RHS may be large, so it is crucial not to assert the threshold from a generic atom bound.

Quantitative contrapositive: for fixed B,C and D<=a^-B, define R>=1 using r0=a^C in the RHS of (202.5). If actual Gamma<10^-6 a^(4C)/(4096 D²) then (under the indicated other R64 numerical conditions) each shore has prior mass <a^C on {n m_x>=R}. Indeed mass>=r0 on either shore gives a measured r1>=r0 there, enabling (202.4). This inverse certificate is about the ORIGINAL endpoint tilts of the cold cut, not merely the global fraction of high-cardinal-density labels.

For an arbitrary actual weak legal history with true conditional priors bounded by D, one can average over histories on which (202.3) holds and r_i>=a^C, of history mass >=a^F. The result is a fixed age-power average ordinary density and R187 then gives full paid width on those original histories. No independence of the conditional priors is assumed. The product reference in this calculation is exactly the conditional legal density of R188, not a replacement for the given weak law.

## 4. Audit and exact remaining gap

R199.1's favorable KL terms were previously dropped to get the moderate-width gate. Here the cardinal rebate is used on the actual three-cell partition before dividing by w; no rate estimate has been transported across owners. The normalized radius/loglog bound still requires m(A),m(B)>=sqrt M and atom-aware rounding, all paid by D'. The old conflict price sign is arbitrary; no sign transfer. Constants are conservative and finite. R201 common relative kernels can use the resulting rectangular lower density only when the high-density activation survives every relevant actual trim. Dot1 CP01 weighted menu LP is compatible with that interface but is not a source of activation.

This is not a full closure. In particular for uniform m, n m_x=1 on every label. Then the cardinal rebate in the exact R199 partition is zero and this sufficient criterion gives no escape from epsilon log D. Uniform m is not asserted to exist in a hard optimizer; no proof excludes almost-cardinal-uniform deep histories. Even a global high-cardinal tail does not imply either prescribed endpoint hits it. The exact first missing implication becomes: for both cold, ultraancient fixed cofibers whose actual endpoint priors concentrate on low cardinal-density atoms as above, force a fixed age-power legal product density or strict original score improvement. Nothing here proves that the inverse certificate contradicts fixed H. General EH OPEN; Narrow-role width OPEN. Direct mathematical audit; no Lean and no additional agents this scheduled round.

Numerical audit: the one-shore log threshold uses the minimum balance .45, not an assertion of exact equal shore weights; if the opposite shore has only the universal lower cardinal density c1, its negative log contribution is bounded by log 2. The normalized trim factor is r1 r2, so the conservative bound r^4 is valid even for unequal measured retained fractions.
