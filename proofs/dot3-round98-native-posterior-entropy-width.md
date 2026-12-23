# Round 98 — Native same-context posterior entropy and fixed-bank width

**PARTIAL / Narrow-role width OPEN.** R97 used an independent test label from the whole conditional candidate stock, yielding a rate–distortion gate at small ordinary distortion. This round proves a sharper *same-code-context* entropy inequality in original native prices. A cold cofiber's ineligible exact decoder must encode essentially the entire trial-label entropy; approximate stochastic decoders must either retain a comparable entropy cost or have constant native distortion when BOTH endpoints use their actual posterior. There are also sign-specific, bounded-old-rent posterior lists. No assumption of small information and no grade in the basic finite theorem. Apply it at R97's actual reached grades to force literal full atom-power width when the decoder cost is low. Fixed H has not been shown to force that cost low.

HEADs: Dot1 dcfccbbf1fa0e8637873f840e629a4159f797e02 (NEW R69); Dot2 a843213deef5f9147b912a2d1fe9d41bad0baa74 (NEW R50); Dot3 b1439f2580b4e210b3090c265b921a00815f89d0; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read actual new files. Inputs Dot1 R69.10's native energy, Dot2 R49 actual list rents, R97 reached grade and replacement proof. Only Narrow-role width.

## 1. Audit of new imported direction

Dot1 R69 §4 proves same-stock native row-ball with independent comparison prior, and low-info conditional mismatch flow using actual likelihood clipping. Its native energy proof is sound and we include it for self-containment. Its high-info low-adaptive-rent test is conditional, not a proof of bounded rent on arbitrary histories. We do not use R69 §5 Fox–Sudakov strengthening here.

Dot2 R50's single union-packet proxy is a true LP on the original labels: half-caps for separately attainable packet laws can be halved and mixed, not postulated to hold on their union. Thinning with one union price budget indeed gives the asserted native lower bounds from positive proxy. That positivity is not given on our pinned cut. The fixed-H named-atlas pressure is a test of many real pairs, not a lower bound for the specified pair. We import none of these unproved inputs. R49's actual list-price transfer can use the lists below when its measured tag-density condition holds, but cannot infer that condition or required-sign eligibility from the lists alone.

Our difference from R69/R97: AFTER drawing the code context, both test endpoints have the same actual posterior (not the whole marginal candidate law). No low-rate likelihood clipping. We bound conditional entropy itself by original homogeneous price and mean native self-distortion. This yields a much sharper atom-scale conclusion directly on the ineligible bank.

## 2. Original signed energy, and actual posterior tail

Work on any finite actual graph with old positive weights u,v, all actual stable u-weight and clique v-weight <=1. For conflict sign e put w_1=u, w_0=v. Include equality as conflict in each native energy (although equality never an actual desired inter-role sign). For any nonnegative submeasure a on original labels,
    sum_{x,z: x=z OR G(x,z)=e} a_x a_z/max(w_e(x),w_e(z))
       >= (sum_x a_x)^2.                                    (98.1)
Proof (Dot1 R69). Normalize to probability, minimize the finite symmetric quadratic on simplex. On its positive support each row value equals the full mean E by two-way perturbation. Greedily choose a highest-price remaining support label x, remove it and every remaining actual conflict of sign e. Each removed mass <=w_e(x) E because all remaining prices <=w_e(x) and the original row sum is E. Selected labels have no conflicting sign e edges, hence form actual opposite homogeneous set of old w_e-weight <=1. Total removed mass 1<=E. Scale by squared total mass. QED.

Let X have actual probability sigma on U, choose any finite stochastic message C given X, lambda_C its actual probability and k_C(x)=Pr[X=x|C]. The code supplies a binary word c_C(z) on U. Fix an actual measured subset B of U; in the intended application it is the ineligible part of one candidate bank. For each context test a pair of labels independently from ITS SAME actual k_C. Define native ineligible self-distortion
    D_B = sum_C lambda_C sum_{x,z in B, x!=z}
             k_C(x) k_C(z) 1_{G(x,z)!=c_C(z)}
                    / max(w_{G(x,z)}(x),w_{G(x,z)}(z)).
No equality in this distortion; it will be explicitly charged. Put a_B=sigma(B).
For each tau>0 define actual heavy-posterior list
    L_C(tau)={x in B:k_C(x)>tau w_{1-c_C(x)}(x)}.
Its old SIGNED weight invoice is
    sum_{x in L_C} w_{1-c_C(x)}(x) <=1/tau.                (98.2)
The consumed sign is determined by the actual prediction for that label. Both sign portions are real old vertex sets; no assumed homogeneous nature of the heavy list. Let q(tau)=Pr[X in B\L_C(tau)] under the actual joint law.
**Theorem 98.1 (posterior native tails).** For every tau>0,
    3 q(tau)^2/4 <= tau q(tau)+D_B,
    q(tau) <= (2/3)(tau+sqrt(tau²+3D_B))<=4tau/3+sqrt(4D_B/3).           (98.3)
Proof. Within each actual context partition the light labels in B by its predicted bit b=c_C(x), making masses q_b. Apply (98.1) on the actual restriction of k_C to each of these two sets, conflict sign e=1-b. Diagonal cost sum k_C(x)^2/w_e(x)<=tau q_b by lightness. Every offdiagonal conflict in that set is an actual mismatch counted in D_B's conditional sum. There is also cross-class expense: for x,z in different predicted-bit classes, exactly ONE of the two ordered row tests is a mismatch, by symmetry of actual adjacency. Its tariff is at least k_C(x)k_C(z) because old weights <=1. This contributes at least q_0 q_1, disjoint from within-class expenses. Add the inequalities and cross price, use q_0²+q_1²+q_0q_1>=3q_C²/4, then average contexts and Jensen on the actual q_C. Solve quadratic; no independence across contexts and no reliance on a global reference decoder. If all real tested labels have both old prices <=wmax<=1, cross expense improves to q_0q_1/wmax: the coefficient 3/4 can be replaced by min(1,(2+1/wmax)/4), in particular 1 when wmax<=1/2. This is optional measured input, not a claim about all old labels. QED.

Consequence: if B has high mass and code distortion on that same posterior is small, most of its actual probability is in bounded old native-price lists. In particular with D_B=0 at least a_B-4tau/3 of overall posterior mass lies in L_C(tau), whose signed rent <=1/tau, EVEN if I(X;C) is enormous. This is not a bound on the number or joint density of these lists.

For arbitrary sigma let
    beta_tau = sum_C lambda_C sigma(L_C(tau))
be the independent product event probability using the very same message prior. If beta_tau<=beta<1, log-sum against sigma times lambda yields
    I(X;C)+log2 >= (a_B-q(tau)) log(1/beta).
Combining gives
    a_B <= (I+log2)/log(1/beta)+ (2/3)(tau+sqrt(tau²+3D_B)).       (98.4)
This finite information form includes any true bound on the actual independent list hit probability. It concerns a genuine conditional pair with the code information supplied before both posterior draws. It is not the independent whole-stock distortion in R97; these two quantities must not be interchanged.

## 3. Entropy inequality at the old price scale (no low-I hypothesis)

Write N=|U|>=1 and
    H_B(X|C) = E[-1_{X in B} log k_C(X)]
(the actual partial entropy, not entropy normalized by a_B).
**Theorem 98.2.**
    H_B(X|C) <= E[1_{X in B} log(1/w_{1-c_C(X)}(X))]
                         +4/3+1/e_math +sqrt(4D_B/3) log N,    (98.5)
where e_math is the base of natural logarithms. If D_B=0 the sharper constant is a_B log(1/a_B) in place of the last three terms. For B=U this is
    I(X;C) +sqrt(4D_U/3) log N
       >= H(sigma)- E log(1/w_{1-c_C(X)}(X)) -4/3-1/e_math.  (98.6)

Proof. Use -log k_C(X) <= -log w_{1-c_C(X)}(X)+log_+(w_{1-c_C(X)}(X)/k_C(X)). The expectation of the latter on B is the layer integral of q(e^-t) over t>=0 (strict vs non-strict threshold changes only a countable or finite set of endpoints). From 0 to log N use (98.3) to bound by 4/3+sqrt(4D_B/3) log N. Beyond log N, the tail integral is
    E[1_B (log_+(w/k_C)-log N)_+]
       <= E[(log(1/(N k_C(X))))_+] <=1/e_math.
Indeed every old price w<=1, and for each probability k on at most N labels, sum_x k_x log(1/(N k_x))_+<=N*(1/(e_math N)) by the scalar maximum. Thus no hidden integral over infinitely small posterior atoms. This proves (98.5).

For exact D_B=0, in every positive-mass context partition its supported B by predicted bit b. Each part is literally homogeneous of sign b: any two distinct labels with the opposite bit would contribute a positive distortion term. Also any pair in different predicted-bit classes would contribute a positive cross mismatch, so at most ONE of these classes is nonempty. The whole supported B is homogeneous, with old opposite-conflict price sum <=1, and Gibbs/log-sum on k_C restricted to B, of mass a_C, gives
    H_{B,C}<=sum_{x in B}k_C(x) log(1/w_{1-c_C(x)}(x)) + a_C log(1/a_C).
Average and concavity give the sharper constant. B=U yields (98.6) by subtracting conditional entropy from H(sigma). QED.

This is why arbitrarily high information of an exact row decoder is not merely O(log p) distinguishing complexity: it is the actual entropy deficit allowed by the old individual prices. No independent new graph model or auxiliary rank is used. Conversely a huge family of distinct messages with single-label posteriors trivially has D_B=0 and no contradiction; high price-list concentration is a real obstruction, not ruled out here.

## 4. Exact grade consequence, stronger rate threshold than R97

Use precisely the R97 section 4 input and grading: genuine proper-capped master P, actual finest role X, partner Y with required bit e, real separator, retained Q mass>=a0/(2h), grade a, conditional candidate prior nu<=D_a m with
    D_a=C0 p^(A+A0) a^(-E0 s), E0=d(h-1)+1,
actual atoms in (a exp(-1/s),a]. For a fixed actual history r let V(r)=nu{z:G(z,y)=e}. Set B_r to its actual ineligible candidates inside X. At V<1/2 take sigma=nu(.|B_r), a true probability, with density <=2D_a m and support still same grade. For code of a FRESH trial label X_trial on sigma, define D_r as its native self-distortion in (98.5) on ALL of B_r, tested with two actual independent posterior candidates given the code context; I_r its actual mutual information. No assertion concerning the original recorded endpoint's posterior. Let L_a=log(1/a) (not a rank or decoder count).

The following estimates are uniform eventually in a<=M0:
    H(sigma) >= log(1/max sigma) >= L_a-log(2 D_a),
    log |B_r| <= L_a+1/s,
    E log(1/w_{1-c_C(X_trial)}(X_trial))
         <= s(L_a+1/s)+log(1/K).
Indeed use old singleton W>=K m^s and w>=W, each atom >=a exp(-1/s) and total original mass <=1. Since log(2 D_a)=E0 s L_a+O(log p), log(1/K)<=2 log p and 1/s<=L_a/[(1-o(1))log p], combine (98.6) to obtain the exact inequality
    I_r + sqrt(4D_r/3)(L_a+1/s)
       >= (1-(E0+1)s)L_a - log(2 C0 p^(A+A0))
                                  -log(1/K)-7/3-1/e_math.    (98.7)
In particular uniformly over retained grades and every stochastic decoder,
    I_r/L_a +(1+1/(s L_a))sqrt(4D_r/3) >=1-o(1)
                                when V(r)<1/2.              (98.8)
No restriction on size of D_r; retain the exact coefficient rather than silently multiply an unbounded D_r by o(1). For exact code (D_r=0), (98.7) improves via exact Gibbs to
    I_r >= H(sigma)-s E_sigma log(1/m)-log(1/K)
         >= (1-(E0+1)s)L_a-O(log p).
Thus the exact ineligible signature must encode almost the entire actual candidate label entropy in deep grades, not just an arbitrary fixed multiple of s L_a. Conditional entropy itself is at most s E log(1/m)+log(1/K).

Alternative list-information version on full nu, if code on all candidates: take B_r as subset in (98.4) and note each list's independent nu-mass <=D_a K^-1 a^(1-s)/tau by (98.2) and m_x/w<=K^-1 a^(1-s). This is a fixed same-history atom-power budget (no old-width bound needed). It gives V>=1-(I+log2)/log(1/beta)-(2/3)(tau+sqrt(tau²+3D_B)), beta=D_a K^-1 a^(1-s)/tau<1. Particularly exact B word means D_B=0, giving a native-price cutoff interpretation of the almost-full entropy obstruction. These lists are real per-context lists but may not have common tags with a separate legal law.

## 5. Direct true-width gate and cold averaged necessity

For any actual collection of decoders on the ineligible stocks of V<1/2 define
    C_r=I_r/L_a+(1+1/(s L_a))sqrt(4D_r/3),
and put C_r=0 on histories V>=1/2 (no decoder required on warm histories). If its average under normalized Q is <=1-delta0 for a fixed delta0>0, (98.8) gives polynomial actual mass of warm histories V>=1/2: at least (delta0-o(1))|Q|. On those histories the R97 section 5 same-bank legal replacement kernel
    Q(r) nu(z) 1_{G(z,y)=e,z!=r_X}
has mass >=(delta0-o(1))|Q|/3, and after the literal replacement pays all original full and proper projection caps at fixed E0 and A1 of R97. No tester coarseness or unrelated pool substitution. If full target LP with those caps has optimum M, then warm mass <=3M, hence
    (1/|Q|) sum_r Q(r) C_r >= (1-o(1))(1-3M/|Q|).          (98.9)
The o(1) from (98.7) is fixed uniformly in all retained grades, no error proportional to count of decoded contexts. Thus superpoly coldness gives near-unit averaged native posterior-entropy cost.

Concrete sufficient local budget: on any reached history attempting to remain V<1/2, a code with I_r <= L_a/4 and D_r<=1/4 violates (98.8) eventually. If ordinary SAME-CONTEXT error is at most K e_math^-1 a^s/4, then native D_r<=1/4 because every label in that grade has w_e>=K e_math^-1 a^s. Notice the test precision is now order K a^s, rather than the very small T_a^-F independent tester precision in R97, but the prior law of the tested pair is DIFFERENT. The rate allowed is up to a fixed fraction of the label entropy; it need not be O(log p) or O(s L_a). No inference of small same-context error from small independent error without its own proof. In particular if a true exact or approximate decoder with the displayed rate and precision existed on an inverse-polynomial sector of reached histories, those histories could not be ineligible; their legal kernel would pay full target. This statement remains conditional on that real decoder input.

## 6. Remaining barrier and handoff

The necessary obstruction is now quantifiable in native posterior terms: low same-context distortion under the actual bad candidate law forces near-complete information about the trial label, and gives heavy posterior lists of bounded SIGNED original prices. This could feed Dot2 R49 list transfer or R50 union packet proxy, but requires independently measured common tag overlap or a real legal pair; do not supply a virtual edge from heavy lists. R69's native mismatch flow addresses a different conditional law (independent tester prior / likelihood clipped), and is compatible with the self-context bound. Arbitrary fixed H and the full exact owner have not yet been shown to force one such low-rate/low-distortion code or a strict score violation from high information. A label-ID decoder trivially passes zero distortion at essentially full rate and has heavy singleton lists; bounded per-list rent alone cannot rule it out. No arbitrary-H regularity/compressibility theorem is assumed. The first open implication remains actual same-cofiber code/price forcing or a different strictly improving original comparison. Narrow-role width OPEN; general EH unchanged.
