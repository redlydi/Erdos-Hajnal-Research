# R247b — age-ordered ALL FACE AP, one genuine noncoherent split of the oldest role

**PROVEN scoped theorem; PARTIAL for EH. Independent analytic audit PASS (GPT-6.2 MAX).** R247 nested projection caps suffice for arbitrary retained history-face AP bounds by a genuine age transfer, NOT by activation of crossing partitions. Combining with R246c yields a new actual noncoherent split operation on one OLD pinned role of a supplied legal history, carrying all other original physical labels and every required guard sign unchanged. It avoids a min-atom hypothesis and does not require the histories to have ordinary conditional widths. New exterior role is ordinary on EVERY face retaining it. No arbitrary prescribed signs to that exterior role or common multi-stock splitter claimed.

Inputs: R247 fc0f756c0fae193013dccac3ed2d03e292669a66 (independently audited), R246c 6bbac1b893ba8ad72eb439d804fc9f48822a9d82, R245 5bcf6c68f1e630b9ef90ea638882961dc115b860, Dot2 R104 CP04 levelstock decomposition, R104 CP02 two-oldest coherent panel replay, R105 final 46fea7608da9b0a1b3d8ab461ba2ab920872d2d1; original R35 LOG only. Use hard ξ>=1/ln p for polynomial coefficients; outside retain explicit ξ factor.

## 1. Statement

Let Γ(h,x) be a true sublaw of probability mass W>=p^-C0, on distinct original physical labels h=(h_1,...,h_d), x; d fixed. All prescribed pairs within h and from x to h have their actual signs. The history may vary arbitrarily. Assume Γ has fixed AP and the distinguished source x is ORDINARY on all faces retaining x:
 Γ_J,x(h_J,x) <= p^C m_x ∏_{i∈J}m_hi^(1-As)
for every subset J of h roles (including the empty set). Thus history-only faces have corresponding AP caps by summing m_x. Assume on a sublaw of polynomial mass x is oldest (m_x<=min_i m_hi), e.g. if ALL omit-one ordinary controls are supplied, choose a fixed oldest role and fixed age-order sector losing at most (d+1)! in mass. If only x is ordinary, this additional oldest condition is genuine; relabeling arbitrary oldest is NOT valid. Fix one age order h_1 youngest through h_d oldest among guards by retaining one sector (constant loss).

Then there exists a genuine sublaw of polynomial mass on labels (h,x^+,x^-,y) with:
- SAME actual h law dominated by its original marginals (up to restriction), all h signs unchanged.
- Both x^+,x^- have the exact prescribed ORIGINAL sign of x to every h role; all labels distinct.
- y x^+ is an actual edge and y x^- an actual nonedge; x^+x^- and y-to-h bits FREE.
- Every nonempty face has a fixed AP cap p^C' ∏ m_i^(1-A's); every face containing NEW y can keep m_y exponent exactly one.
- At fixed actual underlying stock record and y, its two witness draws have the original sign-specific SYMMETRIC native caps in R246c §8. No presumed independence of different original histories. There is one law on all output roles.

Constants depend on d,C0,C,A, not absolute ages. If ξ is arbitrarily tiny, leave explicit (1+ln1/ξ)^2/ξ² factor per retained witness rather than assert fixed polynomial p. This is a true split of ONE specified role into two coherent variants differentiated by an actual exterior y; not the relaxed lift splitting every role at one y.

## 2. Actual finite level-stock decomposition at the source's own age

Restrict Γ to the chosen sector, and trim h rows with Γ_h<ε∏_i m_hi, ε a fixed inverse polynomial small relative retained mass. Loss≤ε. Conditional σ_h(x)=Γ(h,x)/Γ_h then obeys
 σ_h(x) <= p^C/ε m_x∏_i m_hi^(-As)
          <= p^D m_x^(1-dAs)                                         (247b.1)
since x oldest. Use dyadic log-age bands [J,2J), J=2^j s ln(1/M), z=e^-J<=p^-1/2 late. Physical atoms in band between z^(2/s) and z^(1/s). On each band f_h(x)=σ_h(x)/m_x≤p^D z^(-2dA). Finite layer cake: for every plateau of the level sets T_{h,j,l}={x in that band:f_h(x)≥l}, take actual stock T at level interval length Δl; assign record mass Γ_h Δl m(T). Each such stock has constant original guard bits and excludes all h labels. Greedily partition actual T into bins of mass≤1/(4p), all completed bins of mass≥1/(4p)−M_band; split record masses proportionally to their actual m widths. Discard at most one final bin of width<z^B0 per band and level for B0>2dA+2D+10 fixed. Loss at most Γ_h p^D z^(B0−2dA) per band, summable over doubling bands and o(Γ_h) uniformly because z<=p^-1/2. All retained stocks b≥z^B0 and max atom≤z^(1/s)=o(b) uniformly, so max atom<=b/8. In particular b≥(max atom)^B0s. Total record mass W'≥constant times the retained sector mass after trim; no lower bound for individual level weights.

For each prefix t of the actual ordered h-history, exact finite layercake and bins give
 f_t(x):=sum_{level records r under t} Γ_r 1_{x∈S_r}/b_r
        <= Γ(t,x)/m_x.                                                (247b.2)
The inequality is solely from actual discarded bins/rows, not a local reoptimization. This is the crucial genuine shared membership identity. It follows before any new y is chosen.

## 3. Laminar activation used on AGE prefixes

Take the tree of youngest-first ORIGINAL history prefixes (terminal node identifies h, may contain many level records). Let D0≥1 be a fixed polynomial with D0≥sup_x f_root(x); supplied ordinary x unary guarantees this. Put
 A_t=max(Γ'_t, ||f_t||∞/D0).
These activation masses are monotone down the tree; A_root≤1, and all f_t≤D0 A_t. From the input's ordinary-source face caps and (247b.2),
 A_t <= p^C' ∏_{hi∈t}m_hi^(1-As)                                     (247b.3)
for nonempty prefixes. Γ'_t is original trimmed record mass, also bounded by input Γ_t. Root A is at least W' and W' polynomial, so both D=O((d+1)D0) and all R247 linear or LOG capacities are polynomial p. The activation A_t need NOT be additive over children; the actual hierarchical proof of R247 (rather than an ordinary per-terminal bound) matters. Apply with constant e0=1/10 and no additional target masks. Obtain actual balanced exterior y on retained true level stocks at source-relative τ_r=q_r² b_r², q_r=ξ b_r^E/(1+ln(1/ξ)),with one law P(r,y) and projected ceilings
 P(t,y)<= L2 A_t m_y.
All y are outside the chosen stock and outside the actual h labels (take all h as frozen guards).

Now for ANY retained NONEMPTY subset J of history roles, let j=max J be oldest retained role in this sector. The prefix t=(h_1,...,h_j) already sums all older omitted h roles and all level records. Sum only omitted YOUNGER roles of this prefix in (247b.3). Because their physical masses ≥m_hj, their inverse m^(-As) factors can all move to the retained h_j; all omitted ordinary m factors sum ≤1. Therefore
 P(h_J,y) <= p^C'' m_y m_hj^(1-dAs) ∏_{i∈J minus j}m_hi^(1-As).       (247b.4)
For empty J use root cap L2 A_root m_y. This explicitly handles CROSSING subsets of history roles without ever activating those crossing projections (R247 §6–7 obstruction applies to ordinary simultaneous activation, not this weaker AP transfer). The ordinary y coordinate remains exact. History marginal itself remains dominated by original Γ_h; no need to integrate inverse omitted ages. If original physical history includes nonmonotone ordering, only finitely many sectors, retain one as above.

## 4. Attach two symmetric native witnesses at the SAME actual exterior y

For each retained stock record r and actual y use R246c §8: positive source draw has probability proportional to m_x/max(u_x,u_y) on actual positive cell; negative source draw proportional to m_x/max(v_x,v_y). Native thresholds τ_r imply true entry caps. Draw conditionally independently after fixing SAME (r,y); bits between these two labels free, distinctness from each other by opposite signs, from y by exterior eligibility, from h by original guard domains. Their original coherent signs to each h are unchanged because the stock was a true conditional guard cell.

For either sign and retained source label x' in its cell, uniform conditional cap
 m_x'/(τ_r max(w_x',w_y))
 <= K_floor^-1 (1+ln(1/ξ))²/ξ² · m_x'^(1-s)/b_r^(2E+2)
 <= p^C''' m_x'^(1-[1+B0(2E+2)]s)                                    (247b.5)
in hard ξ>=1/ln p. It uses actual b_r≥(max_{S_r}m_x)^B0s≥m_x'^B0s. No comparison between source age and exterior y. When a witness is omitted, its conditional probability sums to ONE, so its inverse b and native denominator are not imported elsewhere.

Every output face: conditionally multiply (247b.5) for precisely those witnesses retained, then multiply the already summed (247b.4) for retained history and y. These bounds are uniform over remaining hidden stock records and histories. If y omitted, sum its ordinary factor m_y. If no witnesses retained, use (247b.4)/original history projection. This proves ALL face AP and designated y ordinary. The original Γ_h after trimming and residual flow is only decreased; |P|≥(1−e0)W'. No resampling h. The construction keeps all existing signs in h and coherent signs x-to-h; it adds one true separating y with two prescribed opposite contacts at paid physical vertices.

Additional two-ordinary statement: if BOTH x^+,x^- are retained, they come from the same age band [J,2J). Each inverse m^{-As} from either can be moved to the other at cost at most doubling the exponent. Thus in those faces y AND either designated source witness can simultaneously remain ordinary, the other charged a larger fixed exponent. This does NOT give two-ordinary control after omitting that other source witness.

## 5. Exact implication and why not full iteration yet

This supplies a noncoherent operation even on actual histories with arbitrarily old roles: the *conditional* bank may be superpolynomially narrow, but one oldest ordinary-coordinate law is enough to produce both sign variants with controlled AP faces. The previous R245 panel replay was coherent only; Dot2 R104 two-oldest replay can preserve cross-panel signs but cannot manufacture a new distinguishing exterior role. Here the new physical y truly distinguishes the two variants of x. The price of the new role is an ORDINARY factor across every face retaining it, paid by the hierarchy before donor conditioning.

However y is not guaranteed oldest in the new law. The older roles no longer automatically have ordinary factors on every face, and the next conditional source could concentrate on a single younger completion if old guards omitted. At the cap level this is a real obstruction: take disjoint A,X with N ancient a labels of m_a=1/(2N) and M younger x labels of m_x=1/(2M), N a multiple of M. Map A evenly to X by x=f(a) and Γ(a,x)=1/N on those pairs. Both marginals ≤2m; once N^(As)≥4M, the designated x ordinary pair cap Γ(a,x)≤p^A m_x m_a^(1−As) holds (with fixed harmless polynomial prefactor). Yet every guard's conditional x source is singleton. A true graph with those positive guard-source bits is the disjoint star construction a~f(a), so the obstruction does not rely on abstract fake labels. This is not a full R35 optimizer or EH counterexample. It defeats arbitrary-age replay from the caps alone. Iteration would be valid where the output y is known oldest, or where appropriate actual prefix age masks excluding all younger labels satisfy R247's deletion budget; such masks can have mass near one in the extreme problem. Sorting y after generation does not establish that it is oldest.

In addition, the other y-to-h bits and x^+x^- are free, and a relaxed Davis lift on arbitrary T requires simultaneous splitting of all roles at one exterior y, not a chain of independent y's. The exact boundary is still pinned mixed-role compatibility and prescribed extra signs. This does not close any of the three global obstacles or general EH.

Independent analytic audit PASS, by actual GPT-6.2 MAX worker: oldest premise cannot be silently assumed; exact finite levelcake, uniform mass discarded, monotone prefix activation caps, age transfer after summation, and actual sign/collision scope independently checked. Worker also supplied the two-ordinary retained-source refinement and deterministic younger-source cap obstruction. No Lean.