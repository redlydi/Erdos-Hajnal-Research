# Round 37 — actual non-scalar quotient intervention and mandatory splitter flow

**PROVEN.** MAX variational direction, checked on original actual weights and the full proper-support comparisons. These are strict variational contradiction tests, not proofs that arbitrary no-apex data violates them.

## 1. Uniform local entropy surplus (ES)

Notation as in Round36: D(C,rho) is the infimum of minus the mean logarithm of product feasible prices on C; Delta_C=D(C,mu_C)-sH(mu_C). For every actual proper C of polynomial old width, uniformly for fixed width exponent, put lambda=s/xi and choose h=kappa lambda^-1 log(1/lambda), kappa=1/(16C_H) with C_H enlarged to the few-induced-copy Rödl constant. Then eventually
    Delta_C >= xi h/4.                                  (ES1)

Proof. Use [BNSS quantitative Rödl, Theorem 1.8](https://arxiv.org/abs/2301.10147) on the real conditional measure mu_C, with fractional rational blowup and tiny atom check exactly as in Round36 RI. Let d=exp(-C_H h²/log h), eps=exp(-h). While actual residual fractional measure has mass >=1/2 relative to C, apply it to its normalized prior, whose largest atom is at most twice that of mu_C. Trim high open rows to get an actual fractional stock of relative mass >=d/2 and conditional y<=4eps. Take exactly d/2 of conditional residual mass by scaling that submeasure. Repeatedly carve such fractions; by the stopping rule use at most ceil(3/d) steps, covering >=1/2 of C. No integrality or old rank of a clone graph is used. Because slots only lose fractional mass, every normalized later residual stays old-mass dominated by 2mu_C before stopping.

On each carved actual support with its own fractional normalized prior rho_j, the original FULL proper score <=0 gives D(C,rho_j)-sH(rho_j)>=xi(h-log4); this follows since feasibility on zero prior labels can extend by zero, and actual support itself is proper. The leftover raw surplus is nonnegative. D is an infimum of linear prior functionals and hence concave; H of a mixture is <=mean entropies+entropy of mixing weights. Thus
    Delta_C >= (xi/2)(h-log4) - s log(4/d) >= xi h/4,
by chosen kappa and log h~log(1/lambda). Atom check: log1/M >=(1-o) log p/s, while C_H h²/log h =O_H(xi log p/s)=o(log p/s) from the existing global quantitative Rödl lower bound on lambda log p. Constants uniform on every fixed polynomial width. This is an averaged entropy surplus, stronger than just a product lower bound on one selected restriction.

## 2. Simultaneous exact modules after one physical deletion

Let B be real deleted labels, q=mu(B)<1. Suppose disjoint nonempty actual C_j subset V minus B, each w_j=mu(C_j)<=1/p, are true modules of the induced graph on V minus B (all other surviving labels see each C_j uniformly). Contract each to a distinct ACTUAL representative; Q is actual proper induced graph whenever at least one label is deleted or collapsed. Take pushed conditional prior from mu_{V minus B}. In the old sparse sign all actual row masses can only decrease before normalization, and new atoms w_j<=1/p. Then
    eta+(1-q)G_{V minus B}+q G_B+sum_j w_j Delta_Cj
        <= t H_bin(q).                                  (MC1)
Here G are the nonnegative full two-price gains at original conditional priors (omit empty terms). Proof: use real normalized optimal prices on each of B and V minus B; the latter's true module entropy factorization subtracts sum w_j Delta_Cj from the score cost of contracting. Compare actual Q at its pushed prior, with regularizer <=1/[p(1-q)], and use KKT to cancel active terms between the two restrictions. Equivalently before using comparison on B, the RHS is t(1-q)log1/(1-q)+xi(pi(B)-q) and the left has (1-q)eta+(1-q)G_F+sum wDelta. The B comparison supplies the remaining q eta, qG_B and t q log1/q. This also handles q=0 directly: a genuine nontrivial module partition of V would contradict eta>0.

Together with ES1, if all C_j are polynomial-width, their total old width W satisfies W<=4t H_bin(q)/(xi h)=O_H(lambda H_bin(q)/log(1/lambda)). Thus any broad exact modular family on one common remaining physical support is impossible, independent of income. Merely local frozen modules on different contexts are NOT an allowed family here.

## 3. Non-scalar near-module contraction (NM)

Take one actual C, w=mu(C)<=1/p, chosen true representative r in C, and B outside C deleted, q=mu(B). Require B nonempty or |C|>=2, so the resulting quotient is genuinely proper (throughout SM this is automatic from the p-wide C and atom bound). On C choose actual optimal local stable/clique weights u^C,v^C for mu_C, with matched saturated real packet laws (u_x^C Pr[x in I]=mu_C(x), similarly v). Write beta_s(i)=mu_C(i)u_i/u_i^C, beta_c(i)=mu_C(i)v_i/v_i^C. For each surviving y outside C define the actual wrong sign charge
    chi_y = sum_{i in C:iy positive} beta_s(i)/max(u_i,u_y) if ry is absent,
    chi_y = sum_{i in C:iy absent} beta_c(i)/max(v_i,v_y) if ry is positive.
Require chi_y<1 (otherwise include y in B). Define zeta=p max_{surviving y:ry positive} mu(C minus N(y)), default zero. Contract C to r and use real quotient Q, which is an induced subgraph of V. Put
    a_r=sum_C beta_s, b_r=sum_C beta_c,
    a_y=u_y(1-chi_y), b_y=v_y if ry absent;
    a_y=u_y, b_y=v_y(1-chi_y) if ry positive.
These are genuinely feasible: take any actual stable witness on Q containing r, insert one actual local matched stable packet in C, and pay every real positive conflict by its cheaper old endpoint. At each outside y the expected bill is <=u_y chi_y. Removing conflicted actual labels gives an old stable set, hence expected survivor rank <=1, proving feasibility of a. A witness not containing r is already feasible. Same proof for cliques with the absent pairs. Jensen yields log(a_rb_r)>=E_muC log(uv)+D(C,mu_C). The pushed old prior is the one induced by mu_{V minus B}; the true quotient sparse row cap is <=(1+zeta)/(p(1-q)), because only y seeing r may acquire formerly absent C-edges. The new atom w<=1/p. Compare the score on this actual proper Q using the displayed feasible prices. The exact necessary inequality is
    eta + w Delta_C + q G_B
       <= t H_bin(q) + xi(1-q)log(1+zeta)
                         + sum_{y outside C∪B} m_y[-log(1-chi_y)]. (NM1)
Derivation uses the same KKT cancellation as MC1; no global graph edited and no independent source law normalized in rank payment. The new degree and error terms are explicit actual costs. If violated, the displayed true Q and its pushed prior/feasible weights witness a strict violation of full original comparison (equivalently of RP1), not just of rooted gains.

## 4. Mandatory capped physical splitter matching (SM)

For every p-wide C with w<=1/p and every r in C, consider its true wrong-bit graph across C and V minus C: edge ij iff i y and r y differ. Equip both physical endpoints with capacities m_i. Additionally cap each wrong pair i,y by
    m_y beta_s(i)/max(u_i,u_y)                         (ry absent),
    m_y[ beta_c(i)/max(v_i,v_y)+p m_i/(w h)]              (ry positive).
Then its true maximum fractional matching has mass at least
    c_H w min{1, xi h / [1+t log(1/w)]}.                 (SM1)
This strengthens a mere vertex-cover lower bound. The flow is endpoint-diffuse under old mu and has the explicit real pair cap, with a second term charging potential sparse-row increase.

Proof: let its value be a. If a>=w/128 done. Otherwise actual mincut removes internal labels D_c and external labels D_o of total old mass <=a, leaving residual pair-cap sum <=a. Put C'=C minus D_c (w'>=127w/128). Use original C matched packet laws restricted to C', yielding expected old weights sum_{C'}beta_s,c. Jensen adds 2log(w'/w) <=0, i.e. loses at most -2log(w'/w) in the log-product comparison with D(C',mu_C'), since local u^C,v^C restricted are feasible. Use r as actual representative even if it was cut: remove its original mass if cut, then make it the representative with pushed mass w'. This is still a smaller ACTUAL induced graph; original sparse maximum bound for r applies whether or not its old label survived. Delete outside labels with residual chi>1/2 (mass<=2a) or, for ry positive, p mu(C' minus N(y))>wh/64 (mass<=64a by the second cap). Total deleted q<=67a, remaining log cost <=2a, zeta<=wh/64. The normalization log loss times w' is <=2a. Apply NM1 with C', and ES1 (w' polynomial), dropping favorable eta and G_B:
    w' xi h/4 <= t H_bin(q)+xi wh/64+4a.
Since q<67w/128, and w<=1/p small, set r0=a/w and use H_bin(q)<=q(1+log(1/q)). For q<=67a this is bounded by 67w[r0(1+log(1/w))+1/e]. Since xi h/t→infinity, the constant term is negligible relative w xi h. Thus r0>=c_H xi h/[1+t log(1/w)], with constants reduced to incorporate the earlier a>=w/128 case. All choices of deletion and costs are on actual labels.

This shows every p-wide narrow bank and every proposed actual representative must have real globally substantial non-scalar splitter defects; a completely clean fork on the full complement is impossible. HOWEVER the compulsory defects can lie anywhere outside the bank, not necessarily in the required marker banks or actual common-apex stock. A local clean opposite-bit fork C,L,R alone gives C as a module only in that local support, and its own score is nonpositive by genuine module factorization and the smaller proper supports. NM1/SM1 are exact full-original-score alternatives; forcing the upper error bound from marked no-apex remains the missing implication.
