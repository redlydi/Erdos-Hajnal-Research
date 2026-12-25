# R82 CP03 — exact localized original-score Hall with variable reference and TRUE old rank rebate

PARTIAL. R81 CP17/19 and R82 CP01; actual R35 LOG only. Dot1 R96 416cfec72b6ec89585c651853b4b83f4ab126d9b actual CP08 cold native alternative; Dot3 R194 04fff3e985ec423a63acf8f4b63d1236390edc7f is distinct LOGCARD.

## 1. Sharp source leakage

In CP17 use r_F=sum_{i in F}q_i nu_i for the actual source mixture, instead of its crude upper bound m. Retained source mass after deleting D_F and thin tags satisfies Q_src>=(1-epsilon0)q_F-r_F(D_F). Thus exactly
(1-epsilon0)q_F <= r_F(D_F)+(lambda m(D_F)+pi(D_F))/a+delta_H.
For target bank Y, split D_F into D_in=D_F intersect Y and D_out=D_F\Y. On Y use receiver capacity r_all(y)+(lambda m_y+pi_y)/a, and the extra excluded cost r_F(D_out)+(lambda m(D_out)+pi(D_out))/a. If all original tested stocks are the same X, exterior testers are outside X and r_F leakage is identically zero. This removes spurious full old m cost; the total receiver budget for all such tags is only (lambda+1)/a=O(s) in the hard regime. For q_F much smaller than s this need not force tester in Y.

## 2. Arbitrary measured reference on actual union

Take any actual prior rho on physical T0. Define y_rho as original R35 radius for rho on T0; fix sparse OPEN branch attaining it. Require each tested A_i subset T0 has rho(A_i)<=y_rho, and sum q_i nu_i<=rho, with CP17 old-uniform strong conditional diffuseness (relative to actual probability atoms, not their old age alone). Let L_rho=L(T0,rho;u,v), B_rho=eta-L_rho>=0. For a finite tag subfamily F delete D=D_F relative to T0, f=rho(D), w=1-f. For real proper T0, one can improve this baseline by genuine OLD rank normalization: let R(T0)=alpha(T0)omega(T0) in original prices, normalize u/alpha(T0),v/omega(T0) on T0, and let L_rho^loc=L_rho-log R(T0), B_rho^loc=B_rho+log R(T0). This is a feasible pair, not a local reoptimizer. Use L_*,B_* for either baseline. For proper T0, B_*>=eta.

Exact original Euler formula implies, writing D0=D(rho||m), d_D=sum_D rho_y log(rho_y/m_y),
w L_Q >= w L_* + t w log w + xi p(f E_rho theta-sum_D rho theta) + s(d_D-f D0) + (d/lambda-o(1))Q_src-s log 2,
where Q is actual proper quotient after the module contraction and Q_src is surviving source mass. Indeed expand rho's entropy and original log prices using the original Euler identity (R35 equation 1). The deletion shift in the relative entropy term is s(d_D-fD0)+s w log w. Actual quotient radius <=y_rho/w by OPEN row preservation; this contributes xi w log w. Local substitution adds the overlap-safe source debt CP17 with disjoint binary charges <=s log2. Old rank normalization subtracts the constant log R(T0) and shifts only L_*; the optimizer, prices used for all comparisons, and actual induced graphs stay original. Degenerate no-contraction case as CP13. All f=1/empty surviving cases follow directly from the source loss lower bound.

Define the signed receiver invoice
C_rho(y)=rho_y [t+s D0-s log(rho_y/m_y)+xi p(theta_y-E_rho theta)].
Its sum is t, not necessarily nonnegative pointwise. Since w log w>=-f and L_Q<=0 for proper induced quotient, dropping favorable eta yields
(1-epsilon0)q_F <= r_F(D_F)+C_rho^+(D_F)/(a xi)+(B_*+s log2)/(a xi),
a=(d/lambda-o)/xi. The C^+ sum means only positive contributions can be used as upper capacity. Finite Hall yields genuine external tester law with receiver r_all+C^+/(a xi), additive deficiency (B_*+s log2)/(a xi)+epsilon0. No bound on tag count.

For rho=m, C=s m+xi pi exactly, recovering sharpened part 1. For rho=m conditioned on an actual U of old mass w0, entropy density constant, so
C=rho [t+xi p(theta-E_rho theta)],
B_*=s log(1/w0)+xi log(p y_rho)+xi(1-p E_rho theta)+log R(U)
using the locally rank-normalized baseline. This is measured in old actual prices, and a potentially essential rebate on low-rank U.

## 3. Exact target localization gate

Let U=X union Y, actual disjoint prescribed banks, all tested tags on X, rho support U, rho(X)<=y_rho. Every actual exterior tester is then in Y and source loss is zero. If (B_rho^loc+s log2)/(d/lambda-o) is strictly smaller than desired source mass (minus epsilon0), the preceding Hall forces actual mixed tester mass in Y. Same goes for a uniform cut-local upper bound on the excluded invoice in part 1. The original source prior old-rank criticality and deep-cold B_rho^loc are NOT shown uniformly for arbitrary fixed banks. An arbitrary conditional reference can have huge score deficit and positive invoice; merely narrowing T0 does not make the foreign loss free. This is a precise measurable localization gate, not a universal proof.
