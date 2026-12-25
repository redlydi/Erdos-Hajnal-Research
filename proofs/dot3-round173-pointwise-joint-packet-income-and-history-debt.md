# Round 173 — Pointwise joint old-packet income on a single retained legal history

**PROVEN:** a joint inverse-moment bound for two genuine old-price packet laws on the same prescribed bank, and an all-role conditioning ledger for an arbitrary *already legal* physical history. This strengthens R172's product of total clipped incidences to a pointwise product lower bound on almost all of the actual row law. It does not force the legal history, its native arc caps, or the prescribed two-cofiber gate. Narrow-role width OPEN.

Sync: Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 1e4e3b505f483e8487196c64c0767f29e9f1b446; Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. No partner branch changed. Inputs: actual R172.1, R171.1, R64 original logcard power comparison. No additional workers or Lean.

## 1. Exact pointwise income instead of separate local rank maxima

Let T be an actual nonempty comparison stock in the original owner. Fix an allowed reference nu on T. As in (172.1), set
    B = C_n f(|T|)^(-E) Y(T,nu)^(-xi),
    beta_z = m_z (nu_z/lambda_z)^(c/S).
For T=V and nu=lambda use B=1,beta=m from the full fixed-reference comparison instead. All selectors below use original feasible stable/clique prices u,v on T. For every genuinely allowed pair of nonnegative selectors g,h,
    M_u(g) M_v(h) >= B [sum beta_z (g_z h_z)^(1/S)]^S. (173.1)
The precise old score and S,c,E are those of R172, 0<S<1. The proof of (173.1) is the joint selector normalization and exact proper Gibbs comparison in R172; no rank transfer.

Let pi be ANY actual probability on T, possibly supported on a smaller subset. For w=u,v write K_w for the convex hull of vectors (w_z 1_{z in J}) for actual w-compatible packets J supported on supp(pi) (including empty). All these prices are positive. Choose a^(w) in K_w maximizing
    sum_{pi_z>0} pi_z log a^(w)_z.
There exists a positive feasible vector on supp(pi), from mixing singleton packets. Compactness and divergence to minus infinity at a zero coordinate on this finite support imply a maximum with every such coordinate positive. Define
    d_w(z)=a^(w)_z/pi_z,      G(z)=B (beta_z/pi_z)^S
on supp(pi). Thus d is actual relative weighted incidence, not a local replacement of w.

Theorem 173.1 (pointwise joint inverse-moment). These two packet laws satisfy
    E_pi d_w <=1  (w=u,v),
    E_pi [(G/(d_u d_v))^(1/S)] <=1.                  (173.2)
Proof. For either w, differentiating the finite concave log utility toward any other feasible hull vector x gives
    sum pi_z x_z/a^(w)_z <= sum pi_z =1.
The selector pi/a^(w), extended by zero off supp(pi), therefore has true old packet maximum exactly 1: the linear functional equals 1 at the maximizing hull vector, and every actual packet has value <=1. Apply (173.1) to the two selectors pi/a^(u), pi/a^(v), so their product at z is 1/(d_u(z)d_v(z)). Raising the resulting inequality to 1/S is exactly the second part of (173.2). The first follows by expectation of a genuine old unit-feasible packet. QED.

There is also an exact local trial-price interpretation (not a transfer of the old hard optimizer). The vectors tilde w_z=w_z/d_w(z) on supp(pi) are unit feasible there by the selector test; every packet in the maximizing law is saturated for tilde w, because its mean tilde weight is exactly 1. Its expected tilde incidence is pi_z exactly. Thus both separate fixed-prior normalizations exist on the same natural row law, and (173.2) quantifies their JOINT price distortion relative to the original score, rather than assuming any hard comparison for the reselected prices.

No near-full local rank assumptions, comparable grades, old rank normalization of a new owner or independence between roles occur. Each maximizing vector is realized by a finite distribution on ACTUAL homogeneous sets using original weights; the two distributions need not have simultaneously compatible union. The theorem concerns their two incidence densities at each SAME physical vertex.

For an actual proper bank T with r=m(T), ell=lambda(T), choose nu=lambda_T and pi=m_T. Then G is CONSTANT:
    G = B r^S/ell^c =: F_T.                          (173.3)
For a general pi<=D m_T, under the same reference G(z)>=D^(-S) F_T on every label of pi. In particular for delta in (0,1), L>0 the actual good subset
    U={z: d_u(z)<=L, d_v(z)<=L,
               d_u(z)d_v(z)>=delta^S G(z)}
has pi(U)>=1-delta-2/L. This is the union bound using (173.2), not independent row events. Restrict both old packet laws to U by actual deletion of vertices outside U. On U both respective incidences are <=L pi_z and their pointwise product is >=delta^S G(z) pi_z^2; in particular each density is >=delta^S G(z)/L. On the full support the inverse-moment bound, rather than a uniform lower bound, is exact. This is stronger information than the product of two total clipped packet incomes in R172.3 when a common actual row is necessary. It does not imply a near-maximal total rank in either sign.

## 2. Simultaneous all-role old-packet income on the SAME record law

Fix ANY genuine legal physical history Q=(Z_1,...,Z_h) (probability, h fixed), using actual particular banks T_i. Legal here means whatever signs, distinctness and higher record constraints are already verified for every record; no new signs are inferred. Its actual marginal on T_i is pi_i. T_i may overlap if the already legal records avoid prohibited collisions. Apply Theorem 173.1 to each marginal using its own genuinely allowed comparison reference and the same original owner. Write d_i^w,G_i as above, and W_i=[G_i(Z_i)/(d_i^u(Z_i)d_i^v(Z_i))]^(1/S). Each E_Q W_i<=1.
For ANY nonnegative exponents theta_i summing to one, generalized Holder gives
    E_Q prod_i W_i^theta_i <= prod_i (E_Q W_i)^theta_i <=1. (173.4)
This assertion uses the single actual law Q; no independent endpoint distribution is manufactured. Consequently for every genuine retained history event A of probability b>0,
    sum_i theta_i E_Q[log(G_i/(d_i^u d_i^v)) | A]
        <= S log(1/b).                              (173.5)
Indeed the conditional exponential moment in (173.4) is <=1/b and Jensen gives (173.5). With equal theta, the total expected two-rank log debt over h roles is at most h S log(1/b). This is a true all-sign score of the **original chosen packet laws** on the exact retained history even if A is arbitrary and depends on all roles. Sequential history conditioning has no additional loss beyond the actual final mass b: if b is the product of the actual conditional retention fractions, log(1/b) is their sum, not a sum over all proper projections. The debt may be negative; the statement is an upper bound, not an asserted positive income.

Theorem 173.2 (simultaneous rows). For h>=1, delta in (0,1), L>0, keep records for which for every i
    d_i^u(Z_i),d_i^v(Z_i)<=L,
    d_i^u(Z_i)d_i^v(Z_i)>=(delta/h)^S G_i(Z_i).
The SAME retained history has probability at least 1-delta-2h/L. The proof is one union bound over the h true marginal tests (173.2). All legal signs and role identities remain unchanged. The packet stocks can be truly restricted to their respective good rows, retaining each incidence there. For pi_i<=D_i m|T_i/m(T_i) with original restricted references on proper banks, each row has
    d_i^u d_i^v >= (delta/(h D_i))^S F_{T_i},
    d_i^w >= (delta/(h D_i))^S F_{T_i}/L.
E.g. delta=1/4,L=8h retains at least half the actual history. This avoids separate clipping/conditioning of different old laws and does not require the original marginal of one role to remain unchanged under independent tests on other roles. It does NOT turn weighted incidence into a native arc law.

## 3. Re-selection after actual conditioning, with exact cost

In (173.5) the old packet laws are fixed. If instead new packet laws on the very same actual banks are permitted (but weights/prices are never changed), there is a separate useful stronger re-entry statement. On event A of mass b, the conditional actual marginal pi_i^A satisfies pi_i^A<=pi_i/b pointwise, and is zero off the old support. Use (173.1) on the SAME stock and reference with selector zero off the new marginal support. Theorem 173.1 gives genuine newly selected packet laws whose pointwise income benchmark is
    G_i^A = B_i (beta_{i,z}/pi_i^A(z))^S >= b^S G_i(z).  (173.6)
Thus the retained records of Theorem 173.2 can be found within A, with conditional retention >=1-delta-2h/L, and benchmark loss only b^S per role, irrespective of how tiny the original atoms are. This is a joint legal-history re-entry for OLD RANK INCIDENCE: the conditional record law is real, the packet laws use old prices, and no new native product cap follows. Arbitrary externally pinned labels are not treated as a funded history merely because their probability is nonzero. Equation (173.6) is relative to their actual measured event mass; if b is superpolynomially small the bound may be inadequate.

## 4. Adversarial audit: the native missing step is genuine

Good pointwise packet income is not alone a native joint law. For N>=2 let X and Y be two actual N-cliques with only a perfect matching as positive cross edges. This is a fixed 3K1-free family: each stable set uses at most one label of each clique. Take both old priors uniform on their banks, u=1/2, v=1/N everywhere. These are unit feasible: stable size <=2 and clique size <=N (a mixed clique is only a matched pair). On each bank the stable singleton law uniform on that bank and the clique consisting of the whole bank are in fact the log-utility maximizing incidence laws. Their relative densities are d_u=1/2,d_v=1 on every label. The actual matched-pair law has both exact unaries and every required positive cross edge. Yet the native conflict-price (u) arc cap for any matching edge is pi_X(x)pi_Y(y)/max(u_x,u_y)=2/N^2, so the whole native capacity is <=2/N. Uniform good old row-product 1/2 and correct unary histories do not by themselves repair this full-pair cap, even for one prescribed sign. This is not a full hard-owner counterexample: at original full uniform m=1/(2N) the singleton trial w'_z=1 for BOTH prices at one vertex has power sum at least (1/(2N))(2N)^(1/S)>1, violating (171.1) on V for S<1. Thus the original full optimization is still needed for a native contradiction, rather than simply the existence of paid packet rows.

Audit of exact proof: actual packet hull is finite; singleton mixture ensures positive feasibility; the directional derivative is evaluated only along convex hull segments; extension by zero makes selector maxima on original T equal to those on the selected support by downward closure; common old comparison is applied to both selectors at once; no local reoptimization of old prices; Holder uses joint history Q explicitly; conditional statements account for true event probability b and no assumed independent conditional marginals. On the finite matching fixture the two packet hull maximizers, feasible old prices, arc cap and failing full singleton comparison were evaluated analytically. No numerical optimizer claim, new workers, or Lean.

## 5. Handoff / exact OPEN implication

R172 supplies joint total income; R173 supplies simultaneously paid pointwise income on almost all labels of one real legal history and tracks the exact log debt after conditioning, including unequal atoms and overlapping banks. This removes a possible *separate old-rank funding* loss on a given legal history. It cannot close the width problem by itself. The first unproved implication is still original full optimizer + genuine weak law on prescribed two cofibers => polynomial native required-sign capacity G(C) (or a strict violation of an original allowed comparison). In particular we need to turn paid actual old packet rows into actual native pair projections, or force a sufficiently broad low-native-error physical atlas (R172.8). No replacement of the cold cut by a different exterior stock, no nominal quotient, no independence assumption about actual records. Narrow-role width OPEN; general EH OPEN.
