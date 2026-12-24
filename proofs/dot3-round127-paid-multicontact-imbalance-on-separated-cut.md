# Round 127 — Paid multicontact imbalance on the original separator scopes

**PARTIAL / Narrow-role width OPEN.** R126 excluded broad two-sided compulsory ONE-contact cut systems whenever their actual required-sign graph admits a cheap real separator. We now REMOVE that one-contact assumption from the extraction step: under the same measured two-sided occupancy and a quantitative cheap-separator condition, the full original optimizer instead forces a paid law of actual unbalanced compatible packets, and hence actual distinct same-cut triples with two contacts at one endpoint. All the named roles remain in the GIVEN banks; no foreign tester or moved receiver is used. This is a joint physical extension receipt, not yet native product-arc width.

HEADs synchronized: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 50c8b97d1b4f4d954feb6d3dee64cbe15c4d0d2d, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R105.1–3 original retained price and clipped near-packet law, R106 global center cancellation, R126 actual cell directions/separator theorem. No new agents or Lean.

## 1. Physical cut, actual separator and mask variance

Use the full old optimizer of R105, with m,u,v,p=1/y, eta>0, 0<s<=1/4096, xi>0, t=s+xi<=1, R=pi/m, E_m R=1, stationary
    log(uv)=s log m+eta-xi log p+xi(R-1).
Use one specified disjoint real pair X,Y with required literal sign e, full actual required-sign cross graph E_cut, compatible old price w=v for e=1 or u for e=0. Suppose every actual label in either bank has compatible outside gap at least kappa when the opposite bank is forbidden:
    max{w(J): J an actual compatible packet through z,
                    J avoids the opposite bank}<=1-kappa,
where 0<kappa<1. This is a measured condition, not inferred from a weak-law seed.

Let F be a real subset of X union Y. Take any collection of entire connected components C_i of E_cut[(X union Y) minus F] with old mass at most b<1. One may omit other components. Choose numbers
    0<ell<=ell_i<=min_{z in C_i} w_z,
and on C_i set g_i(z)=ell_i/w_z if z in X and -ell_i/w_z if z in Y, zero elsewhere. Define
    W=sum_i sum_Ci m_z g_i(z)^2,
    B_i=sum_z m_z g_i(z),
    V=(W-sum_i B_i^2)/4 >= (1-b) W/4.
We require V>0, which is an exact measured variance on the OLD labels. No comparability of ages in other components is needed. Draw independent fair signs zeta_i, set g=sum_i zeta_i g_i, Bbar=E_m g, h=(g-Bbar)/2 globally. Then E_m h=0, E_zeta h=0, |h|<=1, E_zeta E_m h²=V.

For 0<q<min(1/2,kappa) put
    delta=q² V/(1024 xi),
    beta=exp[-2 delta² y/(q² b)],
    Delta_F=m(F)+xi pi(F).
Assume the measured payment conditions
    Delta_F<=q² V/2048,    beta<=q² V/65536.              (127.1)
As in R126, for any actual binary original atom or sparse row l of m-mass <=y the random coefficients of E_m(lh) are
    (1/2) sum_Ci m_z g_i(z)(l_z-E_m l),
whose squared sum is <=b y/4. Thus for rho=m(1+qh), removing each actual center whose atom or chosen open row fails (1+delta)y gives a random E with per-label removal probability <=2beta. Actual F is also deleted, with union counted once. Under the normalized retained prior the chosen sparse radius <=(1+delta)/(p r), where r=1-rho(E union F). This uses the original sparse orientation even if the required sign differs.

## 2. A joint old-price packet law with paid numerical imbalance

For a true compatible packet J contained in V minus F with w(J)>=1-q, if it hits X or Y, the measured gaps imply it hits BOTH. Because all bank labels in a homogeneous packet have the same literal sign e, every cross pair within J's bank labels is a TRUE E_cut arc, so those actual bank labels all lie in a single connected component of E_cut[(X union Y) minus F]. This is a statement about one actual record, NOT an assertion that paths are edges. Define the nonnegative numerical imbalance
    A(J)=ell_i | |J intersect X intersect C_i|
                     - |J intersect Y intersect C_i| |
if that component is among the selected C_i, and zero otherwise. Then A(J)<=w(J intersect B)<=1, B=X union Y.

**Theorem 127.1.** Under (127.1) there exists one subprobability law Lambda of actual (mask,J), with every J compatible and of old weight >=1-q on the retained physical graph, such that
    E_Lambda[w_z 1_{z in J}] <=3 m_z  (all original z),
    |Lambda|>=1-d-3qV/256,  E_Lambda(1-w(J))<=3q²V/256,
    E_Lambda A(J)>=q V/2,                                (127.2)
where d=m(F)+3beta. This statement remains true if original saturated packets had arbitrarily correlated exterior parts.

Proof. Apply exactly R105.1's actual one-rank reoptimization on V minus (E union F) at its genuinely normalized retained prior, and clip its saturated law back to the ORIGINAL old price as R105.2. Empty retained supports contribute no law. Write Delta for the log price improvement at the retained prior. Averaging R105.1, E KL(rho||m)<=q²V and E active linear term is zero. The deterministic deletion expectation E rho(F)=m(F) and random row bills E rho(E)<=3beta, E pi(E)<=2beta give the actual union charge bound
    E r Delta <= s q² V+xi delta+2 Delta_F+9 beta
                <= q² V/256.
The final estimate uses s<=1/4096 and (127.1), since 1/4096+1/1024+1/1024+9/65536<1/256. No old ranks or prices are transferred to a different owner. The clipped packet incidence and mean deficit satisfy exactly R105.2. By R105.3 and Cauchy over masks, the expected genuine contrast sum_J w_z h_z is at least
    q V - d - sqrt(8 (q²V/256) (3V/2)).
Discard all clipped packets with old deficit >q; their mass is at most 3qV/256 and each contrast has absolute value <=1. With d<=q²V/2048+3q²V/65536, the remaining contrast is >=q V/2. Pointwise old incidence <=2rho_z<=3m_z and the other two bounds in (127.2) follow. These are one joint law with per-mask mass <=1, not separately selected test packets.

For each remaining actual J the exact contrast decomposition is
    sum_J w_z h_z
        = (1/2) sum_i zeta_i ell_i
                  (|J intersect X intersect C_i|-|J intersect Y intersect C_i|)
                       - Bbar w(J)/2.
The first term is at most A(J)/2, by the one-component observation. Importantly WE DID NOT assume one contact per side, or balance of its label counts. The center term is paid by mass and deficit only: E_zeta Bbar=0, |Bbar|<=1, and M(zeta)=E_{Lambda|zeta} w(J) is a subprobability weight in [0,1]. Consequently
    |E_Lambda Bbar w(J)| <=1-|Lambda|+E_Lambda(1-w(J))
                        <=d+3qV/256+3q²V/256.
Combine with contrast >=qV/2 to give E_Lambda A(J)>=qV/2. This calculation charges the same cells and same actual old packet, not an independence approximation; QED.

Thus in the presence of the measured compatible gaps and enough funded separator variance, one-contact or other exact-count-balanced obstructions cannot persist. Unlike R126, failure need not just be called a contradiction because the one-contact hypothesis is absent: the positive imbalance is an actual paid witness.

## 3. Actual multicontact records on the SAME two banks

For a packet with A(J)>0, call its larger bank portion the majority; smaller the minority. Both nonempty, and the majority has at least two DIFFERENT labels. Choose a deterministic pairing of minority slots with a subset of majority labels (this is just a bijection of lists inside one already compatible packet, not pairwise construction of unknown edges). Let the remaining surplus majority list have length equal to the difference of counts. Give each surplus vertex x the mass ell_i, choose any distinct second majority vertex x' and a minority vertex y, with multiplicative weights w_{x'} w_y. Multiply by Lambda(mask,J). All choices are actual labels of the SAME retained packet, and signs e hold on ALL three pairs, including the two majority vertices. No new receiver outside X or Y is allowed. The sum of admissible second-majority weights is >=ell_i; the minority weight is >=kappa-q (delete its bank portion from the actual near-sat packet containing a majority label and apply the original gap). Consequently the resulting three-role sublaw P has
    |P| >= (kappa-q) E_Lambda[ell_i A(J)]
         >= ell (kappa-q) q V/2.                         (127.3)
Both majority orientations may occur. Keep the larger orientation to fix actual banks of all three roles, retaining at least ell(kappa-q) qV/4. Each record is a true distinct e-homogeneous triple with two vertices on one prescribed side and one on the other. The law carries the original full packet/anchor history if wanted, but the simpler width statement forgets that history.

Every nonempty role projection has the single-law old-price cap
    P_I(z_I)<=3 min_{j in I} (m_{z_j} prod_{i in I-{j}} w_{z_i}).
                                                               (127.4)
Indeed ell_i<=w_x for each surplus x; all other roles have precisely their old w weight. For each fixed role label the other freely summed role weights inside J are at most one, and that actual label's old weighted incidence under Lambda is <=3m. Hence all pointwise bounds follow simultaneously, for the full record as well as proper faces. This is not a product of independently selected witnesses. It pays actual old prices, but not the finer R62 native product cap m_a m_b/max(w_opposite(a),w_opposite(b)). No full mixed-sign template is claimed.

Instead one can use normalized selection of x',y to keep mass >=qV/2 before fixing orientation, with respective conditional density ceilings w_{x'}/ell_i and w_y/(kappa-q), and pooled source cap 3m, second-majority cap 3m/ell, minority cap 3m/(kappa-q). This is a useful exact tradeoff when the measured ell scales differ; neither variant silently drops a fine grade.

## 4. A quantitative fixed-grade cheap-separator alternative

Suppose all labels of B=X union Y lie on a single actual old grade a exp(-1/s)<m_z<=a, and a<=p^(-(1-o(1))/s). Let c=m(B), c,kappa>=p^-A a^(Bs) for some fixed exponents (different constants allowed). The old hard singleton floor implies
    w_z>=K m_z^s>=K exp(-1) a^s, K=exp(-xi)p^-xi.
We need NO one-contact hypothesis. If the literal required-sign cut has treewidth at most any fixed k, use R126's elementary real bag separator with b=sqrt(a), m(F)<=O_k(sqrt(a) log(1/a)), Delta_F<= (1+xi p)m(F). Select all residual components and ell_i=min old w in each, so ell>=K exp(-1) a^s and W>=ell² m(B minus F) since w_z<=1. Thus V>= (1-b)W/4 has fixed polynomial/atom-power lower bound and c is not lost (m(F)<<c). Take q=kappa/4. Then q²V is a^o(1) bounded below on this scale in the logarithmic sense log(1/(q²V))=o(log(1/a)); Delta_F=a^(1/2-o(1)) is much smaller. The chosen beta has exponent 2 delta² y/(q² b) = a^(-1/2+o(1)) or larger, since xi<=1 and p is a^-o(1). Both (127.1) follow for large p. The law (127.3) therefore has fixed polynomial/atom-power MASS on the same banks, and all old-price caps (127.4). This conclusion applies to arbitrary fixed H at the ORIGINAL specified grade; it is a cut structure lemma, not an assumption that H itself has small treewidth.

More general separated ages are covered by the explicitly measured variance and ell in sections 1–3 (do not assume their grade lower bounds). The bounded-treewidth route above can equally be replaced by any verified separator with b and Delta_F satisfying (127.1). R126's one-contact regime would have zero imbalance in every retained near packet; (127.2) provides the strict contradiction. Without that regime we get actual multicontact supply rather than a false universal contradiction.

## 5. Audit and what this does NOT settle

The new step extracts a jointly paid extra physical label on the very requested bank, provided actual cheap separation and both compatible occupancy gaps. Previous R106 supplied a third splitter which could be in an unwanted foreign stock; (127.3) keeps both additional contacts in the prescribed two banks, with all three required-compatible signs. It uses no existing native arc law. It does NOT certify native atom-power pair or full projection caps: old-price ceiling w_z may greatly exceed the atom-power scale m_z^(1-ds). The lemma produces at least two labels of one sign in one packet but gives no arbitrary number or arbitrary internal signs. The full R62 gate still requires handling missing compatible gaps, the no-cheap-separator possibility, and converting this old-price witness to native record caps.

Finite deterministic JS checks on actual disjoint-clique compatible fixtures with variable old prices, two named physical banks and explicit saturated laws: 160 graphs, 711 actual near packets, 711 imbalance bounds, 6,480 genuine distinct same-bank wedge records and their three signs, 14,484 original-price projection caps, 160 mass comparisons (157 strictly positive lower bounds). The analytical reoptimization/deletion proof uses the actual R105 estimates and actual old radius, not numerical guesses. No Lean/new independent worker.

First remaining implication: from an actual weak required-sign law in arbitrary fixed-H full optimizer cofibers, obtain polynomial native product-arc-cap mass or a strict original-score violation. R127 strengthens the separator-cheap branch from a one-contact obstruction to a real multicontact law on the required banks, but neither a two-sided occupancy lower bound nor cheap separator has been proved in general, and the projected native tariff is unestablished. Narrow-role width OPEN; general EH OPEN.
