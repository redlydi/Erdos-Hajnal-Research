# R79 CP12 — partial signed conflict atlas entropy and reverse common-history overlap
Status PROVED conditional, new integration of Dot1 R94 CP06 §4 and Dot2 R78 CP14. Fresh source reads: research/dot1-general-eh proofs/dot1-round94-checkpoint06-native-conductance-activity-and-atlas-debt.md and CP07; Dot3 R191 7d4b0103; Astra CP13 d4c0d12. Neither LOGCARD transfer nor generalized EH assumed.

## 1. Partial conflict atlas across overlapping histories
For each actual history z, let disjoint physical cells C_{zi} have actual conditional priors rho_{zi}, and index weights q_{zi}. Across different z cells may overlap arbitrarily. Mark some index pairs as known blue and some known red, only if ALL true cross bits of their physical cells are that color. Let E_s(J_z,q_z) be maximal expected conditional entropy H(i|I) over random index witnesses I containing i, i~q_z, and each I a clique of the known-blue relation (singletons allowed). E_c analogous known-red. Write E_J=E_s+E_c. This is the exact partial-graph entropy dual of CP14: maximizing conditional entropy corresponds to minus optimal expected log of feasible weights, with constraints sum over admissible witnesses<=1. 

Let nu=E_z sum_i q_zi rho_zi, D=two-rank graph entropy (sum of maximum actual conditional witness entropies). Then
 D(nu)>= E_{z,i} D(rho_zi)+E_z E_J(q_z).
Proof one sign at a time: choose actual history, choose index witness I according to optimizing index channel and select i with its conditional distribution. Independently for each member j of I choose physical local witness from its matched local optimal witness law (saturated weights). Choose X in selected i from its local conditional witness distribution. The union of the local witnesses indexed by I is genuinely stable because every cross bit is known blue. Conditioned on all local witnesses, I and history, entropy of X is H(i|I,z)+E local H(X|local witness,i,z); disjointness of cells WITHIN a given z makes index determined by X,z. The union is itself a function of conditioning variables, so H(X|physical union) is at least this conditional entropy. The overall unary is nu. Mirror for clique. The two constructions separately certify D_s and D_c of the SAME nu; hence they can be added, unlike adding bounds on different priors. For each actual history unknown index pairs are NEVER asserted in a witness. This generalizes Dot1 CP06 all-pure atlas to partial signed graphs, with exact partial witness entropy in place of H(q).

Entropy identity:
 H(nu)=E H(rho_zi)+E H(q_z)+I(X;Z).
If every conditional stock is CP05 diffuse on a proper physical support, D(rho)-sH(rho)>=d/lambda-o(1), hence
 D(nu)-sH(nu)>=d/lambda+E(E_J(q_z)-sH(q_z))-s I(X;Z)-o(1).
For nu=m, exact full original score gives D(m)-sH(m)=xi P-eta. A strict excess of the displayed lower bound contradicts ORIGINAL R35 directly, regardless of overlap of cells across histories. If nu != m this identity remains true but the original full score equality is not available at nu. For a literal representative quotient Q_z, unknown edge graph U_z, CP14 discrepancy stability gives E_J(q_z)>=D(Q_z,q_z)-2 h(U_z,q_z): multiply BOTH optimal partial prices by inclusion probabilities of a real U-independent witness to make them feasible on Q_z. If Q_z is proper and diffuse CP05 can lower-bound D(Q_z,q_z). No EH assumed for abstract completion; all Q_z literal H-free.

This gives a single original price for a recursing atlas; it does not prove that the conditional row entropy I(X;Z) is cheap, nor that E_J large. R79 CP10 Kraft bound explains why simply adding arbitrary literal guard tests can cost comparable information.

## 2. Reverse same-history overlap test (distinct from forward KL)
Let pi be actual history law, P_j(.|z) real component laws, b_j their unconditional marginals; Q(c)=E_pi prod_j P_j(c_j|z) the actual shared-history product, R=prod_j b_j reference. For every history prior omega absolutely continuous w.r.t. pi, Jensen gives, pointwise,
 log(Q(c)/R(c))>=-D(omega||pi)+sum_j E_omega log(P_j(c_j|z)/b_j(c_j)).
Averaging under R shows
 D(R||Q)<=D(omega||pi)+sum_j E_omega D(b_j||P_j(.|z)).
Optimizing omega exactly gives Gibbs cost
 B=-log E_pi exp(-sum_j D(b_j||P_j(.|z))).
If B<=A log p and R(E)>=r>0 for full desired cross event E (internal component signs already literal), binary KL implies Q(E)>=exp(-(B+log2)/r), polynomial if r is bounded below. For r actual R(E), h_bin(r) can replace log2. This retains SAME history, not independent apex. It applies even with big forward information debt, but on actual narrow incompatible cofibers reverse divergence may be infinite. Artificial leakage into conditionals is forbidden: it can make all the lower mass be guard violations. If normalized reference R_E is used, Jensen holds with its component marginals as well; explicitly D(R_E||Q)<=D(R_E||R)+D(omega||pi)+sum E_omega D((R_E)_j||P_j(.|z))-sum D((R_E)_j||b_j). Its support is actual event E, thus Q(E)>=exp(-this bound). Requires finite measured reverse overlap. All widths still follow only from an already capped actual prefilter, as CP11.

## Remaining
Initial arbitrary pinned same-history sign capacity, or a strict budget excess in §1, is still unproved. Dot1 R94 CP02 all-age Cartesian replay preserves existing legal histories and cannot create absent cross bits. CP07 ordinary seam propagation is a valid bridge only after a real ordinary cross seam exists.
