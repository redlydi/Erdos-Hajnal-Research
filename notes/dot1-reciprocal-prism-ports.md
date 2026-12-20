# Reciprocal real ports remove the prism polarity uncertainty

Status: PROVEN conditional actual local statement. Simultaneous extraction from the hard normalized sparse prism-free owner is OPEN. This uses no C5 exclusion.

## Finite criterion, with relative costs on actual records

Take two disjoint physical homes i,j. Let x,y be specific adjacent safe labels in homes i,j respectively. Let F_i,F_j be disjoint-from-safe port sets in their homes. Suppose distinct pivots w,g outside the tested labels have w~g; w sees both safe labels and misses both port sets, and g misses both safe labels and sees both port sets. No pivot edges to helpers are prescribed.

There are two actual matchings M1 from helper candidates u in home i to ports v in F_j, and M2 from ports f in F_i to helper candidates h in home j. Addresses refer to genuine matching edges u~v and f~h; all coordinate projections are injective. For the SPECIFIC safe edge x~y retain from M1 the real rows (u,v) with u!=x and
    x~u, y~v, x not~v, y not~u.
Retain from M2 the real rows (f,h) with h!=y and
    x~f, y~h, x not~h, y not~f.
All helpers and ports used must exclude both pivots. If the two remaining record sets R1,R2 are nonempty, define bad pairs in their Cartesian product by the union of
    u=f or h=v;  u not~f;  v not~h;  u~h.
If the count of this union is < |R1||R2|, there is an actual induced triangular prism. It suffices to sum the four listed costs, treating same-label exceptions just once if desired. Neither a positive nor a negative f~v is assumed. The costs are entirely on these selected actual records, not on unrelated marginal banks.

Proof. Select one nonbad pair of records. If f~v, the two triangles are (w,x,y) and (g,f,v), with just the three crossing edges wg,xf,yv. If f misses v, use triangles (x,f,u) and (y,h,v), with just the three crossing edges xy,fh,uv. The six remaining crossing pairs in each case are certified nonedges. In particular w,g are not used in the second branch, and helpers are not used in the first. No independence of graph bits is presumed.

## Pointwise corollary and rank barrier

For each of the two home pairs, if every relevant within-home missing row and foreign positive row of the six labels is capped by d against the specified endpoint records, match sizes > 8(d+1) suffice. Greed M1 with the two required positives, two required negatives and one equality exclusion. Greed M2 with the same four requirements, the two within-home positive constraints to u,v, the foreign nonedge uh, and at most three equality exclusions. Injectivity prices these as additive true-label counts. One can instead use the relative pair budget above, for example when caps are small fractions of the actual retained projections rather than fractions of entire homes. This avoids comparing a constant-tolerance physical pocket against an unrelated inverse-power matching which may lie entirely in its exceptional rows.

In a prism-free owner, any pair of actual safe banks for which the criterion holds for EVERY safe edge must be literally anticomplete. If that is true for all pairs of polynomially many safe banks of polynomial width on one stable-rank inheriting carrier, true stable witnesses add to a contradiction. This is a direct local prism criterion, not a proof of the required bank supply.

Caution: if both pivots are in other regular homes obeying the very same global foreign-positive cap d, each relevant foreign port viewed by g has size <=d. Under those hypotheses the coarse >8(d+1) condition is impossible already for a single tested pair. To use the gate one needs exceptional pivots outside that controlled stock, genuinely smaller active-row costs, or the relative record-pair criterion. Fixed-tolerance pocket abundance alone supplies none of these. In particular reciprocal matchings in an untyped index graph do not count as guards.

Checks: all 32 completions of the five unused/polarity bits on the eight labelled vertices were tested against the stated two exact prism outcomes; no violations. This supplements the full finite proof and is not Lean.
