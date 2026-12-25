# R81 CP12 — exact LOG open-radius correction and age-uniform certified motif extraction

## 1. CP09 correction (independent original-source audit)

The original R35 LOG definition of y is max{largest atom, min(max OPEN red row, max OPEN blue row)}, as in Astra R35 section 1 and R23 section 2. Thus for exact physical module contraction in CP09 the representative's OPEN sparse neighbor mass equals its original exterior neighbor mass (all module cross bits constant). The largest pushed atom is <=1/p, as each contracted cell has m-mass <=1/p. Conditioning costs only 1/(1-f). Hence c=1 in CP09 unconditionally in the actual R35 model. There is NO log2/a deficit. The CP09 closed-radius caveat was conservative and unnecessary for this model. Original Euler formula checked:
s H(m_T)+E log(uv)=eta-xi log p+s log(1-f)+xi(f-pi(D))/(1-f).
Adding debt under exact substitution and the radius term yields CP09. Consequently every F obeys
(1-epsilon0)sum_{i in F}w_i <= sum_{y in D_F}[m_y+(lambda m_y+pi_y)/a].
This is exact simultaneous weighted Hall on real mixed incidences. It still does not select both thick prescribed wings. No change of optimizer.

## 2. Certified atomic motif packing, all-face version

Fix an EH-certified finite graph F on h vertices, with exponent delta_F>0. Here certified means an independent already proved EH theorem for F, not the general conjecture. Original positive weights obey both homogeneous rank ceilings 1 and floors u_x,v_x>=K m_x^s. Hard parameter hierarchy: M=max m, K and all fixed polynomial factors as in R35; explicitly require the quantitative smallness condition below. A prescribed physical stock U carries subprior sigma_x<=p^A m_x^(1-gs), mass q>=p^-D. Choose B>g+2/delta_F, Bs<1, put r_x=m_x^(1-Bs). Then there is a genuine induced F sublaw of mass at least c_h q, singleton projections bounded by sigma and every larger (typed) face by product r, provided
200 p^A K^(-1/delta_F) M^((B-g-2/delta_F)s) << q
and M^((B-g-2/delta_F)s)<=1/2.
No lower bound on 1/s or on local physical atom masses. Constants can be increased in the hard regime to meet this explicitly stated condition.

Proof: finite packing LP on actual induced F copies (one fixed ordering per copy), capacities sigma on each physical singleton incidence and product r on every untyped subset of >=2 labels. Its dual uses one nonnegative cost per face; use an optimal primal. If optimal beta<c_h q for c_h<=1/(2h), remove saturated singleton labels (sigma mass<=h beta). Residual sigma mass>=q/2. Every remaining literal F copy has a saturated higher face, or its positive constraint slacks allow adding mass. At each higher face size k, total product-r capacity of saturated faces <=binom(h,k) beta by counting primal loads. Sum over k>=2 <=2^h beta.

Sample residual labels independently with inclusion r_x. The probability of sampling any saturated higher face is <=2^h beta by Markov/union. Split physical atoms into disjoint dyadic-in-age bins (a_j²,a_j], a_j=M^(2^j). For a bin, every original homogeneous sample set has cardinal <=K^-1 a_j^-2s. Hence a sample bin of cardinal > (K^-1 a_j^-2s)^(1/delta_F) contains F. Expected count lambda_j>=p^-A a_j^(-(B-g)s) sigma(bin). If all lambda_j<=100(K^-1 a_j^-2s)^(1/delta_F), summing geometric-in-age bounds yields total surviving sigma <=200 p^A K^(-1/delta_F) M^((B-g-2/delta_F)s), contradiction. Therefore one bin has expectation >100 times the EH threshold; variance <= expectation yields with probability >.98 more than the threshold labels (threshold>=1). Taking c_h sufficiently small so 2^h beta<.01 (q<=1 for a subprior), simultaneously sample F and avoid every saturated higher face. This contradicts optimality. Thus beta>=c_h q. Normalize if desired at factor 1/(c_h q); all induced signs are actual and all multi-face caps follow directly from the LP.

Corollary: on disjoint prescribed splitter stocks carrying such subpriors of polynomial mass, independently sample one paid certified motif per stock. If the inter-stock literal product-error relative to normalized subpriors is epsilon, every individual undesired cross pair has probability <=epsilon/c_h² by singleton domination, so simultaneous cross-sign success mass >=1-O_F(epsilon). We may trim the erroneous configurations, preserving every face upper bound (product r across stocks before normalization). This gives paid motif substitution across approximate pure cross cuts on the same labels, but not arbitrary prime H.

## 3. Limitation and independent audit

Prime H larger than the splitter skeleton need not occur from certified internal wings with unspecified cross-wing signs: uniform free cross bits yield a substitution graph; a prime induced H spanning modules uses at most one label per module. Thus motif packing has a precise composition boundary. CP09's original-score audit was done independently by the rank lane against the actual Astra R35 definition; the LP argument was cross-checked from the literal saturation proof. No cyclic closure claim.
