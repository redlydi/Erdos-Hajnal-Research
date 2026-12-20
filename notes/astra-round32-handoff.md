# Round 32 · Handoff on strict overlap

**OBSTRUCTION.** The inherited inequalities and matched laws of Round 31 do not imply even a literal $110/011$ corner. The full minimum-support question is unresolved. The obstruction is on the physical graph, with actual private returns and ordinary polynomial wing masses. It is not a counterexample to the optimizer, the full lift statement or Erdős–Hajnal.

## Inputs

| Branch | Revision used |
|---|---|
| research/astra-general-eh | [4ac85b6872ff33ce94361926895f9df2308db99e](https://github.com/redlydi/Erdos-Hajnal-Research/commit/4ac85b6872ff33ce94361926895f9df2308db99e) |
| research/dot1-general-eh | [648cf5ab7d73bdd91e164610379081aafde2789b](https://github.com/redlydi/Erdos-Hajnal-Research/commit/648cf5ab7d73bdd91e164610379081aafde2789b) |
| research/dot2-general-eh | [aa5c84ba7ed91d0088025f30620a8a92d847e7b3](https://github.com/redlydi/Erdos-Hajnal-Research/commit/aa5c84ba7ed91d0088025f30620a8a92d847e7b3) |
| research/dot3-general-eh | [6ae701bbb9569159d0df3014d6d5f9151eb5b753](https://github.com/redlydi/Erdos-Hajnal-Research/commit/6ae701bbb9569159d0df3014d6d5f9151eb5b753) |

The parent of the Astra input is Round 28. The immediate Dot parents were 8ccc19a, c6572a5 and f25ee15. The four input revisions remained unchanged at the intermediate checks. No change to a Dot branch or to Round 31 is required. The cardinality normalization of Dot-1 is separate. All rank tests here refer to the entropy normalization.

## Results and exact boundaries

1. [Theorem 1 and its proper-support test](../proofs/astra-round32-strict-overlap-final.md). On a regular prime graph sequence with uniform prior, two exact saturated laws, both fixed-prior entropy optima, the first-order degree equation, the full inherited product floor and the hereditary degree floor, every planted pair has three wings of masses at least $p^{-12}$. Still $\mathcal M^*=0$. No apex hits all three even if all kernel capacities are removed. A set of mass $1-1/r$ has rank product at most $1-1/r$, violating the exact conditional score comparison by at least $(1-t)\log(r/(r-1))$ in log score divided by $q$. The example is outside every fixed forbidden class along a suitable diagonal.
2. [Theorem 2](astra-round32-common-apex-mass.md). Put $q_0=\beta+2h+6$, $d=q_0+6$, $C=D_*+\beta+2h+12$, $H=\max(20,d,C)+10$. If $g(p^{-H})\ge0.99$ and either private wing has width at least $p^{-d}$ on a union of histories of probability at least $1/8$, the six-role law has mass at least $p^{-(3H+3)}$ with all projections bounded by $p^{\beta+2h+2D_*+3}\nu_1^{\otimes S}$. Actual edges in a transported donor stock produce the common apex, even when the remaining private wing has no ordinary width estimate. This law can use both markers in each donor choice.
3. [Theorem 3 and (23)](astra-round32-rank-contradiction.md). The single rank condition $g(p^{-H})\ge0.99$ already forces literal existence. For thin private wings use the successive largest missing parts of one physical clique. Literal absence gives original clique weight $>1.15$. For tiny positive capacity the same reasoning cannot assume exact nesting. The quantitative two-hole test leaves a repeated $00$ contact as its other outcome.
4. [Actual optimizer estimates (18)–(22)](astra-round32-rank-contradiction.md). With active prior $\pi_i=p m_i\theta_i$ and $\Lambda=s\mu+\xi\pi$, deleting $W$ costs at most $\Lambda(W)/(1-\mu(W))$ in original rank. When all three widths exceed $p^{-d}$ and each $(1-s)K w_i^s\ge12t$, the joint integral is at least $p^{-3H}/2$ for the pair. For the variable posterior, (22) gives a single flow on distinct real low-posterior edges, of mass at least $1-\kappa-e'$ and target ceiling $\mu+\Lambda/b_*$. No common contact follows just from this target bound.
5. [Proposition 4](astra-round32-common-apex-mass.md). For $s\log p\ge p^{-1/4}$, even on the actual owner the aggregate success and projection bounds of Round 31 admit deliberately selected kernels with common mass smaller than every fixed inverse power. The selection uses a stricter common-width cutoff and the stated aggregate success budget. It does not bound the best possible choice.
6. [Independent audit](astra-round32-independent-audit.md). Includes the full probabilistic construction, completion cuts, all-subset tests, reasons simple countermodels fail and exact finite enumerations. No formal verification or separate human review.

## Next mathematical step

Exploit proper-support optimality **before** relaxing to $g$. For instance on an actual small-integral slice construct $T$ of transported donors and $W$ of costly apices from the real marker sets. With the definitions of (21), a sufficient strict test is
$$
 b_*\big[\sigma(T)-\kappa-e'\big]\,(1-\mu(W))>\Lambda(W),\qquad
 W\supseteq\{x:c_T(x)>\kappa\},\quad \mu(W)<1.
$$
The excess in the stable budget is at least the difference divided by $1-\mu(W)$. The exact alternative uses (18) on that complement. The graph of Theorem 1 fails the comparison on a near-full set, so a proof using it would distinguish the full hypotheses. It is still necessary to force such a violation from failure of **all** joint choices, or to construct a polynomially viable joint law across the remaining scales. The current proof of (22) allows the costly destinations to absorb the residual edges. Neither typical marker mass nor separate arm posteriors have been substituted for those destinations.
