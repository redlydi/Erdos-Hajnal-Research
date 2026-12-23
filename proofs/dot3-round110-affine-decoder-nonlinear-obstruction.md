# Round 110 — Affine exterior decoder, exact old curvature, and a nonlinear fixed-H obstruction

**PARTIAL / Narrow-role width OPEN.** R109 reduced profitable old packet exchange to a metric exterior Lipschitz regression. This round identifies exactly what original finite price curvature can rule out: bounded-coefficient AFFINE exterior decoders. Uniform near-packet interval errors are charged without paying an entire saturation deficit again. An explicit fixed-4K1-free family with arbitrarily small original atoms, exact fixed-prior old stable optimal prices and a superthin legal matching has a true Lipschitz decoder for EVERY actual homogeneous packet but no affine decoder even approximately (uniform error >=1/3). This separates the nonlinear missing implication from previously proved linear row/price tests. It is not a full hard-optimizer counterexample.

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 db5f78579e0ce9137b767e8cb997e2d502a832a7, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other three unchanged since R109. Use the actual finite score identity R103.1, row deletion R104.1 and metric exchange R109. No new agents or Lean run.

## 1. Uniform affine interval fit implies a small TRUE tilted rank multiplier

Use full original R103 optimizer (old positive m,u,v,p,s,xi, original stationarity and actual sparse branch as there). Fix disjoint actual X,Y, exterior O=V minus (X union Y), and old rank type w compatible with the opposite of the required sign e (w=u if e=1, v if e=0). Denote by I actual w-homogeneous packets, by C_I=I intersect O, D_I=w(I intersect X)-w(I intersect Y), d_I=1-w(I). Every old saturated actual KKT packet has w(I)=1 and old weighted incidences equal to m in expectation.

For 0<q<=1/2 take the genuine near-saturated family F_q={I:w(I)>=1-q}, not an arbitrary family of nominal traces. An affine decoder has the actual form
    f(C)=b+sum_{z in C} gamma_z w_z,  |gamma_z|<=1.
Let its uniform interval error on F_q be
    eps=max_{I in F_q} [|D_I-f(C_I)|-d_I]_+.
Define the ORIGINAL label test h_z=1 on X, -1 on Y, and -gamma_z on O. Write a=E_m h, h'=(h-a)/2, giving |h'|<=1, E_m h'=0. Under the old genuine saturated law, expectation sum_I w h=a and every saturated packet has |sum_I w h-b|<=eps. Hence |a-b|<=eps.

**Theorem 110.1 (affine-to-rank bridge).** Put
    A_w(q,h')=max_{I actual} sum_{z in I} w_z(1+q h'_z).
Then
    1<=A_w(q,h')<=1+q eps, log A_w<=q eps.                  (110.1)
Proof. Lower bound old saturated average. On F_q,
    sum_I w h' = (sum_I w h - a(1-d_I))/2
        <= eps+(1+a)d_I/2 <= eps+d_I,
whence tilted weight <=1-d_I+q(eps+d_I)<=1+q eps. Outside F_q the crude bound (1-q)(1+q)<1 applies. QED.
This is notably stronger than treating every near-packet deficit as an additive error q and then dividing by q. The deficit is absorbed in the EXACT feasible multiplier (110.1). All tested constraints are actual homogeneous sets, not just the packet support used to fit a sample.

## 2. Finite original-score consequence; real row obstruction

Use original chosen atom/open row r, slack a_r=1-p E_m r, active-mixture old field R=p theta, and define the R103 finite row quantities
    D_row(q,h')=max_r [q p E_m(rh')-a_r],
    R_near(q,h')=max(0,max_{r:a_r<=2q}[p E_m(rh')-E_m(Rh')]).
These rows are the actual original physical row list. For rho=m(1+qh'), R103.1 with only chosen price w reweighted gives by (110.1)
    q eps+xi[log(1+D_row)-q E_m(Rh')]
        >=(1-s) KL(rho||m).
Using R103's real near-row bound log(1+D_row)-q E_m Rh'<=q R_near and KL>=q^2 E_m(h'^2)/(2(1+q)), obtain the finite theorem
    eps+xi R_near(q,h')
       >= [(1-s)q/(2(1+q))] * m(X)m(Y)/(m(X)+m(Y)).          (110.2)
The variance lower bound holds because h' takes two values on X,Y separated by exactly one; the sum of their m-weighted squares is at least m(X)m(Y)/(m(X)+m(Y)), by minimizing over the common shift. No lower bound on the balance of these banks is assumed; the harmonic mass is the actual quantity.

More generally if a literal deletion E makes all retained original rows under rho<= (1+delta)/p, applying R104.1 and (110.1) yields
    q eps >= (1-s)KL(rho||m)+xi q E_m(Rh')-xi log(1+delta)
      -[(1-s)log(1+q)+t]rho(E)-(1+q)xi pi(E).               (110.3)
This is a finite actual original cost test for an affine decoder, even when some near-active original rows have small slack and are genuinely removed. It does NOT assert the relevant row contrast is small on arbitrary pinned banks. If the measured radius/deletion bill is small, every affine decoder must pay a quantitative interval error. If not, the actual row contribution remains a real obstruction, not automatically a required-sign pair.

## 3. Exact affine dual versus R109 metric dual

For a finite real packet family F (e.g. F_q), let A(F) be the infimum of the uniform affine error in section 1 under |gamma|<=1. There is an exact signed balanced-marginal dual
    A(F)=max [ sum_I theta_I D_I - sum_I |theta_I| d_I
               - sum_{z in O} |sum_I theta_I w_z 1_{z in C_I}| ],
where
    sum theta_I=0, sum |theta_I|<=1.                         (110.4)
All packet records are actual. Proof: write the uniform excess error as the maximum over signed theta of l1 norm <=1 of sum theta(D_I-b-sum gamma w1_C)-sum |theta|d_I. Minimizing over free b enforces sum theta=0 and over the bounded gamma cube gives the displayed l1 exterior marginal debit. This interchange is finite LP duality (split theta into nonnegative positive/negative variables, or equivalently dualize uniform interval constraints). Attainment of the affine primal can be taken with bounded b, since D in [-1,1], exterior weighted contribution in [-1,1], and error cannot be reduced by taking b outside [-2,2]. The same formula holds for average affine interval error with constraints |theta_I|<=lambda_I instead of global l1<=1.

Unlike R109's ACTUAL metric exterior coupling, (110.4) pays only differences of averaged physical exterior incidences. It permits two signed packet portfolios with identical exterior label marginals but entirely different joint exterior sets. Therefore it is not a lower bound for P_infty of R109: matching those portfolios by actual exterior intersection may incur a large real loss. R110.2 tests A(F_q) via exact linear price perturbations; this alone cannot settle nonlinear metric decoder existence. Section 4 gives a real fixed-H family separating them.

## 4. Explicit fixed-4K1-free nonlinear decoder with tiny atoms and cold matching

For each integer N>=2 construct the following physical graph on 8N actual vertices.

Exterior O consists of four groups A_0,A_1,B_0,B_1 of N vertices each. A=A_0 union A_1 is a clique, B=B_0 union B_1 is a clique, anticomplete between A and B. Inside actual bank X take N labels of code 00 and N of code 11, and inside Y take N labels of code 01 and N of code 10. X and Y each clique. Between X,Y make exactly the matching pairing the i-th 00 label to the i-th 01 label and the i-th 11 label to the i-th 10 label. (No other cross edges.) A bank label of code ab is nonadjacent to precisely the exterior groups A_a and B_b, adjacent to the other two exterior groups. Required sign e=1, consumed rank stable.

Every actual independent set has size<=3. At most one label from each of A,B,X,Y; if it uses labels of both X,Y, opposite-parity codes differ in at least one bit and so have common nonneighbors in at most one exterior clique A or B, giving size<=3; if it uses at most one bank label, at most two exterior labels can join it. Actual independent triples exist. Thus graph avoids the SAME fixed induced 4K1 for all N. Old stable prices w=1/3 are feasible.

Define actual probability law lambda: choose a bank label x uniformly among the 4N actual bank labels of all four codes ab, then choose one actual vertex from A_a and one from B_b independently and uniformly. Each selected packet is a real saturated independent triple. Its old weighted label incidence m is 1/(12N) at each bank label and 1/(6N) at each exterior label. Hence m is a probability with max atom 1/(6N) tending to zero, and this positive w is the exact fixed-prior log-optimum by old saturation (or Jensen on all feasible trial prices using the law). The other old rank price can separately be optimized at the same m, but NO claim of full joint positive optimizer or hard singleton/radius axioms is made.

Define f on actual physical independent exterior sets: zero for empty or singleton; for a genuine two-label exterior {a_vertex in A_a,b_vertex in B_b}, assign +1/3 if ab has even parity, -1/3 otherwise. This is genuinely 1-Lipschitz in the old w-weighted symmetric-difference metric: between opposite parity two-sets at least one exterior group differs, giving distance>=2/3, and between a two-set and singleton distance>=1/3. It satisfies
    |D_I-f(C_I)|<=d_I
for EVERY actual independent packet I, not just the designated saturated family. For independent triples with one bank label, its code determines the exterior bits and sign; for triples with two bank labels (necessarily one each side), D=0 and the exterior has one label. For smaller packets all possibilities are immediately checked: exterior two-set without bank has d=1/3; one bank label and singleton has |D|=1/3, d=1/3; two bank labels and empty exterior has D=0; all other smaller sets have weaker constraints. Thus the R109 nonlinear metric regression defect is zero for ANY actual packet law on this graph.

However for any affine f(C)=b+sum_C gamma_z w_z, even with no coefficient restriction, its expectation over the even-parity branch of lambda equals that over the odd-parity branch: the exterior SINGLE-LABEL marginals are exactly identical on both halves. On actual saturated designated packets D is identically +1/3 on even and -1/3 on odd. Consequently the uniform error is >=1/3, and also the average affine interval error is >=1/3 (subtract the two conditional expectation errors, or test with parity signs in the average dual). Constant affine 0 attains both errors. In particular A(F_q)=1/3 or larger for any q>0 on the entire actual near-saturated family (the constant zero actually works on all packets with excess at most 1/3). This is not a discrepancy from higher-order packet labels being virtual: all four kinds have real distinct exterior labels and every exterior atom tends to zero.

Under uniform sigma,tau on X,Y the actual required-sign native optimum is exactly n=3/(2N): 2N matching arcs each have cap (1/(2N))^2/(1/3)=3/(4N^2), and these match individual unary caps for N>=2. Thus genuine weak matching of mass one, actual fixed-H freeness, arbitrarily tiny old atoms and both fixed-prior price optimizations alone do not eliminate nonlinear metric balance coding or force native width. This is a counterexample to identifying affine and metric decoders, not to the full optimizer or EH. In particular large clique size means one cannot infer the hard weighted singleton regime simply from small original atom labels.

The finite example also illuminates the R103 row gate: one-rank fixed-prior optimality does not imply the original global score curvature, so (110.2) is not being claimed on this fixture. Rather, any proof that uses global linear price curvature to remove affine decoders still needs a genuinely new argument for nonlinear Lipschitz decoders.

## 5. Audit and exact remaining implication

Independent finite JS enumeration of this explicit family at N=1,2,3 checked 523 actual independent packets, all 523 interval conditions, 3,107 actual exterior metric comparisons, 48 parity direct marginal comparisons, and exact matching arc counts. The displayed analytic proof covers every integer N; finite checks are not a formal Lean verification.

The strongest positive result is the uniform affine interval decoder-to-old-multiplier theorem (110.1), with exact finite row/deletion price obligation (110.2)-(110.3), rather than losing all the near-packet deficit at the scale q. The signed dual (110.4) exposes the precise gap between mere equal exterior marginal exchange and the actual metric transport in R109. To close Narrow-role width from fixed H and the full exact owner, one must show either actual nonlinear exterior balance decoders cannot survive (not just bounded affine ones), or there is a sufficiently profitable, affordable physically paired exchange or another genuine required-sign native law. The exhibited family has no such affine fit despite perfect nonlinear fit and fixed H; it prevents falsely reducing that implication to an affine test based only on equal incidences. Narrow-role width OPEN; general EH OPEN.
