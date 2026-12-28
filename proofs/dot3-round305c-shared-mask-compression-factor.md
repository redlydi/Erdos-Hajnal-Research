# R305c — factor-(d+1) common-mask compression of simultaneous history transport

**PROVEN.** A stronger exact finite criterion than R305b. The entire multi-history packing with arbitrary shared mixed-face budgets is equivalent up to a fixed factor to one simultaneous collection of face masks and the exact local residual maxflows. In particular with a single forgotten-history XY face the factor is two. No separate local-flow/mask selections are treated as compatible global laws.

Let h be a genuine finite history variable with fixed nonnegative weights lambda_h summing to one. For each h let P_h be the actual finite downward-closed nonnegative local flow polytope on its precisely predetermined legal physical pairs. It contains zero, is compact, and includes all desired true local unary and full-record ceilings. In particular if original local law has mass <=1 then this may be included in P_h. All constraints involve the same physical pair vertices and history. Let d be the number of shared projection face families j (e.g. subsets S of the history retaining both endpoints), f_j(h,x,y) their actual face value, and A_j(f)>=0 their shared ceiling.

Let beta be the optimum total mass of a true joint law lambda_h L_h(x,y) with L_h in P_h and, for every j,f,
    sum_{h,x,y: f_j(h,x,y)=f} lambda_h L_h(x,y) <= A_j(f).

For any collection of masks M_j (sets of actual face values), retain at each h only actual permitted arcs whose projected values hit NONE of the masks. Let f_h(M) be the exact local maximum mass under P_h on those residual arcs. Define
    Theta = min_M [sum_j A_j(M_j) + sum_h lambda_h f_h(M)].

The masks are chosen jointly, all on the original projected value spaces. They are NOT local independently optimized obstructions; each mask applies to every history carrying that same projection value.

**Theorem.** beta <= Theta <= (d+1) beta.

**Proof.** Any global feasible law splits into records hitting the common union of masks and records avoiding it. The former have total mass at most the sum of shared ceilings of the masks, by summing their genuine projection bounds (union bound). The latter at each fixed h is a sublaw still in P_h by downward closure, supported on its actual residual arcs; its mass <=f_h(M). Thus beta<=Theta.

For the other direction dualize only the shared face ceilings (ordinary finite LP duality; local polytopes remain exact feasible domains). For nonnegative dual prices ell_j(f), put
    V_h(ell)=max_{L in P_h} sum_{xy} L(x,y)
                [1-sum_j ell_j(f_j(h,x,y))].
Then
    beta = min_{ell>=0} [sum_{j,f} A_j(f) ell_j(f)
                         + sum_h lambda_h V_h(ell)].
This is also directly obtained by using local polytope extreme points in the finite packing LP, or by ordinary LP strong duality on its explicit local inequalities. Each V_h>=0 because zero is feasible. A dual optimum exists (equivalently one may take infima and an arbitrarily accurate approximate minimizer).

For such prices choose the common masks M_j={f:ell_j(f)>=1/(d+1)}. Their total ceiling bill is <=(d+1) sum A ell. Every residual arc has each ell_j<1/(d+1), hence the reward bracket >=1/(d+1). Choose an actual residual local maxflow maximizing f_h(M); since it belongs to P_h, its reward <=V_h(ell), while its reward >=f_h(M)/(d+1). Thus f_h(M)<=(d+1)V_h(ell). Add over the same original history priors and the shared ceiling bill to prove Theta<=(d+1)beta. No hidden independence or compatibility assumption is used.

## Interpretation for the narrow-role program

If the shared all-face packing is superpolynomially cold, a single COLLECTION of projected masks has superpolynomial total target AP bill AND leaves superpolynomial aggregate exact local residual width. Conversely if all such collections have cost+residual width bounded polynomially below, the global simultaneous law has that lower bound within the fixed factor d+1. For d=1 this is one common global XY mask and exact history-wise mincuts, not a hierarchy of unrelated bad masks.

Apply P_h to the old HX,HY and explicit full-record AP ceilings from R304c, and the shared families to the remaining faces forgetting historical roles but retaining both endpoints. R305 realizes Theta superpolynomially small: one XY mask Z has tiny AP bill, and after deleting Z each true conditional rectangle retains only its auxiliary matching diagonals, whose full-record cap collectively has tiny mass. R305 fails full original proper-support optimization, so the exact remaining implication is whether such a common cheap-mask-plus-cold-local-residual certificate can occur on a genuine full original owner. The near-full local gate by itself cannot rule it out.

The retained actual independent Astra 6.2 MAX lane supplied the partial LP dual and simultaneous threshold argument; the coordinator verified strong duality, downward closure, real projection union, and the R305 application. No universal original-optimizer closure is asserted.
