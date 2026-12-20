# Round 30 — genuinely usable private returns and reverse anchored fans

**PARTIAL.** A new rank theorem forces an external positive return from almost all rank-relative private wing mass at least at the old marker-weight scale, even when individual widths are atom-scale. This is stronger than existence of private wings. Still not a return to the SAME common-positive apex.

## 1. Exact private-return theorem at atom-relative width

Use original entropy optimizer with EXACT matched mu, u,v, largest atom M and f>=K mu^s, K=e^-xi p^-xi, alpha_u<=1, y=1/p. Fix one actual marker b. Let D0 be a genuine near-full donor domain disjoint from all guard banks and anticomplete to b, with delta0=mu(D0^c)<=p^-c0 for fixed c0>0. Let A be a genuine p-wide guard bank. For each actual a in A, define its private wing P_a=D0 cap N(a), and the actual external return stock for y in P_a:
    F_a(y)=N(y) cap D0 \ N[a].
Here N(a), N(y) are literal open neighborhoods and equality removed. Use Astra [260b6c2 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/260b6c2f8ce428ba51cccb479883b4bc57238ab5/proofs/astra-round28-narrow-role-width.md#what-qualifies-as-enough-width): a stock is B-usable if for some actual atom cutoff 0<h<=M, mu(stock cap {m_z<=h})>=h^(Bs), with fixed B>0. Let G_a be the actual y in P_a whose F_a(y) is B-usable, for any fixed sufficiently large B (e.g. 10).

PROVEN: uniformly in b and all fixed exclusions of total p^-c0, for any fixed 0<delta<min(c0,1)/3, the A-markers with
    mu(G_a) < (1-p^-delta) u_a                                         (PR1)
have old mass p^-omega(1). In particular under any polynomially old-dominated marker prior, almost every actual a has genuine PRIVATE donors of old mass at least (1-p^-delta)u_a with atom-usable external positive returns. Neither flat private-wing width nor a comparison of the two guard/donor atom sizes is required. This is still a separate return, not the three-wing theorem.

Proof (fresh worker, repaired to avoid applying donor-scope membership to marker labels). Assume actual bad A' subset of p-wide mass. Choose ONE actual maximum stable set I in A', old weight R=alpha(A')>=p^-o. Exact matched exchange gives mu(N[I])>=R, and all markers outside D0. Put
    W=(D0 cap N(I)) \ union_{a in I} G_a.
Then mu(W)>=p^-delta R-delta0=p^-delta-o(1). Order the actual labels I; partition W into physical first-seen-marker cells C_a, each contained in N(a), so width<=y. For y in C_a and z in a LATER cell, z misses a by definition. Thus any actual positive cross edge yz has z in F_a(y), which is NOT B-usable since y in W. By Astra atom-envelope bound (7), this gives
    sum_{z∈F_a(y)} mu_z/u_z
       <= K^-1 [B/(B-1)] M^((B-1)s)=eps_B,
using u_z>=K mu_z^s. With B large fixed, eps_B=p^(-(B-1)+o(1)).

In each true cell C independently sample equalized stable packet with old weighted inclusion coefficient (1-s)K mu(C)^(s-1) multiplying mu_z. All coefficients are at least L=(1-s)K y^(s-1)/2=p^{1-o(1)}. Thin each entire packet independently to common weighted inclusion coefficient L, so actual inclusion probability of z is L mu_z/u_z. Remove the EARLIER actual endpoint of every cross edge (charge repeated deletions only as upper bound). For each earlier y the set of actual later conflicting neighbors is contained in the single F_a(y) corresponding to its first marker a; do not union over all I labels. Independence of different physical cells bounds expected old rank loss by
    L² sum_{y∈W} mu_y sum_{z later neighbor of y} mu_z/u_z
      <= L² eps_B mu(W).
The retained union is a real stable set of expected rank >=L mu(W)(1-L eps_B)=p^(1-delta-o(1))>1. Contradiction. No assertion about edges from donor vertices to other MARKER labels based on the scope D0 was used. This proves PR1. The proof also gives the bare nonempty-return statement by using a zero-neighbor failure instead of the atom-usable test.

Generalization: the same proof works for a fixed finite collection of negative exclusions of total p^-c0. Or on a deliberately shared actual panel T where the excluded donor mass in the matched exchange is small, if every later cell still lies in the same allowed return scope. It cannot simply be run on the varying common-apex stock S_ab: removing D0\S_ab can cost almost the whole owner, so the first inequality on mu(W) would fail.

## 2. Reverse fan: arbitrarily many distinct common-positive donors at one real full-guard apex

Use a true common-wing pair law for fixed good full guards with positive joint cap
    pi(y,x)<=L0 mu_y mu_x/max(u_y,u_x), L0 fixed polynomial,
subprobability success 1-p^-Omega(1). This follows from the actual nearfull Hall construction of Astra (16) and fixed-width common wing, or from the polynomial full-guard-conditioned external-apex interface with its true two-endpoint cap. For y fixed, its normalized successful-outcome subkernel from source prior rho(y) has per-target probability <=p^O mu_x/u_x whenever the underlying (16) form pi<=rho(y)mu_x/max(u_y,u_x) is available; for posterior of Y given x use the full pair cap above.

Discard actual receiver x with pi_X(x)<p^-E mu_x for fixed E, costs <=p^-E. Then for fixed retained x, conditional real Y|x has atom bound <=L0 p^E mu_y/u_y <=p^-omega(1). Consequently any fixed polynomial count of independent conditional samples of REAL common-positive Y labels is distinct with failure p^-omega, and ALL lie in the same actual N(x) cap W_+, with the same original negative guards. Similarly the outgoing row cap permits arbitrarily many polynomially many fresh actual apex samples at a single real Y before filtering guard-negative failures, if using the unflagged retained-state row subkernel of (16) as in EA2. Conditional full-tuple domination gives polynomial failure on average; draw 2k proposals, discard failed/guard-positive ones, select k uniformly from actual valid distinct proposals. Markov plus collision bound gives success 1-p^-Omega, and each selected apex marginal pays at most factor 2+o. This bypasses the prior 1/s label-count restriction of the separate color-blacklist Hall proof in the regime where the pointwise row cap is available. The subkernel is not renormalized on a possibly rare individual success outcome before the counting argument.

The reverse fan is a genuine same-apex conditional object. It gives many common donors at one eligible x, not independent pair returns misidentified as one donor.

## 3. Atom-usable common neighborhood of one actual frozen donor tuple

Keep fixed full guards, true pair law cap from §2 and positive remaining mass fixed-power. Sample x after discarding its low-marginal labels, then sample r distinct y_i independently from its true conditional common wing (r fixed). Its joint full density is bounded by
    p^O mu_x^(1-rs) prod_i mu_{y_i}
using pi(y,x)<=L0 mu_x mu_y/max(u_x,u_y), the lower x marginal cutoff, and u_x>=K mu_x^s. For example compute pi(y|x)<=p^O mu_y/u_x and bound the x marginal by p^O mu_x (must be proved from the original Hall receiver cap, as it is in EA2 / Astra). If the actual common external-apex stock F(y_1,...,y_r)=D0 cap intersection N(y_i) fails B-usability, Astra atom envelope gives
    sum_{x∈F} mu_x^(1-rs) <= [B/(B-r)]M^((B-r)s).
Sum over exact physical donor tuples with prod mu<=1. Choose fixed B>r sufficiently large to beat the fixed polynomial coefficient. The joint probability of this bad event is negligible compared with any stipulated fixed polynomial success budget (choose B to include that budget). Hence there exists a genuine fixed tuple of common positive donors whose SAME external common-apex stock is atom-usable. Astra re-entry gives old-label rank constraints and every fixed justified motif within it. No arbitrary marker mixed pattern has yet been supplied.

## 4. Actual frozen modules survive atom truncation

For fixed actual guard b and actual donor tuple F inside N(b), let actual C common external neighbors of F, outside b; let A* be all actual A markers mixed on F. As in Dot3's frozen test, no strict corner implies distinct exact A*-word cells C_T are truly anticomplete. If C has a witnessing viable atom prefix mu(C cap {m<=a})>=a^(Bs), let m_T=mu(C_T cap {m<=a}). Stable rank addition gives K sum m_T^s<=1. Thus
    sum_{m_T<a^(B's)} m_T <= K^-1 a^(B's(1-s)).
For fixed B'>B+2 and sufficiently small s, xi (use logp<=(1+o)s log1/a), this is o(a^(Bs)). Hence almost all witnessing atom-prefix mass is in actual exact full-word cells each remaining atom-usable at the SAME cutoff. No faulty minimizer transfer or assertion that a superpolynomial ordinary width is flat.

The directed version has an even larger live scope: if x∈C and z∈D\N[b] is a true neighbor of x (z need not see F), then its A*-positive trace is a subset of x's A*-positive trace. If a sees z and misses x and splits F, choose its two actual opposite-bit F labels and z; these are the real strict-corner words with common x. Thus the literal old closed-neighbor union of each frozen cell into D\N[b] stays in that actual downward trace ideal. Apply matched exchange to maximum stable sets in any subset of the pairwise anticomplete cells. Finite Hall yields a concurrent transport of their total true stable ranks via actual closed neighbors with old receiver capacities mu and the stated monotone constraints. At most mu((D\N[b])^c) total mass goes to excluded sinks. No code cardinality is substituted for physical rank.

## 5. Remaining gap

PR1 forces actual atom-usable private returns despite arbitrary microscopic width, and §2–4 yield true fans and reusable frozen stocks on the common-positive side. What is not proved is that a private return reaches the SAME external common-apex stock; in §1 replacing the nearfull D0 by that potentially narrow stock loses the very exchange bound used by the proof. Frozen words can be deterministic on the viable stock, and an actual mixed guard distinguishing the SAME chosen donor bundle is not guaranteed. Neither two-hop paths nor pointwise posterior caps can fill the two missing direct positive links. General strict overlap not resolved.
