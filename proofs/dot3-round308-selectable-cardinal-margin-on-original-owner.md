# R308 — selectable inverse-cardinal score margin on the ORIGINAL R35 owner

**PROVEN.** Positive least-support R35 owners need not be selected infinitesimally close to their positivity thresholds: varying the original entropy coefficient s within a short interval (with xi fixed) permits selection of a genuine full original owner with eta>=1/[n(log n)^2], where n is ITS OWN actual cardinality. No LOGCARD objective, changed reference measure, or merely local optimum is used. This is a selectable owner theorem, not a bound for an arbitrary already fixed s/owner. It does NOT by itself imply the R307 required p^{-A/s} margin.

## 1. Set-up

Fix H for which a sequence of H-free counterexamples is established (e.g. C7 via the externally independently kernel-verified result). For each small S>0 put xi=sqrt(S) and choose a finite H-free host G_* whose ORIGINAL LOG at entropy coefficient s=S and this xi is positive for some feasible prices and prior. Such a host exists by the external nonEH theorem: for a sufficiently large graph with log(alpha omega)<S log |G_*|, use uniform prior and constant rank-normalized prices, and note the radius term is nonnegative. It remains positive as s increases at fixed xi, since entropy is nonnegative. One may equally use any finite family of actual induced subsets of this host (all its proper supports must remain eligible).

For each s in I=[S,2S], let n(s) be the minimum cardinality of a nonempty actual induced support of G_* that has positive original LOG for some feasible prices and prior. For each n and s let F_n(s) be the maximum original LOG over actual induced supports of that cardinality and all feasible prices and priors there. These maxima exist by the ordinary compact upper-semicontinuous extension, with zero priors allowed and positive-prior zero price scoring minus infinity (radius positive on finite nonempty support). Positive minimal-order owners have all atoms positive: deleting zero-prior labels retains entropy and price expectation, keeps price feasibility, and cannot increase the actual radius, contradicting minimum order. Their prices optimize both true log-rank budgets and normalize to one. Each proper induced support has score <=0 for ALL priors and feasible prices by definition of n(s); the actual owner is globally optimal over its own prior and prices. These are precisely the original R35 assumptions, with no modification of objective.

Entropy is nonnegative, so positivity persists as s increases. Consequently n(s) is nonincreasing, and each set I_n={s in I:n(s)=n} is an interval, possibly empty, a singleton, or with missing endpoints.

## 2. A uniform positive entropy slope for every true owner in the interval

For completeness the standard minimum-positive-support atom estimate (also Dot-1 R153) is as follows. For an original full positive owner with t=s+xi<1, any actual proper partition into parts T_j of masses w_j satisfies
    eta + sum_j w_j log(1/P(T_j)) <= t H((w_j)),
where P=alpha_u omega_v is the ORIGINAL weighted rank product. This follows by applying each proper comparison to original conditional m_T and the old u,v normalized by the actual local ranks, using y_T<=y/w_j, averaging the true inequalities.

Fix vertex x with original atom a, e=1-a>0. In sparse orientation partition into singleton x, real open sparse neighbors and remaining nonneighbors; omit empty parts. The original saturated witness laws imply m_x<=u_x,v_x. Hence P on the neighbor part <=1-v_x<=e (clique bound), and P on the nonneighbor part <=1-u_x<=e (stable bound). Thus
    eta+e log(1/e) <= t H(a,m(N(x)),m(V outside N[x]))
                  <= t e[log(1/e)+1+log 2].
The second bound uses -a log a<=e and the entropy of splitting e in two parts <=e log 2. Therefore e>=exp[-t(1+log 2)/(1-t)] and
    M_max<=1-exp[-t(1+log 2)/(1-t)] = O(t).
The singleton graph cannot have positive original score, so no e=0 exception. For all small S and all s in I, t<=2S+sqrt(S), so every positive minimal owner has H(m)>=log(1/M_max)>=log 2 uniformly.

If a<b both lie in the same plateau I_n, take the genuine optimal n-vertex owner and original feasible weights at a. Its score when used as a trial at b (same xi and same actual graph/prior/prices) is exactly F_n(a)+(b-a)H(m_a). Therefore
    F_n(b)>=F_n(a)+(b-a)log 2 > (b-a)log 2.                 (308.1)
This is a statement about selection of s, not transplanting that old prior into the final chosen optimizer.

## 3. Uniform cardinal lower bound and parameter measure

By the ordinary fixed-H Rödl argument used in Dot-1 R153, p->infinity along genuine original minimum-positive owners for any choice s in I as S->0 (s/xi->0; M_max->0 just shown). The original matched-law stable estimate u_i<=2/p and exact Euler singleton floor then give the hard M_max^s<=p^(-1+o(1)), uniformly along these choices. R307e's classical weak-EH age cutoff applied to the original m gives
    n(s) >= (1-o(1)) exp(gamma_H/s^2)
          >= (1/2) exp(gamma_H/(4 S^2)) =: n0(S)
late. Equivalently, if this uniform inequality failed along some S sequence and choices s in I, that subsequence would still satisfy the same hard-owner arguments and contradict the R307e cutoff. No lower bound on p's rate is assumed.

For a fixed plateau I_n define its "small-margin" set of parameters by
    0<F_n(s)<f(n),      f(n)=1/[n(log n)^2].
If s is in this set then (308.1), applied to every earlier parameter a in I_n and taking a down to the plateau infimum, implies
    s-inf I_n <= f(n)/log 2.
Consequently the Lebesgue length of the small-margin portion of that plateau is at most f(n)/log 2. The total length in I of all small-margin parameters is at most
    (1/log 2) sum_{n>=ceil(n0(S))} 1/[n(log n)^2]
       <= O(1/log n0(S)) = O_H(S^2).
We deliberately sum to infinity rather than to the external host's possibly astronomical cardinality. Since |I|=S, for every sufficiently small S there exist parameters s in I with

    eta=F_{n(s)}(s) >= 1/[n(s)(log n(s))^2].                  (308.2)

Indeed such parameters occupy all except O_H(S^2) length of I. At the selected s take an ACTUAL maximizing support of the minimum cardinality n and its actual full original optimizer. It has every original R35 hypothesis and the displayed margin; no comparison uses a different owner. This proves selectability.

## 4. Consequences for its actual age distribution; remaining ratio

On this selected owner, apply the exact deletion lower atom bound (R307):
    m_i >= eta/(eta+s+xi p).
Since eta,s,xi<=1 late, (308.2) yields
    m_i >= 1/[3 p n(log n)^2],
    max age <= log n+log p+2 log log n+log 3.                (308.3)

The pointwise age-entropy invoice R307b can sharpen constants but is not needed here. In particular for any fixed d>0, at most n^(1-d) labels can have m_i>n^(-1+d), by total original mass one. The remaining >=n-n^(1-d) genuine labels have ages >=(1-d)log n, and by (308.3) their total original mass is at least
    (1-n^-d)/[3 p(log n)^2].
This is a real old-stock lower bound in cardinal ages, not an assertion that all atoms are near that age.

For the known external C7 sequence, one may take S=14/a and n_*<=exp(O(a^93)) from the explicit construction. Then log n<=O(S^-93). If the selected owner is also in the hard subregime 1/S<=p^{O(1)} (e.g. s log p->infinity), (log n)^2 is polynomial in p, so these ancient labels carry polynomial ordinary original mass. This last assertion is conditional on the indicated relation, not assumed in general.

Most importantly (308.2) supplies the R307 age-gate margin eta>=p^(-A/s) IF the selected owner satisfies log n<=A0 log p/s for a fixed A0: use any A>A0 for late scales, since 2 log log n is negligible relative to log p/s. Then all-age all-face historical width follows under the already certified sign's matching norm and supplied proper-face law. The unresolved cardinal-to-radius relation
    s log n / log p bounded
has not been proved on the selected owner. If this ratio diverges, inverse-cardinal margin may be much smaller than the required inverse-p margin. Nor does selecting s in this fashion give the opposite sign's structural matching norm. No unconditional full NRW claim follows.

The coordinator derived the plateau-length selection and exact margin. The retained independent Astra 6.2 MAX lane was tasked with checking the selection and cardinal-to-radius obstruction. General EH remains independently kernel-refuted; this is a valid standalone original-normalizer selection theorem, not a positive EH proof.
