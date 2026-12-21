# Weighted mask routing and the original cold-radius test

Status: PROVEN conditional quantitative statements. Universal strict overlap (the canonical 110/011 three-wing configuration), the global cover-or-prescribed-lift dichotomy, and general EH remain OPEN. The two certificates use the same physical labeling but do not imply one another. No Lean compilation.

Pinned inputs: Dot-1 6c7c7dbf349aca7f2d00c2c6cddf81057dcdbe23 (random literal panels), Dot-2 22e86fc377ed7316d325715ca976a1a81d8699a7, Dot-3 6ae701bbb9569159d0df3014d6d5f9151eb5b753, Astra 56fa40b5868f6d734115c2f08eca4e3cd4695d16. Both new arguments were independently developed by Astra 6.2 Ultra workers, then checked on the actual owner.

## 1. One assignment for all masks of physical pairs

Use the hypotheses and notation of [the original planted-law inverse](dot1-random-panels-common-mass-inverse.md): true marker banks A,B outside D, balanced hit bin U of mass u, r,c panel sizes, product Pi=mu_A x mu_B, q_ab=mu_U(N(a) intersect N(b)), and j=E_R J under the original planted law from U. The same positive weights give alpha_u(G)<=1, alpha_u(T)>=K mu(T)^s (0<s<1), and stable exchange mu(N[I])>=u(I). Put lambda=max_x mu(N[x]) (<=1/p+M under an open degree cap), kappa=K(tau/2)^s/2, epsilon=tau*kappa/16. Assume mu(D^c)+3lambda<=kappa/4 and q0>=32tau/u. Write
```
  W_ab = (K rc (u/2)^s /128) q_ab^s Pi(a,b) 1_{q_ab>=q0},
  B0 = (u/tau) epsilon^(-3) j .
```
For EVERY arbitrary mask F in A x B,
```
 sum_F W_ab <= r mu_A(pr_A F) + c mu_B(pr_B F) + B0.      (R)
```
Equivalently, one can assign this pair measure fractionally to its actual endpoints at budgets r mu_A(a), c mu_B(b) and discard mass <=B0. The assignment is one fixed physical law, NOT a new assignment each time F is tested.

### Proof of (R)

Use the independent length-r and length-c panels with replacement. Conditional on the fixed pair at positions i,j, let Z be the original mass of the corresponding unique-hit cell within U. Then Z<=u q_ab and E Z>=u q_ab/16 by the dyadic hit cap, as proved in the earlier inverse. Repeated positions have empty incident cells, so a nonempty sheet's actual guards on each shore are distinct. If q_ab>=q0, then
```
 E[Z^s 1_{Z>=tau}] >= (u q_ab)^(s-1)(E Z-tau) >= (u q_ab)^s/32.
```
The direction uses s<1; small Z is not replaced by a putative uniform mass.

Fix a panel. Only edges with pair in F, q_ab>=q0 and actual cell mass m>=tau are eligible. The [sheet packet argument](dot1-unique-code-sheet-canonical-apex.md) with its actual cell m gives good-apex mass >=K(m/2)^s/4 at the single threshold epsilon: its packet income is g(m)=K(m/2)^s/2>=kappa and exclusion plus low-score loss is at most kappa/4+4epsilon/tau=kappa/2. For each original x, the genuine good-cell graph after removing edges central in a 3-edge path is a star forest. Its edge count is at most the number of panel positions drawn from the two projections of F. The removed edges each have original J integrand >=epsilon^3, since that x misses both middle guards and the two other unique cells are in their distinct private wings. Summing and integrating,
```
 sum_eligible K(m/2)^s/4
  <= number of projected positions + epsilon^(-3) sum_eligible J(a_i,b_j).
```
Average. The left gives sum_F W using the conditional moment and rc positions. The projected positions give the stated two prior budgets. Eligibility implies q_ab>=tau/u; hence the expected J sum is <=rc E_Pi[1_{q_ab>=tau/u} J] <=(u/tau) j by dR/dPi>=rc q_ab. This proves (R) without conditioning on a successful panel or identifying distinct choices of x.

### Exact routing and an ordinary decoder consequence

Use one source node, one pair node for each positive W_ab, one node per literal marker, one discard node and a sink. Source-to-pair capacity is W_ab. Pair-to-its-two-endpoints and pair-to-discard edges have infinite capacity (a single number >sum W suffices). Every real marker-to-sink capacity is its stated budget, and discard-to-sink capacity is B0. An s-t cut with finite capacity and nonempty set F of included pair nodes must include both endpoint projections and the discard node. Its capacity is at least total W minus W(F) plus the right side of (R), hence >=total W. Empty F also costs at least total W. Finite max flow saturates the source, giving the assignment.

Turn the three fractions (two owners and discard) on each pair into one deterministic label by choosing a largest fraction. For the pairs assigned to a fixed a the ordinary companion list has
```
  mu_B({b assigned to a}) <= 384/[K c (u/2)^s q0^s],
```
and likewise with r,mu_A for a fixed b. Indeed at least W_ab/3 is charged at that endpoint. The deterministically discarded high-q pairs have original R-mass at most
```
  [1536 q_max^(1-s)/(K(u/2)^s)] B0,
```
where q_max is the largest q_ab among retained-threshold pairs (any upper bound <=1 suffices). This uses dR/dPi<=4rc q_ab, not pair independence under R. The low-q tail is controlled separately by the previous inverse. If r,c=p^(1+o(1)), K=p^(-o(1)), s=o(1), u>=p^-D, q0=p^-D' for constants D,D', and tau is a sufficiently small fixed power, then each surviving companion list occupies at most p^(-1+o(1)) of its bank and for superpolynomially small j the high-q discard is superpolynomially small. All scales are original even for an arbitrary real U' subset U of fixed inverse-power mass: the planting j' is <= (u/mu(U'))j and the hit interval remains true pointwise.

This is a directional description of the original pair law. It does NOT bound mu(N(a) outside an actual decoder donor set) relative to u_a, or furnish true donor-donor chords. Such a bound would require a further mixed-sign or price step. In particular marginals on marker BANKS must never be treated as donor-mass conditionals.

### Small literal donor decoders, not just companion lists

In the balanced polynomial setting let q0=p^-delta/(r+c) and tau=u p^(-delta-3)/(rc), for fixed delta>0. For sufficiently large p, q0>=32tau/u. The earlier inverse gives low-q R-mass <=p^(-delta+o(1)) when j is superpolynomially small. Choose fixed 0<zeta<1/2. For every a with nonempty owner list B_a choose ceil(p^(2zeta)) actual b labels independently from mu_B conditioned to B_a, and let W_a be the union of their actual closed neighborhoods; define W_b symmetrically. Empty lists get empty W. Each W has original mass at most p^(-1+2zeta+o(1)). Under the same planted record (Y,a,b) the TOTAL probability that it is oriented to a and that B_a occupies <p^-zeta of the positive B-fiber at Y is at most p^-zeta, by conditioning on actual (Y,a). Otherwise the hit probability of each decoder sample is
```
 mu_B(B_a intersect N(Y))/mu_B(B_a)
   >= p^-zeta/[2c mu_B(B_a)] >= p^(-zeta-o(1)).
```
Thus the decoder misses with probability at most exp(-p^(zeta-o(1))) on this regime. Average both directions and fix simultaneous choices of physical decoders. For all but p^(-min(delta,zeta)+o(1)) of original records the planted donor lies inside the stock of its single assigned owner. This is smaller than the original carrier, not endpoint-rank-relative coverage.

### Opposite-marker stable exchange forces private spill beyond any fixed small decoder

Let E be a fixed real forbidden domain on the original owner, 0<e0<=1, and take S_E to be the markers in a bank outside D with mu((N(i) intersect D) minus E)<=(1-e0)u_i. For one old maximum stable I in S_E, mu(N[I])<=mu(D^c union E)+(1-e0)u(I) since I is outside D. Old stable exchange implies e0 K mu(S_E)^s<=mu(D^c union E).

In a fixed planted Y-fiber each marker stock has original width at least w0=min(mu(A)/(2r),mu(B)/(2c)). With a fixed other marker a treat E_a=(D intersect N(a)) union W_a as one genuinely fixed domain; separately use E_b=(D intersect N(b)) union W_b the other way. If each mu(D^c union E_i)<=e the union-bound exceptional ORIGINAL planted probability is at most
```
  (2/w0) (e/(e0 K))^(1/s).
```
On all remaining pairs, both actual private wings have spill of mass > (1-e0)u_i for their own marker, even outside the OTHER marker's actual decoder. This applies to arbitrarily chosen deterministic W_i of the indicated width; no independence between the two spill events is assumed. When e<=p^-gamma for fixed gamma>0, K=p^(-o(1)), s=o(1), w0 polynomial, choose e0=p^(-gamma/2); the error probability is superpolynomially small. This rules out literal nesting on almost all planted pairs, not just a median subfamily. The spill widths are relative to the old u_i, and still need not themselves be fixed inverse powers of p.

For one fixed physical marker stock B0 of mass w outside D and fixed E, there is also a genuine one-step flow from source caps K w^s mu_{B0} into the target D minus E with receiver caps mu and total >=K w^s - mu(D^c union E). For every T subset B0, old exchange on a true maximum stable I in T gives mu(N(T) intersect (D minus E))>=K mu(T)^s-mu(D^c union E)>=K w^s mu_{B0}(T)-mu(D^c union E). This is exactly the finite cut deficiency inequality. Such a flow uses only actual edges; no per-edge u-relative cap or two-source common receiver is claimed. In particular these private-spill flows still do not establish three prescribed contacts on one x.

## 2. Radius-sensitive cold-target price, without substituting a reweighted owner

Use the exact original optimizer of [Astra Round 35, equations (1)–(3) and Theorem 2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md). Notation here s,xi,t=s+xi is the optimizer's; the argument is separate from Section 1. In its failed common-target branch the disjoint real classes E_i have w_i=mu(E_i), leftover z_0, and stable-source packet optima kappa_i from (14). Its old source packet comparison in fact works for every nonempty T subset E_i: the same deletion bill per selected endpoint gives kappa_i+(1-e_*^2)alpha(T)<=1. By testing no price change on T in the joint gain, G_T>=-log alpha(T) (omega(T)<=1), so
```
  G_T >= g_i = -log min(1,(1-kappa_i)/(1-e_*^2)).
```
In the actual positive-mass classes alpha(T)>0 ensures kappa_i<1. The source lower bound in (11) gives min_i g_i >= (1-o(1)) b_L in the large-p regime. All weights, the conditional priors mu_T and the optimizer's active probability pi are those of ONE older owner.

Discard classes w_i<pM (combined mass <=k pM for k classes, M the largest original atom). Choose thresholds A_i>=0 in the other classes and let B_i contain those x in E_i with p mu(N(x) intersect E_i)>exp(A_i) w_i. Put d_i=mu(B_i), T_i=E_i minus B_i, t_i=mu(T_i), D0=sum d_i, Z=1-sum t_i (so Z<=z_0+kpM+D0). For t_i>0 the signed score radius on T_i satisfies
```
 p y_Ti(mu_Ti) <= exp(A_i) w_i/t_i.
```
The neighborhood statement is inherited by literal restriction; the atom term holds because pM<=w_i. Both statements concern the score radius (min over signs, then max with the atom), not a claim about the other sign. On the *whole actual remainder* of mass Z its radius satisfies p y<=1/Z.

Sum the exact inequality (2) against conditional original priors weighted by their original part masses. All active terms cancel as sum pi(parts)=1, and the negative minimality margin can be dropped. Empty parts are omitted. Use G>=0 on the remainder and sum t_i log(w_i/t_i)<=sum(w_i-t_i)=D0. Thus a necessary inequality for common-target failure is
```
 sum_i t_i (g_i - xi A_i)
  <= s[(1-Z) log k + h(Z)] + xi[D0+Zlog(1/Z)],
```
where h is binary entropy, zero endpoints are interpreted by continuity. The entropy bound uses at most k occupied cold classes plus the one remainder. It spends s, not t, on the separated retained cold classes. No gain on an idealized quotient is used.

Choosing A_i=g_i/(2xi) halves each retained class charge. If the smallest used g_i=g satisfies g/s->infinity, either Z>1/4 or the inequality forces Z log(e/Z)>=c g/t with an absolute c>0 eventually. In the first case Z log(e/Z) is bounded below by an absolute positive constant. When g/t=p^(-o(1)), z_0<=2p^-gamma for fixed gamma>0 and kpM is superpolynomially small, high internal radius in its OWN failed class must therefore occur on D0=p^(-o(1)) total original mass. This is a new post-failure alternative to direct common transfer. It is not a proof that actual lost high-radius targets are sufficiently rare; it also leaves the regime g=O(s) and genuinely concentrated cold classes open. This test and the ordinary directional companion lists of Section 1 are not interchangeable.

## 3. Asymptotic obstruction: sheet axioms do not force a polynomial J

There are physical owners with the exact matched stable exchange, the stable floor at every original width, all the regularity of balanced panels, and q_ab=1/2 for EVERY planted pair, but j superpolynomially small. These owners fail the local row recurrence required by the full optimizer. This is not a counterexample to strict overlap under the full optimized hypotheses, nor to EH.

Let p tend to infinity, T=(log p)^4, delta=exp(-(log p)^2), L=ceil(100 delta^(-1) T), and n=L floor(exp(T)/L). Partition n actual vertices into equal stable color classes of size L; mu is uniform and old weights u_i=1/L. Choose disjoint equal-sized planted groups A_1,A_2 in marker bank A and B_1,B_2 in bank B, each of mass (1+o(1))p^-2. Choose two equal donor groups U_1,U_2, each of mass (1+o(1))/(4p). Use one half of the color classes for marker specials and the other half for donor specials, at most L/100 special labels in every individual class (round sizes identically within groups; the mass needed is o(1)). Between U_i and either marker group with the same subscript force all edges; between U_i and marker groups with the opposite subscript force none. Set all intraclass edges absent; every remaining cross-color pair is an independent Bernoulli(delta). Put D=V minus (A union B), U=U_1 union U_2.

**Matched stable exchange.** With probability tending to one alpha(G)=L. To see the upper bound, consider any potential stable set of L+1, with maximum color occupancy m. If m>=L/2, put d=L+1-m. Each of the d outside labels has at least m-L/100>=0.49L unforced Bernoulli pairs to the dominant color. There are at most n^(d+1) L^(d-1) candidates of this type for each d, counting the color, its omitted d-1 labels, and the d outsiders. The probability sum over d is bounded by the sum of these counts times exp(-0.49 delta L d), which tends to zero by delta L>=100 log n. If m<L/2 and the set has at least L/4 vertices of U, cross-color pairs among those U vertices supply at least 0.03 L^2 independent tests since every color has at most L/100 special labels. Otherwise the complement of U contains at least 3L/4 selected vertices each color contributing <L/2, which also supplies at least 0.03 L^2 independent tests; forcing only occurs across U and its complement. Union over at most n^(L+1) candidates, using delta L>=100 log n. The existing stable classes give the lower bound. Uniformly choosing a color class is an old saturated witness with u_i Pr(i included)=1/n. Averaging over that witness proves mu(N[I])>=u(I) for every fixed stable I, since a chosen saturated stable class outside N[I] can be united with I.

**Rank and sparsity.** With probability tending to one all internal random row masses are <=2delta; the unforced pairs are stochastically dominated by iid Bernoulli(delta), so the row Chernoff failure summed over n vertices tends to zero. The forced rows add at most (1+o(1))/(4p) in marker rows and (2+o(1))/p^2 in donor rows, hence max closed row <1/p and also Theta(1/p). Inside D there are no forced positive pairs, so its max internal row mass is <=2delta (plus 1/n for closed). For the stable floor, simultaneously every induced subset of size m>=sqrt(n)/2 wholly in U or wholly in its complement has average degree <=2delta m: there are no forced edges there, and for each m a union bound is at most n^m exp(-Omega(delta m^2)); the sum tends to zero because delta sqrt(n) >> log n. For any actual set of size >=sqrt(n), choose a side supplying at least half the labels and use the elementary degree bound alpha>=m/(average degree+1)>=1/(3delta) there. For smaller sets use a singleton. With s=1/log p and K=1/(4delta L)=p^(-o(1)), this proves alpha_u(S)>=K mu(S)^s on all actual nonempty S, since for the smaller sets mu(S)^s<=exp(-(1+o(1))(log p)^3/2)<=4delta. All the preceding high-probability properties hold on the same deterministic realization.

**Tiny J, large common cell.** Every y in U hits exactly half of each marker bank, so r=c=2 is valid, and its planted pair lies in matching subscript groups. The common wing inside U is exactly its U_i; the private wings both lie outside U. Each marker's mass of unforced neighbors outside U is <=2delta, so R_ab has mass <=2delta. For x in D, integrating n(x,R_ab) over D gives
```
  sum_{x in D} mu_x n(x,R_ab)
    = L sum_{y in R_ab} mu_y mu(N(y) intersect D)
    <= 4 L delta^2.
```
The other two arm factors of J are at most one. Thus J<=4L delta^2=p^(-omega(1)) and q_ab=1/2. For any fixed-width polynomial choice of tau with K(tau/2)^s large relative to 1/p, the hypotheses of the sheet estimates hold; the directed description and the private-spill lemma are compatible with this construction.

The actual sparse degree on near-full D is O(delta), contradicting the original optimizer lower bound y_D>=p^(-1-o(1)) from Astra (3). So a proof in the hard regime has to use a stronger original-owner hypothesis, not merely posit that a rich common cell and exact matched exchange make its private returns jointly accessible.

## 4. Checks and next obstruction

Finite routing audit: exhaustive 6,561 demand/budget instances on a two-by-two pair graph with integer values 0,1,2. The exact minimum discard from exhaustive assignments equaled the all-mask maximum cut deficit throughout. The finite audit supplements the max-flow proof. The decisive open step is to turn the actual co-occurrence decoder or the high-radius cold stock into rank-relative neighborhood leakage control on the original owner, or into the same positive private-wing contacts with the same guard-negative x. No density estimate on a separately optimized or separately conditioned domain can replace that step.
