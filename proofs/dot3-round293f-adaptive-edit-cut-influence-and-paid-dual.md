# R293f — Actual cut-specific price influence, even for mask-dependent active edits

**PROVED, PARTIAL.** R293e leaves adaptive source edits after observing the physical payer mask outside its baseline-independent no-go. Here a separate exact theorem controls this opportunity: the actual price gain available from lowering the target bank's exterior prices is bounded by an explicit old-price degree, and compensated relaxation gain itself yields a full AP law on the actual specified cut. The edit can depend arbitrarily on the observed mask, not just fixed before sampling.

## 1. Uniform original compatible cut influence

Let the physical banks X,Y and old feasible w be as R293. Allow ANY edited G' confined within X, with actual weighted recolouring ratio R(C)<=r as in (293.1). Fix positive source objective d_x; define the cut-relative degree
    D_y = sum_{x in X: xy has original required compatible sign} d_x/w_x.
For any exterior prices t_i in (0,w_i] fixed outside X, optimize only the positive active prices with objective F_X(t)=max sum_X d_x ln(a_x/w_x). Existence and positivity follow from feasible active w/r, actual exterior old feasibility. Retain true active-constraint KKT multipliers lambda_C, omitting packets entirely outside X. For every selecting TIGHT C,
    a(C_X)=1-t(C_O)>=1-w(C_O)>=w(C_X)/R(C).
Consequently there is at least one x in C_X with a_x>=w_x/R(C). This NONSTRICT version requires no decreased payer in that packet. If y in C∩Y, this x has the true original required sign to y. Hence exact active KKT yields the cut-specific dual bound
    **sum_{C contains y}lambda_C <= r D_y.**             (293.20)
Proof select one such eligible x per packet, then sum over actual eligible active labels compatible with y; for each the whole incidence is d_x/a_x<=r d_x/w_x. No need small packet cardinal, or a full original optimizer in the edited graph. In particular any combined payer repair with objective e_y has, if y strictly decreased,
    a_y >= e_y/(rD_y) (if D_y=0 repair impossible).
Thus e_y>=r w_y D_y forbids any strict repair at that physical y even for ADAPTIVE edit selection, independently of other payer weights, geometry or baseline dual choice.

For any further componentwise exterior decreases delta_y>=0 only on Y, keeping t_y-delta_y>0 (or limit at zero), compare active optimizer a' after decreases with a before. Concavity of ln gives
    F_X(t-delta)-F_X(t) <= sum_X d_x(a'_x/a_x-1).
Each actual tight C before obeys sum_{x∈C_X}(a'_x-a_x)<=sum_{y∈C}delta_y by true new feasibility. Multiply by actual lambda_C and sum the exact active stationarity:
    **0<=F_X(t-delta)-F_X(t)
       <=sum_C lambda_C sum_{y in C∩Y}delta_y
       <= r sum_Y delta_y D_y.**                       (293.21)
This is a finite actual price comparison; no assumption of differentiability or integrating a changing dual. Works for every starting exterior profile t<=old w and same edit, including already heavily shrunk labels.

## 2. Adaptive random-mask relaxation gain directly supplies the missing AP cut law

Sample any actual subset T of Y with specified marginal retention q_y. AFTER observing T one may choose the active edit G'_T, allowed active weights d_{x,T}<=d_x^max (a common deterministic cap), and any actual exterior starting prices t<=w. Define the common D_y^max=sum over actual compatible x of d_x^max/w_x. Choose real price drops on retained payer labels
    0<=delta_{T,y}<=min(t_y, m_y/(q_y D_y^max)),
with the convention second bound infinite if D_y^max=0. All other prices unchanged. Require all edits have actual recolouring ratio <=r and unchanged cross signs. No independence of edits or starting prices from masks, no inverse-objective penalties.

At the pre-drop optimum and its true tight compatible packet multipliers, draw records (C,y) with finite weight lambda_C delta_{T,y} on each actual y in C∩T. Choose actual x satisfying active eligibility a_x>=w_x/R(C) and keep with probability 1/R(C). This yields only true original required-sign arcs. Per packet total pre-retention charge <=lambda_C sum_{y∈C∩T}delta_{T,y}<=lambda_C because delta<=old w and actual exterior part old compatible. The per-mask source marginal is <=d_{x,T}/w_x<=d_x^max/w_x. The target marginal at y is <=delta_{T,y} D_y^max: group selecting packets by x, use 1/R(C)<=a_x/w_x, and sum true KKT incidences d_{x,T}/a_x. This cancellation avoids even the r in the target bound. Therefore averaging the actual finite measures gives

    **Q_X(x)<=d_x^max/w_x, Q_Y(y)<=m_y,
       Q(x,y)<=(d_x^max/w_x)q_y.**                       (293.22)
    **|Q| >= (1/r) E_T [F_{X,T}(t-delta_T)-F_{X,T}(t)].** (293.23)

For the mass, (293.21)'s first dual bound is exactly the total pre-retention record weight and 1/R(C)>=1/r. All projections refer to the SAME physical banks. With R292d's permissible source-subsidized AP tariff q_y<=L min_X(m_x^(1-Bs)w_x/d_x^max) m_y^(1-Bs), (293.22) is full AP. If d_x^max<=D m_x, proper faces paid in old AP form. A polynomial expected **actual source log gain** under these bounded target drops therefore supplies a genuine required-sign law on original X,Y, even when edit choice sees the entire rare mask. This is stronger than requiring an independently fixed baseline dual; it does not depend on observing strict payer repairs or using particular payer objective weights.

## 3. Interpretation of a cold prescribed cut

Conversely let U_AP be the exact finite full-AP packing optimum under the (293.22) face caps (or bound it by the raw signed cap area). THEN for every adaptive active-only edit family of this kind,
    E_T actual gain from compensated target relaxation <= r U_AP.
This decoupling is a universal necessary structural restriction on the chosen original cut, not only a fixed optimizer or uniform rare-mask claim. It is also quantitatively independent of the total actual active price swing. If full optimization forces a measured positive gain in such a comparison family on a cold cut, one has either a direct AP law or must move the gain to a different expenditure and pay it explicitly. One cannot assume the source rank-gain term remains when the target price relief has been omitted.

The first open implication remains whether actual fixed-H absence + full positive least-support R35 + weak law on prescribed banks forces a polynomial source gain in a legal comparison or a strict original score improvement. We have not proved existence of such adaptive edits, nor any H-free allowedness of new active signs. The theorem extracts original required sign from rank tests only because X–Y is literally unchanged. No path, virtual label, or modified cross edge is counted. No NRW/EH closure or new agents.
