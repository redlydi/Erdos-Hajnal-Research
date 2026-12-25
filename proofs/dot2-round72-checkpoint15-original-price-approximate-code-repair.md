# R72 CP15 — approximate common-code repair in full original R35

New Rank direction, extending CP12 beyond exact cross purity, with a literal deletion invoice and one actual global stable witness distribution. No local price is substituted for the original objective. This closes a broad family of approximate synchronized code systems.

## 1. Local packet with floor, actual old-incidence cap

On any actual proper cell C of mass q, σ=m_C. Maximize E_σ log a over actual stable-set budgets Σ_{x∈I}a_x≤1 AND floors a_x≥γu_x, 0<γ<1. Feasibility via old u, positive compact optimum, strict feasible point for floor and upper constraints by using c u for γ<c<1. KKT gives σ_x/a_x=Σ_I λ_I 1_{x∈I}−ν_x, λ_I≥0 supported on tight actual stable sets and ν_x≥0 supported on active floors. Dot a: 1=Σλ−Σν a≤Λ=Σλ. Dot a−γu: 
1≥Σσ(1−γu/a)=Σλ_I(1−γu(I))≥(1−γ)Λ.
Thus Λ≤1/(1−γ). Draw a true stable set with probabilities λ_I/Λ, then thin each label with appropriate probability to obtain exact inclusion f_C(x)=(1−γ)σ_x/a_x (KKT gives starting inclusion at least this). Hence f_C(x)≤(1−γ)m_x/(γ q u_x). Gain g_C=E_σ log(a/u)≥0 because original u feasible; pointwise log(a/u)≥logγ.

## 2. Original global score certificate with nominal sparse support

Partition ALL original V into proper actual cells C_i, mass q_i>0; let J be ANY nominal graph on these cells (not asserted physically H-free). Write w_i=Σ_{j∈N_J[i]}q_j. Eligible cells E have q_i≥r,w_i≤W<1−γ and total actual mass≥1−δ. Let Δ be sum over unordered literal positive pairs x,y in distinct ELIGIBLE cells nonadjacent in J of the exact old cost m_xm_y/max(u_x,u_y). Put L=(1−γ)/(γ r), e=δ+L²Δ, assume e≤1. Then original full optimizer must satisfy
0≥η−log2−t H(q)+(1−e) log((1−γ)/W)−e log(1/γ).       (C15)
All quantities are on original V except the explicitly described nominal cell graph. In particular if number of cells polynomial in p, W≤p^-c fixed c>0, e=o(1) and γ fixed, RHS→+∞, contradiction. No requirement η bounded away from 0.

Proof. On eligible C_i use the floor packet of §1, outside use old u. On every proper cell original R35 comparison with stable a_i and old feasible clique v yields
sH(σ_i)+E log(a_i v)≤ξ log y_{C_i}(σ_i)≤ξ log(1/(p q_i)).
Apply actual entropy chain and η=sH(m)+E log(uv)+ξlog p to conclude Σ_i q_i g_i≤tH(q)−η (g_i=0 on ineligible cells). This is an upper bound on the SUM of the actual old-price gains, not a local optimum replacement.

Take independent exponentials of rates q_i on nominal cells; keep local strict minima, an independent set in J, each selected with exact probability q_i/w_i, then discard ineligible. Independently sample actual local packets as in §1. Initial inclusion f0_x=(1−γ)m_x/(w_i a_x) on eligible cells, zero outside. Between selected packets any true positive cross edge is a wrong-red edge from Δ. For each such actual conflict delete an endpoint with smaller original u (delete only once). True remaining set is stable. Expected lost original weight ≤L²Δ: prior to selection the two actual local packet unaries are each ≤L m/u and independent across cells; ignoring selection only increases pair probability, multiply by min(u_x,u_y) to get native cost. Let fS be survivor inclusion. The actual mass of labels with u_x(f0−fS)_x>m_x is ≤L²Δ, by summing this expected deletion bill.

Mix the survivor with the ORIGINAL saturated stable witness law in R35 (inclusion r_old=m/u) half each; obtain actual stable law inclusion f. Outside good eligible labels f/r_old≥1/2. On good eligible labels f≥f0/2 by deletion cap, hence f/r_old≥(1−γ)u_x/(2w_i a_x). Good set mass≥1−e. Since all pointwise log(a/u)≥logγ, its integral over good labels ≤tH(q)−η+e log(1/γ). Thus
E_m log(f/r_old)≥−log2+(1−e)log((1−γ)/W)−tH(q)+η−e log(1/γ).
But by actual stable feasibility and Jensen, E_m log(f/r_old)≤log Σ_x u_x f_x≤0. This proves C15 as strict original dual contradiction when RHS>0. All errors are paid only once; no actual edge is edited. Product incidence was used only for independently sampled LOCAL packets prior to nominal selection (selection may correlate many cells).

## 3. Application: approximate synchronized port code

Suppose a real token cover of mass 1−δ0, δ0≤p^-c0, has n≤p^B token banks of masses≤1/p, each real label assigned a single global code κ. Nominal cross relation between different tokens is red iff codes equal; within tokens arbitrary. Suppose total native wrong-bit cost Δtot (using ACTUAL sign prices, unordered) on cross-token pairs is ≤p^-D for fixed D sufficiently large. Then any full code class of mass z on the cover has z(z−2/p)≤2Δtot: ordered nominal positive pairs across tokens have mass≥z²−z/p, actual positives mass≤z/p, missing nominal positives bounded by total actual native discrepancy (ordinary≤native). Thus each code mass z≤2/p+sqrt(2Δtot). Group whole code classes into O(p) bins of mass O(1/p) when D>2, never split a code. Actual token×bin cells plus uncovered remainder form polynomial partition. Nominal J joins cells sharing token OR bin, and joins remainder to all cells. Each cover cell w_i≤δ0+O(1/p). Discard cells q_i<r=p^-(B+4), losing O(p^-2) mass (adjust fixed exponent to absorb constants in bin count). Actual cross wrong-red budget Δ≤Δtot because if both token and bin differ then codes differ; such actual positives are literal wrong bits. With γ=1/2 and D>2(B+4)+2, e=o(1), W≤p^-c1 for some fixed c1>0, H(q)=O(log p), so C15 impossible. This proves no approximate synchronized code of the stipulated global quality, including arbitrary ages/number of code labels.

Exact remaining gap: arbitrary cyclic pair-specific code relations, or large/unpaid native error, need not admit one globally assigned code or sparse nominal J. Cannot claim actual quotient H-free from this comparison, and we did not use H-freeness of J. This is a true original-price contradiction for any nominal sparse polynomial-cell quotient with genuine quantitative error receipts, not universal extraction of that quotient.
