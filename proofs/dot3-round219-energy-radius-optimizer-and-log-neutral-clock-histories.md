# R219 — Energy-radius hard owner: no max-row invoice, exact common-history compensation, and a log-neutral actual clock channel

PROVEN alternative-normalizer reduction with exact real price laws, proper comparisons, own energy sparsity, actual certified proper cores on broad stocks, quantitative whole-mask protection on its actual good stock, and a universal unchanged-marginal history channel with no averaged log-energy loss. PARTIAL for EH. This is a new optimizer replacing the max-open-row/atom radius by a symmetric closed-row ENERGY, not an asserted comparison for the unmodified R35 LOG or R64 LOGCARD. The finite target component of R216 applies here to the indicated good stock; the joint physical extraction still remains OPEN.

Start Dot3 95608dfd1b917e8faad935731d1b7b7eaac21a0a; other verified branches unchanged Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. No new agents, no Lean. Builds on R215 §1 exact weighted proper-target lemma, R216 whole-mask certificate, R217/218 symmetric row entropy.

## 1. Definition, selection, and exact stationary original prices

On an actual graph with prior m define closed rows c_i^sigma as R217, and
   D_sigma(G,m)=sum_i m_i c_i^sigma
       =sum_i m_i^2 + 2 sum_{unordered pairs of sign sigma} m_i m_j,
   d=min(D_+,D_-),   p=1/d.
The two energies satisfy D_++D_-=1+sum m_i^2. In particular d>0. Here p is an ENERGY scale, not the max-row R35 scale. Choose the smaller energy sign as positive. No claim that every positive row is <=d.

For parameters xi>0 and 0<2tau<s, s0=s-2tau, use the modified objective
   L_E=s H(m)+E_m log(uv)-xi log d
         -tau sum_{sigma=+,-} sum_i m_i log(c_i^sigma/m_i).       (219.1)
It is symmetric under complement with price exchange. From hypothetical failure of EH(H), uniform m and u=v=1/W on a graph with W<n^{s0/2} give L_E>0 (both row entropies <=H and d<=1). Choose least n admitting positive score in H-free or complement(H)-free class and maximize over all such n-vertex graphs and feasible m,u,v. Original orientation fixed afterwards. The same compactness/restriction argument as R217 gives positive full support, saturated original stable/clique budgets, all proper-score comparisons, all trial graphs of same n in the class bounded by eta, and exact fixed-prior continuous price laws m_i=u_i Pr(i in I)=v_i Pr(i in C), since only the logarithmic price term depends on u,v. In particular m_i<=u_i,v_i.

Define r_i^sigma=sum_{j:i in closed N_sigma(j)} m_j/c_j^sigma as before, E_m r^sigma=1. The energy derivative now is 2 c_i^+ and E_m c^+=d. Optimizing the chosen positive branch of (219.1) yields exactly
   s0 log(1/m_i)+log(u_i v_i)
     =eta-xi log p + 2xi(p c_i^+-1)
           +tau sum_sigma(log c_i^sigma+r_i^sigma-1).       (219.2)
The coefficient 2 is necessary because energy counts both pair orientations. At a tie either maximizing branch is valid. In particular
   u_i v_i>= exp(eta-2xi-2tau) p^{-xi} m_i^s.                 (219.3)

For any actual support T, prior rho therein, and trial feasible a,b with old log-price gain G=E_rho log(ab/(uv)), exact score in branch sigma of (219.1) equals
 eta -s0 D_KL(rho||m) -xi log(p D_sigma(T,rho))
       +2xi(p E_rho c^+-1) +tau sum_omega(E_rho r^omega-1)
       +tau sum_omega E_rho log(c_i^omega/c_{T,i}^omega(rho))+G.  (219.4)
All old fields/prices on the actual owner. Score <=0 on proper T, <=eta on all full-graph trials. Derive by substituting (219.2); no R35 active max-row mixture is used. The two row logarithms reflect actual conditional degrees.

## 2. Rank floors, small atoms, and own sparse-energy regime

For nonempty proper T, w=m(T), scale the two old prices by their actual ranks, use rho=m_T, and c_{T,i}^omega<=c_i^omega/w. Old fields nonnegative. Choosing the smaller trial energy gives
   P(T)=alpha_u(T) omega_v(T)
       >= exp(eta-2xi-2tau) w^s
                  [p min_sigma D_sigma(T,m_T)]^{-xi}.          (219.5)
For a partition into actual proper stocks T_j with widths w_j, using original-positive energy D_+(T_j,m_Tj)<=d/w_j^2 and the same row ratios, average (219.4). The old fields cancel exactly, giving
   sum_j w_j log(1/P(T_j)) <= (s+2xi) H((w_j)_j)-eta.          (219.6)
As in R217 use partition {x}, N_+(x), N_-(x), omit empties. With b=1-m_x>0 the latter two stocks have one genuine rank <=b since m_x<=u_x,v_x. Hence b log1/b <=(s+2xi)[-b log b+b(1+log2)]. If s+2xi=t'<1,
   M=max m_x <=1-exp[-t'(1+log2)/(1-t')].
So M->0 when s,xi->0.

In the minimum-order bad-target reduction H is prime by the known substitution theorem (cf. [arXiv:2611.01963v1](https://arxiv.org/html/2611.01963v1), Theorem 2.5). In the regime s/xi->0, 0<2tau<s, p->infinity also follows in this NEW energy owner. Suppose d>=a0>0 along a subsequence. Use weighted qualitative Rödl via a large independent blow-up approximating m, as proved in R217 §3 (prime H preserves H-freeness after such blow-up, M->0). It gives an actual subprior rho<=D m for fixed D from epsilon,H, some sign with max open row <=epsilon and atoms <=epsilon eventually. Thus that sign closed energy <=2epsilon. On this trial both closed-row ratios in (219.4) are >=1/D, KL<=log D, old fields nonnegative. Score is at least
   eta -s log D +xi log(d/(2epsilon)) -2xi-2tau.
Take 2epsilon=a0 exp(-5). For sufficiently small s/xi this is >eta, contradicting proper or full comparison. Thus d->0. No polynomial Rödl estimate assumed, no max-degree or old-atom scales from R35/64 silently transferred.

## 3. Absolute old-row tail in BOTH signs, geometric mean comparable to energy

Let a0=xi/(s+xi)>0, B_0=max(0,(2xi+2tau-eta)/(s+xi))<=2, K=exp(B_0). In EITHER sign omega, for t>0 put T={c_i^omega<=d exp(-t)}, width w. It cannot be all V, because E_m c_i^omega=D_omega>=d. For nonempty T, D_omega(T,m_T)<=d exp(-t)/w. Plug in (219.5), use P(T)<=1, get
    m{log_+(d/c_i^omega)>=t}<=min(1,K exp(-a0 t)).             (219.7)
Thus C_plus:=E_m log(d/c_i^+) is bounded ABOVE by (1+B_0)/a0 (and is nonnegative by Jensen since E_m c_i^+=d). This is a bound on the actual arithmetic/geometric old positive-row gap, independent of atom age, number of vertices, or conditional histories.

Dense-row counterpart also has an exact small bound. Since c_i^-=1-d_i^+ and E_m d_i^+<=d, the exceptional stock S={c_i^-<1/2} has mass <=2d. On S^c, log(1/c_i^-)<=2d_i^+, integral <=2d. On S bound log(1/c_i^-)<=log(1/d)+log_+(d/c_i^-). For d<1/2 use (219.7) and the mass bound 2d together and integrate:
   C_minus:=E_m log(1/c_i^-)
      <= 2d+2d log(1/d)+(2d/a0)[log(K/(2d))+1].               (219.8)
So C_minus=O(d log(1/d)) for s/xi->0. This handles the rare very high positive rows; we do NOT assume dense-sign rows uniformly bounded away from zero in an energy-normalized owner.

## 4. General history budget with only AVERAGE actual conditional energy

For any finite genuine joint P(X,Z) with X marginal m, define w_z, rho_z, supports, I(X;Z), gain G_z and q_prop as in R218 (actual full local two-rank price gains relative to the same owner). Let f_z(i)=P(z|i), and k_z^omega(i)=sum_{j in closed N_omega(i)}m_j f_z(j)/c_i^omega. Define J_omega=E_P log(k_z^omega(i)/w_z). The same exact row-prediction identity gives tau row-ratio contribution -tau J_omega in the averaged (219.4); old c^+ and both r fields cancel by original X marginal. Therefore
   sum w_z G_z +eta q_prop
        <= s0 I +xi sum w_z log(p D_+(T_z,rho_z))
                         +tau(J_++J_-).                     (219.9)
Use the original positive branch in every conditional comparison (which need not be its smaller branch). By Jensen WITHIN an actual conditional prior,
   J_+ = E_P log(c_{T_z,i}^+(rho_z)/c_i^+)
        <= sum w_z log D_+(T_z,rho_z) - E_m log c_i^+
         =sum w_z log(p D_z)+C_plus,
where D_z=D_+(T_z,rho_z). Also J_-<=E_m log(1/c_i^-)=C_minus because conditional negative closed rows <=1. We obtain the new bound
   sum w_z G_z + eta q_prop
       <= s0 I + (xi+tau) sum w_z log(D_z/d)
                        +tau(C_plus+C_minus)
       <= s0 I + (xi+tau) log[(sum w_z D_z)/d]
                        +tau(C_plus+C_minus).                (219.10)
No max-row or atom-radius inflation and NO trimming loss at all. The remaining energy on the right is a measured true two-copy within-history conditional energy in the same graph. It can still be large. s0 can be small while tau roughly s/2; the information of the full history is paid once, with incremental old-price gains telescoping as proved in R218 (child feasible domains contain restrictions of parent weights). This applies to arbitrary dependent histories, not just partitions or aligned iid records.

## 5. An unconditional same-carrier log-energy-neutral stable history channel

There is a useful exact source for one class of histories, on ANY actual graph/prior m (not just an optimizer). Independently give each actual vertex i an exponential clock of rate m_i. Let S be the set of strict local minima in their closed POSITIVE rows, so S is a nonempty actual stable set. The exact chance i in S is m_i/c_i^+. Let
    C_S=sum_{i in S} c_i^+>0.
Then E_clock C_S=sum_i c_i^+(m_i/c_i^+)=1. Use the single probability law of histories S size-biased by C_S, and conditional actual prior
    rho_S(i)=c_i^+/C_S on S.
Its X marginal is EXACTLY m, since E_clock C_S rho_S(i)=m_i. All vertices and stable sets are real. No independence of pair events in S is assumed; independent clocks justify only the one-vertex inclusion probabilities.

Let Lambda=E_sizebiased log C_S = E_clock C_S log C_S >=0 by convexity. Since each S is stable, its positive closed energy D_S=sum_{i in S} (c_i^+/C_S)^2. Compute
    E_sizebiased log D_S
      = E_sizebiased log[(sum_{i in S}(c_i^+)^2)/C_S] - Lambda
      <= log E_clock sum_{i in S}(c_i^+)^2 - Lambda
       = log d - Lambda.                                   (219.11)
Jensen uses the one actual size-biased law, and the original inclusion probabilities evaluate the expectation exactly. Hence this entire dependent history channel has NONPOSITIVE mean log-energy inflation, even without any lower bound on packet widths, without discarding small C_S, and despite possibly extreme variation in C_S. An average arithmetic-energy bound would not follow automatically; (219.10)'s first log budget is the correct one here.

The gain and information are also exact. On each stable S the best stable price is rho_S (sum <=1), and the best clique price is 1 on every label (all cliques singleton). Thus G_S=E_rhoS log(rho_S/(uv)), and
    E G_S = E_m log(c_i^+/(u_i v_i))-Lambda,
    I(X;S) = E_m log(c_i^+/m_i)-Lambda.
Equation (219.10) gives an explicit old-price gain payment by the latter information minus (xi+tau)Lambda plus tau(C_plus+C_minus). This may be used for future refinements. It is not by itself a contradiction: the information can be large, and these stable histories need not coincide with any prescribed induced H-banks.

The same construction can be performed inside any given actual conditional prior rho of an earlier history, using its own closed positive rows. The new refined history preserves that rho EXACTLY and has nonincreasing conditional mean log positive energy. Averaging over previous histories gives nonincreasing mean log-energy, with the original selected m still the marginal. This is a concrete re-entry option when rank-extracting stable witnesses are allowed; it does not supply missing positive contacts within such a stable stock. Both signs work separately, but changing signs in a refinement does not preserve the old positive-energy bound.

## 6. Proper F-core in every broad stock, without a sampled-atom hypothesis

A useful consequence of the ENERGY normalization: suppose F is EH-certified, exponent delta_F>0. Fix any c<1/2. Then eventually in the new owner regime s,xi,tau->0 and p->infinity, EVERY actual subset T of width w>=p^{-c} contains an induced F. This does not require the max old atom to be superpolynomially small.

Proof. Otherwise T is F-free. By R215 Lemma 215.1, with s_F=1/(2/delta_F+2), every feasible price pair on G[T] has sum (uv)^{1/s_F}<=1. The original prices are feasible there, so Gibbs max over priors shows
    s_F H(rho)+E_rho log(uv)<=0
for rho=m_T. By (219.3),
    E_rho log(uv)>=eta-2xi-2tau-xi log p+s log w-s H(rho).
But d>=sum_i m_i^2>=w^2 sum_{i in T}rho_i^2, so Shannon entropy >=order-two Renyi entropy gives H(rho)>=log p+2log w>=(1-2c)log p. Consequently
    (s_F-s)(1-2c)log p
         <=xi log p+2xi+2tau+s c log p-eta,
impossible eventually since c fixed <1/2, s_F fixed positive, s,xi,tau->0. QED.

In a minimum-order bad H all H-o are EH-certified. The actual good stock
    A={i:c_i^+ <=sqrt(d)}
has width >=1-sqrt(d) by Markov, so a genuine F=H-o core exists in A by the theorem. No physical row pinning or nontrivial old-density comparison was required for this finite core.

## 7. Exact whole-mask receipts on that SAME good stock

Delete any nonempty collection E0 of actual positive edges with both endpoints in A, on the same labels. Put e0=sum_{ij in E0}m_i m_j>0. The new positive energy is d'=d-2e0>0, negative increases; positive remains minimizing sign. At changed endpoints c_i^+<=sqrt d<1/3 eventually, and c_i^->1-c_i^+>=2/3. Deleting a positive edge lowers c_i^+ and raises c_i^-, so the symmetric row penalty decreases, with exact expression Delta_Phi as in R217 and Delta_Phi>=0. Unchanged endpoints have no penalty change.

If G' stays in the chosen hereditary class, old stable feasibility must be violated: keeping all prices feasible would improve score strictly due to the actual energy decrease, even if an old max row happens to be unchanged. Let gamma_E=alpha_u(G')-1>0. Trial u/(1+gamma_E) and the jointly feasible clique headroom prices v_i/e_i of R216 on G', with original m. Maximality gives
    log(1+gamma_E)>=K_c+xi log(d/d')+tau Delta_Phi
                             >=2xi e0/d.                    (219.12)
For a single allowable edge deletion xy within A, repair stable budget by subtracting gamma from u_x (or y), if gamma<u_x (otherwise corresponding bound trivial). This gives
    gamma_xy >= u_x [1-exp(-2 xi m_y/d)],
and likewise y.                                              (219.13)
All signs and masses refer to the real old owner. These estimates do not require any maximum-row improvement, and every changed pair is charged once in e0.

For the actual F-core in A from §6, all possible optional-edge deletion masks inside its nonneighbor block have endpoints in A. Hence R216 Theorem 216.2 applies verbatim with these actual protected masks: either the edited graph leaves the oriented hereditary class (finite forbidden witness), or actual old stable set weight exceeds 1 with the explicit receipt (219.12). Only ONE realized mask's physical witness is required in the final joint record. This proves the arbitrary-H finite seed and quantitative graph credit without a hypothetical universal small substitution seed. It still DOES NOT generate the partial literal lift around that F on the original physical roles.

## 8. Exact remaining gap and audit

This energy alternative removes the max-row/conditional-degree-reentry cost in the global information inequality itself; it provides an unconditional real stable-clock channel with nonpositive mean log-energy change. It also guarantees a proper target F on a broad good stock, and quantitative whole-mask protection there. These are simultaneous properties of ONE newly selected owner, not independently mixed R35, R64, R217 data.

What remains is to obtain a genuine partial induced-lift record with one actual apex and all prescribed mobile/passive signs, paying the chosen witness or old stable-weight deficit, OR to derive a strict score contradiction using (219.10) for a sufficiently informative, sufficiently low-energy actual history channel. In particular the stable-clock conditioning cannot be used to manufacture missing positive contacts inside a stable set; its information may be enormous; an arbitrary narrow prescribed role conditioning can raise its energy. The old max-radius scale p of R35 and the new p=1/d need not coincide. No transfer of exact R35 numerical J or of general multibank density gates is asserted. Do not label the three barriers closed.

Analytic audit checks the factor two in energy derivatives, compact optimizer selection, actual partition gain cancellation, both-sign low-row tail, rare dense-row deficit, Jensen on the original size-biased clock law (not on unrelated marginals), energy/entropy proper-target proof, and actual deletion credit. No numerical or Lean claim, no new independent worker. Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
