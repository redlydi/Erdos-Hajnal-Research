# R79 CP08: simultaneous diffuse quotient exclusion

Status proved under explicit physical partition hypotheses. This is a contraction in original R35 LOG, not R64 LOGCARD. Dependencies: R23 exact quotient entropy comparison; Dot1 R93 CP05 and CP03 at 62355bb59a8c2ee465291fd00206b1ec6cbd38ee; R69 CP14; R79 CP01/02.

Partition actual support into nonempty B_i, weights W_i=m(B_i), representatives x_i in B_i, actual induced representative graph Q. Let D_i be the total local graph entropy (the two old optimized packet entropies), H_i entropy of m(.|B_i). A diffuse cell satisfies CP05 maximum conditional atom <=exp(-A xi/s^2). Let mass of diffuse cells >=1-epsilon. Assume:
- max W_i<=1/p;
- for every actual vertex z, at most L foreign banks have ANY actual relation disagreeing with nominal Q between z and that bank (both signs combined).
Then R23 exact comparison gives
 L(Q,W)>=eta-h_+-h_-+xi log(y/y_Q)+ sum_i W_i(D_i-sH_i).
On nondiffuse cells the exact old proper/full support comparison yields nonnegative D_i-sH_i whenever y_i<=1; on diffuse cells CP05 improves this to >=max(xi log(1/y_i),d/lambda)-o(1).

Bound BOTH actual discrepancy graph entropies explicitly: independently activate each bank with probability 1/(L+1), retaining all its labels which meet no bad foreign active bank. A retained pair cannot be a discrepancy (in either direction); each label probability >=(L+1)^-1(1-1/(L+1))^L>=1/[e(L+1)] (L=0 immediate). These real independent sets certify uniform entropy bound log(e(L+1)) for EACH sign. No per-cell density or minimum atom needed. For a representative x_i every nominal red bank either is genuinely all red from x_i or is among at most L bad banks. Thus y_Q<=max(max_i W_i, y+L max_i W_i)<=(L+1)/p, where y=1/p. Substitution yields
 L(Q,W)-eta >= (1-epsilon)d/lambda - 2 log(e(L+1)) - xi log(L+1)-o(1).
Positive right side contradicts original global optimality since Q is literal induced H-free and proper for a nontrivial partition. For diffuse mass >=1/2, xi=o(1), lambda=o(1), in particular L<=exp(d/(8lambda)) is impossible eventually. This is exponential-in-1/lambda tolerance of erroneous foreign banks, not a row-density assertion. It does NOT imply that the exceptional row splits these banks with positive mass on both signs: a single erroneous vertex per bad cell qualifies.

## Shattered bank veto (literal)
If actual source labels realize uniformly on entire target banks every trace needed to complete H around any transversal F=H-v, every distinct-bank transversal is F-free. Let U be union of banks, m_U original conditional measure. Dot1 CP03 provides, under its measured atom-gap condition, a sample size N=ceil exp(k max(D_U,D0)), k>1/delta_F, with homogeneous ranks <N^{delta_F} with high probability. If max bank relative mass <=N^-3 the probability of repeated bank among N iid labels is <=N^2 N^-3/2. Therefore w.h.p. the sample is simultaneously F-free and violates relative EH for F, contradiction. No automatic EH assertion about mixed shadow. Separately, with arbitrary bank priors, sampling an actual representative per bank and actual optimal stable/clique quotient witnesses gives D(G_U,nu)>=delta'_F H(bank prior) (apply weighted EH entropy bound to every literal F-free quotient, then condition on whole sample). This separate bound cannot be added to within-bank entropy without a common witness law.

## What remains
Force a broad actual low-valence partition or a genuine shattered broad bank system from high-complexity row codes. Large mixed degree alone does not establish uniform whole-bank words.
