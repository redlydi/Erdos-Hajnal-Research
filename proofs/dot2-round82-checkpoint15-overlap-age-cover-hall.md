# R82 CP15 — overlapping-stock Hall by greedy age cover

Status: PROVEN quantitative structural reduction to CP07 quotient-debt proof under measured restrictions. No arbitrary overlap or fixed receiver theorem. R35 LOG only. Dependencies CP07 d2c29f30e01309e1f10505b040793bf1f17031a2 and CP09/10. Independent overlap strategy by audit lane.

Let actual A_i, possibly overlapping, have source demands d_i and actual priors nu_i supported on A_i, with sum_i d_i nu_i<=m and nu_i<=p^D m^(1-gs). Suppose each A_i lies entirely in one narrow log-age tier L_j={x:A_j<=log(1/m_x)<A_j+1/s}, A_j=log(1/M)+j/s, j>=0. Assume all selected strong-overlap component unions below have old mass <=1/p; a sufficient checkable condition is that the entire union of stocks in each tier lies in a fixed actual common envelope of that width. Also assume the resulting residual union cells have the strong diffuse margin for the CP07 local debt (check below). Define r=m^(1-Bs). Tester Z_i is exterior to A_i with both literal sign wings r-inventory >=1.

For every fixed Hall cut F, delete D_F=union Z_i over that cut and restrict the stocks to residual owner. Greedily choose stocks within each tier that add previously uncovered r-inventory at least T_j=exp(E s A_j); stop when none remain. Every unselected stock has remaining uncovered r-mass <T_j. Since nu_i/r<=p^D exp[-(B-g)s A_j], omission costs at most p^D exp[-(B-g-E)s A_j] times its demand. No multiplicity factor, since sum d_i<=1. Source mass on D_F itself <=m(D_F).

Write m_j=m(L_j). Total r inventory on tier <=exp(B(s A_j+1))m_j; selected count N_j<=e^B exp((B-E)s A_j)m_j. Connect selected residual stocks whenever their intersection has r inventory >=2. For an actual exterior y to a component union, its sign majority on each residual stock has minority r<1 (because y is outside that original A_i and not in D_F). Across a strong overlap the majority bits must coincide; if not, their two minority sets cover the overlap of inventory >=2, contradiction. Thus one actual majority bit holds across all whole stocks in each connected component, with minority ell=m/min(u,v) bounded by delta_C=n_C K^-1 exp(-(B-1)s A_j), where n_C is selected count in component. No path-length multiplier beyond n_C.

Remove all weak overlaps between different components. Each pair of selected stocks in distinct components intersects in r<2; all such deleted old mass on tier <=2 N_j² exp(-B s A_j) <=2e^(2B) m_j² exp((B-2E)s A_j). Across different tiers overlaps are impossible. Greedy newly covered inventories, disjoint for all chosen stocks, imply every union has old mass before overlap cleanup q_C>=e^-B n_C exp(-(B-E)s A_j). Drop unions retaining less than half their old mass, losing at most twice the overlap-deleted mass (source mixture<=m). Remaining real component cells disjoint; their true exterior minority ell bound persists because discarded overlap labels are removed from the whole retained owner; labels in discarded components not used as sources are exterior to every retained original union. Hence

sum_C delta_C/q_C,ret <=2e^B K^-1 sum_j N_j exp(-(E-1)s A_j)
 <=2e^(2B) K^-1 sum_j m_j exp((B-2E+1)s A_j).

Choose B large fixed, E satisfying 2E>B+1 and E<B-g, with both gaps as large fixed constants as needed. Hard atom scale M^s is polynomially small in p, so all omission, overlap and aggregate normalized minority errors are polynomially small, provided these margins dominate D and the prescribed error exponent. Each retained cell has q_C>=0.5e^-B exp(-(B-E)s A_j), and thus its original conditional is <=2e^B m^(1-(B-E)s), with ratio q_C/max atom >=0.5e^-B exp((1-(B-E)s)A_j). Require the exact CP07 strong diffuse/local-debt margin on this bound (in particular the hard regime where this suffices); do not infer it from a nominal cardinal width.

## Hall comparison

Run the CP07 actual representative quotient proof on these disjoint merged cells, with fixed small gamma and epsilon (or polynomial with margins above): its Markov cleanup costs O(sum_C delta_C/(gamma epsilon q_C)), uniformly tiny and no count dependence. Retained actual old mass Qret of these cells dominates all captured source demand, since source sum<=m, up to the explicit deletion and omission losses. Their largest old mass<=1/p by the envelope assumption. The CP07 Euler/entropy quotient cut comparison therefore gives

D0 [sum_{i in F}d_i - m(D_F) - err] <= s m(D_F)+xi pi(D_F)+o(D0),

where err includes actual overlap, greedy omission and representative deletion. The o(D0) is uniform by the displayed bounds and full original proper-support comparison; trivial cuts with large removed mass also satisfy the Hall inequality. Thus sigma(D_F)>=sum_{i in F}d_i-o(1) with sigma as CP07. Weighted Hall gives a single genuine tag-to-original-Z_i law; the merged cells are used ONLY in the cut proof, never replace the designated source banks in the law. Each selected tester has actual opposite-sign wings in its original A_i. For all-history projections use the actual measured history caps, CP10 and its sampling method (the hypotheses must persist in sampled source families).

## Exact remaining restriction

If one connected union exceeds 1/p, the representative push can violate original sparse radius; if an original stock spans many age tiers, replacing it by a piece can allow a tester internal to the original stock, so its original exterior sign demand is not automatically preserved. Neither assumption is established for arbitrary cyclic histories. The theorem is not a universal overlap repair or target-bank localization.
