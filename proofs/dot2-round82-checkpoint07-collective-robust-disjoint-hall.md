# R82 CP07 — collective robust two-wing exterior Hall on DISJOINT old-conditional stocks

PARTIAL, substantial strengthening of CP06. Actual R35 LOG, original prices and full proper comparisons. Same physical original source cells, arbitrary number and ancient widths. No fixed OTHER bank yet. Uses Dot1 R93 CP05 uniform local debt, R81 CP17/19, R82 CP05/06 and original Nash. Latest inputs Dot1 R96 416cfec72b6ec89585c651853b4b83f4ab126d9b; Astra CP13 d4c0d12d4309d9b8499805876e1e39f4c3bd9d59.

## Statement

Pairwise disjoint actual A_i, each old mass w_i<=1/p, each old conditional m_Ai<=p^D m^(1-gs), sufficiently strong diffuse margin for local debt after a fixed polynomial relative trimming and half-mass trimming. r=m^(1-Bs), choose B fixed large depending D,g and desired error exponent. Define ORIGINAL robust tester sets
Z_i={y outside A_i : both literal sign wings into A_i have r-mass >=1}.
Then one physical tag-tester law supported on original Z_i has row <=w_i, receiver <=sigma=m+(lambda m+pi)/a, and mass >=(1-o(1))sum w_i, where a=(d/lambda-o)/xi and o uniform in count and ages. Moreover each retained tester has actual red and blue conditional wings dominated by r. In particular full joint law of tester and two distinct donors retaining same source tag, not independent pairwise tester laws. This last assertion does not bound all history-face projections absent a separate measured history law.

## Proof of all Hall cuts

Fix subfamily F, D=union Z_i. Delete D. Residual cells C_i=A_i\D of masses q_i; discard cells with q_i<epsilon_r w_i, epsilon_r=p^-C fixed small. Their residual mass loss <=epsilon_r W_F. Put Q=sum retained q_i, if zero then source-loss bound alone suffices. For each retained residual cell, conditional old measure <=p^(D+C)m^(1-gs). Let ell=m/min(u,v), M_i=max_Ci m_x. As CP06, choose B so delta_i=K^-1 M_i^((B-1)s)<=p^-D1 q_i^k (k>=20,D1 arbitrarily large fixed). For every y outside C_i in the residual graph, y was outside A_i originally (all removed A_i labels gone), so y not in Z_i implies one actual original sign wing r-mass<1, hence residual minority ell-mass<=delta_i. This statement remains true for other retained cells and untagged exterior singletons.

Choose independently true representatives z_i~ell|C_i. Set gamma=epsilon=Q² p^-C1 with fixed C1>=2. For any residual physical y let
e_i(y)=1[y outside C_i] sum_{x in C_i} ell_x 1[bit(x,y) !=bit(z_i,y)]/(gamma q_i),
E(y)=sum_i e_i(y).
CP06 minority argument gives pointwise E_random e_i(y)<=2delta_i/(gamma q_i), and same bound conditional on z_j for i!=j by independence. Delete all labels with E(y)>epsilon and entire cells whose reps fail E(z_i)<=epsilon. Expected old deleted mass <=4 sum_i delta_i/(gamma epsilon q_i). Choose realization attaining this bound. Discard cells retaining <q_i/2, by deleting their remaining vertices; their total additional loss <= twice the just-deleted mass. Retained actual cells C_i' have mass q_i'>=q_i/2 and their reps have not been deleted. With e_i' defined using retained labels and q_i', E'(y)<=2epsilon on EVERY retained physical y, including representatives. By delta_i bound and sum q_i=Q, total extra deletion f_bad=O(p^(-D1+2C1)Q^(k-5))=o(Q/p^2), uniform in count and q. This also covers original Euler pi(f_bad)<=p f_bad. The initial discarded small residual cells can be left as untagged singletons instead of deleted, so no additional score deletion cost; their source debt is simply not claimed.

## Original quotient rank feasibility, not a local reoptimization

Use retained actual reps as quotient graph, other vertices singleton. For either sign choose local price optimizer floored by gamma original prices in each retained cell, and corresponding actual subprob packet law with inclusion (1-gamma)m_Ci'(x)/a_i(x)<=ell_x/(gamma q_i'). Let g_i be expected OLD price weight of this local packet; singleton g_y=old price. By Jensen
log g_i >= log(1-gamma)+E_{m_Ci'} log(old w/a_i).
Consider ANY actual quotient homogeneous witness S. Draw local packets independently given S. An actual wrong cross pair x in i,y in j conflicts with quotient sign only if bit(x,y) differs from bit(z_i,y), OR bit(z_i,y) differs from bit(z_i,z_j). First kind: fixing actual y in chosen packet, expected number of selected conflicting x over all other cells <=E'(y)<=2epsilon, charge old price of y per pair. Second kind: fixing rep z_i, expected count of selected conflicting y in other cells <=E'(z_i)<=2epsilon, charge old price of each selected x. These bounds use conditional independence of different local packet draws and sum over all selected cells; no cell-count multiplier. For singletons use zero local error. Delete charged endpoints of all conflicts (actual vertices, each once); total expected old deletion <=4epsilon sum_{i in S}g_i. Surviving homogeneous old rank <=1, hence (1-4epsilon)g is feasible on every true quotient witness in this sign. Mirror independently for other sign. Thus quotient log-price comparison using these actual feasible prices gives local entropy gains D(C_i') and uniform loss O(gamma+epsilon) in total expected logs.

The actual quotient OPEN sparse row bound: for a retained representative or exterior singleton y, discrepancy between quotient weighted adjacency and original retained mass row is <= sum_i sum_{x in C_i'}m_x 1[bit(x,y)!=bit(z_i,y)] <=gamma E'(y)<=2gamma epsilon (own cell excluded for representative, cannot increase). Largest pushed atom <=1/p. If w is retained total old mass, y_Q<=(1/p+2gamma epsilon)/w. Use original Euler and score of proper actual quotient; compare feasible g and entropy collapse. Exact result
sum_i q_i' [D(C_i')-sH(m_Ci')] <= s f+xi pi(deleted)-w eta+O(gamma+epsilon+xi p gamma epsilon),
where f=m(D)+f_bad and the additional old deletion expense is o(Q). If there is no nontrivial contracted cell, retained diffuse source debt is zero and the source-loss estimate handles the cut. For genuine diffuse retained cells Q proper. Every retained C_i' satisfies old conditional diffuseness margin.

Consequently
D0[(1-epsilon_r)W_F-m(D intersect U_F)-o(W_F)] <= s m(D)+xi pi(D)+o(W_F)
where W_F=sum original selected w_i and U_F union selected stocks. Divide by D0=a xi to obtain
(1-o(1))W_F <= sigma(D).
All estimates uniform in F; choose a fixed polynomial relative error if the explicit debt and hard parameter margins permit, otherwise uniform o(1). Weighted Hall gives promised common actual tag-tester law. For each arc use two independent conditional r-weighted donor choices in its ORIGINAL A_i, both signs true, conditional caps<=r. Donors unequal by disjoint sign wings, exterior y unequal to both. This attaches real wings to the same tester, not independently chosen apexes.

## Limits

Disjointness and old conditional viability of A_i are real hypotheses. For overlapping histories, individual representative cleanups may not be compatible and source debt cannot sum overlaps; CP05 supplies measured copied-price alternative but no derived uniform error bound. Common tester may lie outside other prescribed receiving bank, and tag-dependent history face caps are not asserted. No general cyclic closure.
