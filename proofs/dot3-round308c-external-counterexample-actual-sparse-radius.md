# R308c — explicit sparse radius on the external dense rotation-free counterexamples

**PROVEN.** A direct consequence of the actual external construction and its same random sample: the C7-free/rotation-free EH counterexample can be chosen with complement maximum degree <=4 n m^{-7}+1 in the main construction's notation. This gives a positive uniform LOG test with p approximately m^{Theta(1)} and n=m^a on that actual graph. It does NOT prove that a subsequently selected true minimum-positive-support owner has comparable p.

## 1. Count all possible nonneighbors in the original construction

Use the pinned independently kernel-verified external source
https://github.com/dct-cell/graph-theory-results/tree/65b6eaaa0b8390f812e088d0981eef338c08f052/erdos-hajnal/lean/ErdosHajnal .
In its main construction put m=2^(40 a^92), d=200 a^8 and n=m^a. The actual ambient word stock V has size P>=m^(d-1) (Proposition 3.3) and graph G1 induced on it. From the exact definition of Special in Construction.lean, any two distinct nonadjacent labels must agree on at least 9 of their d coordinates. For any fixed word x the total number of words with at least 9 such agreements is at most
    binom(d,9) m^(d-9)
by union bound over the chosen coordinate subset (overcount allowed). Thus every actual ambient nonneighbor fraction is at most binom(d,9) m^-8 <=m^-7 for large a.

## 2. Simultaneously retain the external clique bound and the small maximum complement degree

Choose an ordered uniform n-sample of distinct ambient labels, equivalently a uniform n-subset. Given a fixed sampled position and its label x, the other positions are sampled without replacement. Conditional on x, for any k chosen positions, probability they are all actual nonneighbors of x is at most (2m^-7)^k late because P-1>=P/2. For k=ceil(8n m^-7), a union bound and binomial estimate give

    Pr(sampled x has >=k nonneighbors in sample)
      <= binom(n-1,k)(2m^-7)^k
      <= (e_math/4)^k.

A further union bound over n positions gives probability <=n(e_math/4)^k=o(1), since a tends to infinity and k>=8m^(a-7). Thus the sample has max complement degree <=8n m^-7+1 with probability tending to one. The sharper factor 4 follows directly using the ambient fraction bound with 1+o(1) rather than factor 2; but the proven factor 8 already suffices and we use it below.

The original external clique count, as explicitly proved in Cliques.lean (exists_subset_clique_lt), uses h=m^12, k'=3h and u=m^(d-2a). Its ambient count is at most P^h u^(2h). Consequently the EXPECTED number of k'-cliques in this same uniform n-sample is at most
    P^h u^(2h) (n/P)^(3h)
      = (u^2 n^3/P^2)^h <=m^((2-a)h)=o(1).
Markov and the degree union bound imply existence of ONE sample with both no such clique and the above complement maximum degree. Its independence <m and absence of rotation (hence no induced C7) are inherited from the real ambient G1 exactly as in the pinned external theorem. We have not modified any actual edges, nor assumed independence between the two sample success events.

## 3. The actual uniform original radius and positive LOG baseline

For the resulting graph G on n=m^a labels, use the actual sparse orientation co-G (since its maximum degree fraction tends to zero while G has nearly complete rows). The uniform original probability has largest atom 1/n and actual radius y=max{1/n, Delta(co-G)/n}. Thus its true p=1/y satisfies
    p >= m^7/9
for large a. Also alpha(co-G)=omega(G)<3m^12, so a maximal independent set of co-G dominates the sparse graph and n <= alpha(co-G)(Delta(co-G)+1). It follows p<=O(m^12). (For large a, Delta>=1; use Delta+1<=2 Delta, yielding p<6m^12.)

Take actual old feasible constant prices u=1/alpha(co-G), v=1/omega(co-G). Both ranks are exactly one, u v>=1/(3m^13). At s=14/a and xi=a^-1/2, the uniform test satisfies
    LOG >= s log n-log(3m^13) >= log m-log3 >0,
    K m_i^s <=m^-14<1/(3m^13) <=u v,
    M_atom^s=m^-14 <=p^(-1-o(1)) (indeed a stronger fixed exponent).
The original parameter p here is actually measured in the sampled graph, and
    log n=a log m=Theta(log p/s).

This supplies an explicit uniform age-comparable positive test graph, with actual p at the exponent scale relevant to R307/R308. It does NOT certify old log-price stationarity at that uniform prior or full proper-support comparisons.

## 4. Why it does not close the selected-owner theorem

Using this host in the R308 parameter selection retains its explicit cardinality upper bound and gives true original full least-support owners with the selectable margin of R308b. But their actual optimized priors may be nonuniform and their actual induced supports may be much smaller than the host; their maximum sparse row *mass relative to that new prior* need not obey the host uniform max row fraction. No justified comparison of their actual p to the host's p has been proved. Therefore log n_owner=O(log p_owner/s) and the original full-optimizer all-face gate do not follow from the positive uniform baseline. This note records an explicit controlled family for further original-owner selection, not a transfer of an optimizer.

The primary external Lean files identify the exact Special condition, ambient size and clique-count probability; the coordinating proof adds elementary simultaneous sampling and verifies the true radius/score inequalities. The external general refutation was independently kernel-verified in R301. The new uniform degree refinement is a mathematical consequence, not a newly run Lean theorem.
