# Round 69 — Anchored word order, two-bank decoder and original guarded curvature

**PARTIAL.** These are literal-chart consequences of failed Strict Overlap, not new free placements. They retain the actual common donor, physical apex, original marker banks and guard. They give a structural order alternative rather than merely an unconstrained high-information label. Need still pay it in the full positive original optimizer.

## 1. Canonical minima and forest

Fix one true x, a set of actual donors Z⊂D∩N(x), and panels A0,B0 from the prescribed marker banks, all x-negative; all cross marker guards are correct if one guard is specified. For each donor z define its full actual words U_z=N(z)∩A0, V_z=N(z)∩B0. Form simple bipartite graph S on distinct realized U words and V words, edge for each realized joint word (multiple vertices of that word do not add graph edges).

If no literal strict word triple 11,10,01 exists on the same x for any actual a,b of these panels, EVERY joint word (u,v) must attain a canonical inclusion minimum at least on one side:
\[
 u=\bigcap_{(u',v)\in S}u'\quad\hbox{or}\quad
 v=\bigcap_{(u,v')\in S}v'.                                  \tag{69.14}
\]
Otherwise choose actual a∈u\u', b∈v\v', and donors at the true joint words (u,v),(u,v'),(u',v). These donors have precisely the three required marker words and each sees x; distinct by the words. Charge each joint edge satisfying (69.14) to one admissible endpoint. No two edges can charge the same endpoint, since its minimum word is unique. Any cycle would use all its endpoints, and the charge orientation must follow the cycle consistently. Consecutive distinct words in one alphabet would then be strictly nested in the same direction around the cycle, impossible. Hence S is a FOREST. For any actual donor probability P, on its realized joint word law
\[
 E_P[1/\max(P(U|V),P(V|U))]=\sum_{(u,v)\in S}\min(P_U(u),P_V(v))\le2 .
\]
Use the injective endpoint charges and total endpoint mass 2. Thus joint records with BOTH conditional word probabilities ≤δ have mass≤2δ, and the smaller conditional surprisal has expected value≤log2. The canonical-minimum condition is necessary, not sufficient, for strict absence without a common q.

A joint list decoder recovering the actual donor label with prob≥1−ε from (U,V) and a list of ≤k labels yields two one-bank list decoders of the SAME list bound: from u use L(u,min V at u) when exists, and analogously for v. On any noncanonical-free record with correct joint decoder, one of these succeeds. If the measured optimal one-bank list successes are d_A,d_B, the actual noncanonical word mass is at least 1−ε−d_A−d_B. The incidence and decoder must refer to the SAME actual panel words, not arbitrary history-specific external signature.

## 2. Common donor makes a real monotone staircase

Now fix a genuine q∈D∩N(x), and retain only actual panel markers which also see this q. Then the absence of real strict overlap is equivalent to there being no pair of donor words (u,v),(u',v') with u\u' and v'\v both nonempty (nor with direction swapped): q supplies 11, the two distinct other donors 10/01. In particular if both coordinates are distinct their sets are strictly comparable by inclusion IN THE SAME direction. If one set is incomparable, the other coordinate must be equal. Take arbitrary linear extensions of inclusion in both alphabets. The entire joint support is a chain in the resulting product of two total orders (tied coordinates harmless).

Hence for ANY distribution on the same real donor law the two ordered marginal words have upper Fréchet coupling: each prefix event on one marginal is nested with every prefix event on the other, since opposing comparisons never occur. Equivalently realize their joint word law by two inverse CDFs of ONE uniform T. If both largest word atoms≤a, discretize T into k equiprobable intervals. From one word separately use the interval containing the midpoint of its marginal CDF interval. Each boundary crosses at most one word interval of mass≤a; the two computed labels agree with probability ≥1−2(k−1)a, and each bin weight differs from 1/k by at most 2a. This is a true common ordered code, not independent decoder laws.

König in the literal word-support graph gives either ≤k−1 actual words from the two alphabets covering all joint words, or k joint words with both coordinates distinct. In the latter sort them \(z_1,\dots,z_k\) so both inscriptions strictly increase by inclusion. Choose real markers \(a_i∈U_{i+1}\setminus U_i\), \(b_i∈V_{i+1}\setminus V_i\). Then both z_j a_i and z_j b_i are positive iff j>i. All markers see the old q and miss the old x; all z_j see x. No donor internal sign asserted. This is a literal double half-graph, not two separately chosen orderings. With both word atom ceilings≤a, greedy disjoint choice supplies k up to 1/(2a).

In a fixed H-free graph, choose ANY vertex v of H incident with both signs. The ordered donor array cannot contain an induced H−v ordered with all intended v-nonneighbors before all intended v-neighbors: then the actual separating marker at the cut would complete H. This is an actual ordered forbidden-pattern implication. It is not justified to infer such an ordered occurrence from the unordered relative omission abundance. General ordered EH is also a genuine conjecture (see [Induced Subgraph Density I, §6](https://academic.oup.com/imrn/article/2024/12/9991/7665320)), so no automatic ordered-EH assumption is invoked.

## 3. Quantitative covariance and actual median rectangles

On one fixed original chart x,q with qx+, let α,β be the original eligible marker priors (unscaled restrictions to x-negative and q-positive), and K a true donor probability on D∩N(x). Write A=N(z)∩suppα etc, \(g_A(z)=\alpha(N(z))\), \(d_A(z,y)=\alpha(N(z)\triangle N(y))\); similarly B. For fixed two donors, the sum of product marker masses giving the two private orientations is exactly
\[
 \tfrac12[d_A(z,y)d_B(z,y)-(g_A(z)-g_A(y))(g_B(z)-g_B(y))].
\]
Indeed expand the two one-sided differences. For iid real z,y~K, a SINGLE orientation has mass
\[
 \psi=E_{\alpha\otimes\beta}K(N(a)\setminus N(b))K(N(b)\setminus N(a))
 =\tfrac14[E d_A d_B-2\,\operatorname{Cov}_K(g_A,g_B)].      \tag{69.15}
\]
One may condition the eligible α,β on measured positive masses; divide the error accordingly. If x prior≤L0μ, common q law≤Lq m/u, K≤L m/u, and actual tested marker law is an original product planting or actual product restriction dominated by old R at factor C, then averaging the legal guarded ψ is ≤C L0 Lq L² J_original. Check the guard separately if use free ψ; its true failure probability only added once. This follows by bounding each of the three true donor-event probabilities by its L-factor times clipped native content under fixed actual a,b,x, not by multiplying unconditional successes. Without such actual domination of the marker product the bound need not hold.

In particular opposite scalar order gaps at least δ on both banks cost ≥constant δ² in (69.15); on |Δg_B|≥δ the bracket is ≥2δ min(A-positive-only,A-negative-only). Thus negligible actual ψ forces measured near-nesting of incidences on sufficiently separated bands, not simply positive covariance.

For normalized eligible α,β, sort actual marker degrees r_a=K(N(a)),r_b=K(N(b)). By medians choose lower half of one bank A^- and upper half of the other B^+ (swap sides if necessary), both original masses≥1/2, with r_a≤r_b for every cross pair. On their normalized true product the smaller private content is always K(A\B); its expectation is ≤2√ψ by Cauchy and the restriction factor four. Let f(z)=Pr_{A^-}(az+), g(z)=Pr_{B^+}(bz−). Then E_K fg≤2√ψ. Split actual donor stock L={f≥g}, R=L^c. Their combined actual RAW wrong-sign bill
\[
 E_K[1_L g+1_R f]\le\sqrt2\,\psi^{1/4}.                  \tag{69.16}
\]
This follows from min(f,g)≤√(fg). Thus A^-×R almost negative and B^+×L almost positive on this SINGLE history, one donor side at least half the actual K mass. At ψ=0 exact pure rectangles. This is not a native inverse-price error estimate under ultrafine old prices; applying R44 mixed two-price payment needs that actual additional bill and adequate real source incomes, not merely (69.16).

There is also a near-twin histogram test: for a true coupling Λ(a,b)≤Bα⊗β of mass ℓ,
\[
 \int K(N(a)\triangle N(b))\,dΛ
 \le\int |r_a-r_b|\,dΛ+2\sqrt{\ell B\psi}.
\]
Bin real degrees with width δ. In each bin of masses A_j,B_j take min mass times independent actual conditional priors (density 1/max(A_j,B_j)); discard max<1/B at total ≤(1+1/δ)/B. Any measured polynomial histogram overlap gives paid original marker pairs nearly twin ON THIS native donor fiber. Does not imply global twins or localization of all original distinguishers.

### Sampling scope

For true product markers and iid actual donor slots given x, use union bound of K_A K_B (N)_3 actual choices and the above projection domination: if guard error and original J are smaller than every inverse polynomial, every fixed-power such sampled chart is canonical-free of violations, and after keeping markers eligible for a real common q is an ordered staircase with high probability. No assertion for arbitrarily large samples or adaptively unpayable old histories.

## 4. Fixed-H information invoice on actual external panels

Let h be any fixed real donor/tester history with disjoint donor stock Q and tester panel Y. Take a real baseline donor q0. On Q the distinct exact Y-traces after XOR with the baseline row form a set family on Y. Apply ordinary coordinate down-compressions (replace S containing y by S\{y} only when the latter absent). Each step is injective on the current family, and moves each original code only to a subset of itself. After all coordinates, the family is downward closed; compression preserves downward closure in previously processed coordinates. Every shattered set of compressed family was shattered in the preceding family (if a shattered set contains compressed coordinate, both bit values prior required; if not, projection unchanged). Thus final code C(q) is injected into actual subsets of the ORIGINAL physical difference trace, and each is shattered by the original XOR family, hence by original adjacency traces. For fixed H and v, such a C cannot contain induced H−v, since a genuine donor disjoint from Y would realize the prescribed word and form H. If the R49 justified relative omission weight for F=H−v is \(a_y=(u_yv_y)^r/C_F\), then \(\sum_{C(q)}a_y\le1\). This imports R49's actual omission assumption (minimal stabilized age), not EH for arbitrary F asserted on an owner selected later.

For any actual q law, its exact foreign signature entropy is therefore bounded above by
\[
 \sup\{\sum_y h_2(b_y):0\le b_y\le\Pr(qy\ne q_0y),\ \sum_y a_y b_y\le1\}.
\]
Because the compressed code is injective on signatures, entropy is unchanged and subadditive over its bits. The chosen tester-bit certificates correspond to real physical XORs, not hypothetical words. This refines R49's exact signature counting where the profile is sparse. The bound can still be huge on deep atoms; no fixed-H compression to O(log p) automatically follows.

## 5. Original-price guarded curvature: actual ineligible-response support

Here the original paid R67 core P(h), h includes a,b,x,q (all actual), normalized, has ordinary pooled marker unaries ≤Dμ, D≥1, original history bound γ(a,b,x)≤D_core R_ab m_x, and actual common donor conditional cap ≤C m_q/u_q. Define K_hz=1_{az+}−1_{bz+}. Let E_h be the actual smaller native private word in D∩N(x) with the required sign and true role exclusions; U_hz=K_hz 1_{z∉E_h}. This uses the genuine smaller side (not an arbitrary orientation chosen afterwards). R67.15 gives
\[
 E_P\mu(E_h)\le\sqrt{C_0 J},\quad C_0=\max(1,C)D_{\rm core},
\]
using μ≤m/u. Only this upper bound is needed; if some other actual eligible substock used its own measured error replaces it.

Take ANY actual contrast t_h∈[-1,1], \(d_i=m_i^{-1}E_P[t_h(1_{a=i}-1_{b=i})]\). Then Eμd=0, |d|≤2D, Eμd²≤4D. For τ≤1/(4D), true priors ρ±=m(1±τd). Let G± be the actual FULL static repricing gains at these priors: maximum E_ρ log(u'v'/uv) over both globally feasible original price vectors. Define the actual ineligible support function
\[
 W_{\rm bad}(t)=\max_{0\le\Omega_\pm\le m/w,\ |\Omega_\pm|\le1}
 E_P t_h\sum_z(\Omega_+-\Omega_-)_z U_{hz}
\]
for fixed 0<w≤1/8 (subprobabilities, actual physical row roots). Then
\[
 G_++G_- \le s(D(\rho_+\Vert\mu)+D(\rho_-\Vert\mu))
 +2s h_2(1.5w)+3\xi w(\log p+2)
 +\xi\tau p [W_{\rm bad}(t)+(4M+2\sqrt{C_0 J})/w].       \tag{69.17}
\]
This is a full original score inequality on the actual guarded cut, no assumed flex, arbitrary mask complexity.

Proof: at full actual trial optimum for ρ± the static score is
\(\Psi(\rho)=\eta-\xi\log p+\xi(E_\rho R-1)-sD(\rho||\mu)+G\).
For ANY deletion S of μ-mass≤w, e=ρ(S)≤1.5w. Split exactly into true conditional priors on S and its complement, restrict BOTH same trial prices unchanged. Original all-prior proper comparisons yield \(\Psi(\rho)\le\eta+s h(e)+(1-e)\xi\log y_{S^c}(\rho|S^c)\), since the removed static score≤0 (if S empty use full optimum). Rearrange and use \(\log z\le z-1\); a real positive open row or singleton r on S^c attains at least that true radius, with original pμ(r)≤1. Restoring nonnegative omitted masses gives
\[
 \xi\tau p\int_r(\pm d)\,d\mu\ge G+\xi(E_\rho R-1)-sD(\rho||\mu)
             -s h(e)-\xi e(\log p+2).
\]
Since such an actual row root exists outside ANY S of width w, its good-root set has μ-mass>w. Take one ordinary capped selector ≤m/w for each sign for THIS t, allowing the two physical row types. Sum: exact E_{ρ+}R+E_{ρ−}R=2. Drop singleton branches (actual cost≤4M/w, leaving subprobability open-row selectors); then remove eligible E_h contribution at cost≤2 E_P μ(E_h)/w. The remainder is bounded above by W_bad(t). This proves (69.17). No global single pair of selectors for all t claimed in this nonlinear full-G inequality. A strict excess of its left over the RHS without the J term gives the displayed positive polynomial J whenever the measured scaled margin is polynomial. It is not itself a statement that such a contrast exists.

G++G− equals the true Jensen gap of the old graph's combined fixed-prior rank entropy, with minus sign for concave entropy (2D_rank(μ)−D_rank(ρ+)−D_rank(ρ−)). By R35(6) at one support, each sign's gain is inf KL from ρ to the convex hull of true old weighted homogeneous incidence submeasures. Small gains therefore give true stable/clique packet approximations to tilted priors; via Pinsker both common thinnings retain ≥1−√(G_ρ) mass. This is a common LABEL load, not a simultaneous required signed source receipt.

For a fixed price field f, |f|≤1, old stable trials u(1±κf)/a±, κ≤1/4, \(a_\pm=\max_{I\ stable}\sum_I u(1\pm κf)\), one can instead test linear signed contrast φ=atanh(κf)/κ. Finite bilinear minimax over all t and two capped typed-row selectors gives ONE pair of open-row subprobabilities, after singleton deletion, with L1 error bounded by
\[
 e_0+4cM/w,\quad c=\xi p/(2κ),\quad
 e_0=\{1.5(\xi p+3κ)w+\chi/2+2s(4D\tau^2+w)\}/(κ\tau),
 \quad\chi=\log(a_+a_-)-E_\mu\log(1-\kappa^2 f^2)\ge0 .
\]
For each t, use soft prior k=(1±τd)1_{S^c}, b=E k∈[1−1.5w,1], bD(kμ/b||μ)≤2(4Dτ²+w). Log trial ratios ℓ± have means≤0 by true old price optimality, oscillation≤3κ, original stationary field shifts by (ℓ±−Eℓ±)/ξ. Apply exact original comparison at this actual k-prior and choose a real row outside S as above; its summed error is exactly the numerator. The difference of shifted fields is φ up to an irrelevant constant. Since payoff is bilinear in SAME contrast t and the ordered selector pair and both feasible sets compact convex, minimax buys one pair for all t in this FIXED field test. Thus distance Δ of φ_a−φ_b in L1(P) from the bounded signed ineligible fields cΣ(Ω_+−Ω_-)U satisfies
\[
 J\ge w^2[\Delta-e_0-4cM/w]_+^2/(4c^2 C_0).
\]
No premise χ=O(κ²) unless the actual symmetric flex is feasible without normalization. At the actual maximizing sets I±, \(\log(a_+a_-)\le a_++a_--2=\kappa(\sum_{I+}uf-\sum_{I-}uf)-\sum_\pm(1-u(I_\pm))\). This measures the compulsory true rank-face polarization on cold fields. Same for actual clique trials. Independent audit verified both minimax scopes; no transfer of tangent space between owners.

Finite optimizer countercheck: in the Cayley13 ±1,±5 and standard Paley13 ±1,±3,±4 fixtures, enumerated all 8191 nonempty vertex subsets. Saturated stable/clique indicator matrices both have rank 13 over F31 (39 size-4 sets and 26 edges for Cayley; 26 stable triples and 26 clique triples for Paley). For uniform true optima, strictly positive symmetric barycenter of all these saturated sets makes the old fixed-prior KKT direction interior to its normal cone. Both old price optima can therefore stay exactly constant for all sufficiently small true prior perturbations, G_+=G_-=0 locally. This refutes a generic positive-curvature assertion even at exact finite optimizer, not the hard asymptotic gate.

**First remaining implication:** derive positive actual projected joint placement, or strict rank-curvature excess in (69.17), from fixed H and the full positive original owner in the ordered/nested cold histories. Neither bounded ordered-code complexity nor small adaptive rent nor positive curvature is assumed. The actual median rectangles need measured inverse-price payment on their same history. General EH OPEN.


## 6. Native-width neighbor twins, no total inverse-price cutoff

For fixed actual x and common q with qx+, retain old x-negative q-positive marker subpriors. On T=D∩N(x) use literal submeasure d(z)=m_z/u_z, A_a=T∩N(a), B_b=T∩N(b), r_a=d(A_a), r_b=d(B_b). Put
\[
 \psi_{\rm nat}=\int\alpha'\beta'\,\min(1,d(A_a\setminus B_b))\min(1,d(B_b\setminus A_a)).
\]
Under the actual original history cap and true common kernel q≤L_q m_q/u_q, averaging over real x,q of this quantity is ≤the stated L0 Lq times original scalar J (include product-plant transfer or guard loss only if actually supplied). No division by total d(T) is used.

On any shared native-width bin of diameter δ≤1 with actual marker masses A,B, all but fraction θ=ψ_nat/(AB δ²) of bin product have d(A_a△B_b)≤3δ: the symmetric difference is |r_a−r_b|+2 min of the two private contents. If θ small, select true a*,b* mutually good with conditional bad fractions O(√θ) on each side by Markov. Retain their genuine good partners. Every selected B-profile is within 3δ of a*, every A-profile within 6δ by triangle via b*. Both original selected marker pools therefore nearly agree with ONE actual profile on this literal apex's physical stock, in INVERSE-u measure, even if total d(T) is superpolynomial. Positive wrong bills with original m are dominated by d; negative native still needs v or a real price ratio. On a separated native-width sector |r_a−r_b|≥δ, at least one private content ≥δ pointwise and the capped smaller content has aggregate ≤ψ_nat/δ. This refines raw median structure in a measured aligned sector; it does not force the aligned sector or pay the negative/repricing step.

## 7. Retaining logarithmic radius gives a stronger original curvature gate

Use exactly the normalized core and contrast of §5; set λ=s/ξ, T±=E_{ρ±}R−1+(G±−sD(ρ±||μ))/ξ. At hard scale λ≤1, T±∈[−1,log1.5]: lower by EρR≥1/2, G≥0 and D≤log1.5, upper by full original comparison and ρ≤1.5μ. Choose exact w as before. For every deleted S of mass≤w, e≤1.5w, static score split in §5 yields
\[
 (1-e)\log[p\rho_\pm(N(z))]
 \ge T_\pm-\lambda h(e)-e\log p+(1-e)\log(1-e)
\]
for a true positive open row rooted outside S. Indeed the baseline old comparison on the remaining normalized prior gives p y≥exp(−1−λ log 2), while its largest atom≤2pM≪1, so a singleton cannot supply radius. Take positive maximum open row (at least true y) and restore omitted nonnegative original prior. Thus good actual roots have width>w, supplying ordinary capped actual selector PROBABILITIES separately for the chosen t.

Define
\[
 B_\pm=\sup_{\Omega\ {\rm prob},\,\Omega\le m/w}
 E_\Omega[p\mu(N(z))\ \pm \tau p E_P(t_h U_{hz})],
 \quad \delta=\tau p\sqrt{C_0 J}/w,\quad
 E_0=2\lambda h(1.5w)+3w(\log p+3).
\]
Since e≤1.5w, T≥−1, the preceding lower bound after division is at least T±−E0. The row mass for ρ_\pm equals pμ(N(z))±τp E_P(t K_hz); masking eligible records loses at most δ via the true ordinary cap. Therefore B±+δ≥exp(T±−E0)>0. Multiply and cancel original active R:
\[
 (B_++\delta)(B_-+\delta)\ge
 \exp\{[G_++G_- -s(D_++D_-)]/\xi-2E_0\},              \tag{69.18}
\]
where D± are actual KL(ρ±||μ). This retains actual near-active row deficits and a signed ineligible response; it can have a strictly positive quadratic log-price receipt even if both static repricing gains vanish. No universal positive deficit is forced. The support functions are tested at fixed t, not one nonlinear minimax law all contrasts.

For the explicit Cayley13 original fixture a=0,b=4, true cores (x,q)=(6,5),(7,12),(10,5),(11,12) but no full three-wing. For tilts ρ±=μ±τ(δ0−δ4), τ≤1/156, the combined G±=0 exactly. Start uniform laws over 39 saturated stable four-sets and 26 edges. Exchange 4τ probability per pair: {[0,2,6,9]−[2,6,9,12]}+{[2,6,8,12]−[2,4,6,8]} gives indicator e0−e4; reverse for minus. With u=1/4 this gives ρ±. Clique shift 2τ from [4,5]→[0,5] or reverse with v=1/2. All old packets nonnegative, so both fixed-prior old price optima stay exactly old at these actual directional tilts. Thus rank curvature alone cannot be demanded even for this genuine finite directional history. No contradiction to positive hard regime.

**Next attack:** enforce a polynomial deficiency in (69.18) from a literal bounded-word dictionary or the anchored ordered H-v alternative, or show that the simultaneously required old common-arm projection invoice is small after the compensated adaptive planting of companion §7. This requires full hard original comparisons on the same conditional donor/apex history, not a random independent reassembly. OPEN.


## 8. Broad one-bank marker-profile code from the original hereditary radius

Fix actual broad S⊂D' with σ=μ_S and w=μ(S)≥p^-B, and real original product marker priors τ_A,τ_B. Select a simultaneous degree band of width δ=p^-j for both marker degrees d_i(q)=τ_i(N(q)); at most O(δ^-2) bands, so a heaviest band is still polynomial-width (or account for each chosen restriction). Let Δ_i(q,x)=τ_i(N(q)\setminus N(x)). On the literal positive donor pairs qx+, test those with BOTH Δ_A,Δ_B≥δ. If their actual ordinary product mass e≥poly, sample q,x on these pairs before drawing original product markers. With success ≥δ² e they have q word11, x word00, qx+. To restore original R, for each marker pair the q-marginal is bounded by μ_D'/μ_D'(S); pairs with R/(τ_A τ_B)<r contribute at most r/μ_D'(S), since planting formula R≥τ_Aτ_B μ_D'(N(a,b)). Remove at measured inverse-power r. All common history/arm caps paid after this actual restriction. For requested marker sign the measured guard must be paid; otherwise split true sign. This is a common seed, not a private spoke construction.

If the actual separating mass e is negligible at the selected precision, define true balls B_i(q)={x in S:τ_i(N(q)△N(x))≤3δ}. Because degree-band differences≤δ, every nonseparating positive arc lies in at least one such ball. Define U={q:Σ_iσ(N(q)∩B_i(q))<ℓ}, α=σ(U). If α≥p^-D for arbitrary fixed D, the full original hereditary radius floor on the actual subsets of U gives internal positive product mass≥α²(wα/2)^λ/(4ep), where λ=s/ξ: otherwise at least half the actual U labels have row into U below \(wα(wα/2)^\lambda/(2ep)\); apply the old floor to that half (hard atoms too small) for contradiction. All U² positives except separating arcs are near-neighbor arcs, so this lower bound≤ℓα+e. Taking \(\ell=p^{-D}(w p^{-D}/2)^\lambda/(8ep)\) excludes α≥p^-D when e is negligible. Thus except p^-D of donors q, one real marker bank has a physical POSITIVE near-neighbor set of σ-width≥ℓ/2=p^{-O(1)}, regardless of the ultrafine old price. Choose a real z from that set BEFORE any further tests. It predicts q's original exterior marker word on that chosen bank within 3δ weighted error, with ordinary conditional cap 2σ_z/ℓ on actual z and code information O(log p) against uniform side × σ by log-sum. All actual qz+ and bank identities retained. Equivalently greedy disjoint balls radius3δ on each chosen bank give a polynomial dictionary at radius6δ, using actual physical centers and triangle inequality. This is a genuine external one-bank code from the hereditary original radius rather than from low atom-age. It is not Dot3 R97's same-bank ineligible-row code; all error bits on the other marker bank remain unknown. Either a true common seed (which may already exist in the strict program) or this one-bank approximate dictionary; neither alone gives private spokes.

A related old positive price test for any two actual code partitions of one real stock with prior σ: put \(E=\sum_{z\sim y:\ A(z)\ne A(y),B(z)\ne B(y)}\sigma_z\sigma_y/\max(u_z,u_y)\), ordered pairs. For 0<c≤1/8 choose independent proposals \(c\sigma_z/\max(\sigma[A_z],\sigma[B_z],\delta u_z)\); remove any sharing either code class (conditional survival≥1−2c), then a cheaper endpoint of every residual TRUE edge. Old stable budget yields
\[
 c(1-2c)E_\sigma[u_z/\max(\sigma[A_z],\sigma[B_z],\delta u_z)]
 \le1+c^2 E/\delta^2 .
\]
Each class proposal sum≤c, all deletion costs summed once, and the denominator bound gives the actual inverse-max error bill. Thus if the independently measured off-code positive native bill is tiny, one of the true classes has σ-mass≥δu_z except fraction≤(δ+c²E/δ)/[c(1−2c)]. If E=0 the matching polytope on the two word partitions gives the sharper expectation bound ≤1 (every true matching is stable). No claim that canonical absence supplies E=0 or small E: nested distinct code vertices may be adjacent.

Additional finite Cayley13 check of (69.18): on the four h=(x,q) of §7 the smaller actual eligible wing E_h is empty, U=K. All rows have pμN=1; two positive-only roots {1,8}, two negative-only {3,9}, each sign stock mass 2/13. For w≤1/8 the exact B+=B−=1+τp|E_P t| for any |t|≤1; G±=0 on the displayed tilts using exchange increments with multiplier |E_P t|. Thus no guarded curvature or log-radius violation even for these finite genuine histories. Not a hard asymptotic counterexample.


## 9. Ordered forbidden-pattern exit for 2-connected targets, conditional on actual age

For fixed H 2-connected (or complement 2-connected), let F=H−v and prescribe any ordering of its r≥2 vertices. There exists a finite H-free graph B such that EVERY ordering of B contains that prescribed induced ordered F. Construction: take a linear r-uniform hypergraph on large n with Berge-girth>h=|H| and m≫r! n log n; independently uniformly relabel the copy of F installed in each hyperedge, no foreign edges. Existence of hypergraph by elementary random alteration: m~n^{1+1/(2h)} independent uniform edges, expected number of length-l Berge cycles for 2≤l≤h is O_{r,h}((m/n)^l)=O(n^{1/2}) (duplicate edges also deleted, with comparable expected cost); remove one edge per short cycle. For any fixed ordering probability no correctly ordered installed copy≤(1−1/r!)^m, union bound over n!. On an induced set of at most h vertices, incidence of the true edge-covering hyperedges cannot have a Berge cycle (distinct graph labels on a cycle would give length≤h). It is a forest of blocks intersecting in at most one label; every 2-connected induced subgraph fits inside one hyperedge, of at most h−1 vertices. Thus actual H omitted. For complement-2-connected apply same construction to complement then complement the resulting B, keeping prescribed order. This finite unordered B therefore cannot occur in a guarded donor chain of §2, because its order realizes F with all v-nonneighbors before v-neighbors and a real marker completes H. The critical scope: B need NOT be a present type in the already minimized stabilized hereditary age, and a sampled chain need NOT have a paid broad cofiber. No unconditional age or width advancement inferred. This is an explicit new structural handoff on the ordered branch.


### Late extension to prime H (received after audit main pass; proof checked at graph level)

For prime H on h≥6, if neither orientation is 2-connected, both are connected (by primeness), and one orientation G has a 2-connected induced L on h−1 vertices with its remaining vertex a leaf. Proof: take cut vertices a in G, b in its complement. They are distinct (disconnection of G−a implies connectivity of its complement). Let W=V\{a,b}. Both orientations on W cannot be connected: then b isolated relative to W in G because a is cut, while a isolated relative to W in complement because b is cut; connectivity of G and complement would force ab both present and absent. Swap orientations if necessary to have complement[W] connected. Then a is G-complete to W, ab is G-negative. The union of components of G−a outside b's component is a module in G (a sees all, other exterior labels see none), so prime makes it singleton c, a leaf. Write Y=V\{a,b,c}. G−{a,c} is connected and b has a neighbor in Y. If b has at least two such neighbors, G−c is 2-connected: removing a leaves b's component connected; deleting b or any y leaves connectivity via a and a surviving b-neighbor. If b has exactly d as neighbor in Y, complement−a has universal c and b sees all Y\{d}; deleting c still leaves connectivity unless d is G-complete to Y\{d}. All other deletions harmless via c. In that exceptional case Y\{d} is a real module of size h−4≥2 (G-complete to a,d and anti to b,c), forbidden. Thus complement−a is 2-connected and omitted a is its leaf. Choose v in L; H−v in the relevant orientation still contains the leaf and cannot contain L, of h−1 vertices. The same high-girth hyperedge construction now omits H since every occurrence of 2-connected L would fit in one F=H−v hyperedge, impossible. Complements restore the desired orientation/order. Hence every prime h≥6 has an order-universal tester B for a suitable v. Small prime h≤5 are not needed in a minimal-bad argument by known EH results; not an assumption of general closure.

Quantitative use on actual sampled chart: if b=|B| true iid donor labels induce B and all their A-words and all their B-words are distinct, then absent any physical crossing their order is monotone and one genuine separating marker realizes H, impossible. Therefore \(\Pr(\text{ind. }B)\le\binom b2[\Pr(U_1=U_2)+\Pr(V_1=V_2)]+\Pr(\text{crossing})\). Still must show tester B occurs at polynomial mass in the already stabilized age on SAME paid chart, or that one-bank signature collisions pay an actual original rank violation. This late graph-level improvement is not an independent full-optimizer audit or closure.
