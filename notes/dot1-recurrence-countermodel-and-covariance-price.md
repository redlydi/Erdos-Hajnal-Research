# Both matched ranks and all-scale recurrence do not replace full price comparison

Status: PROVEN a strict countermodel to a reduced set of hypotheses, and a covariance price certificate under the true original optimizer. The countermodel is not H-free for a fixed arbitrary H and is not a minimum-support optimizer. Universal strict overlap and general Erdős–Hajnal remain OPEN. No Lean compilation.

We refine [the preceding sheet-axiom obstruction](dot1-weighted-mask-routing-and-cold-radius.md), which did NOT preserve local degree recurrence. In this construction the three-wing integral is identically zero under the planted law; both stable AND clique marginal laws are exactly matched, both weak induced rank floors hold, and both-sign degree recurrence holds on every scale with the original atom cutoff.

## 1. Three macro-block construction

Let an integer P tend to infinity, d=1/P, t0=(log P)^4, L=ceil(100 P t0), k=ceil(100 t0/log P), and choose n=3Lk times the largest even integer not exceeding exp(t0)/(3Lk). Then log n=(1+o(1))t0. Divide n real labels into three equal blocks M_A,M_B,M_C. In every block partition into L-sized color classes, aligned across the three blocks. Group colors into batches of k. Within each block, one common coordinate in the k color classes of a batch makes a planted k-clique. These cliques partition all labels and meet each stable color in at most one label. Make every intrablock intraclass pair absent, every planted clique pair positive, and choose all remaining intrablock pairs independently Bernoulli(d).

Take A=A_1 union A_2 inside M_A, B=B_1 union B_2 inside M_B, and U=U_1 union U_2 inside M_C, with each named special set of original mass asymptotic to P^-2 (round within types to equal cardinalities). Use only colors in the first half of the aligned batches for A,B, and in the second half for U. Take at most one special label per planted clique of any block. Feasibility follows from k=o(P^2). Across macro-blocks put edges ONLY between U_i and A_i union B_i, for each i=1,2. Thus aligned global color classes are stable. Put mu uniform, D=V minus (A union B), and plant the actual law by taking Y~mu_U then its two conditional positive markers. For either Y type both hit fractions are exactly 1/2, and its pair a,b has the same subscript i.

### Literal obstruction to joint placement

For every planted pair the actual common donor set in D is exactly U_i, with q_ab=mu_U(U_i)=1/2. Its two private donor sets lie respectively in M_A minus A and M_B minus B. After removing the markers, the three donor blocks inside D are genuinely pairwise anticomplete. None of their x can meet all three wings, so J(a,b)=0 exactly, hence E_R J=0. The private widths actually are (1+o(1))/(3P), simultaneously for all markers with probability tending to one: their neighborhoods inside the corresponding own nonspecial block have (1+o(1))n/3 independent available trials apart from the O(L+k) same-class/own-clique exceptions, and the relative Chernoff failure summed over n markers tends to zero. This is not a failure of private-arm width. Also mu(D^c)=O(P^-2).

The literal construction also works with h=floor(P) equal subscript groups in EACH of A,B,U, keeping their three TOTAL masses of order P^-2 (individual subscript mass is then of order P^-3). Forced edges still match subscripts and all other proofs are unchanged. The balanced panel sizes are now r=c=h=Theta(p), and q_ab=1/h=Theta(1/(r+c)) for every planted pair. This is the scale of the hard balanced regime of the original inverse, not its light-pair tail. Each opposite companion bank slice has conditional mass exactly 1/h, and any one same-subscript opposite marker's true closed neighborhood is a valid polynomially small decoder that contains the planted donor. Still J vanishes identically.

### Both matched laws are exact

With probability tending to one, each block has stable number L. Positive planted cliques only forbid stable candidates, so bound the stable number by the model with those extra forced pairs replaced by independent Bernoulli(d), using a coupling. In any candidate of L+1 labels, if a most occupied stable color has m>=L/2, set ell=L+1-m. These m labels have m*ell Bernoulli pairs to the ell outsiders. For each ell there are at most n^(ell+1) L^(ell-1) candidates, using one color choice, its ell-1 omitted labels, and the outsiders. The sum of failure probabilities tends to zero since d L>=100 log n. If the largest color has m<L/2, at least (L+1)(L+1-m)/2>=L^2/4 distinct eligible pair trials are needed, and n^(L+1) candidate choices still cost o(1). Since the real aligned color classes have size 3L, alpha(G)=3L exactly.

Each block has clique number k with probability tending to one. For a candidate k+1, if some planted clique group contributes m>=k/2, its ell=k+1-m outsiders require m*ell Bernoulli successes, unless an absent pair already forbids the candidate. At most n^(ell+1) k^(ell-1) candidates arise. Since k log P>=100 log n the sum tends to zero. For m<k/2 the required Bernoulli trials are at least k^2/4 across clique groups; comparison with n^(k+1) is again sufficient. Because there is at most one special per planted clique, a special-only candidate of size ceil(k/4) in any block needs all its pairs to be Bernoulli (or an absent pair already forbids it), so the probability summed over n^ceil(k/4) choices tends to zero. A clique using more than one macro-block has to use only specials, hence at most k/2 labels even with rounding (and no A-B cross edges). Therefore omega(G)=k exactly.

Use u_i=1/(3L) and v_i=1/k. Uniform random actual aligned stable class and uniform random actual planted clique, respectively, both give exact original saturation and
```
 u_i Pr(i in I)=mu_i=v_i Pr(i in C).
```
In particular both matched exchange laws hold. For stable exchange, the stable set I outside the closed neighborhood of any fixed stable S can be appended to S, so u(I intersect N[S])>=u(S); average. The clique version is its complement. Also these u,v are exact log-price optimizers at the FIXED original mu: for any positive admissible u', E_mu(u'/u)=E_I u'(I)<=1, and Jensen gives E_mu log(u'/u)<=0. The same proof applies to v. This does not claim optimality over priors or over proper-support comparisons.

### All-scale two-sign recurrence and weak rank floors

Let p be the actual inverse score radius on V (max atom or min of the two maximum open row masses, whichever is larger before inversion). Uniform row Chernoff inside each macro-block shows each Bernoulli row mass is (1+o(1))d/3; its deterministic additions outside are O(P^-2)+(k/n), so p=(3+o(1))P. The opposite sign has maximum open degree bounded below by a positive constant on V.

For every set S of m>=sqrt(n) labels, simultaneously the aggregate Bernoulli trials from the three macro-blocks give >=(1-o(1))d m^2/6 actual positive edges. The available independent pairs are >=m^2/6-(L+k)m/2, using the three block sizes and deleting same-color and planted clique group pairs. Chernoff with relative tolerance 1/log P and union bound n^m works uniformly since d sqrt(n)/(log P)^2 >> log n. Therefore the conditional maximum positive row is >=(1-o(1))d/3. For the other sign, one macro-block slice has at least m/3 labels. Uniform Chernoff for every such slice of at least sqrt(n)/3 labels gives intrablock average plus-degree <=(2d+o(d)) times its size (the k deterministic clique additions are negligible). The opposite-sign maximum conditional row in S is consequently bounded below by a positive constant. For clarity all conditional degrees here use the uniform ORIGINAL conditional probability.

For m<sqrt(n), alpha(S),omega(S)<=3L. For m>=6L the elementary greedy bound |S|/(Delta+1) in either sign yields that each maximum conditional open row is >=1/(6L). For m<6L the largest conditional atom is >=1/(6L). Consequently at ALL widths w=mu(S)>0,
```
 y_S(mu_S) >= w^lambda/(e p),
 s=1/log P, xi=12 log(log P)/log P, lambda=s/xi.
```
Indeed in the smaller-size case p^-1 n^(-lambda/2) is much smaller than 1/(6L), and in the larger-size case y_S>1/(e p). This matches the underlying two-sign degree recurrence with the same original normalization, not merely a bound on the unreduced carrier.

On every large S (m>=sqrt(n)), use its largest macro-block slice with the average degree upper bound above to get a genuine stable set of size >=P/4 by the greedy/degree bound (or the standard independence bound by average degree). Hence alpha_u(S)>=P/(12L), whereas omega_v(S)>=1/k. For small S use singleton weights and w^s<=exp(-(1+o(1))(log P)^3/2). Both ranks themselves are <=1, so each individually inherits the product lower bound
```
 alpha_u(S) omega_v(S) >= K w^s,    K=e^(-xi) p^(-xi).
```
For large S, K=(log P)^(-12+o(1)) is much smaller than P/(12 L k), of order (log P)^-7; for small S the stated exponential wins. All the probabilistic properties in this construction hold jointly, giving a real finite owner for every sufficiently large P.

### Precisely what fails

The stronger radius-sensitive normalized rank inequality of Astra (3), alpha_u(S)omega_v(S)>=exp(-xi) w^s (p y_S)^(-xi), fails already on any whole macro-block: alpha_u=1/3, omega_v=1, w=1/3, p y_S=(3+o(1)), and the right side tends to one. If (2) held, the normalized actual packets within each macro would give G_T=log 3 there: scaling the stable price by 3 restores its budget and both rescaled price laws are matched on conditional mu_T, so Jensen bounds any additional log gain by zero. Averaging the three hypothetical tests cancels pi and would require log 3<=s log 3+xi log(3+o(1))=o(1), even dropping the minimum-support eta margin. The full proper-support score exclusion also fails directly on a macro-block: its conditional entropy is log(n/3), and its probabilities and newly normalized constant prices give score s log(n/3)-log(Lk)-xi log(y_S)>0 for large P. Thus even both exact matched laws and genuine ALL-SCALE local recurrence do not imply the crucial full price comparison. No forbidden fixed H is excluded by this claim: for any fixed H one can take sufficiently many disjoint independent trials using ordinary labels in different color batches in one macro, and they realize H with probability tending to one. The construction does not conflict with any theorem requiring a fixed H-forbidden critical class.

## 2. A full-price inequality for actual packet covariance

Work instead on the genuine original optimizer of [Astra Round 35, (2)](https://github.com/redlydi/Erdos-Hajnal-Research/blob/56fa40b5868f6d734115c2f08eca4e3cd4695d16/proofs/astra-round35-strict-overlap-full-optimization.md), with both budgets one. Let E_i be disjoint actual cells of original masses w_i, and for each i take a probability law of actual stable packets I_i outside E_i (packet laws may share supports across different i). Write kappa_i=E u(I_i) and
```
 hh_i(z)=E min(1,u(I_i intersect N(z))/u_z)       (z in E_i).
```
This is clipped genuine collective loss. For each stable P in E_i and a fixed packet I_i, on every conflict delete z in P or ALL its neighbors in I_i, whichever is cheaper. Overlap only saves cost. The retained set is stable, so averaging yields sum_{z in P} u_z(1-hh_i(z)) <=1-kappa_i. Mix in the old normalized price at any 0<=b<1: the feasible new price on any real T_i subset E_i is
```
 u'_z = u_z (1-b hh_i(z))/(1-b kappa_i).
```
This is a proved transfer on the original restriction, not an independence assumption. Therefore, putting H_i=E_{mu_Ti} hh_i, the joint log gain G_Ti is at least -log(1-b kappa_i)+H_i log(1-b) by the chord bound for log. Optimizing over b gives D_Ber^-(H_i || kappa_i): ordinary Bernoulli relative entropy if H_i<kappa_i, zero otherwise (endpoint formula by limits). No cut on individual hh_i is needed.

For disjoint T_i (masses t_i), Z=1-sum t_i, the exact old optimizer (2) compared on the T_i and their ONE actual remainder, conditional original probabilities, and with active terms canceled by summation, gives the necessary bound
```
 sum_i t_i D_Ber^-(H_i || kappa_i)
   <= s H((t_i)_i,Z) + xi sum_i t_i log(p y_Ti(mu_Ti))
      + xi Z log(1/Z).
```
If T_i were obtained by genuine local row cutoffs with p y_Ti(mu_Ti)<=exp(A_i) w_i/t_i (including the original atom condition), use sum_i t_i log(w_i/t_i)<=sum_i(w_i-t_i) as before. This recovers the cutoff threshold with no per-label covariance trim:
```
 RHS <= s[(1-Z) log k0+h_bin(Z)] + xi sum_i t_i A_i
        + xi[sum_i(w_i-t_i)+Zlog(1/Z)],
```
where k0 is the number of cells. With H_i<=kappa_i/4, the lower charge D_Ber^->=(3/4-log(4)/4) kappa_i follows by monotonicity on [0,kappa_i] and (1-x)log((1-x)/(1-kappa))>=kappa-x. A strict reverse inequality contradicts genuine full optimality. The three macro-blocks of Section 1 exhibit such a large gain from a packet in another donor block with no wrong edges, but in an owner that does NOT obey (2).

An ordinary decoder W_a with small measure does not by itself control H_i. For a packet of markers I, its covariance charge at z is bounded by the actual union probability Pr(z in union_{a in I} W_a) plus the sum of residual true-incidence marginal losses Pr(a in I) min(1,u_a/u_z) over adjacent a whose W_a misses z. Proving both terms small on a jointly scaled original partition (or obtaining a genuine joint three-wing apex when not small) remains open. This test pinpoints why replacing the full comparison by the weak inherited floor and degree recurrence is not a justified proof step.

## 3. Verification

The 3-block sign-and-partition template was checked on 108 finite examples (35,983 real guard-negative apex tests), including checking every planted stable class and clique group. This verifies the structural template independently of the probabilistic asymptotic argument. No Lean run. Prior pinned heads for this round: Dot-1 b8476bb, Dot-2 22e86fc, Dot-3 6ae701b, Astra 56fa40b. Real Astra 6.2 Ultra workers audited independent optimizer and countermodel directions; the exact scope of the claims is as stated above.
