# Two fixed pivots clean safe banks exactly

Status: PROVEN finite conditional lemma, with a rank application on the inherited-rank carrier. The simultaneous typed extraction and general EH remain OPEN. This does not close the sparse prism orientation. No Lean compilation claimed.

## 1. Pointwise gate and its exact combinatorial budget

Let the disjoint jobs i contain an actual safe bank A_i and disjoint nonempty port banks F_i^e indexed by e=1,...,l. The pivots v_e are distinct, outside the banks, anticomplete to all safe banks and complete to the port F_i^e for every i. No assumption on other pivot edges is used.

For each pair i,j, orient its table from i to j and mark some entries 'blocked'. The three blockers of port e are the entries
    (F_i^e,A_j), (A_i,F_j^e), (F_i^e,F_j^e).
They are pairwise disjoint as sets of entries across different e. Assume fewer than l entries are marked among these blockers. Fix beta, eta >=0 with beta+2 eta<1. For the unmarked blockers the maximum per-row relative positive degree, in either direction, is at most eta. For each of the intra-job safe-to-own-port pairs, each actual safe label misses at most a beta fraction of that port. The other cross entries, including A_i x A_j, are unconstrained.

If x in A_i and y in A_j form a true edge, at least one e has all three blockers unmarked. In F_i^e choose a true neighbor f of x missing y; at least (1-beta-eta)|F_i^e| choices. In F_j^e choose a true neighbor g of y missing both x and f; at least (1-beta-2eta)|F_j^e| choices for every f chosen. The induced cycle is exactly
    v_e -- f -- x -- y -- g -- v_e.
The five noncycle bits are v_ex=v_ey=fy=xg=fg=0; all five cycle bits are actual edges. Therefore, if the indicated anchored cycles are absent, all safe banks are literally pairwise anticomplete. No average-to-pointwise conversion or inverse-rank trimming is used. It even works if each pair has its own set of available ports, provided their pivots act on the SAME retained A_i, A_j and some available port is unblocked.

For l=2 a nominal table with at most ONE positive corner suffices (and each nominal negative entry needs only the indicated pointwise caps). A nominal positive safe-safe corner does not itself block any port. Conversely, TWO corners can block both two-port tests: take singleton ports, safe x-y positive, and add just F_i^1--F_j^1 and F_i^2--F_j^2 as foreign port positives. Even with perfect local data both proposed ordered cycles have a chord. This asserts absence of these two specified witness layouts, not that the whole graph is C5-free.

If all jobs lie on one actual carrier Z of size z, |A_i| >= z p^-B for one fixed B, there are at least p^g jobs with g>0 fixed, and alpha(U) >= alpha(Z)(|U|/z)^t for actual U with t=o(1), exact anticompletion yields alpha(Z) >= sum_i alpha(A_i) >= alpha(Z) p^(g-Bt), a contradiction for large p. The new missing input is simultaneous genuine two-pivot ports and the one-corner (or unblocked-port) budget on polynomially many jobs. Neither common root marginals nor nominal pairwise schedules produce this input.

## 2. Latest Dot-3 density bootstrap: quantitative checkpoint

Dot-3's 7629a538 density construction makes a true fixed-tolerance dense pocket for the sparse prism-free orientation. In its cover proof r=2^h is the number of specified donor terminals, q=1-1/r the guaranteed cross density, and optimizing the refinement proportion gives d -> q²/(2q-d). Iterating from d=0 with this fixed q gives d_j=q j/(j+1) by substitution. Even when q varies by stage and is allowed to be 1 every time, the ideal resulting lower guarantee is at most j/(j+1): the map is increasing both in d and in q on 0<=d<=q, as differentiation or cross multiplication shows. To *certify* deficit at most p^-epsilon by this recurrence from 0, even ignoring all actual rounding and width loss, needs at least p^epsilon-1 stages. With a fixed r it also needs r>=p^epsilon. This only rules out this particular fixed-depth/fixed-type certification; it is not an upper bound on the actual pocket density. Dot-3's fixed-epsilon conclusion must not be used as if it supplied a fixed-power deficit. A direct almost-exact prism closure, or a mechanism amortizing a growing-depth, growing-type experiment in the same actual pocket, is still needed.

## 3. Checks

The chord proof was checked against all 512 binary actual 3-by-3 tables on two singleton jobs with exact pivots and complete intra-job bits. Among the 256 with a positive safe-safe bit, all 9 having at most one other corner pass the anchored test, and precisely 9 of those with exactly two other corners block both specified layouts. The recurrence closed form was additionally checked numerically for r=2,...,99 and j=1,...,99, with maximum floating-point difference less than 3e-15. The proofs above are independent of these finite checks.

Cross-branch checkpoints used: Dot-2 07864631 (typed rich pairs, not simultaneous ports); Dot-3 7629a538 (balanced witnesses and dense pockets, §4); Astra 19b014a1 (joint switch, not common fixed-port extraction).
