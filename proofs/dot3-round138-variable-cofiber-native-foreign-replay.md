# Round 138 — Variable-cofiber native foreign replay with paid proper faces

**PARTIAL / Narrow-role width OPEN.** Extend Dot2 R60's independent-packet native return from a single fixed receiver bank to arbitrarily varying REAL history-dependent cofibers and local packet laws. Independence of old and receiver packets is only conditional on the actual original history; the missing unconditional independence is replaced by actual proper projection caps. Obtain true noncoincident Hall output, preserve the entire original-history receiver face, and prove a systematic native cap for every replacement proper face. If the receiver prior already has the desired sign to the root, physical overlap is exactly zero and no collision-loss approximation is needed. The returned source can still be foreign; no claim it lies in the prescribed source bank.

Synchronized HEADs: Dot1 e639cc7f0a5749aba00d5ee6310662d2d6cdcce3 (R77), Dot2 880560bef3429e422c22128d62333c93650eacce (R60), Dot3 07a82ea34e547b52855e1a9dfa495a63db0f8337 (R137), Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read R77 localized component/partial-service proofs, R59 handoff and ambient power-shadow, R60 [identity-free receiver Hall](https://github.com/redlydi/Erdos-Hajnal-Research/blob/880560bef3429e422c22128d62333c93650eacce/proofs/dot2-round60-identity-free-random-grade-receiver-hall.md), [independent-packet native foreign return](https://github.com/redlydi/Erdos-Hajnal-Research/blob/880560bef3429e422c22128d62333c93650eacce/proofs/dot2-round60-independent-packet-native-foreign-return.md), and joint rank-flatness. R60 has now genuinely eliminated equality in its fixed-bank construction; its independent-packet proof expressly leaves variable history-dependent cofibers open. Our theorem handles that case with paid proper projections. No new agents, no Lean.

## 1. Literal actual setup

Finite original G, m>0 probability, feasible old homogeneous price w (stable for required positive e, clique for required negative e), original saturated actual packet law Pi: w(I)=1, w_a Pr(a∈I)=m_a. Put M=max m, W=max 1/w. In R58 graph-only selectable hard owner, W<=C T with T=p0 n^eps, M=n^(-1+o(1)), finite fixed powers of T are n^o(1). No change of owner or local rank transfer.

A real original history omega=(h,x) with law P, where x is the actual marked source and h is an r-tuple of other actual distinct guarded labels, r fixed. Let Y_omega be ANY actual receiver bank depending on this very history; it excludes x and all old guard labels. For each omega choose a prescribed real probability tau_omega on Y_omega (zero outside), and an actual feasible local log-optimal homogeneous price alpha_omega on its positive support. Such a finite log optimum exists; actual saturation law Pi_omega on real alpha-unit packets J has alpha_z Pr(z∈J)=tau_omega(z). Local w restricted is feasible, but alpha need not dominate it. These choices do not replace original prior or weights. Define the actual input law
    Q0(h,x,z)=P(h,x) tau_{h,x}(z).
It may be an actual compatible-sign or a required-sign law to x; no false sign asserted at this stage. In particular for an actual master, tau_{h,x} may be its exact conditional donor law; alternatively receiver cofibers can be stipulated to impose only its signs to h. We require Q0's indicated ACTUAL projection caps below, not inferred from separate marginals.

Draw I~Pi conditional on the unchanged x. Given omega, independently of I choose J~Pi_omega. This is conditional independence of the two explicitly sampled packet objects; I,J are generally NOT independent unconditionally. Write K_x(a)=Pr_{Pi}(a∈I|x). The basic exact identity is
    sum_x m_x K_x(a)=m_a/w_a.                            (138.1)
It follows from w(I)=1: sum_x m_x Pi(I|x)=Pi(I) sum_{x∈I}w_x=Pi(I). All vertices original.

We will delete the actual guard labels h from I, except x which is not one of them. Let guard cap constants D_i satisfy true input projections
    P(x,h_i) <= D_i m_x m_{h_i}.                        (138.2)
If no such cap available, retain the actual measured expected deletion cost instead. Let D_xz satisfy actual input pair cap
    Q0(x,z) <= D_xz m_x m_z.                            (138.3)
This is a PROPER face in multi-role applications, not a consequence of unary caps. For two-role weak cold matching, (138.3) need not hold; we make no claim otherwise.

## 2. Identity-free return for changing cofibers; exact mass

**Theorem 138.1.** If (138.2),(138.3) hold, for any L>=1 the following procedure produces a true sublaw on (h,x,a,z), z∈Y_{h,x}, a distinct from every h_i and from z, with actual required sign a−z. Either a=x (direct) or a≠x and actual a−x has compatible w sign. The entire (h,x) remains unchanged. Return mass at least
    1 - 1/L - L D_xz W^2 M - W M sum_i D_i.          (138.4)
Its entire history-receiver face is bounded by the original Q0, pointwise. If tau_omega is supported entirely on true required-sign neighbors of the same x, the first TWO losses in (138.4) can both be removed, even with no pair cap (138.3) for the mass assertion. Projection caps still need their own hypotheses below.

Proof. Local log optimality at tau_omega and true old restricted price feasible give E_{tau_omega}[w/alpha_omega]<=1: take directional derivative of log objective toward old w. Consequently actual bad local price set {w/alpha>L} has tau mass<=1/L, and actual J_good=J minus this set has expected alpha-weight >=1−1/L. J_good physical, not a locally normalized substitute. Delete from I every actual label of J_good, and the original r guards; denote I' and d=1−w(I'). Then I'∩J_good=empty, x retained. Every actual A⊂J_good, (I' minus N_e(A)) union A is a true w-homogeneous packet, hence w(N_e(A)∩I')>=w(A)−d. Real weighted Hall gives flow phi on literal required-sign arcs from I' to J_good satisfying rows<=w, columns<=w and missing total column w<=d. (Use finite maxflow/mincut, auxiliary vertex weights, not a Hall equality identity.) Select one genuine pair (a,z) with subprob weights phi(a,z) alpha_omega(z)/w_z. Total <=alpha(J_good)<=1 and >=alpha(J_good)−W d. Since I',J_good disjoint we obtain literal e sign, no equality output. a in original I, thus either original x or same w homogeneous sign to it; all guards were actually excluded.

The expected overlap deletion cost, using good local price w/alpha<=L and conditional independence at omega, is
    E w(I∩J_good)
      =sum_{omega,z∈good} P(omega) K_x(z) w_z tau_omega(z)/alpha_omega(z)
      <=L sum_{x,z} Q0(x,z)K_x(z)
      <= L D_xz sum_z m_z^2/w_z <=L D_xz W M.          (138.5)
Last identity uses (138.1), not unconditional independence. Guard deletion:
    E w(I∩{h_i}) <=sum_i sum_{x,g} P(x,h_i=g) w_g K_x(g)
      <=sum_i D_i sum_g m_g^2 <=M sum_i D_i.            (138.6)
Overlap of deletion sets counted only once physically, upper sum is valid. These prove (138.4). If every real receiver supported by tau_omega has required sign to x, then actual J is DISJOINT from I because I contains x and is w-homogeneous. Use J itself, no price clipping or overlap deletion, d only guard deletion; exact improvement follows. Even in this case output source a need not be x and the cap proof is separate. This includes the case of a given true Q weak law when conditional J is built on its literal receiver-neighbor cofiber.

For any history omega, actual column of the selected pair <=alpha_omega(z) 1_{z∈J}. Averaging J conditional omega gives
    P_out(h,x,z) <=P(h,x)tau_{h,x}(z)=Q0(h,x,z).        (138.7)
This does not require the pair or guard caps, and holds under all additional rejection. Thus the original exact full history-receiver face and all its actual prescribed signs (depending on h,x) remain. If the receiver had the required x−z sign in input, retains it; if it was not guaranteed, do not claim it.

On hard R58 diagonal and fixed exponent D_xz,D_i=T^O(1), choose L=(D_xz W^2 M)^(-1/2) when that quantity >=1. Loss <=2 sqrt(D_xz W^2 M)+ W M sum D_i=n^(-1/2+o(1)). In sign-cofiber case loss n^(-1+o(1)), no D_xz needed for mass. Actual receiver Y_omega may be astronomically narrow, local alpha may vary arbitrarily with history, and no maximum conditional density was assumed.

## 3. Exact native pair cap and all replacement faces

Let S denote any chosen subset of guard indices, h_S their actual ordered labels; t_S=prod_{i∈S}m_{h_i}. The pointwise Hall upper bound is
    phi(a,z)<=min(w_a,w_z)1_{a∈I,z∈J}.
Condition on the SAME original history. Even though Y_omega, alpha_omega, Pi_omega vary, J conditional inclusion is tau_omega(z)/alpha_omega(z), which cancels the scaling alpha_omega(z)/w_z. Hence
    P_out(h_S,a,z)
      <= [min(w_a,w_z)/w_z] sum_x Q0(h_S,x,z) K_x(a).
If actual input face (h_S,x,z) obeys
    Q0(h_S,x,z)<=D_{S,x,z} t_S m_x m_z,
then exact (138.1) yields **native upper cap on this replacement face**
    P_out(h_S,a,z) <= D_{S,x,z} t_S m_a m_z/max(w_a,w_z). (138.8)
There is no conditioning of output a on an invented representative. In particular S empty gives a TRUE old-native law of new pair (a,z) from the proper input pair cap (138.3), even with different receiver banks for every old history.

For faces without the receiver, use total Hall row after column scaling <=W w_a1_{a∈I}. Conditional averaging and (138.1) show, under actual cap P(h_S,x)<=D_{S,x}t_S m_x,
    P_out(h_S,a)<=D_{S,x} W t_S m_a.                     (138.9)
Faces without a are dominated by (138.7) and its projections. Faces with no new label simply thin. These formulas are all on one actual output law. Native cap (138.8) converts to ordinary product bound with factor W if old singleton floor is available.

**Corollary 138.2 (proper-cap foreign replacement).** If Q0 on (h,x,z) has every PROPER projection bounded by D times the genuine product of original m, then the REPLACEMENT tuple (h,a,z), dropping x as a role (it can still be kept as a recorded tag), has every proper projection bounded by D W times the corresponding product, and faces including a,z have the stronger native (138.8). Indeed replacing a by x maps any such proper face to a proper input face of the same sizes; old h,z and h-only projections use domination. The tuple is physically injective because we removed the actual guards and overlap. Required signs from z to h retained. Required signs from new a to h NOT inferred: they may change because a is a different physical label. This is a precisely stated projection theorem, not a universal motif-replay theorem.

If x is retained as a target role in addition to a,z, faces involving BOTH x and a can fail; conditional K_x(a) may have high information, as in R77 component obstruction. Nor does an arbitrary full output (h,a,z) cap follow when its corresponding full input Q0 cap is absent. Thus no circular assumption of full-cap compatibility.

### Additional measured negative-guard preservation (same physical labels)

One can put a second literal guard on J_good, retaining only alpha_omega(z)/w_z<=R, for any R>=1. Charge the real expected lost alpha-column mass
    E_R=sum_omega P(omega) tau_omega{z:alpha_omega(z)/w_z>R}.
Every occurrence of W arising from Hall column rescaling in (138.4),(138.9) may then be replaced by R (the W from sum m_z^2/w_z in (138.5) remains), with added loss E_R. Native face (138.8) unchanged by clipping. In the true required-sign cofiber case still no low-price or overlap loss; just E_R plus R M sum D_i for guard identity deletion. This is an actual adaptive per-history clipping on z, not a local renormalization.

In the original sparse-positive orientation with true maximum actual weighted edge row y0, suppose a NEW source must be negative to a subset of old guards h_i. From improved (138.9) with S={i}, the mass of its wrong-positive sign to each such actual guard is <=D_{i,x} R sum_{g,a:ga edge} m_g m_a<=D_{i,x} R y0. Delete those truly failing output records; the additional cost is at most R y0 sum_{i required negative}D_{i,x}. All those prescribed negative guard signs are then paid literally, on one law. This can be effective for moderate local receiver relative price R, but neither a small E_R nor a useful R on arbitrarily ancient cofibers follows automatically. Positive guard signs are not obtained. All other caps decrease on rejection.

## 4. Direct vs foreign law, and exact new implication

We can now carry a fixed-bank/variable-bank native foreign return through arbitrarily many previously fixed actual guards, provided only the relevant ACTUAL proper projections. For a scalar cold prescribed X×Y cut and source roots in X, no implication that a stays in X: native bound (138.8) still charges most output to real foreign vertices. If Y_omega varies, z is always in the EXACT declared bank of that history (not a convenience replacement); source relocation and missing foreign signs are genuine remaining gates.

New application interface: in an arbitrary multi-role proper-capped master, fix old roles h and x, use actual conditional donor tau_{h,x} on prescribed cofiber. Even if its FULL law has superpolynomial conditional density, every relevant proper projection is retained under the above native foreign replacement. If this conditional donor had required sign e to x, old overlap zero; guard exclusions paid from (138.6). The forbidden-pattern extraction would close only if H-freeness/full optimizer forces the foreign replacement to respect all required original signs and remain in its original prescribed source stock, or makes persistent foreign returns force a strict original score gain. R137 occupation amplifier gives true local source weight, but does not yet force that property.

## 5. Verification and limitations

Audited local log-optimality derivative against restricted original price, actual Hall mincut with literal removal of identities, exact Palm mass cancellation and conditional independence only given original history. In particular never write Pi(I)Pi_omega(J) with unconditional old I independence; (138.8) uses the TRUE input projection before applying (138.1). On a true signed input conditional cofiber, exact disjointness of J from old I makes the mass result independent of atom-age and conditional donor disclosure. Guard removal upper bound deliberately sums over actual labels though duplicates are removed only once. Finite JS audit on 300 actual complete multipartite fixtures with varying local banks, exact local saturated priors, guard deletions and literal weighted matching: 43500 native cap and Hall mass inequalities, zero failures. Finite checks do not establish hard optimizer existence or independently verify EH.

**First open implication:** direct physical source localization or strict original score improvement on the prescribed cut, with the full missing product cap. The theorem solves conditional receiver cofibre variation for the foreign replay interface, not arbitrary narrow-role width. No automatic transfer of a foreign source's guard signs or bank membership. Narrow-role width OPEN; general EH OPEN.
