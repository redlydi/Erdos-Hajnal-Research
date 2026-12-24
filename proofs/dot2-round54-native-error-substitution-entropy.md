# R54 — Original-price native-error substitution entropy veto

**PROVEN.** A genuine arbitrary-depth physical tree with inexpensive native exceptions is ruled out by the hard singleton floor, even with arbitrarily many levels, unbalanced widths, and no bound on absolute exceptional degree. No claim that fixed H yields this tree on every prescribed pair. This builds on R53 joint tag graph and the independent R54 structural worker's quotient power-moment bound.

## Physical hierarchy and error invoices
Fix real nonempty T of original prior mass r=m(T), original positive feasible stable/clique weights u,v. Write rho=m|T/r. Take a finite rooted tree of nested actual stocks partitioning each internal stock into disjoint nonempty children, leaves singleton labels. Each internal node S chooses ANY actual nominal 0/1 quotient Q_S on its b_S>=2 children. This is only a target declaration, not a graph edit. A true cross pair in different children has exactly one least common ancestor; it is an exception if its real bit differs from the declared one there.

For each internal S let rho_S=rho|S/rho(S), lambda_i=rho_S(S_i), sigma_i=rho_S|S_i/lambda_i. These are actual conditional probabilities on real labels. For each rank w=u (stable) or v (clique), let P_w be the nominal graph on children whose cliques represent nominal w-homogeneous child groups: P_u=complement Q_S, P_v=Q_S. For every declared compatible pair of children ij in P_w charge only actual conflicting pairs, positive edges for u and negative bits for v, using the original same-label consumed price:
    M_{S,w} = sum_{ij in E(P_w)} sum_{x in S_i,z in S_j,
                        xz actually conflicting for w}
                     sigma_i(x)sigma_j(z)/max(w_x,w_z).
One can instead use R53's min over marked tagged labels and uncovered true conflicts, with tag gamma=1; either measured invoice is valid. Denote by
    E(M)=inf_{D>=1}[2/(e_math D)+log(1+D² M)].
Here E(0)=0 by a finite-D limit. For 0<M<=1, E(M)<=(1+2/e_math) M^(1/3) by D=M^(-1/3). No dependence on depth or number of children except real measured M.

For each actual stock S let Phi_w(S) be max E_{rho_S} log a_z over true feasible w-sign prices a on G[S]. Feasible old w|S is one admissible trial. Finite positivity and existence follow from singleton constraints and positive prior (a constant small price is feasible, optimum cannot approach 0 at any label). No transfer of local optima to original owner is asserted.

## Quotient moment lemma
For any graph with b>=2 labels and feasible nominal stable and clique prices U,V, put k=max(1,log_2 b). Every two distinct labels satisfy U_i V_i+U_j V_j<=1: exactly one of the two rank sums is <=1, and all individual prices <=1. If all products <=1/2, sum (U_i V_i)^k<=b 2^-k<=1. Otherwise max product a in (1/2,1], others <=1-a, so sum <=a^k+(b-1)(1-a)^k<=1 by convexity on [1/2,1], both endpoint values <=1. Consequently for every true child prior lambda, relative entropy with respect to the subprobability (U_iV_i)^k gives
    -sum lambda_i log(U_i V_i) >= H(lambda)/k.
This holds for the two separate nominal optimizers because both price vectors are feasible on their respective complementary quotients. It does not claim that they transfer to actual physical vertices.

## Theorem
Put k_S=max(1,log_2 b_S). For any such physical finite tree,
    sum_{S internal} rho(S) H(lambda_S)/k_S
       <= -Phi_u(T)-Phi_v(T)
                     +sum_{S internal} rho(S) [E(M_{S,u})+E(M_{S,v})].     (54.H)
Every cost at one level uses a true local price optimum only as a feasible trial on that node, and the original consumed old prices for native denominators.

Proof. At one node S apply R53.G to disjoint priors sigma_i, mixture rho_S, tag graph P_w, gamma_i=1 on its own physical child, a the actual local optimum on S and original w. Local child optimum p_i on S_i has genuine saturated packet law with inclusion sigma_i/p_i. Double clipping by min(1,D p_i/a,D p_i/w) makes expected retained a-weight >=exp[-G_i(a)-2/(e_math D)], with G_i(a)=Phi_w(S_i)-E_sigma_i log a. Draw these packets independently as a proof device. For any clique of P_w all distinct physical labels already lie in disjoint stocks; delete the cheaper a-endpoint of each real conflict. Expected total a-cost <=D² M_{S,w}, because one endpoint's clipped ordinary inclusion <=D sigma_i/w_x and the other's weighted inclusion <=D sigma_j; use endpoint with larger original w in denominator. Surviving union truly w-homogeneous in G[S]. Thus nominal feasible price z_i=exp[-G_i(a)-2/(e_math D)]/(1+D² M) satisfies every clique constraint. Hence
    sum_i lambda_i Phi_w(S_i)-Phi_w(S)
           >= -Q_{P_w}(lambda)-E(M_{S,w}),
where Q is the maximum weighted log price over its clique constraints. Optimize finite D and pass to infimum (all original sums finite). Sum over both ranks and apply quotient moment lemma to the two feasible nominal optima:
    sum_i lambda_i [Phi_u(S_i)+Phi_v(S_i)]-Phi_u(S)-Phi_v(S)
          >= H(lambda)/k_S-E(M_{S,u})-E(M_{S,v}).
Multiply by rho(S) and sum over all actual internal nodes. Every child local optimum term cancels with its own node term, with no transfer of any probability between stocks. Singleton Phi's are zero. This proves (54.H).

## Hard singleton consequence
Assume original uv>=K m^s pointwise, K>0, as in hard owner. Then
    Phi_u(T)+Phi_v(T) >= log K+s log r-s H(rho).
Let B_tree be the summed weighted E invoices in (54.H). If all b_S<=b, k=max(1,log_2 b), tree entropy chain rule sum rho(S) H(lambda_S)=H(rho) (singleton leaves) gives
    (1/k-s) H(rho) <= B_tree + log(1/K)+s log(1/r).       (54.I)
In particular if k s<1 and a=max original atom, H(rho)>=log(r/a) whenever r>=a. A sufficient certificate ruling out this hierarchy on the specified stock is
    B_tree < (1/k-s) log(r/a)-log(1/K)-s log(1/r).
No assumed bound on number of levels. More generally use the left hand side of (54.H) directly for variable arities instead of one k.

At the hard parameters K=e^-xi p^-xi, a<=p^{-(1-o(1))/s}, s,xi->0, fixed b, and r>=p^-A a^(B s) for fixed A,B, log(1/r)=O(s log(1/a)), log(1/K)=O(xi log p)=o(log(1/a)), so for any fixed epsilon<1/k a certificate B_tree<=epsilon H(rho) is impossible eventually. For example this condition follows if each node's total actual E invoice is <=epsilon H(lambda_S); it is NOT enough to bound every normalized error by a fixed small constant independent of the entropy of an arbitrarily unbalanced node. This explicit weighted entropy requirement avoids a hidden deep recursion loss.

An exactly homogeneous substitution tree (all true exception invoices zero) is impossible on any such broad real stock, without assuming uniform old prior or a global P4/C5 lex model. Native error invoices generalize bounded-degree exceptional coloring by using the old actual denominators directly.

## Limits
A cold prescribed X,Y cut only pays a SINGLE wrong-sign pair family, and does not provide recursively paid cross relations inside X,Y, nor a covering hierarchy of the original owner. Neither fixed H nor exact proper comparison has yet been shown to force such a hierarchy. The formula is not a proof of arbitrary fixed-bank width. It supplies a genuine global certificate if a common hierarchy can be extracted, and a required total exceptional native bill if a proposed hierarchy is unrealizable under the hard floor.
