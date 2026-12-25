# R81 CP03 — Prescribed single-orientation density veto and two-bit forcing

Inputs R80 CP04, CP14, R78 CP04 spectral regularity, R70 CP06. Independent counter/glue lanes and root. Unlike OR-flip, these force the exact requested word under measured inequalities on the physical prescribed banks.

Let disjoint actual banks B_i have priors b_i; R_i is literal requested relation seam i→i+1, d_i=(b_i⊗b_{i+1})(R_i). Suppose all desired seam laws have exact common unaries.

## Adjacent pair veto, without product regularity
Fix pivot i, sample actual Markov path along the other h−2 desired seams from S=i+1 to T=i−1. For a∈S use profile F(a)={q in pivot : q→a requested}; for c∈T use G(c)={q in pivot : c→q NOT requested}. Add independent actual pivot q∼b_i. Correct closure iff q∈F(a)\G(c). By exact endpoint unaries,
 Pr(full desired ring)≥E[b_i(F)−b_i(G)]=d_i+d_{i−1}−1.
Hence if d_i+d_{i−1}≥1+δ, δ>0, genuine law of desired word mass≥δ; all nonempty faces generic product-r if original path conditional kernels≤r_new and b_i≤r_i. No assertion independent endpoints. If no desired ring, F⊆G on every literal desired path (including unused arcs) and every pivot satisfies d_i+d_{i−1}≤1.

If δ_i=1−d_i−d_{i−1}≥0, then absence gives exact E_{path} b_i(F△G)=δ_i. At any intermediate role z, conditional prefix/suffix independently drawn from true Markov path halves. Choose deterministic f_z by coordinate-majority of prefix profile F given z. For each q, independent Bernoulli U,V with means p,t satisfy Pr(U≠V)≥min(p,1−p). Hence E b_i(F△f_z)≤δ_i and E b_i(G△f_z)≤2δ_i. Consecutive actual supported path labels thus have E b_i(f_z△f_{z'})≤2δ_i by coupling on same true path. At equality δ_i=0 the endpoint code is conserved exactly on supported paths. Every literal forward arc extends by positive prefix/suffix, hence nondecreasing code under inclusion. No approximate statement about unused arcs.

## Arbitrary two-bit forcing under measured row/column product regularity

Use actual independent tuple of all b_i now (not native path). Define e_i=max of L1 row and L1 column deviations from d_i, under respective actual priors. For ANY proper subset E of seam bits (each may prescribe either sign), its constraints form a forest; leaf integration and bounding deviation by its unconditional L1 proves its probability differs from product of corresponding means by≤Σ_{i∈E} e_i. Iterate one leaf at a time; the remaining factors lie in [0,1], and no assumption on dependencies of surviving event.

For two distinct seams i,j (adjacent OR far), let E_rest be actual event all other desired bits. Let w be actual all-desired event; v the same word with i,j BOTH flipped. Exact indicator identity on E_rest yields
 P(w)−P(v)=P(E_rest∩R_i)+P(E_rest∩R_j)−P(E_rest).
The three events are proper forests. Therefore
 P(w)≥(d_i+d_j−1)∏_{k≠i,j} d_k−3Σ_k e_k.
For exact product-regularity, if ANY two desired densities sum>1 and others positive, the prescribed orientation occurs. Quantitative positive RHS is actual mass; full face caps inherited directly from independent b. This criterion does not require the product-of-odds condition R78 CP04, which may fail if the other seams are very rare. More generally proper seam bits are mutually independent under exact regularity, so full joint bit law equals product law plus a single signed top-order interaction, and missing w forces product mass(w)≤product mass(v) for every even-flip v. Two-bit identity avoids exponential Möbius loss.

Limits: R35 global sparse rows make many blue densities large only on comparable broad banks. Exact product regularity is NOT implied by exact common native unaries. Both actual conditions are observable; neither is derived here on arbitrary ancient fixed histories. Additional required chords must still be paid on same labels.