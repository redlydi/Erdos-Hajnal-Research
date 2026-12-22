# Round 75 — Fixed-type core extraction from funded old-price exits

**PARTIAL / Narrow-role width OPEN.** R74 proved a history-tagged exit but its saturation countermodel lacked the hard singleton floor. Here we use that floor and the EH property of a fixed smaller type to lift any polynomially funded native exit from sufficiently tiny source atoms to a genuine induced core around a single real receiver. This is a true physical full-record extraction, not separate pair witnesses or replay alone. It preserves aggregate old native caps on all receiver-root incidences. A grade-wise packing-cover strengthening further pays all physical atom-power projections, including FULL record, at polynomial density scale. It does NOT force the missing mixed word or restore the original required-sign cut.

Synchronized HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 39e70684264541bb437d567197d58f25a1c664c4; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Neighboring branches unchanged. Inputs R68 tiny actual marked atoms, R74 old joint exit, Astra35 singleton floor, and explicitly stipulated EH property for a fixed smaller graph F (not the general conjecture).

## 1. Uniform tiny-atom moment bound using a fixed EH-certified type

Let G be the actual original graph with positive probability m and feasible original stable/clique weights u,v, each homogeneous budget one. Assume
    u_x v_x >= K m_x^s,  0<K<=1, 0<s<1.
Since every singleton weight is <=1, both individual weights are >=K m_x^s. Fix a nonempty finite F with a verified EH bound: every nonempty induced-F-free graph on n vertices has a homogeneous set of cardinality >= c n^delta, where 0<c<=1 and 0<delta<=1 are fixed. In the stabilized minimal absent type setup (Astra35 section 4), F can be any proper induced subgraph of that minimal absent H; this is a property of the stabilized hereditary class, so it suffices to assume this bound for F-free induced subgraphs of the original owner. It must not be assumed for H itself.

Take W=u or W=v. For any actual induced-F-free subset S with m_x<=a for all x in S, assume gamma=1-s-s/delta>0. Then
    sum_{x in S} m_x/W_x <= B_F(a)
      := c^(-1/delta) K^(-1-1/delta) 2^(s/delta)
                     a^gamma / (1-2^(-gamma)).           (75.1)

Proof. Partition S by dyadic actual atom grades a_j/2 < m_x <= a_j, where a_j=a 2^-j, j>=0. Every grade is F-free. Every homogeneous set there has cardinality <=K^-1 (a_j/2)^(-s) by the applicable original budget and the individual singleton floor. The EH bound gives at most c^(-1/delta) K^(-1/delta) 2^(s/delta) a_j^(-s/delta) labels in that grade. On each, m_x/W_x<=K^-1 m_x^(1-s)<=K^-1 a_j^(1-s). Sum the convergent geometric series. Empty grades contribute zero, the estimate is independent of their total number. This uses cardinal EH only for the stated fixed smaller type and only on genuine induced subsets. QED.

In particular for s<=delta/[4(1+delta)], gamma>=3/4. The bound is uniform over widely separated grades; no comparable-age assumption.

## 2. One common receiver and a real induced F-core: fractional extraction

Let X,Y be disjoint actual banks, every x in X have m_x<=a. Let E be a prescribed literal sign relation (or a submask of that genuine sign). Let b(x,y)>=0 be an existing sublaw of mass g with
    b_X<=m|X, b_Y<=m|Y,
    b(x,y)<=m_x m_y/max(W_x,W_y),  supp b subset E.
These are the ORIGINAL unnormalized native caps. Choose ordered labeled copies of F; h=|F|. All roots in each copy must be distinct actual vertices of X. Let P(y,x_1,...,x_h) range over nonnegative laws on true induced F copies with every xy in supp b. Require the total usage across all h source roles at a specific original pair to satisfy
    sum_{i=1}^h P_{y,x_i}(y,x) <= b(x,y).                (75.2)

**Theorem.** There is such a true full-record law of mass
    |P| >= [g-B_F(a) m(Y)]_+/h >= [g-B_F(a)]_+/h.         (75.3)
All its source unary caps hold collectively across roles, and each true receiver-source pair inherits the original native cap. Its receiver unary is <=b_Y/h. No full-record or source-source cap is asserted.

Proof. Fix a real receiver y. Put S_y={x:b(x,y)>0}. Its actual induced F copies form a finite h-uniform hypergraph (fix one labeled ordering for each eligible h-set). Consider the matching LP on those copies with physical vertex capacities b(x,y); maximize total mass. Its finite dual chooses nonnegative prices l_x with sum_{x in C} l_x>=1 on every actual copy C. Let U={x:l_x>=1/h}. Each actual copy meets U, so S_y outside U is F-free. By the original pair cap and (75.1),
    sum_{x in S_y outside U} b(x,y)
      <= m_y sum_{x in S_y outside U} m_x/W_x
      <= m_y B_F(a).
The dual objective is at least (1/h) b(U,y) >= (b_Y(y)-m_y B_F(a))/h, and nonnegative. By LP duality there is an actual fractional matching of at least that mass. Use its ordered copies as P with this fixed y. Each copy is counted once; the LP imposes (75.2) with the distinct physical labels. Sum over the real receivers. Since each h-tuple contributes exactly h incidences to the fixed y, P_y<=b_Y/h. All signs within the core, all receiver-root signs, and distinctness are by support. QED.

This is not a statement that every receiver fiber has F; it gives a true common-receiver sublaw of polynomial total mass with original paid star incidences. The LP can include arbitrary old pin restrictions in X, Y, E so long as the input law has them; the proof never replaces the banks.

### History-tag extension

If b is the xy marginal of an already funded actual history law b(r,x,y), after constructing P attach to every root x_i the conditional tag law b(r_i,x_i,y)/b(x_i,y) (only for positive denominator). These are explicit artificial random choices for the tag vector conditional on the actual full physical record, not an independence assumption about vertices or roles. Equation (75.2) gives
    sum_i P_{r_i,x_i,y}(r,x,y) <= b(r,x,y)
and, by summation, preserves all tag-specific and pooled projection caps of the input across the star incidences. There is no assertion that all r_i are a single common history. They can differ. The receiver label itself is common and real throughout the core. This retention of the individual true histories costs no additional mass.

### Quantitative actual receiver width

For any y whose supported source bank is F-free, its entire input b_Y(y)<=m_y B_F(a). Hence mass at most B_F(a) lies on those receivers, irrespective of how many source cells or histories were used. In particular the actual set of good receivers has old m-mass >=g-B_F(a). This is an existence/width statement on the receiver bank, not an assertion about all conditional source fibers after pinning arbitrary vertices.

## 3. Application to the R74 opposite-sign exit in the hard regime

Use R68/R70/R74 on the original designated cold required-sign cut, T=pD, native mass <T^-16, q>=1/(8D). All actual marked source labels have m_x<=Amax<=12 T^-8. The R74 disjoint splitting gives a genuine old-price exit law with mass >=1/(114688D), all tag and pooled caps, and distinct actual left/right banks. Every source label is in the union of the two original input banks; select the one original bank contributing at least half the exit mass, restrict the law to it, and keep the actual receiver bank. This retains
    g>=1/(229376D).
It is crucial that these are ORIGINAL unnormalized m caps, not just conditional probabilities with a D-dependent denominator.

For any fixed F with the stipulated EH bound, in the hard regime K=e^-xi p^-xi, s,xi->0, eventually s<=delta/[4(1+delta)] and xi(1+1/delta)<=1. At a=12 T^-8 and T sufficiently large, (75.1) yields B_F(a)<=C_F p T^-6<=C_F T^-5 with a finite fixed C_F depending only on c,delta. Hence B_F(a)/g<=229376 C_F D T^-5=o(1) uniformly in D>=1 as p tends to infinity. In particular for sufficiently large p (depending only on the fixed parameters), B_F(a)<=g/2. Theorem (75.3) furnishes actual common-receiver induced F-core records of mass
    |P|>=1/(458752 h D).                                (75.4)
These are physical records in the same original graph, one source bank (not both mixed) and actual R74 receivers, with the opposite-to-input sign on each receiver-root bit. All collective native receiver-root pair and history ceilings survive. This applies even when the exposed cells are superpolynomially narrow compared with D. The proof uses the hard singleton floor, rather than only the fair-mask replay conditions that R71 satisfies.

If the forbidden graph itself is a universal-vertex or isolated-vertex extension of F in this exit orientation, this particular cold arrangement is impossible by its resulting literal induced H. That is a restricted implication, not a result for prime H or an assertion of a new EH class. For arbitrary H the required extension word is usually mixed. Nothing in (75.4) supplies the differing bits to one receiver or guarantees that this receiver occupies the original designated cofiber. The initial fractional packing (75.2) gives only source unaries and receiver-star pair prices; section 3a adds full physical atom-power caps by a separate argument.

## 3a. Strengthening: full physical atom-power caps without sacrificing native star incidences

The fractional packing above alone has no higher projection control. We can obtain it by using actual grade-wise samples to certify a *second* packing-cover LP. This addresses the full atom-power barrier for the uniform-sign exit core itself (not for the missing mixed word).

Assume also that all source atoms are <=a_0<=1 and g>0. Partition X into grades
    a_j=a_0 exp(-j/s),    a_j exp(-1/s)<m_x<=a_j.
At receiver y define g_j(y)=sum_{x in grade j} b(x,y)=m_y gamma_j(y). Discard grades with gamma_j(y)<g a_j^s/8. The total discarded mass is at most
    sum_y m_y sum_j (g a_j^s/8) <=g/[8(1-e^-1)]<g/4.
This is valid over arbitrarily many grades. For a retained positive grade, let nu(x)=b(x,y)/g_j(y) on the literal source support. Then
    max nu <= 8 K^-1 g^-1 a_j^(1-2s).
Every actual homogeneous subset of that grade has cardinality <= e K^-1 a_j^-s by the singleton floor. Put
    N_j=max(h, ceil[(2e/(cK))^(1/delta) a_j^(-s/delta)]).
Thus any N_j DISTINCT labels in the grade contain an induced F; otherwise their EH-certified homogeneous lower bound would exceed the just-proved upper bound.

For a fixed grade and receiver, consider ordered F copies with one shared unary resource per label at capacity nu(x) (total usage across all h roles), and for every subset I of roles with k=|I|>=2 a true projection resource at ceiling
    2^h N_j^k prod_{i in I} nu(x_i).
There are at most L_h=2^h-1 resources covering any full copy (h shared unary resources on distinct labels and all larger projections). We claim the optimal mass of this finite packing is >=1/(4 L_h) whenever N_j^2 max nu<=1/4. Indeed, dualize and select resources of price >=1/L_h. If the total selected cap were <1/4, deleting the selected unary labels would leave nu-mass >3/4. Draw N_j independent labels from that conditional measure. Their collision probability is <=N_j^2 (4/3)max nu/2<=1/6. For any one selected k-role projection, the probability of its ordered tuple appearing at some k distinct sample positions is <=N_j^k (4/3)^k prod nu, at most its assigned cap. The sum of all higher selected cap prices (here the ceiling masses, not dual multipliers) is <1/4, so the union probability of any selected higher projection appearing is <1/4. There is a sample with distinct labels and no selected resource. It contains an actual induced F and its correct ordered embedding uses none of the selected resources, contradicting the covering property. Therefore selected cap >=1/4, and finite LP duality gives the claimed mass. No inference from proper projections to full support is made; full-copy resources are included.

For C_0 depending only on c,delta,h we have N_j<=C_0 K^-1/delta a_j^-s/delta. In the hard arrangement of section 3, for s<=delta/[8(1+delta)], xi(1+2/delta)<=1 and large T=pD,
    N_j^2 max nu <= 8 C_0^2 K^(-1-2/delta) g^-1
                         a_j^(1-2s-2s/delta)
                   <= C_F p D T^-6=o(1)
uniformly over retained grades. Constants are fixed; the exponent of a_j is >=3/4 and a_j<=12T^-8. The collision condition therefore holds eventually for all grades, not just most grades.

Multiply each such packing law by g_j(y) and sum over grades and actual receivers. This produces a full physical record law P*, still satisfying precisely (75.2), because its shared unary cap gives at each grade total per-label usage <=g_j(y)nu(x)=b(x,y); each label belongs to exactly one grade. Its mass is >=3g/(16L_h) >=g/(8L_h). As before one can preserve all individual original history tag caps by disintegrating each actual receiver-root pair, with no common-tag assertion.

For every set of k>=2 fixed source roles and a fixed receiver y, all contributing source labels must lie in a unique common grade. The true projection cap yields
    P*_{y,x_I}(y,x_I)
      <= 2^h N_j^k m_y gamma_j(y) prod nu(x_i)
      <= 2^h C_0^k K^(-k(1+1/delta)) (8/g)^(k-1)
           m_y a_j^(-s(k/delta+k-1)) prod m_{x_i}^(1-s)
      <= C_1 K^(-h(1+1/delta)) g^(-(h-1))
           m_y prod m_{x_i}^(1-d_F s),                  (75.5)
where d_F=2+1/delta and C_1 depends only on c,delta,h. In the second line the numerator is the old native pair bound on each b(x_i,y) and the denominator uses the retained gamma threshold. In the last line use m_{x_i}<=a_j<=1. For k=1, use the much stronger exact collective cap (75.2); it implies (75.5) with the same enlarged constant. The receiver-only marginal is <=m_y. Summing (75.5) over all actual receivers bounds every source-only projection as well. Hence, for all nonempty subsets J of the h+1 physical roles (including the FULL record),
    P*_J(x_J) <= C_1 K^(-h(1+1/delta)) g^(-(h-1))
                            prod_{i in J} m_{x_i}^(1-d_F s).
For h=1 the direct native law suffices; the same bound follows. Since K^-1<=e^xi p^xi and g^-1<=229376D in section 3, the prefactor is at most a fixed power of pD eventually. It is polynomial in p alone if D is polynomial in p; we do NOT replace it by a fixed p-power at arbitrary density D.

This strengthening pays the full physical atom-power record as well as all original unnormalized receiver-star incidences on the actual exit, at arbitrary relative source grades. It does not pay native caps for every core-core pair at their original W tariff (the atom-power projection statement is the one proved), or conditional atom-power ceilings after arbitrary external pins. The physical core-receiver signs remain uniform, not the prescribed mixed pattern of arbitrary H. Neither the expanded source role set nor the receiver bank can substitute for the original designated cofiber without a new proof.

## 4. Audit, countermodel and exact remaining implication

The R71 countermodel has a saturated seven-cap exit within its local gadget, but a receiver there has at most two same-cell marked source neighbors in the exit sign. Its old weights fail the singleton lower bound; (75.1) would make its localized F-free native income negligible if that bound held. Thus it is not a counterexample to (75.4). We do not claim a counterexample to the hard optimizer.

A genuine limitation is the all-one-sign root: if the target has a mixed extension word, taking the core from one signed neighborhood cannot realize it. The original prescribed receiver may be missing altogether from the derived exit law. The first open implication now requires converting these funded literal smaller cores/individual history incidences into a true mixed prescribed continuation on the exact original fixed banks or proving a strict original-score violation. We have used a meaningful fixed-H input and hard singleton comparison, but have not shown such uniform-sign cores can be synchronized across separate sign/cofiber constraints. Section 3a pays their full physical atom-power law at polynomial ORIGINAL density scale; it does not pay a mixed-word completion. Narrow-role width OPEN; neither general EH nor another gap is claimed solved.

Finite audit in experiments/check-dot3-round75.js checks (75.1) on explicit F-free classes with independently verified cardinal bounds (edgeless and triangle-free fixtures), and the packing step in (75.3) using actual induced core hypergraphs and greedy capacity packing for h=2: 111216 moment inequalities, 1500 packing cases (all nonvacuous for the exact F-free mass bound), 126729 record/tag products and 108000 collective pair/tag cap checks. Section 3a audit adds 10000 random checks of the grade exponent calculation and 100 low-cover sampling cases in an explicit complete multipartite graph. Analytic proof is general h; tests are not a proof of arbitrary h or of hard owner existence. No Lean or independent worker this scheduled round.
