# R218 — Exact row-information compensation for arbitrary histories, physical energy re-entry, and an enlarged ancient-source F-copy window

PROVEN on the symmetric row-entropy owner of R217. PARTIAL for EH. This is a new history-wide entropy cancellation, averaged over one original prior, not a local fixed-bank width hypothesis. It gives an explicit effective entropy coefficient s0=s-2tau (which can be much smaller than s), a constant original-row logarithmic deficit bound, and an exact degree-reentry operation after genuinely measured conditional energy. It also extends proper-target copy extraction to superpolynomially dominated ancient priors under a precise small-s0 condition. It does NOT force arbitrary conditional supports nonempty, conditionally diffuse, or funded in all induced signs.

Start Dot3 ed67bbd1baf49204938998caae4c06e85676722d; all other verified branches unchanged Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No new agents, no Lean. Uses exact R217 equations (217.4),(217.5), not unmodified R35 LOG or R64 LOGCARD. The latter remain distinct.

## 1. Old closed-row logarithmic deficit is bounded, independent of atom age

Notation from R217: original full-support m; old c_i^+ = m_i+m(N_+(i)), c_i^- = 1-d_i^+; y=1/p in the original positive sparse sign; t=s+xi, s0=s-2tau>0; eta>0. All proper comparisons use (217.4). Write
    q(i)=log_+(y/c_i^+),    a=xi/(s+xi)>0,
    B_0=max(0,(xi+2tau-eta)/(s+xi)) <=1.
For every u>0,
    m{q>=u} <= min(1,exp(B_0-a u)).                   (218.1)

Proof. Let T={i:c_i^+<= y exp(-u)} and w=m(T). If w=0 nothing to prove; if T=V and u>0, the positive max atom and max open row would both be <y, contradiction. Thus T proper. Under its actual conditional original prior, Y_+(T,m_T)<= y exp(-u)/w, because all its closed rows have this upper bound. In (217.5) use P(T)<=1 and y_T<=Y_+. This gives 1>=exp(eta-xi-2tau) w^{s+xi} exp(xi u), so w<=exp((xi+2tau-eta)/(s+xi)-a u). QED.

Consequences:
    E_m q <= (B_0+1)/a <= 2(s+xi)/xi.                 (218.2)
For ANY probability nu dominated by D m, D>=1, the same integrated tail bound gives
    E_nu q <= (log D+B_0+1)/a.
For 0<lambda<a the exponential moment is <=1+lambda exp(B_0)/(a-lambda), by integrating the tail; thus the usual Gibbs inequality also gives
    E_nu q <= [D_KL(nu||m)+log(1+lambda exp(B_0)/(a-lambda))]/lambda.
These statements control old row ages, not the widths of actual required-sign cofibers. In particular for any finite actual record law with each of its r role marginals <=D_i m, removing all records with any role in {c^+<y p^{-B}} loses at most exp(B_0) p^{-a B} sum_i D_i. This is a simultaneous original-row trim from genuine marginal caps; it does not pretend to create a missing full-record law. Relative densities of conditional subbanks can still be arbitrarily large.

## 2. Arbitrary joint histories: exact information cancellation

Take ANY finite joint law P of (X,Z) with X marginal exactly m. Z can be a whole dependent history, e.g. all earlier sampled true labels, several signs and overlapping bank tags, or an adaptively measured channel. No independent-history premise. Write w_z=P(Z=z)>0, rho_z=P(X|Z=z), T_z=supp rho_z, and f_z(i)=P(Z=z|X=i). Put
    I=I_P(X;Z)=sum_z w_z D_KL(rho_z||m).

For each actual closed sign-row, form its history-prediction probabilities
    k_z^sigma(i)=sum_{j in N_sigma[i]} m_j f_z(j)/c_i^sigma.
This is a genuine probability vector in z; if f_z(i)>0, its value k_z^sigma(i)>0 because the closed row contains i itself. Define the signed cross-information in that sign:
    J_sigma=sum_{i,z} P(i,z) log(k_z^sigma(i)/w_z)
           = I - sum_i m_i D_KL(f_.(i)||k_.^sigma(i)).     (218.3)
The equality is just expansion of the two logarithms. J_sigma need not be nonnegative and is NOT asserted bounded by any fictitious independent information.

The actual closed row of rho_z satisfies
    c_{T_z,i}^sigma(rho_z) = c_i^sigma k_z^sigma(i)/w_z.
Therefore the average of the row-ratio contribution in (217.4) in sign sigma is exactly -J_sigma. This uses actual conditional rows on the SAME original graph, including all atoms.

For each z let G_z be the actual maximum extra log-price gain on T_z at rho_z relative to the old u,v, optimized over feasible positive stable/clique prices there. G_z>=0 since old prices feasible on the induced subset. Let Y_z=Y_+(T_z,rho_z), the **original positive sign's** max atom/open radius, whether or not that conditional graph is sparser in the other sign. Let q_prop=sum_{z:T_z proper} w_z.

Theorem 218.1 (global exact history inequality).
    sum_z w_z G_z + eta q_prop
        <= s0 I + xi sum_z w_z log(p Y_z)
                           + tau(J_+ + J_-).             (218.4)

Proof. Apply (217.4) with the actual optimal trial prices for each z; the branch score is <=0 if proper, otherwise <=eta. Average once using original X marginal m. The two active row means E_m r^sigma=1 and E_m p theta=1 cancel exactly. The entropy terms give s0 I, radius terms as written, row terms give -J_sigma in the trial, with the displayed sign upon rearranging. This is a weighted aggregate of exact original comparisons, with no transfer after conditioning. QED.

In the dense sign, c_i^-=1-d_i^+>=1-y. The numerator of k_z^- is <=w_z even if z is extremely rare. Hence pointwise
    log(k_z^-(i)/w_z) <= log(1/(1-y)).
In the sparse sign, c_{T_z,i}^+(rho_z)<=2Y_z. Thus
    log(k_z^+(i)/w_z) <= log(2Y_z/c_i^+).
Averaging and using (218.2) yields the important effective bound
    sum w_z G_z + eta q_prop
       <= s0 I + (xi+tau) sum w_z log(p Y_z) + tau C_y,            (218.5)
    C_y = (B_0+1)/a + log 2 + log(1/(1-y)).
For s/xi->0 and y->0, C_y is bounded by an absolute constant (e.g. 4 eventually). No dependence on number of histories, number of labels fixed, largest or smallest atom, or magnitude of I. This is the new row-entropy compensation: the coefficient of arbitrary total history information is s-2tau, not s or s+xi, at the price of an explicitly measured conditional-radius term. It need not rely on any bound on old atom ages. If Y_z is much inflated inside narrow roles, this remaining radius term may be large.

### Telescoping, rather than charging the same price repeatedly

Suppose Z is the WHOLE history Z_1,...,Z_d. At each prefix let G_l be the expected optimum of the same original log-price gain under that prefix's actual conditional priors (define G_0=0 by old fixed-prior optimality). Then G_l>=G_{l-1}: the old prefix-optimal weights are feasible in each of its actual child supports, and averaging their log gain with the child priors gives the parent gain. Optimizing each child can only increase this. This applies also to dependent overlapping labels; no claim of simultaneously using parent and child optimized prices on one graph.

Consequently sum_l(G_l-G_{l-1})=G_d with all increments nonnegative. Replace G_d by that telescoping sum in (218.5); I is the SINGLE mutual information of X with the whole history (or its chain-rule sum). This is an exact budget for cumulative newly obtained gains, not a multiplication of local rank estimates. A claim of fresh gain at a child still needs proof rather than re-counting its inherited optimum.

## 3. Physical degree re-entry by trimming rows using actual conditional energy

For the joint law of §2 define its genuine conditional positive closed-row energy
    d = sum_z w_z sum_{i in T_z} rho_z(i)c_{T_z,i}^+(rho_z).
This is an actual two-copy within-history energy, not a product assumption about unrelated histories.

Choose Lambda>=1 and remove rows i at history z for which c_{T_z,i}^+(rho_z)>Lambda y. At each z the conditional removed mass beta_z<=d_z/(Lambda y), so total beta<=d/(Lambda y). If beta_z>1/2 discard that entire history as well. Denote by b the total actually discarded mass; b<=3 d/(Lambda y). When this last bound <=1/2, there is a positive retained law. On every retained history of positive mass, the true renormalized conditional positive radius is <=Lambda y/(1-beta_z)<=2 Lambda y; all other row contributions only decreased.

Preserve the SAME original X marginal by giving every removed real record a new common dummy history *. The dummy prior if b>0 is <=m/b pointwise, so its original-positive radius is <=y/b. This is an explicit single physical history channel Z', not a reweighting to hide deleted mass. Its mutual information obeys
    I(X;Z') <= I(X;Z)+h_bin(b)
because Z' is a function of Z and the keep/discard bit, and the conditional mutual information of one bit is at most its entropy. The mean log normalized radius satisfies
    E_{Z'} log(p Y_{Z'}) <=(1-b)log(2 Lambda)+b log(1/b).
If b=0 omit the dummy and use continuous conventions.

Apply (218.5) to Z' and drop the nonnegative gain on the dummy. For the actual retained historical conditional laws with new optimum gains G'_z, and actual marginal masses w'_z, we have
    sum_ret w'_z G'_z
      <= s0[I(X;Z)+h_bin(b)]
         +(xi+tau)[(1-b)log(2 Lambda)+b log(1/b)] +tau C_y.        (218.6)
All support losses visible in b. A proof that the rank optimum on a retained row stock remains high can now be inserted without paying any hidden max-row blow-up. This is a re-entry criterion based on the actual AVERAGE conditional energy, not the minimum width of every arbitrarily pinned history. It does NOT prove that d is small in an arbitrary joint donor problem. If d is very large, this particular re-entry implication gives no contradiction.

## 4. A genuinely enlarged F-copy extraction window for ancient conditional sources

Theorem 218.2. Work along the new owner regime s/xi->0, p->infinity, tau<s/2. Let F be fixed with the EH property, exponent delta_F>0, allowing a fixed multiplicative constant c_F>0. Let B>0 be fixed and let nu be a genuine probability on an actual stock of old labels with
    c_i^+ >= p^{-B} y on its support,
    nu <= D m,   D^{s0/xi} <= p^{1/4}.                          (218.7)
Here D may be superpolynomial in p as s0/xi tends to zero. Fix A>max(5,5/delta_F), and assume relative source diffuseness
    max_i nu_i <= p^{-2A-2}.                                  (218.8)
Then an ordered |F|-tuple of independent nu-draws realizes the specified induced labelled F with probability at least p^{-A|F|-1} eventually, uniformly under these exact conditions. This is a local motif abundance statement on an ALREADY defined actual prior. It does not assert independent compatibility of several donor laws.

Proof. First take ANY actual positive-mass restriction T of nu with nu(T)>=p^{-3A}, and let rho=nu_T. Thus rho<=(D/nu(T))m and D_KL(rho||m)<=log(D/nu(T)). In (217.4) trial the unchanged old prices on T and use either sign's Y_sigma. All old c_i^+ on T >=p^{-B-1}, c_i^->=1-y, both new conditional closed rows <=1. Both active terms bounded below by -xi-2tau. Full or proper comparison yields
    Y_sigma(T,rho)
     >= p^{-1} exp(-1-2tau/xi)
        (D/nu(T))^{-s0/xi}
        [p^{-B-1}(1-y)]^{tau/xi}.                        (218.9)
For full support use score <=eta, for proper use <=0 and drop the favorable eta. This is a comparison on the ACTUAL conditional nu_T, not on m_T. From (218.7), nu(T)>=p^{-3A}, and s0/xi,tau/xi->0 with A,B fixed, the right side is at least p^{-3/2} eventually. In particular the max CLOSED row in either sign is >=p^{-3/2} (it dominates both max open row and max atom). This avoids a separate lower bound on old atom denominators.

Now draw ell=floor(p^A) iid nu labels. Collision probability <=ell^2 max nu <=p^{-2}; work with actual distinct sample labels. For a stable subset of these labels in one of the tested signs, encode it by iteratively testing a maximum CLOSED row of the remaining true support under its conditional nu prior (deterministic ties), while total remaining nu-mass >p^{-3A}. If the tested vertex belongs to the stable subset, record its sample position and delete its entire closed row; otherwise delete only that actual vertex. All not-yet-tested stable-subset vertices survive. By (218.9) a recorded deletion removes at least p^{-3/2} of the current nu-mass. Hence there are at most ceil(3A p^{3/2} ln p)+1 <p^2 recorded sample positions eventually. Notice the bound uses the conditional NU mass threshold, not m(T)>=D^{-1} p^{-3A}; there is NO multiplicative log D penalty in the number of steps. A closed row is legitimate even if the maximizing row consists only of its atom.

The final residual set is determined by the list of recorded positions and their revealed actual labels, replaying the deterministic deletion rule and testing membership in that list. Its nu-mass is <=p^{-3A}. For any such fixed list, expose its values first; the other original iid draws remain independent. The probability that at least ceil(p^3) of them lie in that residual set is <=(ell p^{-3A})^{ceil(p^3)}. Summing over at most (ell+1)^{ceil(p^2)+1} possible lists and the two signs gives o(1). The replay on actual distinct labels proves every sample homogeneous set has size below 2p^3 with probability 1-o(1). Repeated positions were excluded by the collision event, and the union bound itself uses unconditional independent samples, not a law conditioned on successful recording.

If the actual sample induced graph were F-free, its homogeneous number would be at least c_F ell^{delta_F}>2p^3, contradiction. Thus with probability 1-o(1) some ordered tuple of positions realizes fixed labelled F; every ordered tuple of distinct positions has the same iid nu law. By union bound, the claimed probability is at least p^{-A|F|-1}. QED.

Comparison to R35 §4: earlier conditional copy arguments needed a bounded p-power density and/or old atom bound, with radius peeling on old mass. Here the exact new row term yields effective exponent s0/xi and allows peeling on conditional source mass directly, with no log D cost in recording depth. Condition (218.8) is a real relative atom requirement, and (218.7) still contains an upper bound on s0 log D, not eliminated. In the hypothetical limit s0 extremely small it can cover a much larger ancient window but an arbitrarily thin source may still violate it. For multiple source marginals each dominated by polynomial p, the old-row lower support condition can be arranged by the genuine shared low-row deletion bound of §1, if the full record law already exists.

## 5. Integration and exact remaining gap

R217 gave quantitative old-rank witness slack for deletion masks, with smaller s0 rank floors when old rows are substantial. R218 now proves that almost every original vertex has such old row at a suitable polynomial p-scale; further, arbitrary dependent histories at the original marginal pay entropy only with s0 plus their actual conditional radius. This is a new entropy compensation and true degree re-entry mechanism with measured energy, not a statement that every arbitrary pinned prefix has enough width. In addition the proper-target copy bound is enlarged to superpolynomial density with the stated s0 window and relative diffuseness.

The exact open implication remains: from full selected owner and prescribed physical sign histories, obtain either a true joint paid physical record (with R217/R216 witness-error receipt), or force sufficiently large actual new rank gains and sufficiently low radius/energy in (218.5)/(218.6) to contradict it. Neither the bound on s0 log D nor the relative atom condition can yet be forced for arbitrary jointly constrained ancient role banks. Absolute positive entropy/rank gain need not exceed the remaining radius invoice. No full arbitrary H chain, common-apex numerical R35 J, or general EH proof inferred.

Analytic audit checks closed-row tail, both-sign dense/sparse predictors, exact marginal restoration by dummy history, conditional energy and radius, information chain bound, true incremental rank telescoping, closed-row sample encoding on nu mass and collision cap. No simulation of full owner, no new independent worker/Lean. Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
