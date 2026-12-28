# R306f — conditional obstruction on a genuine full original owner with measured age stocks

**PROVEN conditional theorem.** Unlike simply placing an auxiliary AMS graph on labels, this construction rigorously pays all actual guard signs using the original sparse-row bound. It would produce a genuine full-optimizer all-face counterexample if the precise stated age stocks are supplied. Their existence is NOT known on an arbitrary true R35 owner. The stand-alone 2-bank gate without histories remains distinct.

## Input on the original physical carrier

Let a sequence of genuine full original R35 owners be given, with the original m, sparse orientation (each open sparse row mass <=1/p), hard M_max^s<=p^(-1+o(1)), s->0. Let e be the opposite actual sign (the dense sign relative to that sparse orientation). The result itself does not need a matching-moment theorem; for a counterexample to the LOCAL-moment+all-face upgrade assume the actual e-sign matching norm is also established for the host, for example actual edge of a C7-free host with normalized sparse orientation its complement.

Assume the following *actual stocks* exist along this sequence. All labels in all three stocks are distinct.
* Equal endpoint stocks X,Y of size N each, with every endpoint atom in [p^-c/N, 2/N] for some fixed c<1 (a sufficiently broad ordinary comparable-age stock suffices).
* A historical stock Hbank of M actual labels with every atom in [p^-A/M, 2/M] for fixed A<infinity.
* Choose parameters epsilon->0, delta=delta(epsilon)>0, s/epsilon->0, s/delta->0. At this N a bipartite AMS auxiliary graph D exists as in R305: missing mask Z size <=N^(2-delta) and <=N^(1+epsilon) induced matchings. Divide each matching into equal chunks of size ell=floor(N^(1-2epsilon)), discard remainders; D' has (1-o(1))N^2 edges and t=|D'|/ell chunks. Suppose M=tR, R a positive integer with log M/log N=(3 epsilon/s)(1+o(1)). Taking an appropriately sized subset of available labels is allowed if the stated atom bounds remain true on the chosen original stock.

These are restrictions of the SAME original m, not a rescaling to uniform mass or a new optimizing prior. They constitute a specific optional stock condition, not an assertion that the full optimizer provides them. The AMS size and exponent relation in the third bullet is an explicit assumption to avoid silently interchanging asymptotic parameters. The hard floor and endpoint mass lower bound imply log p=O(s log N), since (p^-c/N)^s<=M_max^s<=p^(-1+o(1)).

## Actual guard incidence by an ordinary unbiased assignment

Place the auxiliary D on the fixed actual X,Y labels; D's adjacency is ONLY an indexing mask. Assign the actual h labels to its t chunks with exactly R distinct h per chunk. For the moment choose this balanced assignment uniformly at random. Draw a chunk history h uniformly from the M actual labels and one of its ell literal matching pairs uniformly. This gives a true distribution W0 on actual records whose x-y auxiliary pair is an edge of D'. Its XY law is exactly uniform over D' edges, and each h is uniform. It may not yet be a legal signed law in the real graph.

Required physical signs are h-x=e, h-y=e, x-y=e, where e is the opposite of the sparse row orientation. Use the actual graph on its original labels. For each fixed h, its sparse neighbors inside X or Y number at most
    (1/p)/(p^-c/N) = N p^(c-1).
Over a uniform chunk assignment the corresponding X or Y marginal, conditional on that h and averaged over assignments, is dominated by N/|E(D')|<=2/N. Thus the expected probability of a wrong h-x or h-y sign is <=4 p^(c-1) in total. The actual fraction of wrong x-y pairs in the auxiliary D' is <= (N·N p^(c-1))/|E(D')|<=2 p^(c-1), since every actual x has the same sparse-row bound into Y. Hence choose a single actual balanced assignment with total wrong-sign W0 mass <=6 p^(c-1)=o(1).

For each fixed actual h let its two prescribed physical sub-banks consist of the endpoint sets of its assigned auxiliary chunk intersected respectively with the true e-neighborhood of that exact h. They now encode every actual guard sign; no nominal guard assumed. Across these sub-banks all actual e-pairs are legal and all other signs are illegal, with no arbitrary pair-specific eligibility mask. Restrict W0 to actual records with all three required signs. The resulting true weak sublaw W has mass 1-o(1), with all distinct real labels and correct guards. For an exact probability normalize by the reciprocal of its mass (bounded by two late).

## All original proper projection caps

The untrimmed W0 has H unary exactly 1/M, endpoint unary <=2/N, XY face <=2/N^2, HX/HY <=1/(M ell) <=2 M^-1 N^(-1+2epsilon); all these ceilings only decrease on the sign trim. Using the original mass lower bounds of the stocks and M^s=N^(3epsilon+o(epsilon)), every proper face is bounded by D0 product m_i^(1-s) with D0 polynomial in p (increasing the fixed polynomial exponent to absorb p^A, p^c and constants). All faces here are actual projections of W on the SAME original measure. The actual age ratio E/A_endpoint tends to infinity and s E/(A_x+A_y) tends to zero, since the stock masses differ from 1/M and 1/N by at most polynomial factors in p, and log p=O(s log N).

## No full+XY AP law can have polynomial mass

For every true legal record on these SAME guard sub-banks, if its pair belongs to the assigned original auxiliary matching it is a diagonal record (at most M N such tuples). If it is foreign, its XY pair lies in the single GLOBAL Z (chunk inducedness was in D before discarding edges). Actual sign filtering and h sub-bank restrictions can only reduce the sets; Z itself is not a forbidden actual sign and is not an eligibility restriction.

Any law satisfying the full-record and XY proper-face cap with arbitrary fixed AP exponent B and polynomial multiplier p^C therefore has
    mass_diag <= M N p^C (8/(M N^2))^(1-Bs)
               <= O(1)p^C N^(-1+3B epsilon+o(1)),
    mass_foreign <= N^(2-delta) p^C (4/N^2)^(1-Bs)
                  <= O(1)p^C N^(-delta+2Bs).
Both bounds are p^(-omega(1)), because epsilon->0, delta/s->infinity, and log p=O(s log N). Hence this genuinely physical guard-signed all-face packing is superpolynomially cold even on the full owner if the specified actual stocks are given.

## Exact limitation and relevance

This is an actual-owner conditional counterexample with all guard requirements paid, as distinct from the explicitly non-full-owner fixture of R305d. It shows a concrete route to a full-optimizer-specific negative result: extract such broad comparable-age endpoints and sufficiently ancient intermediate-age history labels with the measured size relation on a genuine original owner, and if needed choose an owner whose established matching-norm sign is the dense sign. No such extraction has been proved. A full owner can in principle have all atoms of comparable ages, or distribute mass across many dyadic grades, so neither the stock width nor the intermediate separation follows just from hard maximum atoms. The target does not ask for independent artificial labels or a new prior, and none are used.

Also the conclusion is a failure of simultaneous history/all-face upgrade, not of the true ordinary fixed-two-bank gate with all legitimate sign pairs legal. The opposite sign, arbitrary H, and unrestricted full optimizer NRW remain distinct open questions. General EH is externally independently kernel-refuted.

Independent real Astra 6.2 MAX lane suggested the conditional age-stock AMS overlay but explicitly noted that arbitrary sub-bank indexing alone does not guarantee actual history signs. Coordinator supplies the above balanced-assignment and sparse-row guard proof, and checked stock-scaled AP and coldness exponents. No Lean formalization asserted.
