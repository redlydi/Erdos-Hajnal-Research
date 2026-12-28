# R306b — arbitrary sparse pair masks can carry broad old weak laws even on a true hard owner

**PROVEN.** This rules out a particular stronger repair of the R306 shared-mask criterion: one cannot demand that every actual sign-subset mask carrying polynomial original unary mass must itself admit polynomial raw AP capacity. It already fails on every sufficiently diffuse hard owner, even one satisfying ALL original R35 conditions. This is not a counterexample to the original fixed-two-bank gate, where rerouting is permitted on every actual pair of the required sign. Nor does it give a shared mask that necessarily kills all conditional residual flows.

## 1. Pure finite lemma

Let G be any finite simple graph on V with a positive probability m and maximum atom M<1/12. The graph and measure are entirely arbitrary. There exist disjoint actual banks X,Y, a sign e (edge or nonedge), and an actual matching of sign e between X,Y (endpoints distinct, foreign pairs unrestricted), with
    T=sum_{matched (x,y)} min(m_x,m_y) >=1/36.

**Proof.** Partition the original vertices by ordinary dyadic atom size: for j>=0 put G_j={i:2^(-j-1)M<m_i<=2^(-j)M}. Ignore empty grades. Draw a grade with probability m(G_j), then two independent labels conditioned within that SAME grade. The true two-coordinate law has exactly original marginal m in each coordinate. Its equality probability is
    sum_j sum_{i in G_j} m_i^2/m(G_j)
       <=sum_j 2^(-j)M =2M.
Therefore at least one sign of distinct ordered pairs has mass >=(1-2M)/2>=1/3. Fix this sign. Randomly assign each actual vertex independently to X or Y with probability 1/2; the expected mass of those distinct sign-e ordered pairs with first in X and second in Y is at least 1/12. Choose an actual partition realizing that mass and retain this actual submeasure W' (unaries <=m).

Separately on each grade take any maximal ACTUAL matching of legal sign-e pairs between X and Y in that grade. The union over grades is a matching, since grades are disjoint. Every pair of W' touches some matched endpoint, by maximality on its own grade. Its mass is therefore <=sum of original m over all matched endpoints, by its true unary ceilings. This last sum is at least 1/12. Every matched pair lies in a single factor-two ordinary atom grade, so min(m_x,m_y)>= (m_x+m_y)/3. Sum to obtain T>=1/36. No independence of graph signs assumed.

## 2. A physical mask with weak probability but superpolynomially cold AP area

Define M_mask to be just those actual matched pairs of the selected sign, as a subset OF all true legal sign-e pairs on the chosen banks. The true law
    W_mask(x,y)=min(m_x,m_y)/T
on M_mask, zero otherwise, is a probability with BOTH original unaries <=36m. In particular it satisfies every fixed positive atom-power exponent B unary upper bound with a constant multiplier.

For ANY fixed B>=0, late with 1-2Bs>0, its raw pair AP area satisfies
    sum_{M_mask} (m_xm_y)^(1-Bs)
      <= M^(1-2Bs) sum_{M_mask} sqrt(m_xm_y)
      <= M^(1-2Bs).

The last step is Cauchy–Schwarz and true matching injectivity, so the two endpoint masses are not double counted. If m is the **original** prior of a genuine hard R35 owner, M<=p^{-(1-o(1))/s}, s->0, then this AP area is p^{-omega(1)}, even after multiplying by p^C for ANY fixed C.

This lemma applies without changing that owner, original rank prices, original measure or any proper-support comparison; such genuine owners exist from the fixed-C7 external kernel-verified counterexamples by the standard positive minimum-support R35 construction (Dot-1 R153). Therefore a requirement that every arbitrary subset of sign-e pairs under the original full optimization upgrade a weak W_mask to raw AP **within that mask** is FALSE. At least one sign is guaranteed; no claim that a specified sign always works without extra sign-supply hypothesis.

## 3. Exact consequence for shared-mask repair

The projected weak vertex-cover bill of M_mask is exactly one when its costs are the two marginals of W_mask: every vertex cover covers all its probability mass, while selecting the entire first shore costs one. Thus an arbitrary mask with superpolynomially small AP area can have maximal original unary cover bill even on a genuine hard original owner. This is an actual pair mask, not a fictional graph relation.

This explains why the R306 criterion cannot be closed by a general implication "cheap AP mask -> cheap original unary cover" from full optimization alone, even restricted to masks contained in one true sign. The cheap mask obtained from a failed all-face history packing must use stronger information: it also kills the original conditional residual legal flow after rerouting. The mask in §2 has NOT been shown to have that destructive history property; no such history law is supplied. In particular we have not proved full-optimizer all-face failure, nor a counterexample to the original universal 2-bank gate (the other legal sign-e crosspairs are outside this arbitrary mask and still available for rerouting). This precise distinction prevents an improper inference from cheap shared mask to actual width failure.

## 4. Audit

The construction is elementary and does not require the AMS graph. The coordinator checked the exact original unaries of same-grade sampling, geometric collision sum, random coloring mass, physical grade-by-grade maximal matching, factor-two endpoint comparison and Cauchy–Schwarz atom cap. It works on any actual diffuse carrier regardless of its forbidden graph. A supplied weak law of positive mass on same-grade pairs of a *specified* sign could be used instead of the majority-sign selection. Only the existence of genuine hard owners relies on the externally verified negative EH result and standard original R35 normalization. No new Lean formalization claimed.
