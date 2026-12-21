# Round 37 — exact diffuse pin versus saturated pin

PROVEN for zero joint contact on the stated pin geometry. The approximate extension is a quantitative candidate using the same real kernels; do not identify it with a universal small-J bound.

## 1. Mixed pin cleaning at a real common donor

Adopt original Astra35 owner. Disjoint marker banks A,B outside D. Fix q in D, b in B with qb an edge; fixed probability rho on A cap p^O mu, supported on actual neighbors of q. A real U0 subset D cap N(q) has old mass >=p^-B0. Suppose every x in U0 has d<=rho(N(x))<=2d, d>=p^-D0, and every a in supp rho has mu_U0(N(a))<=p^-eta0, eta0>0 fixed. Assume for every a in supp rho there is NO true external three-wing apex negative to a,b (donor-donor bits free). Then there is a real U subset U0 of relative width p^-o(1) such that, for every fixed D1>0, eventually
    mu_U(N(b))<p^-D1 OR mu_U(U minus N(b))<p^{-eta0/4}.       (MS)


Proof. Choose theta=sqrt(t) and minimize alpha(S)/mu(S)^theta over nonempty S subset U0, giving U. From the old baseline alpha(S)>=K mu(S)^s and alpha(U0)<=1,
    mu(U)/mu(U0)>=(K mu(U0)^s)^{1/(theta-s)}=p^-o(1).
All R subset U satisfy alpha(R)>=alpha(U) mu_U(R)^theta. This is a relative floor on old weights (not a different optimizer). Every column a retains bound p^{-eta0+o(1)} relative to U. Partition U into U−,U+ by b's actual negative/positive sign.

Sample L=O(log p) independent lists, each of k=ceil(1/d) iid actual rho markers. For a minus row x, chance of exactly one hit in a list is bounded below by an absolute positive constant since d<=rho(N(x))<=2d=o(1). Thus expected uncovered minus width <=p^-C for any desired fixed C by choice of L. Assign each unique-hit row to its unique slot within a list (may be covered by several lists, never use it twice within one list). Ignore cells C_j of mu-width below p^-D2, D2>B0+D0+C+5; union loss p^-C relative U. Each C_j has relative width <=p^{-eta0+o(1)}. For plus rows, retain F where number of hits in EVERY list <=r0=O(log p); binomial tail gives expected loss <=p^-C.

In each list draw actual old stable packets I_j inside C_j with weighted inclusions b_j mu_Cj, b_j=(1-s)K mu(C_j)^s=p^-o(1). For each x in C_i let T_x be number of foreign packets containing an actual neighbor. Activate each whole packet independently with probability 1/(r0+1), retaining its vertices with no neighbor in any other activated packet. Surviving union really stable, so old expected rank <=1. Independence of the packet in x's own cell from foreign packets implies
    sum_i b_i E_{mu_Ci} Pr(T_x<=r0) <= e(r0+1)
because the conditional chance of no foreign active neighbor in that event is >=(1-1/(r0+1))^r0>=1/e. Thus the mu_U-width of those rows for which Pr(T_x<=r0)>=1/2 is <=2e(r0+1) max_i mu_U(C_i)/min_i b_i=p^{-eta0+o(1)} per list. In every surviving good row x there exists a realization of >r0 different foreign cells with real neighbors. Select a list history minimizing sum of covered-minus and plus failure widths (both tiny in expectation), and let E be the union of such good minus rows. It retains all U− except p^{-eta0+o(1)}+O(p^-C), F all U+ except O(p^-C).

E,F are genuinely anticomplete: if x in E has neighbor z in F, take the good list for x and >r0 foreign hit cells; one slot j's a_j misses z because z hits <=r0 slots. Then q is a real common 11 donor adjacent to x,a_j,b; a physical neighbor y in C_j is 10 donor (unique-hit j, b-negative); z is 01 donor; x itself misses b and a_j. The donors are distinct because their two-marker words differ, and x distinct from them by its own word and positive edges. All six labels distinct (A,B outside D). This gives a forbidden true corner. Hence exact anticomplete additivity yields 1>=mu_U(E)^theta+mu_U(F)^theta. If both sides have widths as denied in (MS), each retained width is polynomial and their total >=1-p^{-eta0+o(1)}-O(p^-C). Let n be the smaller retained width. Its extra rank contribution n^theta-n>=n^theta/3=p^-o(1) exceeds the loss, contradiction. No independent apex law has been used.

## 2. Saturated residual: hereditary pin concentration on the holes

In the second MS branch let H' be ANY polynomial-width physical substock of the b-negative hole U−. For every fixed sigma>0 let A0={a:mu_H'(N(a))<=p^-sigma}. Then
    mu_H'{x:rho(N(x) cap A0)>=d p^{-sigma/4}}<p^{-sigma/4}.    (SH)

Proof. If not, dyadically bin the hit probabilities on the offending hole rows to [d',2d'] with d'>=d p^{-sigma/4}/2, obtaining H'' of H' relative width >=p^{-sigma/4-o(1)}. Every A0 column has relative H'' width <=p^{-3sigma/4+o(1)}. Repeat §1 singleton lists restricted to A0 (outside mass is a dummy null slot) on H'' only, length ceil(1/d'). On full blue U+ the original hit rate <=2d, so r0=O(p^{sigma/4}+log p) suffices for blue loss p^-C. Stable activation pays at most r0 p^{-3sigma/4+o(1)}/min b_j=p^{-sigma/2+o(1)} relative to H''. Hence obtains a polynomial physical E subset H'' anticomplete to F covering U+ except p^-C relative U. But mu_U(E)^theta=p^-o(1) and mu_U(F)^theta>=1-p^{-eta0/4}-p^-C. Contradiction. Thus any sufficiently wide hole substock sends almost all meaningful A-incidence to columns covering p^-sigma of that very substock for arbitrarily fixed sigma. This rules out diffuse hole incidence in the saturated branch but does not force both private wings at one exterior apex.

## 3. What is independently verified for small nonzero contact?

For fixed pins, if one has a quantitative replacement for zero corner that makes the total rate of the literal bad events in the proof <=p^{-C} (with all tested slot/donor/packet caps charged), the same proof initially obtains a low true weighted row-to-bank error instead of exact anticompleteness. The independent audit checked rank repair: trim x until n(x,F)<=p^-Z. Then
    integral_F sum_{x~z} mu_E(x)/max(u_x,u_z) dmu(z)<=p^-Z.
Deleting actual mu-mass <=p^-Z/2 of F enforces the reverse symmetric bill <=p^-Z/2 pointwise. Forward normalized cost <=p^-Z/mu(F retained). This allows smaller-side old packet plus larger-side old maximum in either direction, yielding 1>=(1-o_poly)m^theta+(1-theta)n^theta, still impossible at the displayed widths. It is not legal to reverse the unsymmetrized n(x,F) automatically. The conditional implication from flat original J to those pinned small errors, and the final saturated exterior 10 contact, remain unpaid. We have not proved the ordinary mixed pin can always be found under arbitrary no-apex data.

## 4. Stronger exact saturation structure

Under MS and its exact no-corner assumptions in the saturated branch, define F_a=U cap N(b) minus N(a). By original diffuseness mu_U(F_a)>=1-p^{-eta0/4}-p^{-eta0+o(1)} uniformly in a. Let Bad_a={x in U minus F_a: N(x) cap F_a=empty}. Exact anticompleteness and old alpha-criticality on U yield
    mu_U(Bad_a)^theta <=1-mu_U(F_a)^theta<=1-mu_U(F_a),
so Bad_a has superpolynomially small measure uniformly in a. Any remaining x in U minus (N(a) union N(b)) has q as a true 11 donor and a neighbor in F_a as a true 01 donor; exact no-corner forces N(x) cap P_a=empty on the whole canonical physical P_a=D cap N(a) minus N(b).

Now for ANY p-wide H' subset U minus N(b), take its own real alpha-critical stock T, retaining p^-o(1) relative width as in §1. For each actual a the two a-bit cells on T become anticomplete after deleting Bad_a of superpoly tiny relative measure. If both cells have mass >=p^-D for any fixed D, their two old criticality contributions exceed 1, contradiction exactly as §1. Therefore on ONE such T **every actual a** is nearly constant to every fixed inverse-power precision, uniformly eventually. This is per-marker, not one intersection of all exceptional sets. It strengthens SH under exact absence. If b has no polynomial-width hole there is no such T. The result gives no third exterior contact in that remaining case.
