# R82 CP11 — Literal critical-sign repair by weighted vertex cover

Status: PROVEN conditional structural theorem; not universal cyclic consistency.

Dependencies: R82 CP08 (47aeebd4f938957b8b1d43c37a813978d09b9fba); baseline R81 2e1a38ce08b96d4f69cb07aef6d79b52793e2144. Same original physical labels. No graph edits or objective transfer.

## General critical-sign theorem

Let V_1,...,V_h be disjoint actual stocks, with subprobabilities sigma_i, each of mass at least q>0. Fix an induced sign pattern F on h roles. Suppose all required pairs except (1,2) have wrong-sign product mass at most E, measured under the unnormalized sigma_i sigma_j. If no actual transversal realizes F, and binom(h-2,2) E/q² <= 1/2, then the actual required-sign bipartite graph between V_1,V_2 has a vertex cover D with

    sigma_1(D∩V_1)+sigma_2(D∩V_2) <= 4(h-2) E/q.

Proof. Take ANY actual required-sign flow gamma between roles 1,2 with endpoint marginals bounded by sigma_1,sigma_2. Write beta=|gamma|. Independently sample the other h-2 labels from normalized sigma_i. On the finite measure gamma times these probability laws, forbidden actual configurations imply the union of failed remaining constraints covers the whole measure, of mass beta. For each cross constraint from one of 1,2 to another role the failure mass is at most E/q, by the flow marginal bound. Inside the other roles each failure mass is at most beta E/q². Thus beta <= 2(h-2)E/q + beta binom(h-2,2) E/q². Rearrange. Maximize gamma over the actual edge support, with each arc capacity greater than the total source mass. Weighted max-flow/min-cut gives a cut of capacity at most 4(h-2)E/q, no internal edge arc crossed (choose capacity >2 even in trivial parameter regime). The row and column labels in the cut are an actual vertex cover of every required-sign edge. No native arc tariff, minimum atom, grade, or age assumption is needed.

This strengthens CP08: residual desired-sign native mass is EXACTLY zero after deleting this weighted cover, for ALL original price invoices simultaneously. The graph itself is unchanged. For any family of physical conditional priors whose weighted sum is dominated by C sigma_i, weighted deletion under those priors is at most C times the covered sigma mass. A chosen pooled grade invoice is a special case, with no minimum grade mass.

## Multiple missing pairs

If missing pairs are disjoint, assume each has a genuine desired-sign flow with mass >= b and endpoint ceilings sigma_i. Independently sample these pair laws normalized (actual endpoints shared inside each pair), and singleton roles normalized. Every remaining required pair is between independent blocks. Its error probability is <= E/min(q,b)^2. If binom(h,2) E < min(q,b)^2 a union bound gives an actual transversal. Consequently absence forces at least one cold pair, yielding a weighted vertex cover of mass < b. This applies to more general disjoint blocks only when their full internal sign laws are already genuine.

## Exact parity literalization

In a certified net-flip parity partition of an even ring with near-pure nominal seams of product error E, a forward mismatch is a critical sign when the other roles follow the corresponding parity path. Apply the theorem to those actual role stocks. If the reversed sign ring is also absent, its reverse seams have net flip as well; the same argument covers the opposite mismatch direction. Delete the union of covers over the finite phase/seam list. For each fixed phase stock of lower mass q this costs O_h(E/q) in sigma mass. Every retained parity seam is then literally of its nominal bit, not merely low product error. No nonseam chord is inferred. For odd ring the reversed orientation need not have net flip, so the two-sided statement is not asserted.

## Limitation

No current theorem forces the initial near-pure cross pattern on arbitrary prescribed cyclic banks, or transforms the resulting pure seam rectangles into a contradiction of the full original R35 objective. That is the next gate, not a conclusion of this argument.
