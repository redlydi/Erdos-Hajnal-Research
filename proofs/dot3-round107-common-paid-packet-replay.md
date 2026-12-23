# Round 107 — A common paid packet law for every diffuse weak cut, with exact pair replay

**PARTIAL / Narrow-role width OPEN.** R106 provides a law depending on one supplied weak pair flow, whose output may retain only a small fraction of that flow. We now use the full finite convex family of old-price near-saturated laws and minimax to get ONE common packet law that works uniformly over all actual diffuse legal flows on a whole prescribed physical cut. After a genuinely small old-mass vertex trim, EVERY surviving required-sign pair has a positive quantitative normalized packet separation. Thus every weak law on the surviving cut admits actual distinguishing triples with its original pair marginal EXACTLY retained and paid tester unary, not merely a sublaw obtained separately for that weak flow. A fixed genuinely cheap excluded set can also be avoided from the outset. This is a joint same-owner replay result; the pair marginal is still the input weak law, not a native product cap.

HEADs: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 5a7514dd55b5ce81fe9136ec62d8af6d4d391476, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Other three unchanged since R106. Read original R105/R106. No six-worker or Lean run.

## 1. Uniform finite exit lemma, with a genuine exclusion budget

Work with exactly the full original R105/R106 optimizer m,u,v,p,s,xi, t=s+xi<=1, original eta>0 and pi=mR. Fix true old homogeneous rank type w, actual B with old width c and largest atom a<=1/2, and an arbitrary actual undirected graph E of allowed distinct physical pairs inside B. In particular E may be the required-sign interface between given disjoint banks X,Y; all edge bits in E must be actual. Fix a genuine forbidden tester set F of old labels, and remove from E any pair incident with F. F need not lie inside B. Keep the prices and prior on the original entire owner.

A weak law L on undirected E has endpoint-incidence load <=D0 m for D0>=1. Fix g0>0 and consider all such L of mass EXACTLY g0. Assume 0<s<=1/4096, 0<q<=1/2. Define
    V0=g0^2/(32 D0^2 c),
    delta0=q^2 V0/(1024 xi),
    beta0=exp[-delta0^2 y^2/(q^2 a min(c,y))], y=1/p.
Assume beta0<=q^2 V0/65536, and for fixed F assume
    4m(F)+2xi pi(F) <= q^2 V0/2048.                            (107.1)
F empty is allowed. This is a genuine old-cost exclusion condition, not an arbitrary externally pinned support transfer.

Let mathcal P be all subprobability laws lambda on actual homogeneous packets J avoiding F, with w(J)>=1-q and
    sum_J lambda_J w_z 1_{z in J} <=3m_z for every old z.
This is a finite compact convex polytope, containing the zero law (all packets are real subsets). Define o_z=w_z/m_z, and the same-law normalized separation of an actual undirected pair
    k_lambda(x,z)=min(o_x,o_z) sum_{J: |J intersect {x,z}|=1} lambda_J .
Always 0<=k_lambda<=6 from the two old unary caps. No packet membership independence is assumed.

**Lemma 107.1.** For every weak L of mass g0 in this family there is a lambda in mathcal P with
    sum_E L(x,z) k_lambda(x,z) >= q g0^2/(64 D0 c).            (107.2)

Proof. R106 works with arbitrary undirected E, not just a bipartite graph: the symmetrized true law has incident load <=D0m, and the price-reversible walk P has conductance w_xP_xz=L(x,z) min(o_x,o_z)/D0. All the variance and row arguments of R106.1 use only those real incoming and outgoing bounds; d>=g0/D0 and Vh>=V0. In particular beta at its delta=q^2 Vh/(1024xi) is <=beta0. In addition to actual exceptional rows, predelete the genuine fixed set F in every mask. With zeta=(1+q)m(F), the extra expected deleted mass is <=zeta and the extra expected original gain bill in (105.1) is <=(s log2+t)zeta+(1+q)xi pi(F)<=4m(F)+2xi pi(F). Hence under (107.1), E r Delta<=q^2 Vh/256: coefficients s+1/1024+9/65536+1/2048<1/256. The actual averaged target contrast loses at most 3beta+zeta. After the same reoptimization, clipping and near-saturation trimming as R106, the old label incidence cap still holds, packets avoid F, law mass >=1-3beta-zeta-3qVh/256, actual old rank deficit <=3q^2 Vh/256, and the averaged contrast >=qVh/2. The last inequality follows from 1-sqrt(12/256)-3/256>1/2 plus the displayed tiny bound on 3beta+zeta. Charge the exact global centering as in (106.6) with missing mass and rank deficit including zeta: the total genuine exit mass is still >=qVh/2. Forget the auxiliary masks. By exact price reversibility, the exit for a pair xz is its conductance charged precisely when J contains EXACTLY ONE endpoint. Thus total exit is exactly (1/D0)sum_E L k_lambda, proving (107.2). Every deleted vertex and its rank price is from the old owner, never an edited graph. QED.

## 2. A single shared packet law by minimax; real bad-edge cover

**Theorem 107.2 (uniform packet separation).** Under the conditions above there exist ONE lambda in mathcal P and an actual vertex set Z inside B minus F such that
    m(Z)<2g0/D0,
    k_lambda(x,z)>= theta0 := q g0/(128 D0 c)
    for every actual allowed pair with both endpoints outside F union Z.      (107.3)
If E is bipartite, including an actual prescribed two-bank cut, the stronger bound m(Z)<g0/D0 holds. The same lambda and trim are valid for every weak law on the surviving pairs, including many tagged histories. No collection count appears.

Proof. If no feasible weak L of mass g0 exists on E, the actual maximum fractional edge matching under vertex capacities D0m is <g0. By finite LP duality there is fractional vertex cover of cost <g0 under D0m; take all actual vertices of cover variable at least 1/2, covering every edge at cost <2g0. On bipartite E use exact weighted maxflow/mincut integral vertex cover, cost <g0. Take lambda=0; the surviving-edge statement is vacuous.

Otherwise the feasible L family of mass g0 is nonempty compact convex. The payoff F(lambda,L)=sum_E L k_lambda is bilinear in finite coordinates and Lemma 107.1 says min_L max_lambda F>=qg0^2/(64D0c). Finite convex minimax gives one lambda with min_L F>=qg0^2/(64D0c). On the actual bad edge graph E_bad={xz:k_lambda(x,z)<theta0}, if a weak flow of mass g0 existed, its payoff would be <theta0 g0=qg0^2/(128D0c), contradiction. Therefore its actual fractional matching max <g0. Apply the same true vertex-cover dual and half-threshold rounding, or bipartite exact cover, to get Z. All pairs remaining after this SINGLE real vertex deletion have the pointwise lower bound. QED.

Notes. This is not a minimax that postulates a common full placement law: the convex packet family is defined independently by true homogeneous sets and original unary constraints, and (107.2) is proved using exact old original optimizer comparisons for each dual weak law. We do not demand a simultaneous realization of all pair separation events in one packet. The conclusion is a single probability distribution (subprobability is enough) with uniformly positive per-pair separation, not a global tuple of all roles. F and Z are not newly chosen physical banks; they are explicit deletions within the original ones.

On a given old weak law L of mass g, endpoint load<=D0 m, the deleted old matching mass on bipartite E is <g0; in arbitrary E it is <2g0, by the incident marginal cap. Thus with g0 a fixed fraction of g we retain a fixed fraction of actual pair supply, not a separate trim for each edge or history.

## 3. Exact pair replay and paid conditional tester law on the same owner

Choose w compatible with required sign e (w=v for e=1, w=u for e=0), and assume all allowed surviving vertex labels have w_z>=2q. Let w_min be their minimum. Now let L' be ANY nonnegative weak law on the surviving E, with incident loads <=D1 m (D1 can differ from D0). Its mass is arbitrary. It may have any tag distribution, as long as each tagged history under discussion has this same verified marginal bound, and uses the same fixed cut/trim.

**Theorem 107.3 (exact replay from a common law).** There is an actual joint extension of L' to oriented (x,z), a true global near-saturated packet J and an actual tester t, all physical, such that
    unordered pair marginal is exactly L',
    x in J, z not in J, t in J,
    x,z,t distinct, t not in F,
    xz=xt=e, zt=1-e,
    pooled tester marginal <=[6 D1/(theta0 w_min)] m_t.        (107.4)
The conditional J kernel is the SAME for every L', independent of its tag. Its construction incurs no multiplicative pair-mass loss. If a direction is prescribed, the two directions of this output sum to the original pair law; we do NOT guarantee both directed outputs individually carry positive mass.

Proof. For each actual surviving pair, draw J with probability lambda_J min(o_x,o_z)/k_lambda(x,z) on the true XOR event. Its sum exactly one by definition and (107.3). Orient with x the endpoint actually in J, z outside. Then the actual receiver-specific true conflict set C_z={t in J:G(t,z)!=e} has old w-weight >=w_z-q>=w_z/2 by adjoining z to J after deleting C_z. It excludes x since xz=e. Draw t proportional to w_t on this actual set. This yields exactly the stated pair and sign conditions. It is not assumed the tester is in a prescribed third bank.

For fixed genuine J, summing over all actual XOR pairs, each oriented source x in J, gives
    sum_{xz XOR} L'(xz) min(o_x,o_z)/k_lambda(x,z)
       <= (1/theta0) sum_{x in J intersect B} o_x sum_{z!=x} L'(xz)
       <= (D1/theta0) w(J intersect B)
       <= D1/theta0.
This uses actual incident caps, not independence of histories. Conditional tester probability <=2 w_t/w_min times 1_{t in J}. Multiplying by the above bound and averaging over lambda, apply its original weighted incidence <=3m_t. This proves (107.4). The very same kernel can be applied conditional on each tag with its own VERIFIED D1, so that tester unary is paid at the corresponding original conditional scale. For a law whose aggregate (rather than each history) load alone is bounded, only the pooled unary is guaranteed. All old pair projections survive exactly on the same physical pair. QED.

In ultrafine grades a<=p^{-(1-o(1))/s}, the beta condition is uniform eventually whenever q and g0/D0 have fixed atom-power lower bounds p^{-C}a^{Cs}. If F is a fixed finite set of actual excluded labels of max atom at most M, its old bill is <=(4+2xi p)|F|M since pi_z<=pm_z. Such a set can be excluded whenever this actual bill meets (107.1); there is no assertion that arbitrary supercoarse pinned vertices automatically meet it. The theorem simultaneously handles arbitrary old odds and all given weak flows on the cut under the specified finite scales.

## 4. Audit, limits, and remaining implication

Finite JS checks: 295 real disjoint-union-of-cliques stable packet fixtures with true old incidence law; 4,244 exact pair replay comparisons; 113,197 actual tester sign and distinctness checks; 2,609 tester original-cap tests; 295 exact bipartite maxflow versus exhaustive weighted bad-edge covers; 295 numerical center/exclusion-budget tests. These check the algebra and physical kernels on finite examples, not full optimizer existence or a general H theorem. No Lean certificate.

The genuinely new conclusion over R106 is a shared law and one real vertex trim supporting **every** bounded-incidence weak pair law on that interface, including conditional laws of many histories, preserving the original pair marginal exactly. It is not the mere existence of separately selected witnesses for each desired pair. Nonetheless, its input pair may still be a matching-concentrated weak law. Since (107.4) preserves it exactly, it cannot by itself turn that marginal into native pair caps. Conditional t given a specific pair has the exact physical law described above but its unconditional old unary cap does not imply the needed full atom-power triple projection cap after pinning that very pair. Nor is the tester forced into a fixed third-role bank; F excludes cheap actual labels but does not force its complement to equal an arbitrary specified bank. The first open implication remains: from fixed H and the exact original optimizer, turn the new common paid packet witness kernel into a polynomial native legal replay on the SAME fixed physical roles, or a strict original score violation. No claim of arbitrary H closure or fixed-bank role supply. Narrow-role width OPEN; general EH OPEN.
