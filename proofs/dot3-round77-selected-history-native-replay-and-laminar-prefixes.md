# Round 77 — Same-history native core replay and exact cross-pair capacity upgrade

**PARTIAL / Narrow-role width OPEN.** R75–76 supplied real uniform-sign cores from a pooled opposite-sign exit, but did not keep a single actual R74 mask history across all expanded receiver roles, or keep the unit native tariff on every expanded cross pair. There are three separate new conclusions here. The laminar prefix refinement in section 5 also simultaneously preserves old native unary and pair ceilings under every actual fair-mask prefix, without a depth factor. First, the R74 LOCAL row caps plus its global mass efficiency force a polynomial-mass set of selected histories with full conditional receiver motif replay, paying the original tagged native resources simultaneously. This does not require the source cell to contain more than one vertex, or any positive ordinary receiver-bank width. Second, R76's robust existence theorem upgrades to exact collective budget on every cross pair of the expanded two-sided record alongside the full atom-power caps. Neither supplies the missing ORIGINAL required-sign law on a cold designated cut.

HEADs: Dot1 9b2a2b9e447eb2b5bfbe2265a74dce81896783a2; Dot2 d708907f8f46511625340388bdfeae7f402b6bab; Dot3 04723cb2d4a15247d5306208877eb2c66ca0d2c9; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R74 history-tagged exit, R76 two-sided expansion; Dot2 R39 weighted omission norm (verified proof below); hard singleton floor. We use EH only for a fixed smaller certified type, not arbitrary H.

## 1. Collective weighted deletion replay on one real conditional stock

Let J be an EH-certified motif on h>=1 labels with the relative guarantee c n^delta on J-free induced members of the original class. Let q0>1/delta be fixed. On the original graph use f_x=u_x v_x, original prices and budgets. For every actual J-free subset S and t in (0,1], both old price coordinates are >=t on S_t={x in S:f_x>=t}, hence both homogeneous numbers on S_t are <=1/t. The stated EH bound gives |S_t|<=(ct)^(-1/delta) (empty levels harmless). Integrating the finite distribution,
    sum_{x in S} f_x^q0
      <= q0 c^(-1/delta)/(q0-1/delta).
Set C0=max(1,the RHS), w_x=f_x^q0/C0. Thus every J-free actual stock has total w<=1, and w>0, w<=1. This is the original weighted omission norm of Dot2 R39, not a local optimization or an assertion of EH for the forbidden H.

Let nu be a genuine probability on an actual receiver stock and assume max_x nu_x/w_x<=1/16. On genuine injective labeled J copies define a packing with one shared unary cap nu_x (counts all h roles), and for each nonempty position subset I of size >=2 the actual projection cap
    C_h min_{i in I} w_{x_i} prod_{i in I} (nu_{x_i}/w_{x_i}),  C_h=8^h.
In particular FULL projection is constrained. Then some packing law Q has mass >=1/[8(2^h-1)]. No bank or atom grade is moved.

**Proof.** Each actual record uses h distinct unary resources and one resource for each larger subset, at most L_h=2^h-1. Dualize the finite packing. Select resources of dual price >=1/L_h; they cover every literal J-copy. If total selected ceiling bill <1/8, remove all selected unary vertices, leaving T with nu(T)>7/8. Independently activate every actual x in T with probability b_x=(4/nu(T)) nu_x/w_x<=1 (since max ratio<=1/16). Expected total ORIGINAL w-price is 4. For each selected higher projection fully activated, delete a member of its smallest w-price (ties fixed, skip already broken tuples). Expected removed total w is at most the sum over selected projections of
    (4/nu(T))^|I| min_{i in I} w_{x_i} prod_{i in I}(nu_{x_i}/w_{x_i})
    <= its assigned ceiling,
since 4/nu(T)<8. A real deleted label may only lower actual cost compared with this sum. Thus some remaining stock has total w>1, contains a true induced J, and avoids every selected resource. Contradiction. The cap sum is >=1/8, the rounded sum is <=L_h times the dual objective, and LP duality proves the mass bound. For h=1 the same proof or the singleton law is immediate.

Unlike separately normalized position unaries, this uses one old resource for each original label across all roles. It gives all projections including full on ONE actual record law. No distinct label is introduced by a formal copy.

## 2. A selected-history theorem with no source-grade or history-count factor

Suppose an indexed actual history system r carries literal source/receiver subbanks S_r,T_r, disjoint on each r, and measured nonnegative unnormalized priors a_r,b_r, history factors lambda_r>=0. Let e(r,x,y) be one genuinely existing native sublaw on literal allowed cross signs, with
    e_{rx}<=lambda_r a_r(x),
    e_{rxy}<=lambda_r a_r(x)b_r(y)/max(W_x,W_y),
    b_r(y)<=B m_y.
Here W is the applicable OLD price and B fixed. Write
    Q=sum_r lambda_r |a_r|,   g=|e|,
and suppose Q>0 and g>=c_* Q with fixed c_*>0. We do not assume lambda sums to one, nor a lower bound on each history's ordinary mass. Extra global unaries, pair or history caps on e can be arbitrary; they will be preserved collectively, not replaced by different marginals.

Retain actual (r,x) rows of mass s_rx=e_{rx} with s_rx>0 and s_rx>=(c_*/2) lambda_r a_r(x). Their total mass is >=g/2, by the original row target Q. At a retained row the true normalized receiver prior is
    nu_rx(y)=e(r,x,y)/s_rx <= (2B/c_*) m_y/W_y.            (77.1)
This is the crucial SAME-HISTORY estimate; c_* controls the global row completion fraction, not arbitrary externally pinned prefixes. Even a source group of one ultra-tiny label permits this conditional receiver prior. Its stock remains exactly the allowed actual receivers for this source and tag, not a new selected bank.

In the original hard regime f_y>=K m_y^s, W_y>=K m_y^s, K=e^-xi p^-xi, M=p^-omega(1), so with the w defined in section 1
    max_y nu_rx(y)/w_y
      <= (2B/c_*) C0 K^(-(q0+1)) M^(1-(q0+1)s)
      =p^-omega(1).
This holds uniformly over all selected rows even when Q or g is smaller than every fixed inverse power of p. No comparison of source and receiver atom ages. For sufficiently large p, use section 1 on each fixed row's actual receiver stock. Call its law Q_rx on h distinct real receiver labels; mass >=1/(8L_h), L_h=2^h-1. Multiply by s_rx and restore the row labels r,x.

The single resulting full-record law P(r,x,y_1,...,y_h) has all motif bits and all source-receiver signs literally true, every receiver role on the SAME reached receiver cofiber of that row, and
    |P|>=g/(16L_h),
    sum_i P_{r,x,y_i}(r,x,y)<=e(r,x,y).                  (77.2)
The latter follows directly from the collective conditional unary cap nu_rx; integrating omitted indices preserves all input tag and global unary and pair caps on the aggregate receiver-star usages. In particular P_{rx}<=e_{rx}/h. No tag disintegration after the fact, and no use of several incompatible histories to assemble different roots. Receiver uniqueness follows from actual injective motif support and disjointness from the source.

**Conditional width and full projection formula.** On each retained (r,x), BEFORE conditioning on success, the mass s_rx Q_rx has the rank-sensitive ceiling from section 1. Put D0=2B/c_* and w_y=f_y^q0/C0. For nonempty receiver index set I, using w<=1 and original singleton floors, we have
    (s_rx Q_rx)_I(y_I)
       <= s_rx C_h (D0 C0 K^(-(q0+1)))^|I|
                     prod_{i in I} m_{y_i}^{1-(q0+1)s}.
For a singleton use the sharper nu cap and enlarge constants as written. Dividing by the actual mass of that row in P costs at most 8L_h relative to s_rx. Thus EVERY retained (r,x) has a genuinely usable full receiver motif law, at fixed p-power atom ceilings for all projections, without arbitrary external pinning. This is conditional on the actual successful history/source, not merely a bound on pooled labels. The law P has all unnormalized physical projections (including full physical x,y_1,...,y_h) bounded by a fixed p-power times their product atom powers whenever e_x<=m_x; integrate over all r,x using this uniform conditional bound. If some r are actual fixed external pins whose true e_{r,x} projections are already paid, multiply by those actual projections to get the corresponding bounds on P with those pins as well. If r is just a mask index, no product atom interpretation of the index is asserted.

This theorem requires only the existing history native law with its row caps and efficiency; it does not require conditional ordinary receiver width, or a full projection bound on the unfunded multi-role law before the receiver motif is inserted.

## 3. Application to the exact R74 old-owner exit

In R74, r=(h,j) is the true parent prefix and its selected source direction; lambda=P(h)/2, a_r=z_hj restricted to G_ij, b_r=z_h,1-j restricted to V outside C_i. Reusing the name h for that prefix does not change the motif size in the formulas. Those actual measured z priors satisfy b_r<=2m, and Q=sum lambda|a_r|=q-L<=q. Equation (74.2) produces a single e on exactly these legal tags of mass >=q/3584 eventually. Hence the selected-history theorem applies with B=2 and c_*=1/3584. It retains >=q/(57344 L_h) mass, which is >=1/(458752 L_h D), on real records (r,x,y_1,...,y_h) with all receiver labels from the SAME tag's actual receiver exterior and simultaneously incompatible with x. The physical receiver stock of that row may be extremely thin, but its conditional density is old rank-relative at most 14336 m/W_y; this suffices for the actual weighted omission norm.

No random physical split is even needed to make x distinct from its attached roots, since x is in the current cell and every y is outside it; within each record all labels are real and distinct. If globally disjoint source/receiver banks are desired afterwards, random split old labels and retain x in the first, all h receivers in the second, losing at most factor 2^(h+1) by expectation. This does not improve the allowed sign or replace a missing designated bank.

Thus unlike the individual-tag extension in R75, this construction has one common reached history and one actual source x for its entire motif. All native star edges keep the original unit tariffs and input aggregate caps. Receiver-only atom-power constants are fixed powers of p alone even at arbitrary input density D; the D-dependence occurs in total mass, not the conditional ceiling. No c_i-dependent old-price change or number-of-histories factor. The receiver is still the measured *opposite-child exterior exit*, not necessarily the original role requested in G(C), and all x-to-receiver signs are uniform opposite to that original input sign.

### Trace-restricted replay: the exact remaining row test

A fixed row (r,x) may come with any finite actual frozen guard tuple in the parent support, or any finite prescribed collection of additional actual sign tests. On the literal receiver stock partition labels by their actual trace to these guards (and discard repeated labels). For any retained row let T_{rx} be the **specified** permitted trace substock, not an available substitute. Suppose its conditional mass under nu_rx is at least p^-B_* for fixed B_* on rows of aggregate s_rx mass at least b_*. Keep just these actual rows and apply section 1 to nu_rx restricted and normalized on T_{rx}. The cap (77.1) increases by at most p^B_*, so max ratio to w is still p^-omega(1). Multiply each motif law by the original s_rx nu_rx(T_{rx}); then total mass >= b_* p^-B_*/(8 L_h), (77.2) is retained, and conditional all-projection ceilings gain at most fixed p^{h B_*}. All new vertices literally satisfy the specified trace. This is a fixed-bank width result even for an atomically thin receiver trace: no ordinary broad-source hypothesis. It cannot prove the required trace has conditional mass p^-B_*.

Conversely, if in a row an actual guard-trace class is J-free for a fixed EH-certified J, its conditional mass is at most
    D0 sum_{y in that class} m_y/W_y <= D0 B_J(M)=p^-omega(1)
by (77.1) and R75.1. A finite list of such certified forbidden classes has negligible total mass uniformly row-by-row. Thus if separate actual fixed-H arguments exclude every competing trace by such smaller-type omission certificates, the remaining trace would have constant conditional mass and the width part would be closed on that row with no additional loss of ordinary width. This is a usable exact alternative for a future structural proof. It must not be inverted: H-freeness does not automatically make all unwanted classes J-free. In particular for a prime H a multi-label class uniform to all existing guards and to the one source cannot automatically serve as a nontrivial module of H. No arbitrary mixed word is forced here.

## 4. Exact collective cross-pair upgrade of R76

Here is a separate robustification of R76. Assume precisely its density-uniform asymmetric theorem (R76 section 5) or symmetric theorem hypotheses on an actual native law b of mass g, with its fixed small-atom buffer and (in the asymmetric case) alpha<=C_g g. Take two fixed EH-certified motifs F_1,F_2, total h=h_1+h_2. Its output mass is >=g/[32L_h] with all projection atom-power ceilings L prod m^(1-ds), where L=(pD)^C and constants fixed. Enlarge constants once to cover any residual input b' of mass >=g/2 on these same actual banks: c_* can halve, C_g can double, the physical source atom bound and original radius remain valid. Such a residual law is a true native law on its remaining support, not a hypothetical reoptimization.

Define the packing on ALL real joined motif records with all cross pairs in supp b. Use one collective input unary resource per bank label (ceilings b_X,b_Y), one collective pair resource per actual xy (ceiling b(x,y)), and every nonempty physical projection resource at ceiling L prod m^(1-ds), including full. The actual tuple is injective, so each actual cross pair occurs once in a record. There are at most
    N=h+h_1 h_2+L_h
resources per record. Then there exists a single law P of mass
    |P|>=g/(128 L_h N),                                   (77.3)
such that all those projection ceilings hold and EXACTLY
    sum_{i in F_1, j in F_2} P_{x_i,y_j}(x,y)<=b(x,y)     (77.4)
on every physical pair simultaneously (plus the collective unaries). Thus every new cross pair pays the old unit native tariff, even in aggregate across all new roles. This strengthens the R76 output, which only claimed atom-power caps on the new pairs.

Proof. Dualize and select every resource with dual price >=1/N, covering each actual joined record. If the total selected cap bill is <g/(128 L_h), delete from b all selected unary labels and all selected physical cross pairs. Actual mass loss is bounded by the sum of those input caps, so the residual b' has mass >=g/2. R76 on this exact residual yields a true P* of mass >=g/(64L_h), on records avoiding all deleted labels and pairs, with the stipulated all-projection ceilings for the enlarged common L,d. The total P* mass of records meeting any remaining selected projection resource is at most the sum of its ceilings, <g/(128 L_h). Some P* record thus avoids every selected resource, contradicting the cover. Hence selected bill >=g/(128 L_h), and rounding/LP duality give (77.3). No measure transfer, enlarged native tariff, or unproved master law. QED.

Equation (77.4) implies h_2 times the aggregate first-bank unary is <=b_X and h_1 times aggregate second-bank unary <=b_Y, so the tighter actual per-vertex resource is automatic. In particular if b was the xy marginal of a history-tagged law, one may attach its conditional individual pair tags separately and preserve each old tag budget in aggregate because of (77.4). This latter tag vector need NOT be a single common tag; use section 2 for the one-source multiple-receiver case when a common tag has been supplied and is essential. For an original fixed-pin native b all cross support already obeys those actual pins. The proof never adds a new bank eligibility condition.

Applied to the mass-efficient R74 pooled exit after genuine disjoint splitting and restriction to one source bank, the R76 conditions are available at sufficiently stronger fixed cold threshold and globally hard M. Consequently this expands both exit ends with all original cross-pair native budgets, exact collective unaries, and full atom-power caps uniformly over D. If an actual original designated native interface is supplied instead, this theorem expands it on those very banks. It does not create that interface when its unit native capacity is cold.

## 5. Laminar prefix capacity upgrade with no exposure-depth penalty

There is a separate strengthening of R74 itself which is useful when a native exit will be used under a retained prefix rather than merged into a pooled bank. In addition to ALL seven projection ceilings of R74, impose the following for EVERY actual prefix v of the fair mask tree (including root). Denote by r desc v that the parent prefix h of r=(h,j) extends v. Use z_v=E[z_leaf|v] exactly as in R70/73. The aggregate sublaw of future tags under v must satisfy
    sum_{r desc v} f_{rx}(r,x) <= P(v) z_v(x),
    sum_{r desc v} f_{ry}(r,y) <= P(v) z_v(y),
    sum_{r desc v} f_{rxy}(r,x,y)
                  <= P(v) m_x m_y/max(W_x,W_y).         (77.5)
These are actual prefix receiver/source ceilings and OLD pair tariff; we do not replace the m factors in the pair by z_v without proof. Conditional on the original prefix (divide by P(v), not by the mass of success), the native sublaw is capped by the measured actual posterior unaries and original m pair tariff. If unit global m unaries are needed as well, halve this sublaw since z_v<=2m; this preserves native pair caps and costs only factor two. The new inequalities include every prefix depth and every real receiver, not separate incompatible per-prefix flows.

**Theorem.** Under the finite R73/74 packet hypotheses there exists one law f with these caps and all R74 caps of mass N satisfying
    2304 N >= [A+A_M-1]_+.                               (77.6)
In the R70 cold regime the RHS is >=q/2 eventually, hence N>=q/4608. This loses only the fixed factor 9 instead of a factor depending on number of cells or prefix depths.

Proof. The source prefix cap in (77.5) follows already from the exact per-tag source resource: a label x is in only one cell i, so r must be at that level in the appropriate direction j. If v is a prefix before i, the sum of P(h) z_hj(x)/2 over h at that level extending v is P(v) z_v(x), by conditional averaging (the opposite direction's source mass at x is zero). If v is after i, the aggregate is zero. Thus it need not be added as a new dual resource.

Add to R74's seven-resource LP the receiver resources for each (v,y) of ceiling P(v) z_v(y) and the pair resources for each (v,x,y) of ceiling P(v) m_x m_y/max W. Every full legal record uses seven ordinary resources and two chains of resources on the ancestor path of its parent h. Dualize. The ordinary price sum and the two chain price sums cover every legal record. In particular at least one of the N_f=9 individual ordinary prices or entire chain sums is >=1/9.

Here is laminar rounding without the length of the chain. For each ordinary resource select it if its dual price is >=1/9. For each fixed receiver y, take a threshold t uniformly in (0,1/9). At each prefix node v select its receiver resource only if cumulative price of y on the root-to-v-exclusive path is <t and including v reaches >=t. For any record whose receiver chain sum is >=1/9, some ancestor of its parent is selected for that receiver. The selection probability of each resource is at most 9 times its nonnegative price, because the threshold interval length is at most the price at that node. Apply precisely the same rule to the ancestor chain of each fixed actual ordered pair xy, with a threshold in (0,1/9). One common threshold across all labels/pairs is fine; independence is not needed. For every choice of such thresholds all full records are covered, and the expected selected capacity sum is <=9 times the finite dual optimum. Choose thresholds with bill <=9N.

Replay against this cover exactly as in R74, with two additions. For a selected prefix receiver resource (v,y), delete the actual label y from every leaf packet in the subtree v. The weighted average leaf price removed is at most
    4 sum_{leaf l extending v} P(l) z_l(y)
       =4 P(v) z_v(y).
Do this for the union of charged labels at each leaf, including all ordinary global vertex resources. Baseline total and marked price each decrease by at most 4 times the old selected global-plus-prefix unary bill. Every reconstructed packet INSIDE a charged subtree omits y, since additions at a node only use labels from its descendant packet supports. Thus this resource indeed covers y in any exit record whose parent extends v; no leaf outside that subtree is deleted for that resource.

At a node, as before, delete selected ordinary tag/local unary resources and repair remaining actual incompatible pairs. A selected prefix pair resource (v,x,y) can be charged only at source x's unique cell level, in its unique source direction and at a parent h extending v. The old expected cheaper-endpoint payment per unit P(h) is <=128 m_x m_y/max W by the R73/74 incidence calculation and actual independent child sampling. Summing P(h) over such descendants at that fixed level costs at most P(v), so the total selected prefix pair invoice is at most 128 times P(v) m_x m_y/max W. Any residual real conflict has a selected ordinary pair, local pair, or prefix pair resource, since earlier unary and tag deletions handled all other covering options. Count actual deleted endpoints once; the sum of invoices is an upper bound even if selected resources overlap.

All packet caps and the exact labelwise telescope T>=A'_M-C of R73/74 remain valid: extra leaf deletes are included once in the pruned baselines, and extra pair repairs are included in the one total C. Therefore A+A_M-1 is <=256 times the total selected bill (ordinary and prefix). That bill is at most 9N by the laminar rounding. This proves (77.6). No assumption on compatible marginal laws between unrelated histories. Actual prefix identities, real supports and old tariffs are used throughout.

As a result, when one pools exits below an actual retained mask prefix v, the normalized law f/P(v) has receiver/source caps <=z_v and pair cap <=m_xm_y/max W, not merely a global unconditioned cap which would need arbitrary division by P(v). It is crucial that this is a sublaw divided by the ORIGINAL prefix probability, not a renormalized successful conditional law; its actual mass may still be small. For a selected prefix with positive substantial success one may use R76/77.4 on its real banks if the other width hypotheses hold. It does NOT force that any prescribed externally pinned prefix has enough success, or make the opposite-sign receiver eligible for the original missing role.

**Selected prefix reserves with no depth loss.** Let g=|f| and g_v=sum of its masses on tags descending from v. For 0<eta<1, mark an actual prefix bad if g_v<eta g P(v). Take the FIRST bad prefixes on all paths; they form an antichain, with sum P(v)<=1. Abort records under those prefixes, losing original law mass <=sum_bad g_v<eta g. On every prefix v traversed by a retained record, the original same-prefix sublaw f restricted to tags descending from v, divided by P(v), has mass >=eta g and the exact native caps (77.5). Thus one may stop at any such prefix and use an actual paid native reserve, preserving all old physical prefix constraints. This is a true selectable policy/reserve statement with no exposure-depth penalty. It is not a claim that the FINAL pruned law, normalized conditional on future success, still has the same denominator. The reserve may include original legal exits removed by future bad-prefix tests; it is available if one chooses to re-enter at v. There is no asserted guarantee for an arbitrary externally pinned prefix.

## 6. Remaining mathematical implication and audit

The new statements improve real selected-history width: section 3 gives SAME history/source true receiver expansions, section 4 preserves every collective cross tariff of an existing two-sided interface, and section 5 pays conditional prefix native caps with no exposure-depth cost. Neither permits replacing a prescribed fixed bank by an exit exterior. For prime H, uniformly signed joins of arbitrary proper motifs need not contain H; the all-one-sign root cannot fill an arbitrary mixed word.

The first open gate remains G(C): on the specific original reached two-bank cofibers and all their trims, a legally signed weak law must imply polynomial unit native capacity or strict original comparison. The old hard singleton and radius conditions have been used for actual motif replay once native receipts exist. They do not prove that the derived R74 opposite exits can be made to occupy the original required-sign bank. A same-history exit tag cannot be relabeled as the original required-sign history without proving its actual adjacencies. No general EH or full narrow-role closure.

Numerical audit in experiments/check-dot3-round77.js: 22000 omission norm checks and 400 weighted-activation cases on an explicit multipartite omission-norm fixture (not a hard owner); 800 relative-row trim cases, 8934 selected rows, 71472 conditional cap checks, 76800 actual collective pair caps, 6400 pooled comparisons and 300 physical cross-pair removal tests. Additional checks: 95812 actual trace filter/restoration comparisons, 500 laminar trees, 302012 legal record covers, 4290176 laminar rounding probability comparisons, 182464 actual leaf-coordinate deletion checks and 47682 unique source/pair-prefix exposure checks, plus 1000 antichain prefix tests with 132988 retained-prefix reserve comparisons. Mathematical proof general, not inferred from computation. No independent worker or Lean this scheduled round.
