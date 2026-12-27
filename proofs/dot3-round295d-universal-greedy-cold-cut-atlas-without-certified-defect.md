# R295d — Universal actual greedy cold-cut atlas, without a certified defect motif or primeness assumption

**PROVED, PARTIAL.** Provides a different cover of almost all actual labels by balanced cold cuts using ONLY the fixed forbidden target H and a finite greedy embedding failure. It does not need H+e certified, virality, or a colored omission theorem. In the separate cardinal-threshold owner this gives the same entropy-scale obstruction as R295 CP01, with actual almost-cold rather than literally complete role banks. The remaining extreme age cost is explicit; this is not a full EH proof.

## 1. Purely physical greedy failure on prescribed role banks

Let H have h>=2 roles and take ANY disjoint actual banks B_1,...,B_h with real probability priors d_i. Choose threshold 0<z<1. Attempt a greedy transversal embedding in the fixed role order; initially S_i=B_i, after choosing a real x for a role restrict each later S_j to all actual vertices with its required sign to x. Keep d_j(S_j)>=z^(number earlier chosen), if possible. All signs to previous physical vertices literal and banks disjoint.

At step i, for every j>i define actual Bad_j={x∈S_i: d_j(S_j intersect required-sign N(x))<z d_j(S_j)}. If every Bad_j has d_i-mass <d_i(S_i)/h, their union omits a real x; choose it, and all later banks lose at most the factor z. Otherwise obtain an actual two-bank residual cut (Bad_j,S_j) with initial conditional-prior masses at least z^(h-1)/h and z^(h-1), respectively, and conditional product **required-sign density <=z** (all rows in Bad_j satisfy it). If every step succeeded would produce actual induced H. Therefore in an H-free graph the bad pair must exist. This is one actual physical greedy history, no transversal-copy assumption or pairwise compatibility inference. The cut may be either sign according to H, not an arbitrary predesignated desired sign.

For uniform count banks, choose a uniform subset of the larger of the two residual banks of size equal to the smaller. In expectation the conditional product required-sign density remains <=z, so some actual equal-size cut has density <=z. Its balanced reference on the union is EXACT uniform count. Its two cardinals each at least z^(h-1) min initial bank sizes /h (rounding only favorable since actual mass/count bound holds).

## 2. Iteratively cover actual count labels

Let S be an actual stock of N labels, H-free. Repeatedly while residual size M>=2h, split residual into h nearly equal actual role banks (discard at most h-1 from that particular attempt's role selection; keep them in residual). Apply step 1 with uniform priors and fixed z to select disjoint equal residual pair banks A_j,B_j, each at least z^(h-1) floor(M/h)/h, actual required-sign density <=z. Remove their actual union U_j, leave all other labels for next iteration. At M>=2h each removal is at least c_h z^(h-1) M, with c_h a fixed positive constant; take e.g. 1/(2h²). Stop when residual <=epsilon N (or <2h if epsilon N too small). If epsilon N>=2h, the number of selected branch unions plus residual is at most
    **O_h(z^(-(h-1)) ln(1/epsilon)+1).**                (295.6)
This is a genuine disjoint partition of physical count labels with balanced uniform priors on each selected union. In particular with initial uniform reference its mixture entropy <= log of this number, not the log age of each individual record. No H+e induced copy hypothesis. The role assignment is adaptive and NOT a method of moving an arbitrary initially pinned weak-law pair to different banks.

## 3. Application to the separate cardinal-threshold owner

Use actual Dot1 R146 CP03 owner as R295: n, eta>0, sigma=s-kappa>0, xi, nearuniform m, price floor w_x>=K_c n^-sigma with K_c>=c p^-xi, actual ln p<=O(sigma ln n). On two selected equal-cardinal banks whose required sign density <=z under uniform conditional priors, old consumed native cap area <= z K_c^-1 n^sigma. Choose
    z = p^-E K_c n^-sigma /2
for fixed large E, so actual old-native maxflow <=p^-E. Applying R294e relative cold split proof (rank part unchanged for cardinal owner) gives cardinal local score deficit
    F_card(U_j,unif)<= -(1-sigma-xi)ln2+O(p^-E/4).
Indeed each separate actual child proper score<=0, rank loss ≥ln2−error, uniform equal sizes give extra cardinal penalty difference −kappa ln2, radius inheritance true. No use of exact anticomplete cuts, only actual small normalized native area. This is the same fixed local penalty as the certified motif atlas but without that motif.

Choose actual bulk of labels with m_x>=1/(2n). To create exact mixture with m, use capped mu_x=min(m_x,1/n) on bulk (zero outside), total 1-o(1). Its layer-cake decomposition into uniform stock supports as in R295 gives average log count loss <=constant, since normalized mu has max <=O(1/n). Discard layer stocks of size below n p^-E0, total layer weight <=O(p^-E0) by same bound. For each retained layer stock N>=n p^-E0 run greedy partition above with eps=p^-E1 (late eps N>=2h by actual count hardness). Every selected branch exact uniform on actual equal-size union; residual parts merged into one overall actual residual prior, total r=o(1). Actual old m dominates all kept labels and their aggregate mixture weight.

For a uniform layer, expected ln(N/|U_j|) over selected unions weighted by their initial count fractions, with residual included, is exactly partition entropy <=ln number of branches. After dropping residual, weighted sum only decreases. Thus total good weighted log count widths E_good ln(n/n_j)=O_h(ln1/z+ln ln(1/eps)+1)=O_h(sigma ln n+ln p+ln1/K_c). The first layer cost remains bounded. Actual bulk radius ratio <=2n/n_j, residual <=1/r. All good priors uniform, so cardinal entropy identity (295.1) cancels the large kappa term up to kappa h(r), exactly as before. Hence once again
    (sigma+xi)(sigma ln n+ln p+1) >= c_h>0
along late hard owner sequence. This demonstrates that the entropy-scale method can be developed directly for any fixed H without maximal-bad prime or viral copy counting; it does NOT make the age product small. In particular this still permits the extreme ancient regime.

## 4. Gap

Greedy loses z^(h-1) relative widths. For true full AP or old native tiny cap on a grade, z must compensate the measured old inverse price; even in nearuniform cardinal owner its log can be of order sigma ln n. Total information bill therefore remains about (sigma+xi)sigma ln n, with constants only depending on H. To close arbitrary EH or pinned-bank NRW one needs improve this cost (e.g. greedy conditional *native* instead of ordinary degree while preserving actual role overlap), or generate many real entropy deficits per removed stock, or a strict original optimizer gain independent of this atlas. No assumption that an induced matching covers other role signs. General NRW OPEN; no new agents or Lean.
