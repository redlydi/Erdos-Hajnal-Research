# R153 — How the external counterexample supplies the actual hard original R35 regime

**Mathematical implication assuming external Theorem 1.2** (Dai–Ma–Wang–Zhao, https://hexagonmath.org/2612.09547v1); independent local kernel verification still running at writing. Explicitly checks why the original asymptotic assumptions cannot be cited as rescuing a universal positive EH proof. Does not identify an individual Strict Overlap gate as false.

For a->infty take the external C7-free graph at n=m^a, m=2^(40a^92), alpha<m, omega<3m^12. Set s=14/a, xi=a^(-1/2), t=s+xi, lambda=s/xi. With uniform prior and constant feasible original prices 1/alpha,1/omega, original LOG score >= s ln n-ln(alpha omega)>ln m-ln3>0, since y<=1. Thus choose actual minimum positive-order allowed graph, and its actual full R35 optimizer. Existence follows by compact upper-semicontinuous extension with 0 log0=0 and minus infinity for positive m at zero price; removing any zero-prior labels can only decrease the radius, contradicting minimum order. Both rank budgets saturate. All nonempty proper induced supports have original score <=0 for all priors/prices by choice. No weakened model. Can impose finite additional absent types before choosing the owner if their class still contains a counterexample sequence; argument below uses only C7-freeness of graph, not membership of its auxiliary blowups.

## 1. Maximum atom tends to zero
Let x have original atom a, e=1-a>0. Partition actual V into singleton x, R=N(x), B=V\N[x], omitting empty parts. Since m_x<=u_x,v_x by matched old laws, original clique rank on R <=1-v_x<=e, original stable rank on B <=1-u_x<=e. Exact proper comparison averaged over real parts as R35 (15) gives
   eta+e ln(1/e)<= t H(a,m(R),m(B))
       <= t[e ln(1/e)+e(1+ln2)].
(The singleton gain nonnegative, -a ln a<=e.) Divide e and rearrange to get e>=exp[-t(1+ln2)/(1-t)]. The singleton graph cannot have positive score. Hence M=O(t)->0, without any p bound or anti-concentration premise.

## 2. Radius p tends to infinity (no stronger polynomial Rödl assumption)
If p stays bounded by P, choose fixed epsilon<1/(4e_math P). Use ordinary Rödl linear epsilon-restricted subset theorem for fixed C7, as stated e.g. by Chudnovsky–Scott–Seymour–Spirkl, *Strengthening Rödl's theorem* https://arxiv.org/abs/2105.07370. Rationally approximate original m by a positive probability m'<=2m and blow up each label into an independent clone class of size proportional to m'_i. Auxiliary graph stays C7-free: C7 is prime (a proper module of size>=3 cannot have an exterior neighbor in a connected degree-two cycle, and no pair are twins in C7), and an induced copy in blowup either lies in one independent clone class, impossible, or uses at most one clone per class. This blowup is only for the classical density theorem, not an original owner comparison.

Rödl yields a clone subset of relative size >=c(C7,epsilon)>0 with max degree <=epsilon times its order in at least one sign. Project its normalized clone probability to actual labels, giving a real prior rho on the actual support T with rho<=2m/c, largest atom<=2M/c and maximum original open row mass in that sign <=epsilon (a clone's row may include extra same-label clones, dropping them helps). Thus y_T(rho)<=max(epsilon,2M/c). No need a uniform original m|T density ratio.

At old feasible prices, original R35 (2) requires its full/proper comparison B_T(rho)>=0. Dropping nonpositive terms, B_T<=s D(rho||m)+xi ln(p y_T)+xi. Hence
   y_T(rho)>=(ep)^-1 exp[-lambda D(rho||m)] >= (eP)^-1(c/2)^lambda.
Right side tends to 1/(eP), while left <=epsilon eventually because M->0. Contradiction. Thus p->infty. (Here e_math is the exponential base, not the complement mass in §1.)

## 3. Hard atom regime
Orient sparse red (complement H if needed). Matched saturated old stable packets I give u_x<=m(N[x]): inserting x into any real old stable I requires removing conflicts in N[x], and expectation of their old weight is original m(N[x]). Since y=1/p bounds atom M and max red open row, u_x<=2/p. Old stationarity/floor R35 (1) gives K m_x^s<=u_xv_x<=2/p. Therefore
   M^s<=2 e^xi p^{-1+xi},
so M<=p^{-(1-o(1))/s}, exactly the original hard regime. Also s,xi,lambda->0 by choice, eta>0 and original full/proper score assumptions hold. No surrogate owner.

## 4. Which implication is exposed
The counterexample creates actual full hard owner sequences (subject to verified external theorem). Any chain yielding contradiction for every arbitrary fixed H under precisely these assumptions is false. This does not identify which of SO, cyclic consistency, NRW or final composition fails. For external separate C6-free counterexamples, in their sparse complements the triangular prism is forbidden. The canonical SO six-label pattern has mandatory red edges a-q,a-y,b-q,b-z,x-q,x-y,x-z, required nonedges a-z,b-y,a-x,b-x, and four unassigned chords. If ab+, yz+, qy-, qz-, this is exactly two red triangles joined by a perfect matching, i.e. complement of C6. Hence that particular chord completion cannot occur on a prism-free graph; but the bare SO J leaves these four signs free. The mathematical distinction is vital: do not infer scalar SO refutation just from the statement of the counterexample. 
