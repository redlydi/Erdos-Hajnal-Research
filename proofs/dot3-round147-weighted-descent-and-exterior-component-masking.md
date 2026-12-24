# Round 147 — Weighted rank-descent stopping, independent exterior masks and age-adaptive capture

**PARTIAL / Narrow-role width OPEN.** R146 removed latent context disclosure on protected repair components, but required a uniform retention fraction and a fixed rank drop. This round proves a weighted variable-descent theorem (including actual per-child leakage bills), and a new exterior-component masking mechanism: a random physical mask chosen independently of original labels and comparison packets can turn previously unprotected components into product-dominated rank descent. The rate is chosen from a fixed dyadic distribution, so different actual context rank deficits can pay their own masking loss without conditioning the reference on the weak tag. This closes the finite descent bookkeeping in a genuinely age-dependent measured sector. It does NOT force that sector on arbitrary fixed banks.

Synchronized HEADs: Dot1 d66c161cf3f2f6795503f5e5f95b8dfa2b92589c (R79 final), late 32f156de9baef0c49fcc9268e99b538791b3c949 (R80 new proofs); Dot2 c55babbb21dccf959f87891b66cedc0208049362 (R67 unchanged); Dot3 2e21848a6f4a1950091c4b4398ba4d26d28f4215; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read R79 stochastic preimage, persistent threshold, relative prices, exact fixed-H matching trap and independent audit; new R80 ghost guards/context entropy and private boundary proofs. R80 extends R146 to adaptive INTERNAL separators with measured bounded leakage; this round supplies an EXTERIOR mask mechanism and variable rank-loss credit, which can accept such a measured leakage bound. Neither R79/R80's original R35 nearwhole Hall nor strict-private boundaries are imported to this logcard descent. No new agents, no Lean.

## 1. Weighted stopping lemma: actual variable rank payoff, branch cost and leakage

Use ONE actual original owner m, old unit prices, true rank product R(B)=U_B V_B in (0,1] for nonempty actual B, and old floor
    R(B)>=K_0 m(B)^d, 0<K_0<=1, d>0.
On logcard d=3epsilon, m_x>=m_min=c1/n. More generally use actual positive m_min. Input actual weak sublaw f0(h,x,y)=p_h f_h(x,y), mass G=sum p_h>0, real pinned disjoint cofibers and literal original history bits, normalized genuine f_h; original root marginal sigma_h<=D m. No full joint cap needed. Let branches be actual nested cofibers B_node=X_node union Y_node, retained original x,y, true rank product R_node. Outer original history and successive latent contexts determine nodes. At a node an *independent-of-current-tag* reference child probability R_ref(k|node) is allowed to depend on whole measured node law. Along paths write product reference r_h(node). All stopping/continuing decisions determined by node, not sampled old pair labels hidden inside it.

Suppose each nonwarm node has actual child sublaws P_child(h,x,y,k) with true product domination up to a known factor C_{node,k}>=1:
    P_child(x,y,k)<= C_{node,k} P_node(x,y) R_ref(k|node).
If C>1 THIN THAT CHILD once by 1/C. Denote retained child mass p_child'=p_child/C, where p_child is before this extra thinning. Conditional law inside a child is unchanged by that constant. All physical rank/deletion hypotheses must hold for actual retained child. Reference domination now exact, as in R146. This does not assume leakage is paid for free: it changes the actual retained mass used below. Can use any more precise true sublaw instead of uniform thinning if proven.

Fix a credit exponent a>=0 with a<1/d and constants q0 in (0,1), lambda_gain>0 (take <=1). Suppose all retained children of a nonwarm node have TRUE rank product R_child<=q0 R_node, and satisfy the **one weighted original rank payment**
    sum_k p_child' (R_node/R_child)^a >= lambda_gain p_node.
                                                               (147.1)
This replaces R146's constant mass retention + fixed rank ratio: a rare stronger actual rank descent may pay a larger thinning, but all on SAME old tag/owner. No need lower bound on each p_child or bound on number of children. Equivalently before leakage thinning the sum includes the divisor C_{node,k}. In the simple case R_child<=q R_node and mass fraction >=eta, suffices eta q^-a>=lambda_gain. In particular variable local gaps, masks and leakage can enter the exact same invoice.

Warm nodes mean the desired TRUE native maxflow on actual node conditional priors (literal e, original w and old actual banks) has mass >=g>0; stop there. Assume every nonwarm branch satisfies (147.1), no uncharged escape.

**Theorem 147.1.** If lambda_gain>q0^(1/d-a), put
    J=ceil[ log(2D K_0^(-1/d)) /
                  log(lambda_gain / q0^(1/d-a)) ],
    u0=(K_0 m_min^d)^a.
Then native old-history law on EXACT original prescribed banks has mass at least
    (g G/16) u0² lambda_gain^(2J),                       (147.2)
and exact original desired native cap p_h sigma_h(x)tau_h(y)/max(w_x,w_y) and both true old conditional unary ceilings. This is a finite conditional composition theorem, valid for variable-sized rank drops and leakage factors.

Proof. Retained actual node laws dominated by p_h f_h(x,y) r_h(node), inductively by exact product after thinning. Reference probabilities on prefix-free active or stopped nodes sum<=1 per original h, no node-count cost. Since source x lies in actual B_node, each actual node mass p_node obeys
    p_node <= p_h r_h(node) D m(B_node)
           <= p_h r_h(node) D (R_node/K_0)^(1/d).
Define weighted active potential Phi_j=sum_{active depth j} p_node / R_node^a, not local arbitrary prior score. Every actual active R_node<=q0^j. Hence
    Phi_j <= G D K_0^(-1/d) q0^[j(1/d-a)].
Root Phi_0>=G (true ranks<=1). Under (147.1), if W_j is potential of actually stopped warm nodes at depth j, then Phi_{j+1}>=lambda_gain(Phi_j-W_j). Consequently Phi_J>=G lambda_gain^J - sum_{j<J} W_j. Chosen J gives upper Phi_J<=G lambda_gain^J/2, so stopped warm total potential >=G lambda_gain^J/2. Every nonempty leaf R_node>=K_0 m_min^d, hence actual warm MASS >=G u0 lambda_gain^J/2. This conversion is why a<1/d is necessary and why using a fixed a gives only polynomial physical-age loss, not an unbounded latent disclosure factor.

For warm leaf with p_t mass set ell_t=p_t/[p_h r_h(t)]<=1. Trim ell_t<eta0 where eta0=u0 lambda_gain^J/4, total lost<=eta0 G by reference probability. Its actual normalized priors <=sigma_h/ell_t, tau_h/ell_t. Attach genuine native subflow weight p_t to each untrimmed warm leaf; aggregate over true reference paths. By per-leaf native cap p_t sigma_t tau_t/max and reference leaf sum<=1, final after *one* scale eta0 has original pair cap, unary ceilings from old stopped sublaws dominated by original f0 unaries, and mass >=g eta0 (G u0 lambda_gain^J/4), exactly (147.2). All signs literal. No inferred full product from separate old endpoint marginals.

Depth
    J<=1+[d log(2D)+log(1/K_0)]/
                   [(1-ad)log(1/q0)-d log(1/lambda_gain)].
On original logcard d=3epsilon, m_min>=c1/n, D=C n^(Aepsilon), fixed a, q0, parameter-paid lambda_gain with positive uniform denominator, depth O(epsilon² log n + log(1/K_0)+1); u0²>=K_0^(2a)(c1/n)^(2ad). Thus weighted mass loss in (147.2) is polynomial age O(epsilon) plus O(epsilon² log(1/lambda_gain)), with constants explicitly on chosen parameter hierarchy. If lambda_gain itself has arbitrary growth/decay in n the stopping inequality must be checked, not assumed. This theorem handles variable costs in R80 bounded-leakage protected context statement: gain condition eta q^-a / C0>=lambda_gain suffices, even if eta,q,C0 vary across nodes but same q0 and lambda_gain hold; can use R80's actual measured adaptive internal deletion bound C0=e^(beta tau+2) ONLY on its stated same-owner valid hypotheses. We do not assume any cheap separator exists.

## 2. Random fixed-mask protection with exact endpoint-independent reference

Use genuine R145 source capture on one actual weak pair f(x,y) in fixed original X,Y, B=X union Y, actual true compatible price w, U=rank_w(B). Same R145 raw cold witness C subset one bank, true a=A w on C, zero B\C, w outside, repaired optimum dual alpha, L=sum alpha, Pi=alpha/L entropy-max on actual repaired saturated packets. Old weak prior sigma>=c_*m/m(X) on C, capture T0(x,y,J)=(c_*/m(X)) alpha_J w_x 1_{x in J_C} f(y|x), and its true lower mass as R145. For actual independent comparator J0~Pi put
    K=J\B, r_J=(1-w(K))/U.
Source x compatible K and w_x>0, so r_J>0 whenever captured. Every positive dual-supported J has a(J)>=1 so r_J<=A rank_w(C)/U<1. Use ACTUAL r_J, not a single worst bound on all contexts. If x shared with J0, exterior component E_x empty; otherwise let E_x be actual labels OUTSIDE B of physical conflict component of x in J triangle-difference J0. This includes BOTH shores.

Let F be random exterior physical mask, chosen INDEPENDENTLY of (x,y,J,J0) given current node, using arbitrary distribution on actual F subset V\B. Conditional fixed F, R146 protected swap states that keeping x if its exterior component contained in F gives an actual product-dominated context:
    T(x,y,F,k)<= f(x,y) Pr(F) R_F(k),
    k=J\(B union F), R_F(k)=Pr_{J~Pi}(J\(B union F)=k).
Indeed swap protected root's component leaving k unchanged, first context function of J and FIXED F only. Competitor J0 originally independent, dual incidence supplies m_x. Multiplication by original weak conditional f(y|x) and source density yields exact cap although old pair full face may be unpaid. Any later filtering decreases sublaw (can depend on both actual packets/labels). Random F integrated with its genuine independent reference; NEVER select mask as a function of actual sampled component and then claim independent reference. R146 proof unchanged.

Define real approximate polar B_k={z in B : D_k(z)<=t}, D_k(z)=sum_{u in k:zu=e} min(1,w_u/w_z), fixed 0<t<1. If old partner y belongs to B_K (unmasked), then y also belongs to B_k for every mask (k subset K). Root compatible K, so same. As R145, literal cheaper endpoint deletion gives rank_w(B_k)<= (1-w(k))/(1-t). In particular if w(J∩F) <=v U, new rank product ratio (relative real B) <=(r_J+v)/(1-t). This calculation uses actual context k, even when two different J producing same k have different r_J,v.

### Exact Bernoulli masking lemma (measured exterior component)

For a fixed actual captured record (x,y,J,J0) with y∈B_K and |E_x|<=k0, assume w(J intersect E_x)<=v U/2. Independently include each exterior label in F with probability p<=vU/4, p>0. Probability F contains ALL E_x =p^|E_x|>=p^k0. Conditional on this event, the remaining mask choices stay independent; expected w(J∩(F\E_x))<=p w(J)<=p (actual old compatible J weight<=1). Markov gives extra removed weight<=vU/2 with conditional probability>=1/2. Thus joint protected descent event, with actual both-endpoint polarity and old rank ratio <=(r_J+v)/(1-t), has probability >=p^k0/2. This is a per-record success lower bound under an independent mask; one does not *select* F after seeing E_x.

More generally for independent nonuniform physical rates p_z, if expected additional weight sum_{z∈K\E_x}p_z w_z<=vU/4, and forced first-packet weight <=vU/2, success probability >= (1/2) product_{z∈E_x}p_z. This is a weighted coverage condition (cost in actual first packet, not number of mask labels); allows large count if most actual exterior labels already belong to a measured fixed mask. Such a mask budget not derived automatically. Averaging over a reference mask distribution preserves (146.3) with its mask-context label; a single fixed mask can also be chosen with at least expected success on any predetermined sector. No arbitrary foreign receipt is being called direct.

## 3. Age-adaptive mask rate and variable rank payment

Here is a more useful version that avoids a single target r_J across all actual contexts. Suppose an actual measured sector of mass >=eta0 in captured T0 plus independent comparator J0 satisfies
  (i) y in unmasked B_K for threshold t=1/4;
  (ii) 0<r_J<=1/4 AND r_J<=U^lambda0 for fixed lambda0>0;
  (iii) |E_x|<=k0 and w(J intersect E_x)<=r_J U/8,
where k0 is fixed integer. eta0 measured relative to NORMALIZED old weak tag probability, not conditional success after masking. Actual sizes/relative rank/weak partner conditions explicit. Small r_J here means true exterior context almost full with a much stronger rank reduction relative to current old U, not just R145 uniform rho<1.

Select a mask RATE before any actual draw, from finitely many dyadic p_j=2^-j, j=1,...,Jmax, with probability p_j^beta/sum p_i^beta, beta>0 fixed. Choose Jmax>=ceil(log2(32/W_min))+1 where W_min=min original w>0. This covers all rates needed because r_J U=1-w(K)>=w_x>=W_min on every captured source record. Then sample physical exterior F with chosen independent rate. For any record in sector there is dyadic p in [r_J U/32,r_J U/16] chosen with probability >=(2^beta-1)(r_J U/32)^beta. Apply previous lemma with v=r_J/4. Forced exterior weight<=vU/2; p<=vU/4. On success k=K\F has
    1-w(k)<=r_J U+vU=(5/4)r_J U,
    R_child/R_parent <= rank_w(B_k)/U
                    <=(5/3)r_J <=5/12.
Both endpoints from original designated banks actually in B_k, all old signs unchanged. Note r_J used to COUNT probability of a good rate in the independently randomized experiment; neither p nor F is chosen conditionally on the record. Child actual context label can be (p,F,k); B_k defined by fixed t, not varying unrecorded r_J; multiple records contributing to a child all have same true local rank product ratio. Reference R(p,F,k) = Pr(p) Pr(F|p) R_F(k) is genuinely independent of particular old endpoint labels. The product cap holds even after restricting to measured success and to children of rank ratio<=5/12.

Set a=(k0+beta)(1+1/lambda0) and q0=5/12. On each good-sector record weighted rank-credit contribution, integrated over choices of mask rate and mask, is at least
    c_{k0,beta} (r_J U)^(k0+beta) (3/(5r_J))^a
    >= c_{k0,beta}(3/5)^a,
where c_{k0,beta}=(2^beta-1)/(2*32^(k0+beta)).
Last inequality uses U>=r_J^(1/lambda0) from actual (ii), so (r_J U)^(k0+beta)>=r_J^a. This EXACTLY pays the age-dependent masking loss by stronger actual rank shrink; no fixed positive retention fraction assumed. Integrating over actual measured sublaw yields weighted capture (147.1) with
    lambda_gain=eta0 c_{k0,beta} (3/5)^a,
zero leakage factor (C=1), and q0=5/12. If desired reduce lambda_gain to <=1. For fixed k0,lambda0,beta, parameter-positive eta0, choose d sufficiently small that a<1/d and lambda_gain>q0^(1/d-a). Thus Theorem 147.1 supplies direct unit-native polynomial-age law if, at every nonwarm node, this sector is actually forced with uniform eta0 and other R145 source-density/cold-witness hypotheses. For old logcard d=3epsilon and initial D=n^O(epsilon), depth and mass exponent as above. This is a genuine age-adaptive conditional descent mechanism, not the old fixed-rate optimization.

The nearunit context K may have gigantic OLD exterior cardinal; only the ACTUAL connected exterior labels of the source in K triangle-difference J0 must satisfy (iii) for this mask lemma. If none, k0=0 works with appropriate exponent; already-protected R146 sector does not need mask rate at all. For more general nonuniform mask laws the exact gain is the integral of success probability times (R_B/R_child)^a, measurable under actual T0,J0; (147.1) is the corresponding budget test without hard cardinal cutoff.

## 4. Explicit limits and why this does not assert an unconditional gate

- New weighted stopping theorem solves variable mass retention/leakage and physical averaging, including when a single context is too rare to select, but assumes a measured native-or-descent branch on every active node. Individual child priors may be concentrated; source actual lower density and balanced normalized-m witness needed for R145 not inherited from the earlier node. The fixed-prefix independent reference is the **law cap**, not guarantee of conditional old m on every resulting bank.
- Condition (ii) is a real age-relative rank advantage (r_J can be much smaller than the earlier uniform rho), not implied by R67. Condition (iii) constrains actual exterior component size and old weight, not just graph H-freeness. If the component has little exterior old weight but arbitrarily many exterior labels, plain Bernoulli success can be tiny. If exterior old weight is substantial relative to r_J U, masking it may destroy the context rank gain. A fixed uniform q and age-small retention eta=U^k need not satisfy q^{1/d}<eta at ancient n; hence using constant-rate R146 erroneously here would fail. Weighted rank-credit criterion explicitly addresses the regime with enough extra rank drop, not all regimes.
- If y fails original polarity, R145 actual foreign discriminator still gives the appropriate physical weak witness on separated sector; cannot turn it into required X×Y sign by changing bank or context. If component too broad/heavy, actual persistent exterior connectivity remains. General H with no matching cut supplies no immediate forbidden configuration from such records. Reduced example: two disjoint cliques of size N, feasible clique price 1/N, stable price 1/2, uniform m; old maximum clique packets are the two cliques, and compare different packets in w=clique yields one giant complete cross-conflict component. With B a small proper part of first clique, exterior count is large and first-packet exterior weight close to 1. This graph is P3-free and fails hard original positive score; demonstrates why no blanket bounded component hypothesis from H-freeness, not counterexample to EH or full hard optimizer.

## 5. Audit and exact status

Analytic self-audit: variable rank potential on ACTUAL nested subbanks, original m floor and m_min conversion, exact reference domination and leakage thinning, stopped prefix-free reference mass, original conditional native caps returned by one scale, physical Bernoulli mask chosen before both packets, first context swap invariance, both exterior shores in component mask, conditional old-weight-loss Markov, fixed dyadic reference distribution covering r_J U down to original W_min, output child context rank independent of unrecorded r_J, gain exponent and parameter dependence. Supplementary finite checks: 770 nonunique saturated-packet fixtures/5,148 exact protected-context injection inequalities with fixed physical masks; 9,178 valid depth potential arithmetic checks and 3,000 exact Bernoulli mask enumerations, zero failures. Not a hard optimizer or Lean test. R80 measured internal-separator leakage can be submitted to (147.1) if its actual conditions verified; no universal internal separator claimed here.

**Two-bank native gate OPEN.** The weighted-rank protected branch now permits small exterior components and age-varying rank decreases without extra disclosure, in exact original cofibers. It would produce fully paid direct native law when measured masked sector forced in every remaining cold history.
**All-role width: conditional** on actual native and hybrid age bookkeeping, no universal placement.
**First unpaid implication:** force positive weighted descent credit or literal desired direct sign at arbitrary original fixed cold cofibers under full optimizer, including heavy/spread exterior components, absent partner capture, and failures of measured source rank/density prerequisites; or an actual strict original contradiction. General EH OPEN.
