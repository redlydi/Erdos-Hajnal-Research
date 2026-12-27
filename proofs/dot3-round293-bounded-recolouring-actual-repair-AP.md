# R293 — Paid same-bank width survives compatible-packet-CREATING edits

**PROVED, PARTIAL.** Starting HEAD 804b14e1ea34593e960c89b823a49d784ca0c8f7. Original R35 physical carrier. Extends R292b beyond its compatible-set-removing restriction, in particular to clique repair after joining two real active banks (R290–291, Dot1 R146 CP02). No fixed-H allowedness asserted; the extraction counts only untouched original interfaces. Partner heads at start Dot1 217ac4bbd881290bf91c048ba7719c6d5b6b2215, Dot2 525a3c4e28bb4f3ab82fbf4f625e2a852a7f54ee, Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. Actual weighted packet recolouring, not an edited induced copy

Let w be the old feasible stable or clique price on G, m>0 the original probability, w_i>=K m_i^s. Fix real disjoint banks X,Y. Let G' be obtained by ANY edits exclusively inside X, so neither the exterior induced graph nor any X-to-exterior sign changes. For an actual w-compatible packet C of G' write C_X=C intersect X, C_O=C minus X. If C_X nonempty define

    R(C) = w(C_X) / max {w(I): I subset C_X, I actually w-compatible in G}.

For empty C_X put R(C)=1. This is measured in the ORIGINAL graph and old prices, not an unknown dependency class of edited packets. R(C)>=1. If each edited packet can be partitioned on its active part into at most r actual OLD compatible packets, then R(C)<=r. For example a red join between two disjoint physical shores of X creates new clique packets; each shore's part is an actual old clique, so R<=2, for arbitrary sizes and age distributions. More generally a bounded number of genuine old active pieces suffices; no bounded total number of labels in a packet is assumed.

Every actual old compatible subset I of C_X can be adjoined to C_O in the original G, because interfaces and the exterior are untouched. Thus

    w(C_O)+w(C_X)/R(C) <= 1.                             (293.1)

This remains true for new compatible sets which were not old feasible packets as a whole.

## 2. Masked repair optimum and the actual source label guarantee

Keep R292b's independently retained payer mask T subset Y with individual q_y, active weights d_x>0, inverse-probability payer weights e_y=m_y/q_y, outside X union T frozen at old w, and a_y<=w_y on T. Optimize the same variable log-price objective on G'. A strictly positive feasible vector exists even when old w is not feasible on G': choose a_x=w_x/R_* for all X with R_*=max_C R(C) finite, and exterior old w; (293.1) proves feasibility simultaneously. Strict log concavity and finite polyhedral KKT give the positive optimum a with active and strict-payer incidences
    sum_{C contains x}lambda_C = d_x/a_x (x active),
    sum_{C contains y}lambda_C = e_y/a_y (strictly repaired payer y).
Multipliers on actual tight compatible packets only; no stationarity of frozen labels.

Suppose a tight C contains a strictly repaired y. Since all exterior prices only unchanged/decreased, a(C_O)<w(C_O). By (293.1),
    a(C_X)=1-a(C_O)>1-w(C_O)>=w(C_X)/R(C).
In particular C_X is nonempty and there exists a literal x in C_X such that
    **a_x > w_x/R(C).**                                  (293.2)
Crucially we need not prove a_x>w_x in the edited graph. A new compatibility inside X may instead allow all active prices to shrink, but (293.2) guarantees one surviving source label with an old-price relative lower bound. If a desired active subbank is specified, the selected x need not lie in that subbank; use X as the exact fixed source in this theorem, do not rename a selected shore.

## 3. Full AP extraction after arbitrary active-only edits

Choose any b_T(y) in [0,e_y] supported on the actual strictly decreased payers. Draw y with this subprobability/finite measure and a true tight C through y with conditional probability lambda_C a_y/e_y. Its marginal packet mass <=lambda_C because sum_{y in C} a_y<=1. Choose one actual x satisfying (293.2) deterministically. Keep this output record with an additional probability **1/R(C)**. Every retained x,y is a true original required-sign pair: C is compatible on the unchanged X–Y interface.

For a fixed mask, the source marginal at x is bounded by the sum of lambda_C/R(C) over selecting packets. On each, 1/R(C)<a_x/w_x, by (293.2). Hence exactly
    Q_T^X(x) <= (a_x/w_x) sum_{C contains x}lambda_C = d_x/w_x.
The target marginal is <=b_T(y)<=e_y. Averaging the actual masked submeasures gives
    Q_X(x)<=d_x/w_x,   Q_Y(y)<=m_y,
    **Q(x,y)<=(d_x/w_x) q_y,**                           (293.3)
    **|Q|=E_T sum_{y strictly repaired} b_T(y)
                  E_{C|y,T}[1/R(C)].**                  (293.4)
These are uniform all-age caps and exact mass, no product of unrelated root laws. The same source-subsidized AP tariff as R292d,
    q_y=min(1,L min_X(m_x^(1-Bs)w_x/d_x) m_y^(1-Bs)),
gives full AP cap L(m_x m_y)^(1-Bs). If d_x<=D m_x, proper faces have old AP caps as before. If R(C)<=r for every compatible packet, the mass in (293.4) is at least 1/r times actual compensated repair mass. Alternatively omit the retention factor and incur r in the source and pair caps. Thus bounded recolouring carries the old R292b exact two-bank gate even through genuine compatible-packet-creating graph edits, including red joins of two or finitely many old physical shores. The bound is valid for extreme age differences, no dependence on H beyond any chosen edit's recolouring number. It is not a claim that the edit is allowed or strict payoff follows.

For arbitrary R(C), polynomial mass of the measured 1/R-weighted repair objective suffices. If the repair mass is high but almost all selecting packets have huge R(C), the reduction identifies an actual old homogeneous-rank deficiency inside the edited active parts, not a fictional new price on old graph. For every selecting packet, (293.1) is the same old rank feasibility test.

## 4. Generalized rare-mask limitation

Suppose R_*<=r fixed/poly. On the baseline problem freezing all exterior, compare its actual optimal a^0 against the feasible w/r on X. First-order gives sum_X d_x w_x/(r a_x^0)<=sum_X d_x, hence a baseline dual omitting frozen-only constraints has
    L(lambda)=sum_C lambda_C <=sum_X d_x/a_x^0 <= r sum_X d_x/min_X w_x.
Every actual exterior part of a compatible packet is original compatible, so sum_{y in Y} w_y sum_{C:y in C}lambda_C <= L(lambda), even though total old weight of C may exceed one. The exact baseline LP and input mask estimate of R292c therefore remain valid:
    E compensated repair <= L(lambda)[max q_y + m(Y)max(q_y²/m_y)].
If the unthinned certificate with r d_x/w_x is used, r cancels in the tariff optimization of R292e's comparison of active weight and price floor. If the 1/R-thinned output (293.4) is used, retain r explicitly in the bound on total activation; the output mass is also bounded by its exact source cap. In particular with any fixed/poly r the comparable-age obstruction remains superpoly at the hard scale. This is why the extension to compatible-set-creating edits does not by itself solve the general all-grade forcing step.

## 5. What is open

R292f/g's robust maximizing-blocker activation proof uses an edit making each compatible packet contain at most one active label; that precise proof does not transfer to a general join creating many active cooccurrences. New first eligible target: force a polynomial 1/R-weighted compensated repair (or strict allowed original-score gain) on the same banks by a genuine finite-shore edit, rather than a compatible-set-removing one. Still need proof from full positive least-support R35 and fixed forbidden H; one cannot substitute a direct edited arc, independent guide law, or arbitrary new optimizer. No NRW/EH closure, Lean or fresh agents.
