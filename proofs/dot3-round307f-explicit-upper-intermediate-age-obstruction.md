# R307f — explicit full-owner conditional obstruction in the measured upper intermediate regime

**PROVEN.** R307c required an AMS-compatible size/exponent hypothesis. Here the exact finite AMS bounds remove that qualification in an explicit measured regime. Combined with R307e this gives a genuine all-face obstruction on the SAME full original owner if an AP-paid history law has positive-polynomial mass in this regime. It does NOT prove that full R35 admits such ages.

## 1. Measured age regime

Retain a fixed-H-free genuine original hard R35 owner. The old rank and atom conditions hold, and a true supplied fixed-length weak history law has proper unary AP caps as in R307e. Suppose there is polynomial mass on records with endpoint maximum age A_max and total history age E_total satisfying, uniformly on the selected subfamily along a sequence,

    zeta_total=s E_total/A_max ->0,
    zeta_total log(1/s) -> infinity.                        (307f.1)

This implies a strictly intermediate age separation E_total/A_max->infinity. By R307e retain a positive-polynomial subfamily on which ALL roles belong to real count-rich age bands of width 1/s. Choose a real record from it; choose the older of its two endpoint bands (lower age A) and the oldest of its finitely many historical-label bands (lower age E). Their ages change by only relative O_H(s) within each band. Since history length is fixed, E>=E_total/j-O(1/s). Hence
    zeta=sE/A ->0,     zeta log(1/s)->infinity,
and A>=gamma/s^2 for fixed gamma>0. The two actual bands are disjoint late. Their cardinalities N_e,N_h satisfy log N_e=A(1+O_H(s)), log N_h=E(1+O_H(s)) by R307e. All actual atom ages in each selected band have the same relative O_H(s) control.

## 2. Finite AMS arithmetic (no uniform asymptotic error assumption)

Use the EXPLICIT finite construction in Alon–Moitra–Sudakov, §2.1, Claim 2.1 and Lemmas 2.2, 2.4, 2.5, https://people.math.ethz.ch/~sudakovb/induced-matchings.pdf#page=4 . Namely for integer alphabet C and even dimension d>=2C, the graph on Q=C^d grid vertices has missing edges at most
    Q^2 exp[-d/(2 C^4)],
and admits a cover, made edge-disjoint by dropping duplicates, by at most
    2 Q (10.5)^(2d)
induced matchings. The first is the finite Hoeffding estimate, the second is the Q induced-subgraph cover, max degree (10.5)^d and greedy 2 degree^2 induced matching coloring. These are explicit finite bounds in the paper, not the o(1) notation of its asymptotic theorem.

Choose even integer C approximately exp(100/zeta) (round upward by at most two). Then C=s^{-o(1)} because 1/zeta=o(log(1/s)). Take the largest even d for which Q=C^d<=N_e. Since log N_e≈A>=gamma/s^2 and log C=o(log(1/s)), d>>2C, so the finite construction applies. Q is even; split into equal two shores of N=Q/2 actual endpoint-stock labels, balanced as needed below. The cardinal loss satisfies N_e/Q<C^2, so log(N_e/N)=O(log C)=o(s A), since sA>=gamma/s. Therefore log N=A(1+O_H(s)) still holds.

Restrict the auxiliary graph's edges to the balanced shores. The number of missing cross pairs is at most O(N^(2-delta)), where
    delta=1/(2 C^4 log C) = s^{o(1)} >> s.
The restricted matchings remain induced, and there are at most O(N^(1+zeta/10)) since 2 log(10.5)/log C < zeta/10 late. Split these matchings into fixed-size chunks of length ell=floor(N^(1-zeta/2)), discard their remainders. The number of removed pairs is O(N^(2-2zeta/5)), while t<=N^2/ell=O(N^(1+zeta/2)) retained chunks. The ORIGINAL missing mask Z is still the auxiliary graph's actual missing pairs before discarding remainders. Every retained chunk is induced relative to that ORIGINAL auxiliary graph.

## 3. Actual sign supply and physical guarded histories

Fix a specified actual sign e (e.g. actual edges of a C7-free original graph if invoking R303b matching norm). By the old singleton floor every endpoint label's individual u,v >=K exp(-s A-1). Thus on the chosen Q actual endpoint labels both homogeneous numbers are at most K^-1 exp(sA+1). The actual sign-e graph consequently has at least N^(2-O_H(s)) e-edges by Turan, and a balanced actual split retains constant fraction of them. Choose such a split first and map the auxiliary balanced grid shores onto these SAME actual labels (any bijection). Hard atom lower age gives log p=O(s log N), so old K does not impair the exponent bound.

Since delta/s->infinity and zeta/s=E/A->infinity, the actual e-edge count lost to the auxiliary missing pairs plus the discarded remainder pairs is o(N^(2-O_H(s))). Keep only the true e-pairs in the retained auxiliary chunks. Their union D_e' has >=N^(2-O_H(s)) pairs. The auxiliary chunk rectangles continue to have all FOREIGN pairs in Z, even though some auxiliary diagonals were not actual legal sign-e pairs.

The actual historical stock has log N_h=E(1+O_H(s)) >> log N. Choose R=floor(N_h/t) distinct real history labels per retained chunk, M=tR=(1-o(1))N_h. They are from the same original prior and disjoint from endpoint labels. Choose a true sign-e pair uniformly in D_e' and one of its R original history labels. This probability W0 on actual records has correct x-y sign. Split records by the four actual h-to-endpoint sign words and keep a globally most frequent one (mass >=1/4); normalize by at most four. Each retained history's precisely fixed sub-banks consist of its actual chunk endpoints intersected with the required graph neighborhood or nonneighborhood of that exact h on each shore. All legal records in those banks must have the chosen two guard signs and actual e on x-y. No pair-specific artificial mask introduced. The choice of guard word is existential, not a proof for a separately predetermined word.

## 4. Paid proper faces versus impossible complete all-face recovery

Exactly as R307c, W0 has XY <=N^(-2+O_H(s)), each HX/HY <=M^-1 N^(-1+zeta/2+O_H(s)), H <=M^-1 N^(zeta/2+O_H(s)), and endpoint unaries <=N^(-1+O_H(s)). Since log M=E(1+O_H(s)) and sE/A=zeta, the original history AP atom-power factors pay the N^(zeta/2) term with a fixed exponent; all endpoint factors pay the O_H(s) term. More explicitly real endpoint atom ages are log N(1+O_H(s)) and history ages log M(1+O_H(s)); their true masses are at least N^(-1-O_H(s)), M^(-1-O_H(s)), and at most N^(-1+O_H(s)), M^(-1+O_H(s)). Thus fixed sufficiently large B and fixed polynomial multiplier dominate ALL proper face caps after the guard trim. No alteration of original m or prices.

For any proposed legal full law on these exact chosen historical banks, split actual records into their auxiliary diagonal pairs (at most MN) and foreign pairs projecting to the single global Z (at most O(N^(2-delta)) values). For any fixed AP exponent B',C', its full-record and XY proper-face ceilings imply respectively
    mass_diag <=p^C' M N · (max m_history (max m_endpoint)^2)^(1-B's)
              <= p^C' N^(-1+O_H,B'(zeta+s)),
    mass_foreign <=p^C' O(N^(2-delta)) · (max m_endpoint)^ {2(1-B's)}
                  <=p^C' O(N^(-delta+O_H,B'(s))).
Both are p^(-omega(1)), since zeta->0, delta/s->infinity, and log p=O(s log N). This is an actual all-face obstruction for these new true guarded histories on the SAME original owner, if (307f.1) is present. If the owner also has the certified matching norm for sign e (C6/C7-free actual edge or complement-dual), the obstruction survives that norm globally. It does not depend on the unknown full optimizer behavior of a toy AMS graph.

## 5. Exact implication and limitations

A universal all-face NRW upgrade across arbitrary genuine weak histories and guard words on a true original owner with a certified sign would therefore FORCE exclusion of positive-polynomial AP-paid mass in the measured upper intermediate regime (307f.1). R307e proves rich actual bands from such mass; the present finite bounds supply the auxiliary arithmetic and all literal signs, eliminating those earlier gaps. No actual full original theorem excluding OR forcing this measured age range has been found. The slower intermediate regime with sE_total/A_max so small that its product with log(1/s) does not diverge remains beyond this AMS scale, and all ages can conceivably be comparable. Neither the old positivity gap nor Euler and proper comparisons provided the needed age concentration. This is a conditional existence counterexample on that same owner, not a proof that the original supplied W itself is cold, and not a refutation of ordinary all-legal-pairs 2-bank width without histories.

Independent real Astra 6.2 MAX lane supplied the explicit finite AMS parameter choice and measured regime. Coordinator checked the published finite covering/degree/Hoeffding estimates, grid size, count-rich physical bands, sign supply, guard selection, actual AP exponents with band spread, and exact conditional scope. No Lean formalization asserted; general affirmative EH remains externally kernel-refuted.
