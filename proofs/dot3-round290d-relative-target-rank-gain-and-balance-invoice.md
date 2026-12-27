# R290d — age-free relative target rank increments for joining a cold rectangle

PROVED. Adds original price gains on the actual **target labels** after a bundle/star red-join edit. No need normalize old compatible rank to absolute near one. Uses actual local optimal prices as feasible DIRECTIONS, and genuine outside native shadows. Combining two ranks gives an exact Bernoulli imbalance dividend rather than a constant threshold on tiny old rank. Exterior shadows remain to be paid.

## 1. Globally feasible target price increments on edited support

One original positive R35 owner. Take actual disjoint A,B and real comparison G' adding complete red A-B, optionally deleting spokes as in R289b/R290; any other edits must admit the following explicit base property. Let old stable-price repair u^0>0 feasible in G' with u^0=u on A,B. For EVERY actual edited stable C there is a literal original stable subset C0⊂C with u(C0)>=u^0(C), obtained by deleting actual spoke-conflicting target labels as R289b or R290. C0 real, can depend on C. Since edited A-B joined, C cannot meet both. Pure insertion has u^0=u,C0=C.

Let a^A,a^B be actual local stable price optima at original conditional priors mu_A=m|A/m(A), mu_B, and G_A=E_mu_A ln(a^A/u), G_B likewise. True local KKT compatible packet law on B has old weighted incidences b_y=mu_B(y) u_y/a^B_y, total R_B=sum b_y>=exp(-G_B) by Jensen. Optionally clip by L times mu_B with actual thinning, lower exp[-G_B-1/(eL)], use measured R_B. Define old signed shadow
 d_B(z)=sum_{y in B:red zy} b_y/max(u_z,u_y).
For any real edited stable C containing x∈A, its C0 avoids B; append independent actual B packet to C0 and remove cheaper old endpoint of genuine red conflicts. Original rank budget one implies
 u^0(C)<=1-R_B+sum_{z in C0}u_z d_B(z).                (290.7)
Every target/exterior conflict real; no need to know C's law. Define D_B(x)=max over such actual C through x of its displayed shadow cost (with actual chosen C0). Then define
 h_x=a^A_x [R_B-D_B(x)]_+ for x in A,
 h_y=a^B_y [R_A-D_A(y)]_+ for y in B,
 where A packet/shadow symmetric. Else h=0. One globally feasible stable trial u^1=u^0+h. Indeed any actual C meets at most one bank. For C meeting A, all its constituent A labels have [R_B-D_B(x)]_+ <= [R_B-current shadow]_+; their sum of actual local feasible prices a^A on C∩A<=1 (no within-bank edits), so total added h<=actual slack by (290.7). Mirror B. Thus old base repairs and both target gains really coexist. No multiplication of unrelated rooted denominators or sum of incompatible gains.
Exact extra stable log gain on target stock is
 sum_{x in A} m_x ln(1+(a^A_x/u_x)[R_B-D_B(x)]_+)
   + corresponding B sum.                              (290.8)
No absolute mass or rank threshold; direction a^A feasible only on actual A but proof pays total increment on actual edited constraints.

## 2. Bernoulli imbalance dividend, both age-relative ranks

Suppose measured relative exterior/foreign shadow uniform bounds D_B(x)<=(delta_B)R_B on A, D_A(y)<=delta_A R_A on B for delta_i in [0,1). This is NOT inferred from cold A-B; actual exterior may dominate D. Use L clipping optional; define epsilon_A,epsilon_B=1/(e L) or 0 if no clipping. R_i>=e^(-G_i-epsilon_i). Put W=m(A)+m(B), theta=m(A)/W, q=1/(1+exp(G_A-G_B)).
Function z -> ln(1+c exp z) convex. Jensen of (290.8), and ln(1+t r)>=ln(1+r)+ln t for 0<t<=1, give extra stable gain at least
 **W h(theta)+W KL_Ber(theta||q)
       +m(A)[ln(1-delta_B)-epsilon_B]
       +m(B)[ln(1-delta_A)-epsilon_A].**                 (290.9)
Indeed the two unconstrained terms are m(A)ln(1+exp(G_A-G_B)) and m(B)ln(1+exp(G_B-G_A)), exactly Bernoulli cross entropy. No bounded relative log-age or absolute R_i; even if R_i superpoly tiny the old local a^i/u compensates. This corrects scalar rank scaling by alpha(A) which may badly overestimate effective local packet rank.

For zero-radius spoke-delete/join R290.2, use old stable receiver repair u^0 (no receiver normalization on stable side), target increments above, and EXACT simultaneous old clique repair in R290:
 target loss <= W h(theta), exterior rooted clique gain E_ext=sum m_z ln1/e_z (count common z once).
Let C_repair be actual stable log loss at receiver(s). Thus one valid total trial old-price gain
 G>= W KL_Ber(theta||q)+E_ext-C_repair
     +m(A)[ln(1-delta_B)-epsilon_B]+m(B)[ln(1-delta_A)-epsilon_A].  (290.10)
No double count of exterior rank increases. This uses target gain to pay the whole entropy cost of clique repair, irrespective tiny ancient rank scales. For mass-balanced switch with new z-w edges, use actual safe clique repair (incl receiver pair loss); do not infer E_ext when new clique types change. For either switch, original comparison or passive-transversal bound R290c, with rounded receiver mass term as needed, applies to this actual feasible trial.

In the pure insertion or star case with delta=0, epsilon=0 and no receiver loss, G>=W KL>=0. If allowed edit and strict positive imbalance then violates graph-wide old max; if exact balance/equality zero radius and actual number of sparse-red edges increases, R289 max tie prevents it at hard M<y. This conditional rule avoids any absolute width cutoff. For arbitrary cut actual relative shadows need proof; no transfer of allowedness to an edited H graph.

## 3. Quantitative imbalance when making an actual one bank narrower

Full ORIGINAL proper comparison implies G_A<=t ln(1/m(A))+xi (same for B), t=s+xi: local radius <=y/m(A), active field term<=xi, eta positive dropped. Thus q=1/(1+exp(G_A-G_B))>= (1/2)e^-xi m(A)^t, since G_A>=0,G_B>=0. If theta=m(A)/W far smaller than this lower q, there is a forced positive KL dividend; e.g. theta<=q/4 gives
 KL(theta||q)>= (q-theta)^2/(2q)>=9q/32
(the sharper Bernoulli integral yields actually >=(q-theta)^2/(2q) since derivative second in theta >=1/q for theta<=q; any smaller constant safe). Thus W KL>= (9/64)e^-xi W m(A)^t in this regime. Source tiny relative to target can generate a gain scaled as W m(A)^t, much larger than m(A) itself. BUT shadows/literal receiver and witness costs must be paid at this scale. Arbitrary restriction of A can alter exterior cost q,D_B; cannot infer such imbalance forces direct signs.

## 4. Residual and next step
R290c can delete passive edited-H witnesses cheaply, and (290.10) is new actual source/target-wide trial supplying surplus for that comparison. Need force LOW RELATIVE exterior shadows (or charge their blocking to old optimizer) on true cold banks, and genuine passive witness transversal/allowedness. If relative shadow near one, (290.7) exposes actual high-shadow compatible guide packets but no strict score gain. Old H-freeness does not automatically make every induced edit permitted. No proof universal NRW. 
Audit: old weighted inclusion signs, actual C0 minus spoke conflicts, independent single B packet and one true rank cleaning, local feasible a^A directions only on actual target subsets, one edited packet uses at most one bank, exact convex log inequality, simultaneous receiver clique/target price repairs. No Lean/new agents.
