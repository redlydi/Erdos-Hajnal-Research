# Round 70 — Fair group masks remove the extreme imbalance penalty

**PARTIAL / Narrow-role width OPEN.** R69's cumulative compatible-star exterior debt was proportional to the sum of smaller star-side masses, whereas its entropy expenditure could be s times that balance times log D. In the hard density scale D this comparison was not uniform. This round removes that particular obstruction: use FAIR masks with variable total pushed mass, doubling each retained group's original measure rather than transferring the omitted group's entire mass into it. The expected original prior is unchanged, and the original score permits the resulting nonnormalized comparison. The cumulative compatible-star discord is now at least (1-o(1)) times the ENTIRE bulk star mass q, with no atom-age or group-balance restriction and uniformly in D. No broad-source input is assumed. The actual residual exterior synchronization remains unproved.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 ed90509a07a431817412bb5dd9edabb80093d6ca; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs R68 (68.3) actual bulk star extraction, R66 exact old-price packet divergence, R69 conditional posterior price ledger and local compatible-star union comparison.

## 1. Fair physical masks with variable unnormalized total

Use R68 actual disjoint two-group cells C_i, both nonempty, group masses a_i,b_i, cell mass c_i=a_i+b_i, total marked mass q, maximal cell Amax, singleton leftovers. Independently choose either entire group with probability 1/2, delete the other group, DOUBLE the original m_x for selected group labels, and keep singleton original masses. Denote the resulting finite pushed measure nu, total w_0=|nu|. No vertex is split or duplicated. Unlike R68, w_0 need not be 1 on each outcome. It lies in [0,2], is positive on each outcome, and
    E nu_x=m_x,
    E w_0=1,
    Var(w_0)=sum_i(a_i-b_i)^2<= Amax q,
    E sum_selected nu_x log(nu_x/m_x)=q log2.               (70.1)
The cell total is either 2a_i or 2b_i; the variance formula is exact. Each selected physical label in a group is merely assigned a permitted comparison prior before normalization, never a new graph. The entropy cost q log2 is independent of the ratios of group widths. The important choice is probability 1/2 rather than original mass proportion; it permits the two children later to contribute in equal proportion to the cumulative compatible-star union gain, even if a_i/b_i is huge. The full original prior is preserved in expectation, not asserted at each mask.

## 2. Radius trim and complete original comparison

Assume 2Amax<=y=1/p. Let d0>0. Conditional on a physical label x being selected, its own cell contributes at most 2Amax to the unnormalized positive row. Contributions of the other nontrivial cells are independent variables bounded by 2Amax, with total conditional mean at most min(q,y) since E nu_z=m_z. Other original external rows including singleton contributions have total mean at most y. The centered exponential-moment proof of (64.2), with bound 2Amax, gives
    Pr(row_x(nu)>y+2Amax+d0 | x selected)
       <=beta:=exp[-d0^2/(8 Amax(min(q,y)+d0))].
Set beta=0 if d0>=q: the positive increase of other cells' row contributions above their original means cannot exceed the original marked neighborhood mass, at most q (doubling-or-zero). For singleton x the argument uses its deterministic choice. As R68, each selected label's assigned nu_x is fixed given selection, so the conditional inequality may be multiplied by that mass or by its original active density.

Remove only actual selected labels whose row exceeds this bound, not all labels of a group containing such a row. Let z be the retained comparison measure, w=|z|, Q its actual support, rho=z/w if w>0. Every retained row loses only mass and every selected pushed atom is <=y, so normalized radius <=(y+2Amax+d0)/w. Q is proper (at least one mask group omitted) whenever nonempty. The final deletion has expected total pushed mass <=beta and active-density receipt lost <=beta; on the marked cells expected lost pushed mass L<=beta q. In particular
    1-beta<=E w<=1,
    R:=E|w-1|<=sqrt(Amax q)+beta.                           (70.2)
The last estimate follows from (70.1) and the true removed pushed mass w_0-w>=0. We do not require w<=1 pointwise.

Use the same full exact original optimizer, original stationarity and prices as R68. Denote true price gain on Q at rho by g=g_u+g_v as in R66, zero when w=0. Substituting stationarity in the actual proper comparison gives
    0>=w eta -s sum_ret nu_x log(nu_x/m_x)
           +t w log w+xi(sum_ret nu_x pi_x/m_x -w)
           -xi w log(1+(2Amax+d0)/y)+w g.                 (70.3)
This identity/inequality is valid for EVERY w>0, including w>1, because the comparison prior is rho. When w=0 all terms are set to zero. Since w log w>=w-1 for all w>=0 (rather than a bound relying on w<=1), the expected combined middle terms obey
    E[t w log w+xi(sum_ret nu_x pi_x/m_x-w)]
      >=s(Ew-1)+xi(E sum_ret nu_x pi_x/m_x-1)>=-t beta.
Here E sum_untrimmed nu_x pi_x/m_x=1 by (70.1), and the actual lost active term is <=beta. Also E entropy cost of retained scaled labels <=q log2 and E w<=1. Thus the original exact comparison forces
    E(w g)+(1-beta)eta <=
      Bfair:=s q log2+t beta+xi log(1+(2Amax+d0)/y).        (70.4)
There is no use of nominal graphs, independently guessed ranks, or a full-support extension of local optimizing prices.

For a cold R62 cut M_nat<(pD)^-16, use the actual R68 star cells satisfying q>=1/(8D), Amax<=12 sqrt(M_nat), so with T=pD:
    q/Amax>=T^7/96.
Put eps=T^-1 and d0=eps q y/(4xi), in the hard regime 0<xi,t<=1. For sufficiently large T uniformly over D, 2Amax<=eps q y/(4xi) (q/Amax>=8p xi/eps). Then xi log(1+(2Amax+d0)/y)<=eps q/2. If d0<q, beta<=exp[-eps^2 q y^2/(256 Amax xi^2)]<=exp[-T^3/24576]<=eps q/(2t); otherwise beta=0. Hence
    Bfair <= (s log2+T^-1) q.                              (70.5)
This holds for arbitrarily large D and without s log D small. The entropy bill no longer needs to be compared to min-side balance.

## 3. Exact adaptive history with unequal child mass targets

Reveal the independent FAIR mask bits in any adapted order, choosing each cell once. The conditional posterior measures z_h=E[z | h], weights w_h=|z_h|, supports S_h={x:z_h(x)>0}, are actual nested positive supports. These are finite POSITIVE MEASURES of possible mass exceeding 1; normalize by w_h for any local price optimizer. Empty supports handled as in R69.

For each sign, optimize weights W_h at prior z_h/w_h, keeping the exact original-price objective V_h=sum z_h log(W_h/W_old). For children j=0,1 at the selected cell i, define ell_hj=sum z_hj log(W_hj/W_h) >=0. The whole proof of (69.1),(69.2) applies verbatim because the posterior averaging identity uses positive measures, and feasibility on a child follows by actual restriction. Thus
    sum_h Pr(h) (1/2) sum_j (ell_hj^u+ell_hj^v)
      = E(V_leaf^u+V_leaf^v)-(V_root^u+V_root^v)
      <=Bfair.                                            (70.6)
While each local optimizer is a true feasible price on a parent support, do not treat it as automatically feasible in the full original graph or replace old native arc tariffs with it.

For the next selected group define the true untrimmed mass target c_ij=2 m(G_ij), and M_hj=z_hj(G_ij). Now c_i0+c_i1=2c_i, but the two targets need not be comparable. Each M_hj<=c_ij because throughout surviving descendants its selected assigned masses are exactly 2m. Therefore
    sum_h Pr(h)(1/2)sum_j M_hj=q-L,
    sum_h Pr(h)(1/2)sum_j(c_ij-M_hj)=L<=beta q.             (70.7)
All stage-wise local ratio bounds of R69 apply with M_hj, and their sum for both signs <=2Bfair+2sqrt(2 Bfair q). Use the mass-weighted edge probability Pr(h)c_ij/(2q), not uniform history count or c_i on each child. This is a genuine probability law since each cell is exposed once. Under it, expected incremental gain divided by c_ij is <=Bfair/q, expected relative width loss <=beta, and expected relative local price drift <=2Bfair/q+2sqrt(2Bfair/q). Thus the mass-weighted Markov conclusions of R69 continue to hold for fair masks. This statement does not assert that every tiny branch has a successful full placement. The final measure in z_h is the same actual retained posterior, so one bad-row loss is never repeatedly charged.

## 4. Cumulative compatible-star exterior debt is now proportional to q

Every star from R68 has actual fully COMPATIBLE cross-group bits for one homogeneous-set sign (clique if required star edges are positive, stable if they are negative). Choose that sign, and at each history use genuine child saturated packet laws but evaluate both at their true common parent weight W_h. Denote their exterior trace coupling cost d_h as in R69, the expected W_h-weight of the actual symmetric difference outside the exposed cell. This may be minimized over ANY coupling of the child trace laws; conditional trace sampling is literal. Let
    kappa_h=(1/2) min(w_h0,w_h1).
If a child has zero support put kappa_h=0 and the applicable ratios kappa_h/w_hj=0. The same genuine homogeneous union argument as (69.4) gives
    kappa_h d_h >=
       sum_j (kappa_h/w_hj)[M_hj-3ell_hj-2sqrt(ell_hj M_hj)].
Indeed after retaining only the physical common exterior, the two selected star groups are fully compatible. No untested foreign signs between cells were assumed. Each child true parent-feasible packet's expected deficit is paid by its incremental divergence, not by the full cumulative old-price gain. No new estimate for exterior discord is assumed here.

Define the total target S=sum_h Pr(h) sum_j (kappa_h/w_hj) M_hj. Since kappa_h/w_hj<=1/2, S<=q-L<=q. We now improve its lower bound without using min-side masses. For any w0,w1>=0,
    1/2-kappa_h/w_j <= |w0-1|+|w1-1|.
If w_j>=1/2, the positive difference is (w_j-min(w0,w1))/(2w_j)<=|w0-w1|. If w_j<1/2, the left side is <=1/2<=|w_j-1|, including a zero child. Multiplying by the actual M_hj and using M_h0+M_h1<=2c_i yields
    sum_j (kappa_h/w_hj)M_hj
       >=(M_h0+M_h1)/2 -2c_i (|w_h0-1|+|w_h1-1|).
Conditional Jensen gives |w_hj-1|<=E[|w_leaf-1| | hj]. Therefore
    sum_h Pr(h) c_i (|w_h0-1|+|w_h1-1|)/2
       <= E[|w_leaf-1| sum_revealed c_i]=q R.
This uses the actual adapted order and full posterior; c_i is chosen at the parent and each physical cell appears exactly once. Applying (70.7) gives
    q-L-4qR <= S<=q.                                      (70.8)
There is no lower bound on the smaller individual group needed in this inequality.

Sum the compatible-union inequalities over h. Since kappa_h/w_hj<=1/2, the linear incremental gain terms total <=3Bfair. Cauchy with (70.6) and S<=q bounds the square-root terms by 2sqrt(Bfair q). Hence the following same-owner ledger holds for EVERY choice of actual optimizing weights at the posteriors, and every exterior coupling of their saturated child laws:
    sum_h Pr(h) kappa_h d_h
       >= q-L-4qR-3Bfair-2sqrt(Bfair q)
       >= q[1-5beta-4sqrt(Amax q)]-3Bfair-2sqrt(Bfair q).   (70.9)

In the R68 cold regime Amax<=12 T^-8, (70.5) gives the unconditional necessary conclusion
    sum_h Pr(h) kappa_h d_h >= (1-o(1)) q
with q>=1/(8D), uniformly for all D>=1 as s->0,p->infinity. This removes R69's factor involving min-side balance and the hard s log D regime. A comparison that proves strictly sub-q cumulative compatible-star exterior discord (by a fixed margin, or a quantitatively adequate vanishing one) now yields a strict ORIGINAL-score contradiction uniformly on the density scale. No assumption that the cells are induced stars on the leaf side, and no assertion that parent exterior traces are shared just because their unaries agree.

## 5. Remaining implication and audit

We still need to force low cumulative exterior discord in (70.9), or another strict original comparison/native receipt, from fixed H and the exact hard owner on a cold reached cut. The exterior packet laws across children can have matching unaries but disjoint physical cores (R67), and the coupled histories must not be interchanged just because both parent weights are feasible. The actual conditional price ledger handles repeated rank-payment and unequal mass scales; it does not force any unproved common exterior law. No general H-free theorem eliminating that discord has been established. Narrow-role width remains OPEN.

Finite audit: modified analytic cluster-graph posterior tests at extreme atom ratios exp(-60 U), fair masks and arbitrary final physical trims, 3,000 trees, 42,000 edges, 84,000 relative-drift inequalities, 319,479 true exterior-coupling checks. Additional 3,000 random physical prior/row families, 216,000 row checks, 24,000 variable-mass stationarity score identities, 27,000 conditional weighted trim/variance identities. A drift evaluation at divergences ~1e-16 exhibited ordinary numerical cancellation; the finite test uses a 1e-14 inside the square-root tolerance there. Exact proof uses (66.2) with no tolerance. No independent agent or Lean, and no inference from the finite checks to the still-open fixed-H gate.
