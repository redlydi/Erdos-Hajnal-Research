# R220 — Exact unequal-atom paired contraction, no radius trimming, and integration of finite relaxed-lift forcing

PROVEN old-owner contraction comparison for R219, including arbitrary unequal atom scales and a single pair at an arbitrarily ancient absolute mass. PARTIAL for EH. This round also imports and independently checks the external finite relaxed-lift theorem used by Astra CP16: finite combinatorial forcing for arbitrary H is available; **physical extraction or a purity/score contradiction is still missing**. Do not mistake the finite theorem for the Erdős–Hajnal theorem.

Start Dot3 46b440753033f5b9d6e78814dddeeb34e3216d7b (R219). Synchronized Astra NEW 3b7db44eedc4126d419684ea9321921d68e9ef9d, Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Read Astra CP14–CP18 actual statements and proofs. No new agents, no Lean. All comparisons below use R219 ENERGY, not an asserted transfer to R35 or LOGCARD.

## 1. Audit of the new finite forcing input and its actual consequence

Astra CP16 imports Cinna Davis's [finite relaxed-lift theorem](https://itsdavis.com/solved-conjectures/results/erdos-hajnal-lifts/free-lifts/); read the proof at the primary source, also the [ordinary iterated-lift theorem](https://itsdavis.com/solved-conjectures/results/erdos-hajnal-lifts/iterated-lifts/) and [purity reduction](https://itsdavis.com/solved-conjectures/results/erdos-hajnal-lifts/sparse-reduction/). Attribution: Cinna Davis and the listed contributors on those pages, not this project. The site explicitly leaves general EH open and distinguishes partial Lean scope from the full assertion.

The key finite relaxed theorem is valid as used: for F=H-v there is a fixed lex power Q of F and a fixed finite length N such that any chain of N relaxed lifts from Q forces H. In a relaxed lift the optional b-b graph is ENTIRELY unrestricted; only the z-involved cross bits and apex signs are prescribed. The proof uses a Ramsey property of a sufficiently large power, followed by stabilization of pairs on an infinite chain: if a tracked pair can return to its original bit and then become permanent, replay just those two descendant choices while every other role follows z; every other current bit is unchanged. This verifies the maximal-permanent-pair argument, even after earlier pair changes. The two outcomes are a clique of flexible pairs that can be tuned individually, or a permanent F on which the next apex extends. Compactness of finitely branching lift histories gives a finite bound. This is stronger than the finite-depth construction sought in R208–214; our one-step/small-depth obstructions do not contradict it. No independent proof of the external Lean implementation is asserted.

Thus arbitrary-H finite combinatorial lift forcing is no longer the bottleneck by itself. Taking a fixed horizon, stabilizing a hereditary class by inclusion-minimal present types, and choosing a required orientation yields a fixed present unliftable T with a certified relative EH omission exponent, as CP16 §1. The proof of C_Davis's purity criterion then leaves the construction of suitable blockades/pure cuts to the actual host. R219 and CP16 give a quantitative local test, not yet enough to prove the purity alternative. This changes the research target: do not continue searching for an arbitrary-H abstract finite lift certificate; attack the true physical extraction or old score gain at the needed local scale.

Astra CP14 provides a two-sign variation/curvature bound; it is a LOWER bound on conditional positive energy plus a variance cost, not an energy upper bound. CP15 gives the crucial all-atom estimate on R219,
   M^{s0} <=200 p^{-1+xi+tau} log(ep)                   (CP15.1)
with s0=s-2tau. Audited its derivation: (219.6) on a closed row and its complement bounds the corresponding old price via the actual stable/clique rank deficit on the complement, then (219.2) with the nonnegative reverse fields discarded yields the stated atom cap; the two cases c^+<=2/3 and >2/3 are valid also when xi p is small. In particular M/d->0 on the R219 owner. This removes even the relative diffuseness condition of R218 for priors satisfying the widened conditional domination window. CP18's union of a fixed number of clock packets has exact injective product-event preservation and bounded log-energy cost, but its information can be of full atom-age order. None supplies the missing global paid literal placement.

## 2. Arbitrary unequal-age pairs, one random actual representative graph

Use original R219 parameters s0=s-2tau, old original m,u,v, eta>0 and original positive energy d=1/p. Partition the actual vertices into arbitrary disjoint pairs and singleton leftovers, at least one pair. Put C_i for a cell, c_i=m(C_i), and
   F(a,b)=(a+b)h_bin(a/(a+b)),
   H_cells=sum_{pairs {a,b}} F(m_a,m_b).

Each pair has its true exterior distinguishing set
   Delta_i={z outside C_i: G(a_i,z) differs from G(b_i,z)},
   delta_i=m(Delta_i).
No hypothesis about the atom ratios, number of pairs, widths, or internal signs.

Choose one actual representative r_i in each cell independently from its old conditional m_i (singletons fixed). The quotient Q is the actual induced graph on these distinct real representatives, endowed with the trial pushed prior c_i. Q is a proper induced graph in the class, so its FULL R219 score <=0 for any genuine feasible prices. Neither graph-wide reoptimization nor a nominal graph is used as a proper comparison.

For bookkeeping ONLY, let nominal G* on all original labels retain each actual within-cell graph and put between cells the chosen rep bit. Let E_+ be actual edges deleted in G*, E_- the actual nonedges added. Given actual random independent-set laws in these two error graphs, with positive inclusion probabilities a_x^+,a_x^-, the modified prices
   u_x^*=u_x a_x^+,   v_x^*=v_x a_x^-
are feasible on G*. Indeed intersect any nominal stable set with a genuine E_+-independent set; every resulting pair is a true original nonedge. Expected original u-weight <=1 proves the modified budget. Similarly for clique witnesses and E_-. The total actual entropy cost is mathcal E=-sum m_x log(a_x^+ a_x^-). G* is not required H-free.

For each cell take its true stable/clique maxima U_i=alpha_{u^*}(C_i), V_i=omega_{v^*}(C_i). These are feasible prices on the REAL Q: a stable set or clique in Q combines the corresponding nominal within-cell maxima into a genuine witness in G*. For a pair cell, one rank is the sum of its two modified prices and the other is their max. The log-sum inequality for the sum-price rank gives
  log(U_i V_i)-E_{m_Ci} log(u^*v^*)>=H(m_Ci);
the max-price rank contributes >=0. Singletons contribute zero. Since H((c_i))=H(m)-H_cells, the entropy-plus-price part of the trial on Q is at least the original such part plus
    (1-s) H_cells - mathcal E.                            (220.1)
No cross-cell alignment of separate ranks is assumed.

## 3. Exact expectation of energy and the two row entropies

Let
   E_plus=sum_{pairs C_i={a,b} nonadjacent in G} 2m_a m_b.
Expected positive closed energy of the actual Q under its pushed prior is EXACTLY d+E_plus. Indeed each distinct-cell pair contributes expected rep bit equal to its actual original cross density; the diagonal cell energy changes from its original internal closed energy to c_i^2. The increase occurs exactly on nonadjacent internal pairs. Hence by Jensen and d_Q<=D_+(Q),
    E log(d_Q/d) <= log(1+E_plus/d).                    (220.2)
There is no maximum-row union bound, no high-radius cell loss and no degree renormalization on another carrier.

For a real a in C_i and either sign let
   Delta_a^sigma=c_i - sum_{b in C_i intersect closed N_sigma(a)}m_b.
This is the actual mass of same-cell labels missed in that original closed sign row. Conditional on r_i=a the expected closed row in Q is exactly c_a^sigma + Delta_a^sigma, where c_a^sigma is the original closed row of R219. Independent reps suffice. Jensen on this conditional row gives
   E Phi_sigma(Q) <= Phi_sigma(G)
       +sum_a m_a log(1+Delta_a^sigma/c_a^sigma) - H_cells.
Put R_delta=sum_{a,sigma} m_a log(1+Delta_a^sigma/c_a^sigma). Then
   E[Phi_+(Q)+Phi_-(Q)] <= Phi_+(G)+Phi_-(G)
                                           + R_delta -2H_cells.  (220.3)
For paired cells, exactly one sign can have a missed partner, and c_a^sigma>=m_a. Therefore R_delta<=sum_{pairs} F(m_a,m_b)=H_cells. These are row-entropies of the actual representatives, not of the nominal trial graph.

Now (220.1)–(220.3) and L_E(Q)<=0 for every representative sample imply the exact necessary whole-partition bill
   E mathcal E + xi log(1+E_plus/d)+tau R_delta
       >= eta + (1-s0) H_cells.                         (220.4)
Indeed the two row entropies contribute 2tau H_cells to the gain. All prices, masses and signs are those of the original owner/actual quotient; no silent rank inheritance.

In particular F(a,b) >=2ab/(a+b), by binary entropy h(q)>=2q(1-q). Thus E_plus<=2M H_cells, and
    E mathcal E >= eta + [1-s+tau-2xi M/d] H_cells.     (220.5)
By Astra CP15.1 M/d->0, so the coefficient tends to one. This holds even for just ONE pair of arbitrarily ancient absolute total mass. Earlier max-row contraction R64 needed a count/width condition (64.5) to make actual row-trimming loss small; there is no such condition in (220.5). Eta is strict. No independent local gains on incompatible representative assignments have been added.

## 4. Randomized unequal-atom star bill (NO ratio factor)

We now bound the EXPECTED physical error entropy without comparing the masses of the two vertices of a pair. This is the new step versus the deterministic ratio-L bound R64 (64.4).

For a realized rep in each pair call its unchosen label b_i. Each actual discrepant cross-cell pair has an unchosen endpoint (two representatives cannot disagree with their nominal bit). Assign each error edge to a star centered at an unchosen endpoint once and in the appropriate sign:
- for a pair x in C_i and y in C_j, test the path from the actual bit xy to r_i y and then r_i r_j;
- if the first change occurs, x is unchosen and y lies in its true Delta_i: assign to x (direct leaf);
- otherwise the second change occurs, y is unchosen and r_i lies in Delta_j: assign to y, with the actual leaf x. If x is itself unchosen, this is an indirect leaf with mass m_{b_i}.
The same procedure covers singletons; within-cell bits are not changed. Fix an order of cells if needed to assign each unordered pair consistently. Direct leaves of center b_j lie in its fixed Delta_j. Indirect leaves from another pair i can occur only if r_i belongs to Delta_j, and there is at most one such actual leaf per other pair. Thus the total assigned actual leaf mass over both signs is bounded by
    A_j^++A_j^- <= delta_j + sum_{i!=j, paired} m_{b_i} 1_{r_i in Delta_j}.
Condition on the representative of pair j. For any other pair with masses a,b,
    E[m_{b_i} 1_{r_i in Delta_j}]
       = ab/(a+b) (1_{a in Delta_j}+1_{b in Delta_j})
       <= a 1_{a in Delta_j}+b 1_{b in Delta_j},
where a,b in the indicators mean the corresponding labels. Independence of reps therefore gives
    E[A_j^++A_j^- | r_j] <=2 delta_j.                    (220.6)
This is the key removal of any max/min age ratio. No replacement of actual leaves by fictitious representatives: their EXPECTED old masses obey this inequality directly.

For a star of center mass b and actual total leaf mass A in one sign, independent-set law choosing center with chance b/(b+A), all leaves otherwise (all unrelated vertices included) has exact original entropy bill F(b,A). A=0 pays zero. Independently intersect these choices over all assigned stars in that sign; all actual errors are covered, and log inclusion costs add because the random independent-set choices intersect (no assumption that the actual errors are independent). Thus for a realization, cost <=sum_j [F(m_{b_j},A_j^+)+F(m_{b_j},A_j^-)] <=sum_j 2F(m_{b_j},(A_j^++A_j^-)/2) by concavity in leaf mass. Conditional Jensen using (220.6), then average the representative j itself. We obtain the simultaneous bound
   E mathcal E <= 2 sum_{pairs with a=m_x,b=m_y}
           [ a/(a+b) F(b,delta_{xy}) + b/(a+b) F(a,delta_{xy}) ].   (220.7)
Every price is original, every error assigned once, all expectations taken under the same independent representative choice. Unlike the older deterministic comparison this is valid even when a/b is arbitrarily superpolynomial or a pair occurs alone.

Combining (220.5),(220.7) yields a necessary joint discrepancy lower bound on every actual paired stock, even one whose total mass is beyond every inverse power of p.

## 5. Explicit unequal-age two-row rigidity (even one pair)

Corollary 220.1. On sufficiently late R219 hard owners with the CP15.1 atom estimate, EVERY distinct actual pair x,y with a=m_x>=b=m_y obeys
     m(Delta_{xy}) > exp(-100) a^{1/4} b^{3/4}.          (220.8)
More generally for every fixed theta<1/2, theta>=0, some constant epsilon(theta)>0 gives the analogous strict lower bound epsilon a^theta b^{1-theta} (eventually as s->0). These are old-mass comparisons valid across arbitrary ancient ages and either internal bit.

Proof for the explicit case: for one pair, suppose delta<=exp(-100) a^{1/4}b^{3/4}. Divide by b, put t=a/b>=1. By homogeneity of F the ratio of the right side of (220.7) to F(a,b) is at most
  2 [t/(t+1) F(1,e^{-100}t^{1/4})
       +1/(t+1) F(t,e^{-100}t^{1/4})]/F(t,1).
If t>=exp(32) use F(x,A)<=x[1+log(1+A/x)] or its symmetric form. Since e^{-100}<=1,
   F(1,...)<=1+log2+(log t)/4,
   F(t,...)<=t^{1/4}[1+log2+3(log t)/4],
and denominator F(t,1)>=log t. The displayed ratio is at most
   1/2+2(1+log2)/32+2e^{-24}[(1+log2)/32+3/4]<2/3.
For 1<=t<=e^{32}, delta/b<=e^{-92}; both F terms <= F(e^{32},e^{-92}) <=126e^{-92} by monotonicity and the same bound, denominator >=F(1,1)=2log2, again ratio <2/3. But (220.5) requires this ratio >3/4 eventually, since eta>0, s,xi,tau->0 and M/d->0. Contradiction.

For general theta<1/2 the large-t upper bound tends to 2theta<1 uniformly for epsilon<=1, by the same calculation with exponents theta and theta-1. Choose a sufficiently large fixed t threshold, then sufficiently small fixed epsilon for all smaller ratios using monotonicity/continuity. The required coefficient in (220.5) tends to 1. QED.

Thus even a SINGLE old physical pair cannot be globally near-twin on the indicated unequal-age scale; no artificial many-pair abundance or low-degree tail condition. A cold required-sign matching whose actual same-pair discrepancies all obey that upper scale contradicts the full energy owner. But coldness alone does not establish such discrepancy: prior examples of distinct row codes and trace complexity remain pertinent.

## 6. Integration and exact remaining mathematical gap

R220 removes two genuine earlier technical losses (max-row trim, unequal atom-ratio penalty) for original paired contraction on the new energy score. The sign-specific old rank payment of R216/R219 and the finite relaxed-lift theorem give rigorous target-independent finite composition; CP15 controls atom diffuseness in its full quantitative window, CP16 local one-cut excludes small-local-Z diffuse stocks, and CP18 supplies a real bounded-slot history preserving every injective product event. None yet rules out high-complexity cold cut laws at Z large on every diffuse stock. In particular the row discrepancy threshold (220.8) is a NECESSARY optimizer property, not an unconditional bound on the discrepancies of weak-law matching endpoints.

A further proof must show a required physical cut has sufficiently many legal paid records, OR that absence forces the actual row discrepancy / rank / information budget to violate (220.4) or the new energy-history inequality. The external finite relaxed theorem solves the abstract multi-step forcing question, but its chain must still be physically extracted or the equivalent purity/sparse alternatives proved. No full proof or closure of Strict Overlap, Narrow-role width or Cyclic Consistency is asserted.

Analytic audit checks nominal versus actual graph use, conditional representative energy and row Jensen, random unequal mass indirect leaf charge, true stable/clique feasibility, strict eta, and the explicit threshold calculation. No numerical full-owner or Lean claim, no new independent workers in this round.
