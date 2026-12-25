# R86 CP21 — direct fractional peel for exact common marginals on arbitrary incidence menu

Post-handoff audit lane simplification of CP08. **Proven**, not one-lap closure. Static actual native capacities; no new width assumption beyond measured original broad rectangle cuts. This avoids quantile dual for common unaries and may simplify later R87 proofs. Sync as final handoff.

Let finite actual disjoint role banks i carry probabilities mu_i and a menu of M pair-sign layers, each with a genuine nonnegative arc capacity C_e(x,y) (zero off its required sign). Multiple signs per pair permitted. Assume for each layer and all actual S,T of endpoint prior masses >=d, C_e(S,T)>1. Fix 0<d<1/[2(2M+1)]. Then there are common exact submarginals q_i<=mu_i, all of identical mass g>=1-2Md, and every layer has a genuine arc-capped law with unaries q_i,q_j. Original actual C_e may be chosen via R86 CP08/R85 CP15 under their explicit moderate-width bounds.

Proof initialize q_i=mu_i, g=1. Whenever any layer fails exact bipartite flow, finite maxflow/mincut supplies physical S,T with
 q_i(S)+q_j(T)-g>C_e(S,T).
Restrict S,T to current positive supports (only decreases C and leaves q unchanged). Both q masses cannot be >=d since original mu dominates q and C>1 would contradict the cut inequality (left <=g<=1). Orient to make r=q_i(S)<d; r>0 and q_j(R)<r for R=current support of j outside T. Delete all q_i on S and all q_j on R, then delete arbitrary additional fractional mass r-q_j(R) at j; every other bank deletes exactly r arbitrary fractional mass. These operations are feasible since g>=r. New common mass g-r. Charge the loss r and physical set S to the oriented layer. The S sets for a fixed oriented layer are disjoint: charged labels deleted forever; no zero-mass labels were included.

If total loss first reaches 2Md, it remains <(2M+1)d<1/2. By pigeonhole one oriented layer then accumulated >=d charge. Let U its union of charged S, and Y the final surviving support of its destination role. Then mu_i(U)>=charge>=d, mu_j(Y)>=g>1/2. At every earlier same-layer charge the final Y was in T after deleting R, so
 C_e(S,Y)<=C_e(S,T)<r-q_j(R)<=r.
Summing disjoint S gives C_e(U,Y)<=total loss<1/2, contradiction to robust original cut lower. Thus loss always <2Md. At each step at least one positive label disappears on charged source, so process terminates on finite actual supports. At termination all layers have exact common endpoint q_i, with no change to physical capacity. This is a joint *menu of pairwise laws*, not a joint role tuple; CP16 remains a countermodel to that wrong inference.

Audit: all charges evaluated on fixed original C, arbitrary deletions fractional not independent renormalization; no cap computed relative to later q; Y actual positive support; overlapping signs independent layers but all q shared. CP08/11 remain stronger in per-label star cap setting. The final handoff's open status is unchanged.
