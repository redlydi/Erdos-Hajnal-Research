# R109 CP04 — diffuse quantile representatives on the same physical root and continuum native seam

PARTIAL: improves native phase restriction; does not force low foreign exits/all phases. Parent 6b08ca80c614b05b40acf3a92e550b26d8be10ba. Glue lane proof, coordinator scope check. Inputs original full R35; Dot1 R124 CP01/05 and R125 CP06 (64bdefefff9817b1f9523f2404318fce75fa0b34), R126 CP02 (5ab77e34db6ea04dfffe7308f355284033833e28); Dot3 R248b; R109 CP02/03.

## 1. Quantitative cross-order on actual rooted stock

Fix one ACTUAL history h=(q,x,other guards). Let A_h,B_h be genuine allowed marker domains, with supplied actual conditional normalized marker probabilities α_h,β_h. Both marker domains see original q and miss original x. For this theorem the comparison pair has the product law α_h⊗β_h on this particular h (not inferred from marginals). Target D is the original donor stock, ν_x is the finite measure m_y/u_y on D∩N(x), zero elsewhere. Define T_a=D∩N(x)∩N(a), ℓ(a)=ν_x(T_a), and define similarly T_b. For h0>0 the bad event is min{ν_x(T_a\T_b),ν_x(T_b\T_a)}>h0, of product probability e_h. This event is exactly failure of a quantitative order; a noJ bound may imply small e_h only where the common-wing native lower bound is separately supplied.

Let 0<δ≤η/4<1/4. Choose upper δ-quantiles t_A,t_B of ℓ (fractionally split ties). If t_A≥t_B, choose a from actual top δ-mass of α_h. This sampling density is ≤α_h/δ. For every chosen a, β_h{ℓ(b)>ℓ(a)}≤δ. Define err(a)=β_h{(a,b) bad}. Its expectation over the top law ≤e_h/δ. Discard a with err(a)>η/4, losing at most 4e_h/(δη) of the top probability. For every retained a and every b with ℓ(b)≤ℓ(a) and not bad we have ν_x(T_b\T_a)≤h0, since this is the smaller difference.

For target y missing a with β_h(N(y))≥η, β_h-mass of seeing b both good and lower-ℓ is ≥η−δ−err(a)≥η/2. Integrate over ν_x by literal Fubini, giving
    ν_x({y: ay−, β_h(N(y))≥η}) ≤ 2h0/η.                        (109.4)
Here y∈D∩N(x) from ν_x, repeated labels can be omitted from actual marker/donor domains. The other quantile orientation uses a mirror chosen b. No independent apex sampling and no maximum-label point concentration; representative law keeps actual h and is absolutely continuous relative to the original allowed marker prior.

## 2. Continuum phase seam with arbitrary atom ages

Suppose fixed external marker priors τ_A,τ_B give ordinary visibility values d_A(y)=τ_A(N(y)), d_B(y)=τ_B(N(y)). On considered h assume each allowed conditional prior is obtained by restricting the corresponding τ to a domain deleting ≤η/4 of its mass (or use the measured explicit visibility comparison stated below). Let 0<η≤1, choose δ≤η/16 and define fixed target phases
    Y_A={y∈D: d_A(y)≥η, d_B(y)≤ε},
    Y_B={y∈D: d_B(y)≥η, d_A(y)≤ε},
where ε≤δ/16. Normalize allowed priors; any y∈Y_B has β_h(N(y))≥3η/4 and α_h(N(y))≤(4/3)ε. Mirror for Y_A. Equivalently it suffices to have these two measured inequalities without claiming the restriction description. Apply §1 with threshold η'=η/2; if e_h≤δη/64, the retained top law loses ≤1/8 (using 4e_h/(δ η')≤1/8) and after normalization is dominated by (8/7δ)α_h. For A-top h, every y∈Y_B is seen by a retained representative with probability≤(8/7δ)(4ε/3)≤1/4. Each retained representative's ν_x-mass of missed Y_B ≤4h0/η by (109.4). Average against the normalized representative probability; the pointwise miss probability≥3/4 implies
    ν_x(Y_B)≤(16/3)h0/η.
Mirror for B-top h gives ν_x(Y_A)≤(16/3)h0/η. This is an age-free physical native row estimate, not ordinary error times unbounded inverse atoms.

Now let an actual root law have x-marginal ≤L m. Discard e_h and guard-failing histories using their actual measured losses. Consider the actual x stock S_B⊂Y_B of vertices occurring in any remaining A-top history. Each such x satisfies ν_x(Y_B)≤d=(16/3)h0/η, an inequality independent of other history labels. Thus μ(N(x)∩S_B)≤d since u_y≤1. R35 (3) bounds
    μ(S_B)≤[ep max(d,M)]^(1/(1+λ)).
Identical S_A for B-top within Y_A. Deleting these actual source labels from the root law costs ≤L times the two bounds. This step requires genuinely ordinary-capped x marginal; AP-only x can require the separate layercake treatment. Remaining supplied roots in Y_A are A-top, those in Y_B B-top. Every such x in Y_A has actual ν_x(Y_B)≤d; mirror. For actual retained projected stocks Y'_A and Y'_B the true symmetric original red native cut area satisfies
    Σ_{x∈Y'_A,y∈Y'_B;xy+} m_xm_y/max(u_x,u_y)
        ≤ d min(μ(Y'_A),μ(Y'_B)).
This is exactly a single physical seam invoice (not two separately charged flows) and supplies the hypothesis of previously audited original phase entropy payments. It excludes comparably substantial surviving phases in the regime t log(1/w)=o(1), with sufficiently deep errors. The theorem does not prove that the root law covers entire phases or gives that width regime.

## 3. Exact gap and relation to R35

For both-visible phases §1 provides a diffuse ordinary representative and small receiver-native extra into opposite-visible target labels. The R248b original one-sided tagged rank test also requires source-compatible-rank defect payment, or CP03 full-exterior common representative. Neither follows on the true foreign and both-superdark stock. If h varies, representative and dominant color vary with it; the union of representative neighborhoods cannot be replaced by one row. Low visibility relative to ordinary priors can hide arbitrarily many ancient labels with significant native weight. Thresholding by receiver weight without corresponding conditional marker caps would amplify bad histories by arbitrarily large factors. No universal original-price violation or cyclic placement claimed.

The actual hard R35 barrier is now especially explicit: show root-compatible phase activation and near-full coverage of the relevant native receiver stock, or pay the remaining original source rank and foreign exits jointly. Quantiles eliminate the 'arbitrary maximum representative has no measured cap' difficulty but not the final physical coupling. Cyclic Consistency/EH OPEN.
