# R81 CP17 — source-relative entropy debt and exterior Hall on the ORIGINAL tagged stocks

PARTIAL but removes internal-refinement exit in CP16. Same R35 LOG owner, original Euler, CP09/12/13; uniform debt for any sufficiently diffuse probability on a proper stock from Dot-1 R93 CP05. No R64 LOGCARD. Source tag and tester must be actual labels.

Let actual original history stocks A_i, each m(A_i)<=1/p, arbitrary overlaps; priors nu_i supported in A_i, tag masses q_i with sum q_i nu_i<=m. Each nu_i is uniformly strongly atom-diffuse, e.g. nu_i<=p^A m^(1-gs) in the hard regime where this gives the explicit bound max nu_i<=exp(-(A0+2B)xi/s²). Here A0 is the threshold of uniform entropy debt d/lambda-o(1), and B>0 fixed. Put epsilon0=exp(-B xi/s²). We prove a nearfull actual tester law supported on y OUTSIDE the original A_i and genuinely mixed into that original A_i.

## Source-relative module payment

For an actual module M of old mass w, let source submeasure r<=m|M have total q and sufficiently diffuse normalized nu=r/q. Old normalized measure mu_M=(q/w)nu+(1-q/w)nu_left. The graph entropy functional D (minimum of linear price expectation over feasible old-type stable/clique rank prices) is concave in the prior. Ordinary entropy satisfies H(mu_M)<= (q/w)H(nu)+(1-q/w)H(nu_left)+h_bin(q/w). The leftover entropy debt D-sH is nonnegative by the same proper-support entropy comparison (for singleton equality zero). Consequently
w [D(mu_M)-sH(mu_M)] >= q(d/lambda-o(1))-s w h_bin(q/w).
This requires the stated uniform debt on nu, not merely on the conditional original m_M. This is precisely why the original R93 CP05 uniform form is needed.

## Collective exterior comparison

For ANY F of original tags delete D_F consisting of y exterior to at least one A_i in F and genuinely mixed into it. Write f=m(D_F). Residual A_i'=A_i\D_F are actual modules. Discard tags retaining fraction less than epsilon0; surviving normalized source priors on A_i' remain strongly diffuse (bound exp(-(A0+B)xi/s²)). Their combined actual submeasure r<=m has mass
Q_src >=(1-epsilon0)sum_{i in F}q_i - f.
Use the maximal-overlap module decomposition proved CP13. All surviving tags lie inside its disjoint component unions M. On a component M, aggregate source r_M is a mixture of the strongly diffuse residual normalized priors, so its normalized prior remains strongly diffuse. For m(M)<=1/p contract whole M and use source-relative debt.

For oversized M>1/p, it is anticomplete to exterior under sparse orientation and the membership-atom quotient is pure. Contract membership atoms C, each of mass <=1/p. Write q_C=r(C), q_M=r(M). On atoms whose normalized source is A0-diffuse, source-relative debt contributes q_C(d/lambda-o(1)) minus binary charge. Any nondiffuse source atom has q_C/q_M<=exp(-B xi/s²) by strong aggregate diffuseness. The conditional source atom entropy satisfies q_M H(q_C/q_M) >= (B xi/s²) times total nondiffuse source mass, where H denotes entropy of the complete atom distribution. Concavity gives m(M)H(m(C)/m(M))>=q_M H(q_C/q_M), so the true pure isolated component entropy score loss (factor at least 1-s-xi) pays >=d/lambda per nondiffuse source mass. All actual contracted modules/atoms across components are disjoint, hence all binary mixture charges sum <=s log 2, once only. No summation across overlapping old supports.

The actual representative quotient is in the hereditary H-free class, its OPEN radius obeys CP12 exactly; apply original Euler comparison as CP09 and the CP13 degenerate quotient argument. Result:
lambda f+pi(D_F)+lambda log 2 >= a Q_src+(1-f)eta/xi,
a=(d/lambda-o(1))/xi>0.
Thus for all F,
(1-epsilon0)sum_{i in F}q_i <= sum_{y in D_F}[m_y+(lambda m_y+pi_y)/a]+lambda log 2/a.
The cases Q_src=0 or f=1 already follow directly from the source lower bound. Finite weighted Hall, adding one dummy receiver of capacity lambda log 2/a, gives one common transport of all prescribed tag demands. Delete dummy flow: true mass >=(1-epsilon0)sum q_i-lambda log 2/a, with original tag retained and real y outside the ORIGINAL A_i, genuinely mixed to it. Failure loss O(s²/xi) plus epsilon0. Draw an actual root x by nu_i given retained tag; original root marginal is dominated by m, and aggregate actual point cap P(x,y)<=sigma_y sup_i nu_i(x), sigma=m+(lambda m+pi)/a, as CP16. Individual higher history-face bounds require their own measured caps.

## Significance and boundary

This bypasses density refinement and its internal-bank tester loophole in CP16. It is an overlap-safe original-score, original-history, EXTERIOR mixed-tester result; it is not merely rooted local reoptimization. Still y may be foreign to the OTHER prescribed bank, source conditional widths of its two wings may be too small, and a directed cycle of such actual mixed incidences may not have common physical endpoints. No full Cyclic Consistency conclusion. 
