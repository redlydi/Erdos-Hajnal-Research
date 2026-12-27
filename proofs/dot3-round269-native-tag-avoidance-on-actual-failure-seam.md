# R269 — original-price native tag avoidance on the actual cold-partition seam

Parent ba868090177659aa6237fe7a880ffe2867bdbc35. **PROVED:** in the actual R267/R268 no-J partition the exact old native nearfull F→E transport survives any fixed finite-footprint forbidden tag intersection, even with arbitrarily many physical tag types. This is not a switch to an easier source bank: E,F are the two fixed largest actual failed target classes. Analytic independent audit by actual GPT-6.2 MAX worker r269_cold_partition. No Lean. GENERAL EH OPEN.

## 1. Quantifiers and original parameters

Use the full-native R267b failure partition and R268c hypotheses: E,F disjoint actual stocks, z=m(E)≥1/3−o(1), f=m(F)≥(1−z)/3 (a harmless fixed-factor relaxation works), f=p^(-o(1)); both old sign prices w=u or v are feasible and satisfy the R35 proper comparison and inherited old flat packet floor used in R268c. Same original m,s,xi,t=s+xi→0. Define r_F=m|F/f, r_E=m|E/z, eps=max(1/log p,exp(−1/sqrt(t)))→0, so eps^t→1 and eps^(-1)=p^o. Let c>0 and d≥1 be fixed. Each x∈F has exactly d tags L_x (arbitrary finite universe); each actual tag has physical F footprint at most p^(−c). Each y∈E has an arbitrary forbidden tag set L_y, with measured mean M_E=E_{r_E}|L_y|≤eps^(−1/8). Tags may be physical labels, abstract auxiliary labels or repeated tags across many actual vertices. Distinct slots within a tag set are distinct; no assumed disjointness among different vertices. Variable source size≤d is allowed by padding with vertex-private dummy tags (the original hard max atom is p^−omega). Only the actual graph determines red/blue arcs.

**Theorem 269.1.** For either required sign w there exists actual flow K(x,y)≥0 on F×E of mass 1−o(1), source rows ≤r_F, target columns ≤(f eps)^−1 r_E, EXACT uninflated native pair cap
    K(x,y) ≤ r_F(x) r_E(y) 1_{xy has sign w} / max(w_x,w_y),
and K(x,y)=0 whenever L_x∩L_y≠empty. All asymptotics uniform over the allowed tag maps, without bound on number of tags or on their old physical atom sizes. If the R267 Q cap was externally restricted, the input f≥d_outer/3, f=p^-o must have been separately established as in R268c.

## 2. Proof: one same-owner random index mask, all cuts

Write n_m(S,T) for the actual unnormalized native sum Σ m_x m_y 1_{sign}/max(w_x,w_y). Let S⊂F,T⊂E be any mincut sets, v=r_F(S)>eps and r_E(E\T)<f eps; other cuts are automatically paid by unused source or enlarged target caps. Put rho=f eps. Independently mark each tag with probability rho; retain S'={x∈S: all L_x marked} and T'={y∈T: no L_y marked}. No independence between different source vertices is assumed. The actual random source width Z=m(S') has expectation rho^d fv, and
    Var Z ≤ rho^d d p^(−c) fv.
Indeed indicators for disjoint tag sets are independent; for overlapping sets covariance≤rho^d, for each x total m of overlapping x'≤sum over its d tags of footprint≤d p^−c (includes diagonal). Relative variance ≤d p^−c/(rho^d fv)=p^(−c+o(1)). Taking relative tolerance eps^(1/4) makes bad probability p^(−c+o). Expected physical mass of E whose labels touch a marked tag ≤rho z M_E≤f eps^(7/8), hence by Markov probability that this mass exceeds f sqrt(eps) is at most eps^(3/8). On the simultaneous good event (probability 1−o), m(S')≥(1−eps^1/4)rho^d fv and z'=m(T')≥m(T)−f sqrt(eps)=z−o(1)≥1/4. The actual omitted width 1−z'≤1−z+f eps+f sqrt(eps)≤4f eventually.

Apply the original proper comparison to T', giving OLD fixed-prior KL packet gain G_w(T',m_T')≤B, with
    B ≤ t (1−z')(1+ln(1/(1−z')))/z'
      ≤ 16 t f (1+ln(1/f)).
Drop favorable eta. This is uniform even though T' is chosen from the random physical masks. On actual S', original flat packet floor provides compatible old packet incidence gamma m|S'/m(S'), gamma≥gamma0=(1−t)e^−xi[(1−eps^1/4)rho^d f eps]^t. Thus
    B/gamma0 ≤ (16+o(1)) t f^(1−(d+1)t) (1+ln(1/f)) eps^(−(d+1)t) = O_d(t).
The last estimate is uniform as f→0: eventually exponent≥1/2 and sup_{0<f≤1} sqrt(f)(1+ln(1/f))<infinity. Crucially no relation between log f and 1/t is imposed.

Use genuine OLD optimal KL packet incidence on T', clipped at (1+h)m_T', h=sqrt(t)+eps. The derivative estimate from R268c gives total clipped inclusion deficit ≤B+(1+h)B/h=o(gamma0). Independently sample this actual compatible packet on T' and the flat old packet on S'. Delete the cheaper old endpoint of each actual cross conflict. Their union after deletion is physically compatible, old rank≤1, and expected deletion cost≤gamma(1+h)n_m(S',T')/(m(S') z'). Thus on the good event
    n_m(S',T') ≥ (1−o(1)) m(S') z'.
Average over real tag masks. Lower bound expectation ≥(1−o)rho^d fv z. Exact selection probability for (x,y) is zero if tags intersect, and rho^d(1−rho)^|L_y|≤rho^d otherwise. Consequently the native sum restricted to DISJOINT-tag arcs between the ORIGINAL S,T satisfies
    n_allowed(S,T)=n_m,allowed(S,T)/(fz) ≥ (1−o(1)) v.
This simultaneously proves each cut (constants uniform in S,T; we need not choose one random mask for all cuts). With rows r_F, cols (f eps)^−1 r_E, original native allowed arc capacities, every cut costs ≥1−o: v≤eps costs ≥1−eps by unused rows; missing target r_E≥f eps costs ≥1; remaining cuts cost ≥1−v+(1−o)v. Finite maxflow/mincut proves the theorem, with exact unchanged original pair price. Blue proof uses clique packets and true nonedges instead of stable packets/red. No old prices changed.

## 3. Actual no-biclique-decomposition consequence

Theorem applies to any disjoint physical cells F_i with m(F_i)≤p^−c and any assignment of forbidden cell labels to E, including unbounded number of cells. In particular any red bipartite graph on F,E containing no alternating bipartite P4 (three red cross pairs, one blue cross pair) has each nontrivial connected bipartite component complete: a shortest alternating path between any nonadjacent opposite-side vertices would otherwise have its first length-three subpath with missing closing cross edge. Each such component's F side lies in N(y) of one actual E vertex, so width≤1/p. Isolated F vertices receive distinct private labels, with hard largest atom p^-omega. Tag each E vertex by its component, isolated labels distinct. All actual red arcs would have equal tags, contradicted by Theorem269.1. Hence the actual two failure target banks necessarily contain a genuine alternating P4 on four distinct physical vertices. The same argument applies after actual sparse trims when the original score comparisons used above remain valid, with the corresponding measured widths; do not infer robustness for arbitrary edge deletion that can create spurious nonedges. Within-shore chords are not fixed by this combinatorial consequence.

## 4. General quantitative extension

The restriction on M_E in §1 is only a simple sufficient condition. For rho chosen with rho^d f eps=p^(-o(1)), Markov cutoff delta_E tending to 0 and rho z M_E=o(delta_E), and z'=m(T')≥z−f eps−delta_E≥constant, the same proof works provided
    t (1−z+f eps+delta_E)(1+ln(1/(1−z+f eps+delta_E))) / [(rho^d f eps)^t] = o(1)
(with the entropy expression capped at 1 for argument above 1), and the variance p^−c/(rho^d f eps)→0. Choose relative variance tolerance→0 sufficiently slowly. In particular an unbounded actual target tag list is admissible through its MEAN count alone, not a pointwise max. The measured entropy/width hypotheses in this generalization may fail for arbitrary external histories; the unconditional instance §1 does not use them additionally.

## 5. Scope

This pays real off-label arcs on the SAME secondary-to-dominant seam, eliminating every thin diagonal block realization of that seam (even arbitrary large tag alphabets, with bounded local source tag multiplicity and measured mean target count). It is not a direct A,B,Q source receipt; those original marker labels may have enormous target tag counts or no admissible history in F. A genuine alternating P4 need not be induced P4 in the full one-colored graph unless its two same-shore nonedges are also verified. Original pinned strict overlap/J, arbitrary pinned NRW, general cyclic consistency and EH remain OPEN.
