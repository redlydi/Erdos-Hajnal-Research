# Round 65 — Independent audit (PARTIAL)

## Inputs, status and reproducibility

Started from Dot-1 0d17b69c4a8ac1c8e7f37af3d2aee972a9e33e78; Dot-2 5d5b7ff9141bf5ab764f3b87a113650d187ffd7e, Dot-3 8f94b83f5f6ee905f33cba3f95e7f1caa3035835, Astra 3f57003eabbe45e4b75e6a8659ae20d1cc0e314c. Dot-2 advanced during this round to aa9fc1406d33d539d0336c995cd5d4e96dbc3716; actual R43 proof on original-price stars and contraction read in addition to the complete R42 report/handoff/audit. Final recheck: Dot-2 advanced again to 3d04846783e5f8b80ba4be0ff31a9f11de206854; Dot-3 and Astra unchanged. Read R43.8 bounded-complexity exterior shielding and the price-tail horizon correction: a superpolynomial scalar T does not permit automatic use of a p-scale price tail. R43.8 charges simultaneous actual twin substitutions using genuine surviving modules, not arbitrary local boards. No other branch was written or merged.

Six separate actual Astra 6.2 MAX research agents were assigned the same owner but different attacks: fold/global variational tests; honest marker regularization; direct exterior heat bath; stable portfolio; adversarial physical countermodels and projection LP; independent score and price audit. Root checked the arguments and selected the proved pieces in the companion papers, distinguishing conditional hypotheses. Agreement of agents is not an external proof verification. No Lean compilation claimed; no Codex use.

## Audit table

* (65.1) is the original proper-support receipt from R62, including the negative strict margin and nonnegative radius term when actual induced restriction is used. **PROVEN, imported.**
* (65.2) weighted source-packet folding: real bipartite conflict matching; each source weight spent at most once, each target charge is the finite knapsack maximum, feasible on *every* real stable witness. The sign dual uses literal nonedges, not the complement of an abstract quotient. Root and independent original-price auditor checked. **PROVEN as a necessary original inequality**; the gain-over-exterior-invoice step is OPEN.
* (65.3) accepted-face second variation: only feasible tangent directions and one genuine sparse-branch row value, based on the R35 full-optimum second-variation calculation. Inactive finite constraints have positive slack. **PROVEN variant**, not an arbitrary atom perturbation. 
* (65.4) comparable-atom entropy graft: entropy is D=-max log price (not H+max log price); coarse index prior fixed in both legitimate reduced graphs, fine representative mass exactly m sigma/r, independent conditional interior packet construction preserves every actual exterior sign. The full-support score lower estimate uses feasibility of original prices at the trial prior, not an upper estimate of optimized log-price income. Explicit KL calculation checked independently. **PROVEN as necessary receipt**. Unequal-address version was independently checked by the score auditor; it is recorded separately as a handoff, not used to close strict overlap.
* Companion §5 two-point invoice: saturated packet replacement and singleton fold give at least 0.06 max(m_b/w_b,m_z/w_z) in one actual direction at low active price on the smaller atom, no comparable atom assumption; root checked the two exceptional ratio cases and log chord. **PROVEN**, but recipient foreign signs and absolute width remain unknown.
* (65.5) true mixed matching: marks are fixed at original conditional rho and real v; old unary caps conserved. The energy comparison is only on actual supported arcs. **PROVEN conditional on legal actual input**, not a new sign forced on an unrelated cut. R42 powered q cannot be fixed uniformly without the actual hereditary matching certificate.
* (65.7) fixed-width regularization: maximizing over finite literal stocks, both degree floors and every relative width bounded; simultaneous rectangles from double integration, not multiplication of dependent marginals. **PROVEN**. (65.8)-(65.9) also require the actual restricted law satisfy the indicated original book tail; using an old tail after arbitrary postselection would not be justified. **CONDITIONAL**, gives one warm marker shore, not two.
* Theorem 65.6 genuine exterior tariff: verify each projection by integrating over exactly E_z; both arms on same old history; joint survival is expectation of product at that history. **PROVEN exact kernel**. Lower-bound on joint survival is OPEN.
* Present motif join LP: deletion by unary charge and independently sampled real labels gives all product projection bounds via LP duality without requiring ordinary uniform copy density. Uses an already verified F-omission bound and a real sufficiently cold positive board. **CONDITIONAL**. No arbitrary prime-H realization follows.
* Co-matching: draw full actual records on a fixed (a,x), not separately sampled b,z. Union bound only off diagonal; every diagonal retains own physical auxiliary roles. (65.10) follows from real mincut and actual b-prior recurrence of H0-v for a co-leaf target; no two-nonneighbor case asserted. **CONDITIONAL special pattern**, not general H.

## Reproduced finite obstruction (old Cayley 13 fixture)

The exact finite original optimizer fixture from Round 44 is the Cayley graph on Z/13 with differences +/-1, +/-5. This graph is NOT Paley(13). Use m=1/13, u=1/4, v=1/2, s=13/16, xi=1/48. The old R44 proper-support comparisons certify its finite positive score eta>0 and full optimum. It does not satisfy the required hard limit t->0, p->infinity; hence it is not an EH counterexample or a counterexample to the full asymptotic gate. We independently re-enumerated the strict-overlap words for A={0,2}, B={6,9}, literal D=V\(A union B), and genuine planted Q labels {5,8,7,10}. For each of the four a,b pairs, all W00 candidates hit exactly two of the three needed words. Results (x,n11,n10,n01):
     
    (0,6): (3,0,1,1), (4,1,1,0), (10,1,0,1)
    (0,9): (3,1,0,1), (7,1,1,0), (11,0,1,1)
    (2,6): (4,0,1,1), (8,1,1,0), (12,1,0,1)
    (2,9): (5,1,0,1), (11,1,1,0), (12,0,1,1)

Reproducible calculation (JavaScript):
    
    const adj=(a,b)=>[1,5,8,12].includes((a-b+13)%13);
    const A=[0,2], B=[6,9], D=Array.from({length:13},(_,i)=>i)
       .filter(i=>!A.includes(i)&&!B.includes(i));
    for (const a of A) for(const b of B) {
       const W={};
       for(const k of ["00","01","10","11"])
         W[k]=D.filter(z=>""+(+adj(a,z))+(+adj(b,z))===k);
       console.log(a,b,W["00"].map(x=>[x,...["11","10","01"]
         .map(k=>W[k].filter(z=>adj(x,z)).length)]));
    }

Independent exact optimizer recheck: 8191 nonempty supports modulo 52 affine maps, using fraction-free Bareiss and rational back-substitution rather than re-running the old program. For orders 5–12 nonbipartite connected orbit counts (2,6,17,21,18,7,3,1), mixed-row bases (0,0,2,22,1001,1859,31824,0), maximum upper sums in millionths (947325,0,815304,931776,956220,931695,939636,989640). Connected bipartite, disconnected, zero-boundary and all-positive clique vertex cases checked separately. For each proper support the score is at most t log sum(uv)^{1/t}<=0. Full normalized joint optimum as above, eta=0.02913512368144723; the uniform radius 4/13 attains the regular averaging lower bound. Reference [old certificate](../experiments/dot1_round44_cayley13_certificate.js) and [old audit](dot1-round44-independent-audit.md). These are finite exact certificates, not a hard-limit witness.

This refutes deriving universal finite overlap merely from paid pairwise projections and the finite optimality fixture; it does not address the asymptotic normalization.

## New reduced separation: whole exterior beats copied Gibbs

For integer k and g=2^{k^2}, form literal bipartite stocks of macro labels A_i,B_j,X_r vs Q_r,Z_{ir},Y_{jr}, i,j,r in [g]. Edges: q_r sees all A,B and x_r; z_{ir} sees exactly a_i and x_r; y_{jr} exactly b_j and x_r. No other macro edges. Substitute each label by the vertex-transitive graph C7^{circ m} with 2^m>=g^3. Since C5 is prime under modular substitution and the macrograph is bipartite, this graph is C5-free; C7 is also C5-free, so iteration preserves this. Give A,B,Q total measure 1/(8k) each; Z,Y 1/8 each; X the remaining measure, uniform within each stock and every fiber. Fixed-prior optimum prices are constant on each local fiber by symmetry (unique log optimum) and obey u,v<=g^-3 since alpha,omega of C7 powers are 3^m,2^m. p=Theta(k). Plant i,j,r uniformly independently, and labels inside the literal fibers uniformly. q sees both markers and x. Both private apex words have ordinary mass 1/(8g^2); copied Q|a,x and Q|b,x always retain the wrong foreign positive sign, so copied-only negative success is zero. But for z in Z_ir eligibility iff the history has i,r, so C_z=1/g^2, d_a=d_x=1/g, d_b=1/g^2. Theorem 65.6 has denominator exactly 1/g², giving one-arm mass 1/8 and joint 1/64. Other donor roles remain exactly as prescribed. Enumeration by the agent for g=2..9 verified all 2024 histories and 272312 role checks; the incidence formula proves the arbitrary-g calculation. This is a fixed-H reduced test at genuine FIXED-PRIOR optimal prices, not a positive full/proper optimizer. It shows ordinary width of each private cell or copied-only flow is not necessary for actual outer tariff success. It does not show outer tariff is always successful.

## No closure claim

Cold Hall near-complete positive boards locally pay a constant clique debit, and may give growing, actual paid homogeneous frames or joined fixed prescribed present motifs. The missing private negative/positive direct edge is not obtained by such a join. Original weak price-pointwise caps on individual fixed histories do not imply simultaneous old native caps after arbitrary rerooting. The same-score fold needs a genuine exterior invoice estimate. No available fixed-H theorem eliminates arbitrary high-complexity residual cold boards under all original hypotheses. Strict overlap OPEN; general EH OPEN.
