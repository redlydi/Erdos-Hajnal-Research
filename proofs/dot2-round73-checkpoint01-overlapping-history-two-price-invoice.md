# R73 CP01 — arbitrary stochastic histories, overlap-safe original two-price invoice

Synced at R73 start: Dot1 de910b1 R88 CP07, Dot2 10963f7 R72 CP18 two-price, Dot3 cd90ca4 R186, Astra d4c0d12 CP13, Grok 02608ab R3. Rank direction late R72, full derivation checked here. This generalizes deterministic cell selection to arbitrary overlapping and repeated ACTUAL history supports, incorporating the actual variable-reference entropy cost. No new optimizer.

## Original model and stochastic reference

Old R35 positive score η=sH(m)+Σm log(uv)+ξlog p>0, stable/clique budgets 1, all proper supports score≤0 for EVERY prior and feasible price; full V score≤η. Old saturated witness inclusions m/u and m/v. Choose any finite tags i with q_i>0, Σq_i=1, actual conditional priors ρ_i on true supports T_i, and exact mixture Σq_iρ_i=m (can overlap/repeat). Put y_i=y_{T_i}(ρ_i) from R35. Define B=s I(i;X)+ξΣq_i log(p y_i)−η Pr(T_i proper). This is an exact comparison budget, not necessarily ≤tH(q)−η if some supports equal V. Since q_iρ_i≤m, y_i≤1/(p q_i) (old sparse branch alone suffices), I≤H(q), and B≤tH(q)−η Pr(proper).

For sign c=0 (stable, wrong positive charged old u) or c=1 (clique, wrong negative charged old v) choose an eligible tag set E_c and *any* selection law of subsets of E_c, independent of local packet draws, with b_i^c=P(i selected)>0 on E_c and pair probabilities b_ij^c. On each eligible tag optimize actual local log price a_i^c under that sign's witness budget and lower floor (1/2)w^c, w^0=u,w^1=v, exactly as CP15. On ineligible use w^c. Both prices are feasible simultaneously since constraints separate; each local gain g_i^c=E_{ρ_i}log(a_i^c/w^c)≥0. Sum of both gains weighted by q is ≤B: weighted local score ≤η Pr(T_i=V); subtract original full score and use H(m)−Σq_iH(ρ_i)=I. This counts reference change and rank gains ONCE.

## Actual conflict and duplicate receipt

For each sign let C_ij^c=Σ_{(x,y): x=y OR wrong-c true sign} ρ_i(x)ρ_j(y)/max(w_x^c,w_y^c). Equality is essential for overlapping tags (same physical label, not separate copies). Packet with floor has exact physical inclusion (1/2)ρ_i/a_i^c≤ρ_i/w^c; draw independent actual tag packets and then retain selected tags. Initial MULTISET expected occurrence f0(x)=Σ b_i(1/2)ρ_i(x)/a_i(x). For every true cross conflict or duplicate copy delete one smaller-old-price occurrence (equal copies choose one) and actually remove the union of designated occurrences; survivors form one genuine witness with every physical label occurring at most once. Survivor inclusion fS. Counting pair deletions overestimates loss but cannot understate it:
Σ_x w_x(f0−fS)_x ≤ Σ_{i<j∈E} b_ij C_ij.
Here selection-independent local packet draws permit expectation product. No independence of tag selections, conditional histories or intersections is assumed.

Mix survivor law half with the original matched saturated witness law r=m/w, giving actual f=(r+fS)/2. Ideal comparison vector f*=(r+f0)/2. Both ratios ≥1/2. Pointwise log(f*/r)−log(f/r)≤(f0−fS)/r; thus integrated loss bounded by above old-price receipt.

Use actual posterior p_i(x)=q_iρ_i(x)/m_x, Σ_i p_i=1. Exact f*/r=Σ_i p_i(x)[1/2+(b_i/(4q_i))w_x/a_i(x)] with b_i=0 on ineligible. Concavity of log lower-bounds log by posterior-weighted logs. For eligible tag bracket ≥b_i/(4q_i)·w_x/a_i(x), and outside bracket=1/2. Integrate:
E_m log(f*/r)≥Σ_{i∈E} q_i log(b_i/q_i)−Σ_i q_i g_i−log4.
Actual original witness feasibility gives E_m log(f/r)≤log Σ w_x f_x≤0. Combine for each sign, then sum both, counting B once:

Σ_c Σ_{i∈E_c} q_i log(b_i^c/q_i)
≤ B + 2log4 + Σ_c Σ_{i<j∈E_c} b_ij^c C_ij^c.            (S73)

For one sign replace 2log4 by log4 and use same B (other prices old). All original references and equality costs retained. This is an exact strict-score obstruction whenever the opposite inequality holds.

## Interface

We may choose priors from actual conditional histories, stochastic partitions, frozen packet records, or common pivot tags so long as the exact mixture is m (or include the actual complementary tag(s) to complete it). Neither stochastic reference entropy nor conflict prices may be replaced by an unrelated owner. The inequality is a genuine two-price selection dual, beyond CP18 disjoint cells. It does NOT prove that an arbitrary cyclic infeasibility certificate supplies a selection with enough log income relative to true cross duplicate/native conflicts and B. R73 aims at precisely that remaining step.
