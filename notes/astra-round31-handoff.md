# Round 31 · Strict overlap handoff

**PARTIAL.** The $110/011$ case is open on the full optimizer. No extrapolation to other overlapping profiles or general Erdős–Hajnal.

## Pinned inputs

| Read-only comparison or parent | Starting revision |
|---|---|
| Dot-1 | [648cf5ab7d73bdd91e164610379081aafde2789b](https://github.com/redlydi/Erdos-Hajnal-Research/commit/648cf5ab7d73bdd91e164610379081aafde2789b) |
| Dot-2 | [aa5c84ba7ed91d0088025f30620a8a92d847e7b3](https://github.com/redlydi/Erdos-Hajnal-Research/commit/aa5c84ba7ed91d0088025f30620a8a92d847e7b3) |
| Dot-3 | [6ae701bbb9569159d0df3014d6d5f9151eb5b753](https://github.com/redlydi/Erdos-Hajnal-Research/commit/6ae701bbb9569159d0df3014d6d5f9151eb5b753) |
| Astra parent | [260b6c2f8ce428ba51cccb479883b4bc57238ab5](https://github.com/redlydi/Erdos-Hajnal-Research/commit/260b6c2f8ce428ba51cccb479883b4bc57238ab5) |

All four agreed with the supplied checkpoints at initial synchronization. The Dot-3 handoff in this snapshot is titled Round 29, with filenames using Round 47. The independent alternative below is limited to material that could be verified.

## Results to use

Read [the proof](../proofs/astra-round31-strict-overlap-closure.md) with [the rank and coupling audit](astra-round31-joint-rank-audit.md). All statements are on the original entropy owner and require the precise domain and domination conditions in the proof.

1. For a small three-wing integral on the planted support, (4) fixes **one** retained marker and a polynomially dominated prior on the other. Each retained marker pair has a set of actual apices of mass at least $b_0/8=p^{-o(1)}$ with a strong common wing and a small first private wing.
2. Formula (6) charges a collective private union of mass at least $B(w)-\Delta_b$ with one true stable packet. The error is $\alpha(E)b_2\varepsilon/(mK^2)$ even for unboundedly many guards. With $\varepsilon\le mK^2/4$ and $\alpha(E)\ge1-b_2/2$ the old budget is exceeded by at least $b_2/4$. The common-source condition has been proved for collections containing any fixed number of sampled apices on a quantified event. Their rank can still be tiny.
3. Equations (7)–(9) allow the witnessing marks to change. Large posterior averaged over all apices is forced in each column. A genuine residual flow can still travel on edges with low posterior. The rank test uses the actual conflict weights of a single source witness.
4. Theorem 4 packs $a-z-x$ with $z$ private and $x$ missing both guards, preserving the prescribed first prior up to any fixed polynomial deficit. The $z$ and $x$ marginal caps are $1/h_0$ and $1/f_0$, respectively, both $p^{o(1)}$. The proof pays all saturated projection constraints on one stable prefix. Formula (13) gives the resulting lower bound for signed escape from any near-full proposed source.
5. Conditional independence given the planted donor **before** the opposite-sign filters is used to assemble one viable eight-label law. Formula (12) maximizes the common-apex mass for the fixed arm kernels. An inverse-power lower bound implies a six-role sublaw with every projection controlled, including the projections which drop both markers.
6. In literal absence [the two-block argument](astra-round31-dot3-alternative-route.md) supplies a verified complete pair with one bank of width at least $1/(12H_0)$ and the other usable at an atom cutoff. Equations (A) and (B) give the old clique budget. The general lower bounds on the two ranks need not add to more than one.

## Next minimal step

For a fixed $b$ from (4), let $L_x$ be its actual failure set on the opposite bank, and let $\gamma$ be a lawful private transport (5). To complete the rank route it suffices to find a donor subset of mass $r\ge p^{-i}$ and **one** stable set $I$ with
$$
u(I)\ge1-b_T/4,\qquad
\sum_{x\in I}u_x d_T(x)+\delta/(r mK^2\theta)\le1/2.
$$
Here $d_T$ counts actual residual conflicts in (8). This would give gain at least $b_T/4=p^{-o(1)}$. The proof currently permits (9) on those conflicts. For literal absence, every actual edge to a private donor has zero posterior on its forbidden markers, so the first inequality in (7) alone cannot control this cost. The marker-dependent support, including the common-positive condition, must be used.

Alternatively choose admissible kernels giving $\mathcal M\ge p^{-J}$ in (12), or prove MC2 directly in a single law. With polynomial marker and common-stock widths this suffices for ordered viability. For flat mass after all pins the stronger ordinary-mass requirement should be checked separately. No proof of these final lower bounds is available here.

The countermodel, exact finite checks, dependence of the constants and dual programs are recorded in the audit. No branch integration, formalization or publication is part of this round.
