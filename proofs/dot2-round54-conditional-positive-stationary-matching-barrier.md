# R54 — Conditional positive hard-floor matching obstruction and exact hereditary escape

**Logical reduction, not a counterexample to EH or a full hard optimizer.** Independent structural worker. Assuming general EH FAILS, construct fixed prime-H-free graphs with BOTH genuine exact old rank log optima, exact pointwise full-prior first-order stationarity, ultrafine atoms, hard singleton floor, arbitrarily tiny strictly positive score, actual cold prescribed weak matching law, and connected host/complement. The full hereditary original comparison fails on the literal union of the prescribed banks, even at inherited prices. Thus a proof using these weaker axioms while omitting nonlinear/proper dynamics would itself prove general EH. This strengthens the negative-score R132 method diagnostic without claiming the conjecture false.

## Fixed prime superpattern; no matching-cut shortcut
For arbitrary fixed forbidden H0 of order>=2, B=K1 joined to complement(H0) is connected. Corona B adds one private leaf per parent. It is prime: a proper nontrivial module cannot consist just of leaves because each has a different parent; if it contains a parent and another vertex, its private leaf must be included (otherwise that leaf distinguishes its parent from other members). Every neighbor parent of that parent must then be included, distinguishing parent from leaf if outside; connectivity propagates all parents and their leaves. Complementation preserves modules. Let J=complement of this corona. J contains induced H0 on original parents, its leaves form a clique of size t=|H0|+1>=3, and each parent joins t−1>=2 of those clique leaves. Every triangle must lie wholly on one side of a matching cut. These triangles connect every label to the same leaf clique, so J admits no nontrivial matching cut. J is fixed prime and contains a triangle.

In particular for any H0-free G, two copies of G joined by a literal equality matching are J-free: entirely within shore impossible by H0⊂J, across shores would give matching cut. This proves that a *purely structural* homogeneous-certificate extraction from arbitrary fixed-H-free matching doubles, with polynomial exponent on either shore, already implies general EH by this fixed J construction, independently of any weights. It does NOT forbid a proof using the full original optimizer.

## Physical connected construction, if EH fails
Assume ordinary EH fails for a fixed H0. Then choose H0-free base graphs B_n on n→infinity with alpha,omega<=n^epsilon, epsilon→0, increasing epsilon if needed so epsilon log n→infinity. Put g=sqrt(epsilon), xi=epsilon^(1/4), R=2 ceil(n^(g/8)/2)>=6 even eventually. Physical labels (i,z,h,c), i in cycle C_R, z in base graph, h in {X,Y}, c in {0,1}. Adjacent cycle macro parts fully joined, nonadjacent macro parts completely anticomplete. Inside one macro and shore, use true clique twins of every z; different z,z' joined iff zz' base edge. Across opposite shores in one macro ONLY equal z,c matches. All edges literal.

The graph is J-free: within the twin lex substitution follows prime J and absence in B_n; spanning the two shores impossible by no matching cut. Across macros an induced prime J cannot use a proper intersection of >=2 labels within a macro, so it would be contained in one macro or project injectively to triangle-free cycle C_R, impossible. Host and complement connected since C_R and co-C_R connected.

## Exact separate logarithmic optima for every invariant prior
For any probability r on nonempty base support S, use actual induced lifted support of all its copies, m'=r_z/(4R). Let U,V be true feasible base stable/clique log-optimal prices for r. On lift put u'=U_z/R, v'=V_z/4. Stable sets project onto <=R/2 macros, each shore projects injectively onto base stable sets, so total u'<=1. Cliques use <=2 macros, inside a shore at most 2 twins per vertex of a base clique, weight<=1/2 per macro; mixed-shore clique contains <=2 labels because literal cross matching, again <=1/2.

True base saturated-packet KKT laws have U_z Pr(z∈I)=r_z, V_z Pr(z∈C)=r_z. Stable lift KKT law chooses random parity of macros, in each uses a true base I, assigns for each of its z a fair bit in X and opposite bit in Y; no matching edge. Whole stable packet is saturated, each label inclusion =r_z/(4U_z), product u' inclusion=m'. Clique law chooses random adjacent macro pair, within each fair shore, samples true base C and includes both twins; saturated, inclusion r_z/(R V_z), product v' inclusion=m'. This proves BOTH lifted logarithmic optima at m' by Jensen against any true trial, not separate fictitious supports.

For z put c_z=r(N_B[z]), d=max_{z retained}c_z>0. Every actual positive open row has mass (2+c_z/2)/R: two full adjacent macros plus two-clone same-shore open base neighbors + its one twin and literal match. Atoms <=1/(4R), opposite rows >=1−11/(4R)>(2+d/2)/R for R>=6. Thus actual chosen sparse radius y=(2+d/2)/R and p=R/(2+d/2) in [R/2.5,R/2].

## Tunable positive score, exact full prior first-order stationarity
Let F(s) be largest actual lifted score over invariant priors r and their supports, with both prices optimized as above. Existence for each n: finite support choices; compactify r and feasible prices; log summands upper semicontinuous (zero-prior contribution zero, nonzero prior price zero gives −infinity). At limit discard vanished base labels and their rows, can only improve radius score. Fixed-radius bounds and finite feasible constant positive prices ensure finite F. It is Lipschitz |F(s1)−F(s2)|<=log(4Rn)|s1−s2|. At s=0 each u'v'<=1/(4R) so F(0)<=−log(4R)+xi log(R/2)<0. At s=g, uniform base trial U=1/alpha(B_n), V=1/omega(B_n) gives
   F(g)>=g log n−2epsilon log n−(1−g)log(4R)
         >=(7/8−o(1)) g log n.
Tune s∈(0,g) with F(s)=eta=n^-2 (or any positive target below F(g)). Upper entropy bound and product cap imply
   s >= [log(4R)+eta−xi log(R/2)]/log(4Rn)=(1−o(1))g/8.
Therefore s,xi,s/xi→0, p→infinity, s log p→infinity.

At an attaining r on support S, fix its genuine u',v' while varying invariant prior. Lift symmetry group (cycle rotations, shore swaps and simultaneous X/Y twin-bit swaps for a given macro/z) has orbit exactly the 4R copies of each z. For invariant mean-zero perturbation h the first-order optimality inequality is
   sum h_i b_i <= xi p max_{A active} sum_{i in A}h_i,
   b_i=s log(1/m'_i)+log(u'_i v'_i).
The active rows are true positive open maximum rows; atoms and opposite branch strictly inactive. Finite support-function separation on the invariant tangent space gives b's projection equal to that of xi p times a convex combination theta of active row indicators. Average that actual row mixture over the graph symmetry group. It stays active and invariant, and b−xi p theta is invariant and orthogonal to the invariant mean-zero space, hence constant on ALL real labels. Integrate with m' (E_m' theta=y) to find
   b=eta−xi(log p+1)+xi p theta.
This is the exact full pointwise first-order stationarity field R_old=p theta>=0, E R_old=1, not merely a restricted identity on averages. Together with both KKT laws it gives hard singleton
   u'v'>=K(m')^s, K=e^-xi p^-xi
and, from u'v'<=1/(4R),
   s log(1/M')>=log(4R)+eta−xi(log p+1)=(1−o(1))log p,
where M'=max original atom. Also r_max=4R M'<=p^{−(1−o(1))/s}. No full arbitrary-prior optimum claimed.

## Exact cold prescribed cut and precise failed axiom
Let X consist of even macro labels in shore X, Y even macro labels in shore Y. Each actual original mass 1/4. Across this prescribed cut ONLY same macro,z,bit matching, because distinct even macros nonadjacent. R arcs per z. Weak law mass r_z/R per arc gives unaries sigma=tau=4m' on their banks. Native actual arc cap r_z²/(R U_z)<=r_z/R by original base KKT U_z>=r_z (so unaries respected). Unit native mass exactly n_native=sum_z r_z²/U_z. From hard singleton and V_z<=1,
   U_z>=4R K (r_z/(4R))^s,
   n_native<=K^-1(4R)^(s−1) r_max^(1−s)=p^-omega(1).
Every full atom-power arc cap L(m'_x m'_y)^(1−B s) with fixed B and L<=p^A gives mass at most
   R L(4R)^[-2(1−Bs)] r_max^(1−2Bs)=p^-omega(1).
Thus genuine weak pair law and original old caps cannot close by pointwise stationarity and hard age alone if EH fails.

Crucially full HEREDITARY dynamic comparison fails, on the SAME physical union T=X∪Y (all even macros). At conditional prior 2m', true selected positive radius y_T=d/R; atoms <=d/(2R), opposite larger eventually. Entropy is H(m')−log2; average ORIGINAL log u'v' unchanged by parity averaging. Therefore actual proper-support score at INHERITED prices is
   eta−s log2+xi log((2+d/2)/d)
        >=eta−s log2+xi log(5/2)>0.
No abstract quotient or reoptimized prices in this violation. Thus this conditional construction does not satisfy full hard owner. It isolates the essential proper/nonlinear comparison even with positive score and true hard singleton.

## Status
Unconditional logical reduction: a proof of universal native gate from ONLY the weaker satisfied axioms would prove general EH directly by contradiction to this construction if it failed. No actual EH counterexample is asserted, and neither is any example satisfying all hard comparisons. The precise open step remains exploiting full proper dynamic comparisons to force localization on arbitrary fixed actual banks.
