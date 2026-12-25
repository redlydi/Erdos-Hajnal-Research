# R73 CP03 — variable-reference exact Gibbs packing at old prices

Independent Rank direction, integrated with CP01/02 and Grok's original variable-reference objective. This removes even the requirement that tags mix to the old reference. A log-price score is evaluated against the actual new reference and the RAW KL cancels through the old witness inequalities; only the genuine R35 s-scaled KL/activity/radius comparison remains. No LOGCARD transfer.

For arbitrary finite actual priors ρ_i on true T_i (no mixture requirement), let
B_i=sD(ρ_i||m)+ξlog(p y_i)+ξ(1−p E_{ρ_i}θ)−η·1_{T_i proper}
with θ original stationary active-row mixture from Astra R35 equation (1), and omit −η on full support as in (2). All B_i are actual original bounds for the combined two feasible old-price log gains: maximize locally with floors a_i^c≥γ w^c, w^0=u,w^1=v, so g_i^0+g_i^1≤B_i by R35 exact comparison (2). Each g_i^c≥0. For one sign use other old price.

For each sign choose ANY correlated eligible-tag selection probabilities b_i^c>0, b_ij^c, independent of actual local floor-packet draws. Draw packets with exact physical inclusions (1−γ)ρ_i/a_i^c, then delete one occurrence for every actual wrong pair and duplicate label across selected tags. Choose a FIXED physical deletion orientation before varying a reference (e.g. smaller original price, fixed ties). Survivors form one actual global witness, actual initial occurrence f0^c, survivor inclusion fS^c, loss d^c=f0^c−fS^c. Define tagwise receipt e_i^c=Σ_x ρ_i(x) w_x^c d_x^c/m_x ≥0. All measured on same physical labels; no optimization of a different owner. Mix survivor with old saturated witness r^c=m/w^c using survivor fraction ζ∈(0,1).

## 1. Gibbs inequality

Let a_i>0, Σa_i=1 arbitrary weights on tags eligible for the selected sign(s), ν=Σa_iρ_i. Actual mixture witness f^c=(1−ζ)r^c+ζ fS^c, ideal f*^c=(1−ζ)r^c+ζ f0^c. Both ratios to r≥1−ζ. Integrate log-Lipschitz deletion under ν:
E_ν log(f*^c/r^c)−E_ν log(f^c/r^c)≤ζ/(1−ζ) Σ_i a_i e_i^c.
Using ν-posterior probabilities a_iρ_i(x)/ν_x and dropping the old fallback term in ideal, log concavity gives
E_ν log(f*^c/r^c)≥D(ν||m)+Σ_i a_i log(b_i^c/a_i)−Σ_i a_i g_i^c+log(ζ(1−γ)).
Old original witness feasibility gives E_ν log(f^c/r^c)≤D(ν||m): subtract D and apply Jensen to log(w^c f^c/ν) on its actual support, total weighted witness ≤1. Thus the raw KL cancels. For one sign:
Σ a_i log(b_i/a_i)≤Σ a_i(g_i+ζ e_i/(1−ζ))−log[ζ(1−γ)].
Gibbs maximum over a (with limits for zero mass) gives
Σ_i b_i exp(−g_i−ζ e_i/(1−ζ))≤1/[ζ(1−γ)].                 (G1)
For two signs, sum the comparisons for the SAME arbitrary reference weights and optimize once:
Σ_i sqrt(b_i^0 b_i^1) exp(−[B_i+ζ(e_i^0+e_i^1)/(1−ζ)]/2)
≤1/[ζ(1−γ)].                                                 (G2)
Here replacing g0+g1 by B_i only decreases the sum. Tags need not average to m, may repeat/overlap, and eligible tags are those selected with positive probabilities in both laws (for G1 only one). These are exact full original price packing tests for rare overlapping history families, not ordinary cardinality estimates.

With no true duplicate/conflict error, take ζ→1,γ→0; floor-constrained log price optima approach unrestricted (interpolate any local optimum with γw, gains differ ≤−log(1−γ)); also can directly use B_i, independent of γ. Thus RHS→1 if selection incurs zero error. If a fixed orientation's pre-floor per-tag native loss is at most E, e_i≤[(1−γ)/γ]^2 E and choosing γ=1−ζ=E^(1/4) makes log slack and billed error O(E^(1/4)). This handles small strict surplus, not just log-p-sized gain. The pre-floor per-tag loss condition itself must be proved on actual supports.

## 2. Variable-reference physical deletion with explicit tilted bill

If ν chosen in advance, orient each actual cross conflict toward deleting an endpoint minimizing w_x ν_x/m_x (duplicates have same price). This permits bound
Σ_i a_i e_i^c = Σ_x (ν_x/m_x)w_x^c d_x^c
≤[(1−γ)/γ]^2 Σ_{j<k} b_jk^c Σ_{wrong∨equal}ρ_j(x)ρ_k(y) min[(ν_x/m_x)/w_y^c,(ν_y/m_y)/w_x^c].
Proof exact same independent packet cap and union of actual deletions; labels with ν=0 have zero tilted cost. Unlike fixed-orientation G2, this receipt may depend on ν so one must not optimize over ν as if the d were unchanged. It does give a valid original score comparison for each chosen ν, with reference budget Σa_i B_i=s I_a(i;X)+sD(ν||m)+ξΣa_i log(p y_i)+ξ(1−pE_νθ)−ηPr_a(proper). All reference changes charged at exact R35 coefficients.

## 3. Exact target now

If cyclic incompatibility produces many actual tags with low B_i, sufficiently high simultaneous b_i^c and small true per-tag duplicate/foreign losses, G2 gives a strict original contradiction even for very rare histories. A family of tags/couplings whose average has good information is NOT sufficient if their pair selection conflicts are unpaid. Next derive tags from giant orbit or joint posterior failure CP10 and optimize their actual selection. No arbitrary CSP certificate-to-law implication established.
