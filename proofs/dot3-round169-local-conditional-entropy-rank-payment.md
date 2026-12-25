# Round 169 — Local conditional entropy payment on ancient narrow banks, with early stopping

**PROVEN hereditary local tree-payment inequality. Narrow-role width OPEN.** R168 required a global code capturing almost all original entropy. That is unnecessary. The true hereditary old rank floor pays terminal physical stocks directly, leaving only the relative entropy of the PRESCRIBED prior as the cost of beginning inside an ancient bank. For proper atom-paid conditional priors with exponent O_H(epsilon), the required entropy gain is now O_H(epsilon^2) times prior entropy, not the whole log-cardinality and not even an O(epsilon) fraction. The code need only reach that amount of entropy. No uniform atom assumption, no bounded height, no optimizing a new owner. This gives a stronger concrete stopping target for the narrow-role problem, but we have not proved that arbitrary cold fixed cofibers force the requisite sequence of cheap physical splits.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 07a34c2415833bf322d05e8b3e1da8d4e26c115f; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: actual R64 logcard hereditary floor and original price vectors, R168 tree telescoping. This result uses a direct universal finite power inequality and does not require the compactness gap or the ancient-limit alternative of R168. No new agents, Codex or Lean.

## 1. Exact local account on one selected physical bank

Let G have actual positive probability m and actual unit-feasible stable/clique weights u,v. Write P(C)=alpha_u(C) omega_v(C) for each nonempty real C. Assume the original hereditary floor
    P(C)>=K m(C)^d for every nonempty actual C, K>0, d>0.   (169.1)
The original R64 logcard owner has exactly such floor with d=epsilon+chi=3epsilon and K=K_old c1^(zeta-chi), using the original m and original u,v (see proofs/dot2-round64-logcard-hybrid-heterogeneous-cover.md, section 1). No rank floor on a substituted measure is assumed.

Fix ANY nonempty actual W and ANY prescribed probability sigma supported in W (allowed to have zero coordinates). Make a finite partition tree of real vertex stocks rooted at W. Each internal C is partitioned into k_C>=2 nonempty children. Leaves A need not be singletons; stopping early is permitted. Every genuine physical rank P(C), U_C=alpha_u(C), V_C=omega_v(C) is computed from the original u,v. Nodes of zero sigma-mass can be ignored in probability arithmetic; their actual ranks remain defined. At each internal C choose one actual representative from each child and let Q_C be their actual induced quotient graph. Define exact local quotient rank sums
    M_C^u=max_{I independent in Q_C} sum_{D in I} U_D,
    M_C^v=max_{I clique in Q_C} sum_{D in I} V_D.
These are computed from real child ranks and a genuine actual representative graph; the representatives need not have pure adjacency across their banks. Then
    a_C(D)=U_D/M_C^u,  b_C(D)=V_D/M_C^v
are genuinely unit-feasible prices on Q_C by the DEFINITIONS of those sums. Put
    L_C=log[(M_C^u M_C^v)/(U_C V_C)].
Unlike the earlier conservative wrong-edge invoice, L_C is allowed to be NEGATIVE. It is an exact original rank-telescoping cost. No positive loss is being inferred from a sign of a representative edge on all other pairs.

One may instead use any genuine feasible local price upper repair M_C^u,M_C^v established by a real physical conflict bound (R168 section 3), with its corresponding L_C. The exact maxima above minimize the needed separate normalizing denominators for these numerator prices.

## 2. Universal finite power payment, no compactness needed

Lemma 169.1. On ANY graph Q of order k>=2, any genuinely unit-feasible stable/clique prices a,b obey
    sum_i (a_i b_i)^q <=1 whenever q>=log_2 k.
Proof. Let p_i=a_i b_i, so 0<=p_i<=1. For distinct i,j, either the stable or clique price sum on their literal pair is <=1, hence p_i+p_j<=1. If all p_i<=1/2, then sum p_i^q<=k 2^(-q)<=1. Otherwise let p_max=t>=1/2. Every other p_i<=1-t, so sum p_i^q<=t^q+(k-1)(1-t)^q. For q>=1 this is convex in t on [1/2,1], bounded by the maximum of its endpoint values k2^(-q) and 1, both <=1. QED.
In particular for a binary quotient q=1 works, with entropy coefficient exactly one. This explicit bound neither depends on H nor needs the fixed-size ancient-regime case split in R168. If an independently verified stronger local partition inequality is available, use it instead.

For each node let t_C>0 be ANY valid local coefficient with sum_D (a_C(D)b_C(D))^(1/t_C)<=1. The preceding lemma permits t_C=1/log_2 k_C always. For sigma(C)>0 let p_C(D)=sigma(D)/sigma(C) on its children. The local Gibbs inequality implies
    sum_D p_C(D) log(a_C(D)b_C(D)) <= -t_C H(p_C).
All conditional laws here are the original sigma restricted to actual stocks, not independently invented row distributions. Multiply by sigma(C) and sum over all actual internal nodes. The left telescopes exactly:
    sum_leaves sigma(A) log P(A) - log P(W)
               -sum_internal sigma(C)L_C
        <= -sum_internal sigma(C)t_C H(p_C).
Therefore, defining the true gain
    G_tree=sum_internal sigma(C)[t_C H(p_C)-L_C],
we have
    G_tree <= log P(W)-sum_leaves sigma(A) log P(A).     (169.2)
The identity is valid for arbitrary depth, arbitrary stopping, varying quotient size and arbitrary sigma; no atom comparability or constraint on cumulative mass losses beyond the actual partition itself. It is on the SAME original graph and ranks. For singleton leaves it agrees with the direct code proof, but here the terminal rank is not discarded.

## 3. Hereditary floor pays ALL unsplit terminal entropy

Theorem 169.2. Under (169.1) the exact local inequality is
    sum_internal sigma(C)[(t_C-d) H(p_C)-L_C]
        <= log(P(W)/K)+d D(sigma||m),                  (169.3)
where sigma is extended by zero to the original V in the relative entropy. Every term refers to original stocks and weights.

Proof. Substitute the real hereditary floor P(A)>=K m(A)^d for each ACTUAL terminal leaf into (169.2):
    G_tree<=log(P(W)/K)+d sum_A sigma(A)log(1/m(A)).
The actual partition entropy satisfies H(sigma_leaf)=sum_C sigma(C) H(p_C). Relative entropy data processing for the real leaf map plus the exterior V minus W gives
    sum_A sigma(A)log(1/m(A))
       = H(sigma_leaf)+ sum_A sigma(A) log(sigma(A)/m(A))
       <= H(sigma_leaf)+D(sigma||m).
No renormalizing m within W here: the exterior category has sigma mass zero and m mass 1-m(W). This is the ordinary finite log-sum inequality on the true partition. Move d H(sigma_leaf) to the left, yielding (169.3). QED.

In particular no terminal multiplicity entropy is charged on the right. One may stop whenever the displayed left side exceeds its fixed explicit budget. This is unlike a proof needing all leaves to be singleton, or a full global entropy code. For a normalized genuine restriction sigma=m|W/m(W), the relative entropy is EXACTLY log(1/m(W)); the right side is log(P(W)/K)+d log(1/m(W)), regardless of how much internal entropy remains behind terminal leaves.

For the other relevant case of an arbitrary paid original conditional law satisfying
    sigma_z <= D m_z^(1-a) for all z, 0<=a<1, D>0,
we have the exact entropy estimate
    D(sigma||m) <= [log D+a H(sigma)]/(1-a).           (169.4)
Indeed log sigma<=log D+(1-a)log m implies
    (1-a) E_sigma log(1/m)<=log D+H(sigma),
then subtract H(sigma). Thus for original d=3epsilon and a=O_H(epsilon), the ENTROPY-DEPENDENT term in the admissible payment is O_H(epsilon^2) H(sigma). This is the gain over the singleton-only price bound, which paid d/(1-a) H(sigma). The constants log(P(W)/K)+d log D/(1-a) are explicit and cannot be dropped. They are fixed if original parameters and D are fixed. Even an extremely narrow bank of mass n^(-A epsilon) with normalized old prior has cost only 3 A epsilon^2 log n plus log(P(W)/K). No assumption that the bank is broad on the absolute prior.

## 4. Binary splits: exact original rank tariff and a usable stopping condition

For any actual split C=A disjoint-union B, a literal positive representative pair gives
    M_C^u M_C^v = max(U_A,U_B)(V_A+V_B);
a negative representative pair gives
    M_C^u M_C^v = (U_A+U_B) max(V_A,V_B).
One can select whichever of these signs really occurs on an actual cross pair, choosing the smaller product if both occur. Thus L_C is the log of that minimum available actual quotient rank product divided by P(C). It can be negative, and no actual pair needs to be changed. A pure real cross cut in the corresponding sign gives L_C<=0 by the actual union-rank inequality and opposite max-rank bound.

Let 0<b<=1/2, h(b)=-b log b-(1-b)log(1-b). Suppose selected genuine binary split nodes are sigma-balanced in [b,1-b] and exact measured local L_C<=tau; take t_C=1. For a tree whose internal nodes are precisely such retained splits (any other stocks may be terminated immediately),
    left side of (169.3) >= [(1-d)h(b)-tau]
                                  sum_internal sigma(C).
The sum is the expected number of actual split nodes traversed by an original sigma-random vertex. Thus if g=(1-d)h(b)-tau>0 and
    sum_internal sigma(C) >
       [log(P(W)/K)+ d D(sigma||m)]/g,                 (169.5)
then the original hereditary floor is strictly contradicted. More generally one may use the exact signed contribution (169.3) for nonuniform split strengths instead of this uniform bound. Arbitrarily many bad terminal stocks are allowed; they do not have to support the original cold pair obligation. Only those that are actually split are paid, and the original prior is never reset.

This provides a precise new stopping target: with paid sigma and fixed constants, the expected accumulated depth required is only O_H(epsilon^2 H(sigma)), provided the split gains g are bounded below independently of epsilon. Equivalently a suitable O_H(epsilon^2) fraction of conditional prior entropy can suffice, even when the remaining leaf multiplicity is enormous. On exact normalized narrow cofibers the target is O(d log(1/m(W))). It is NOT a proof of availability of the cheap balanced splits.

## 5. Physical audit and remaining implication

Finite audit: 1,000 seeded arbitrary 8-vertex graphs, positive prices normalized by true old maximum homogeneous packet sums, arbitrary positive original priors, actual subsets W, actual binary trees. At each actual split used the cheaper of the genuinely available literal representative signs, computed exact two child rank sums and node L_C. Checked (169.2) with real conditional priors and singleton terminal ranks. All 1,000 checks passed, including 1,614 nodes with genuinely negative L_C. This only tests the deterministic local rank telescoping. Analytic audit checks the finite q inequality at both boundary cases, entropy inequalities with zero sigma categories, the exterior leaf in data processing, actual rank floor at non-singleton stopping stocks, original-sigma weights on ALL losses, and no use of virtual vertices as an induced extension. No Lean/independent worker.

The first open implication now has a quantitatively narrower alternative: from a true cold required-sign cut on an arbitrary fixed old cofiber/history, either produce the desired native width directly or force on some actual paid local stock a physical partition tree whose true signed gain in (169.3) exceeds ONLY the relative-entropy budget. Unlike R168, it is not necessary to extract a global near-lossless hierarchy or classify the entire hard graph. R158 still warns that the old weak obligation can vanish after one split; no proof yet supplies enough cheap descendants or pays the resulting terminal hierarchy in this new budget. General EH and Narrow-role width remain OPEN.
