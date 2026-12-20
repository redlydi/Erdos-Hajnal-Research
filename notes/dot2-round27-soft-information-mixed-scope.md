# Round 27 — audited soft-admission mixed-scope theorem

**PROVEN. General EH OPEN.** Independent proofaudit derives and checks the stochastic branching argument; root checked physical transfer and normalization. This improves the fixed-number target minimum width of 92c2824 from exp(-c/s) to exp(-c log(1/s)/s), while retaining a constant-width exact local rank scope. It does NOT handle the very hard \(s\log p\gg\log(1/s)\) regime.

## 1. Local entropy telescope for arbitrary posteriors

Start true θ-rank minimizer T, prior \(\sigma=\mu_T\), fixed original u,v rescaled to rank 1 on T. Any actual subset inherits each rank ≥σ(B)^θ. For entropy-optimal stable weight a on the actual support of ANY posterior ρ, as before \(\sigma\{a/u>L\}≤L^{-1/\theta}\) (set ratio zero outside support). If \(d\rho/d\sigma≤e^E\), integration gives \(E_\rho\log(a/u)≤\theta(E+1)\). Dual. For any stochastic certificate whose leaf posteriors ρ_l have probabilities c_l and density upper costs E_l, each actual local feasibility comparison is on the same weights, hence
\[
 D(T,\sigma)-\sum c_l D(\rho_l)\le2\theta\big(\sum c_l E_l+1\big).
 \tag{S}
\]
Every decomposition \(\rho=\sum_j c_j\rho_j\) has genuine entropy gain \(D(\rho)-\sum c_jD(\rho_j)≥0\), by restricting any feasible weights to each actual support. No disjoint-support assumption is needed.

## 2. Rare target: physical stochastic admission instead of hard equal-width split

Fix number k of allowed targets, bad donor mass threshold ε0>0 fixed small. In any actual support U with current posterior ρ, test any ≤k actual target sets each ρ mass≥b_min, any donor x outside their union. It fails if for some target Y either old actual positive mass in ρ below κρ(Y)u_x or negative below κρ(Y)v_x (u,v still normalized in T). Suppose ≥ε0 posterior mass of failed donors; choose one target/sign failure class C (disjoint Y) of mass \(a≥a_0=\epsilon_0/(2k)\). Write b=ρ(Y). When b≤θ², put R=1/θ and \(r=bR/a<1/2\) for late θ. A paid pair-admission event assigns Y deterministically and each C-label with probability r; no other labels. Pair has probability m=b(R+1), conditional prior C,Y fractions R/(R+1),1/(R+1). Split it into its true conditional C and Y; residual overlaps C (C masses multiplied by 1−r, Y removed, others unchanged). These are genuine posteriors of ONE actual label X, not new weighted graphs.

Original wrong actual row mass in pair's prior ≤κ u_x/(R+1) for C (or v dual), since source failure threshold was relative to Y. Pure nominal anti/complete pair correct inside the actual children; independently sample saturated nominal child stable/clique packets, min-endpoint repair, original moment≤2 on any nominal packet. Hence actual relative-inclusion deletion expectation ≤2κ/(R+1). Mix true single-child backup as in previous note, entropy error ≤F(2κ/(R+1)); choose small absolute κ. Gain in pair ≥constant \(\log R/R\), since binary entropy h(1/(R+1))~log R/R and error O(κ log(R/κ)/R). After weighting by m, paid actual global gain of this branch
\[
 G_{\rm branch}\ge c\,b\log R.
\]
No pure actual rectangle inferred from small degree; genuine packet repairs.

Track L∞ prior density increment for each outcome: for posterior C it is log(1/a) (NOT log(1/(bR)), since stochastic admission is uniform across C); Y log(1/b); residual log(1/(1-m)). Expected increment
\[
 \Lambda\le b\log(1/b)+C_{a_0}b R.
\]
Thus for target minimum
\[
 b_{\min}=\exp[-c_*\log(1/\theta)/\theta]
\]
and sufficiently small fixed c_* depending k,ε0 and desired ratio, \(G_{\rm branch}/\Lambda\) is as large a fixed multiple of θ as desired. For b>θ², ordinary true balanced trim of C and Y (masses within fixed factors via a0) gives pure-pair gain≥g q, likelihood budget=ordinary ternary entropy≤O_{a0}(q log(1/θ)), so same conclusion for late θ. Original row threshold may worsen by fixed factor when trimming Y; choose κ small depending a0. Actual atoms negligible for these trims.

## 3. Physical stopping and posterior transfer

Track along each certificate path E=sum of the prior upper-likelihood increments. Stop whenever E>η, where η=a0/100, or current actual support has desired universal property in its posterior. All three branch supports proper (C,Y condition, residual deletes Y), hence the finite label tree terminates. Before stop E≤η, actual support σ(U)≥e^-η by density upper bound. Atom cap relative T implies θ² trim valid and singleton cannot occur. For all failing nodes choose c_* so gain/Λ≥4θ(1+1/η), as possible by §2. If EVERY path stops only by E>η, adding gains gives
\[
 \sum \text{weighted gains}\ge4\theta(1+1/\eta)E_{\rm avg}
 > 2\theta(E_{\rm avg}+1),
\]
contradicting (S). Thus one actual successful U, large constant relative mass.

**Important physical measure correction.** On true conditional C/Y child, density ratio relative to conditional old σ changes only by normalizing constant (no shape distortion). Residual multiplies C rows by 1−r, other non-Y rows by1, so ratio max/min of distortion increases at most (1−r)^−1. For r≤1/2, log cost≤2r≤(2/a0) log(1/(1−m)). Along pre-stop path sum ≤2η/a0=.02. Therefore successful posterior and ORIGINAL σ_U differ pointwise by at most factor exp(.02) in either direction. All target size, actual row-mass and bad-source thresholds transfer with fixed factors 2, not with a hidden p-dependent likelihood. In particular for every fixed k family of actual subsets of U of relative old mass≥2b_min, all but 2ε0 relative mass of rows outside their union have both rank-relative actual contacts to every target, with threshold cκ·μ(Y)u_x and dual (normalization of measure cancels). Any desired disjoint source of fixed relative mass>2ε0 has one such genuine row.

Start θ=3s/2 exact local rank minimizer as in 92c2824; U≥e^-η T. Re-minimize P/μ^(2s) inside actual U; by inherited original product θ-floor, new B≥e^-4η T. Both old-u scaling factors comparable to original T ranks by ≥e^-O(s). The universal fixed-source/target thresholds survive fixed factor loss. Thus exact local \(2s\) product rank normalization and **actual** constant-relative-width soft universal scope hold on one support. At relative width \(p^{-D}\) permitted only if \(D s\log p≤c_k\log(1/s)\); then obtain a fixed actual unliftable J Cartesian product there, choose one genuine x with both signs in all banks, and directly form forbidden lift. Replays legitimate since initial local T mass≥p^{-O(\xi/s)}, atom cap huge; exact product re-entry Q=p μ(T)^−λ=p^O. This provides a simpler structural route in the window already excluded by Round25, NOT a new general arbitrary-H exponent.

## 4. Sharp barrier of one rare pure pair certificate, even with arbitrary stochastic overlap

For single rare target B prior b, and source A mass a≤a_0<1, any family of paid outcomes supported in A∪B admits total masses r≤a from A, l≤b from B. Pure-pair entropy gain across paid outcomes bounded (as an available pure-pair certificate) by concavity and homogeneity of f(r,l)=(r+l)h(l/(r+l)). Mutual information I between actual label and outcome is at least I(class; paid flag)≥r log(1/a)+l log(1/b)−f(r,l) (discard nonnegative unpaid KL). Write L=log(1/b). If r/l≤L, f≤l(1+log(1+L)) and for large L, I≥l L/2. If r/l>L, f/r≤[1+log(1+L)]/L and I≥r log(1/a_0)/2. Hence f/I=O(log L/L); achieved order with soft ratio R≈L/logL. This is a true limit of using a single rare-pair gain alone, not a limit of all nonlocal physical certificates. In hard \(s\log p\gg\log(1/s)\), for fixed-power targets even improved local MI cost cannot be paid by this isolated rectangle. Need a genuine joint multirole entropy gain or actual rank-descent from broad failure-code structure.

Independent proofaudit confirmed all support/rounding/telescoping/transfer steps and this information-price limitation. No Lean compilation.
