# R299 CP01 — Full AP actual trace-boundary flow OR original prescribed width, all ages

**PROVED, PARTIAL, original R35 only.** Parent c358ff8f4db5e1b51ce4c0d0505db635def09180. Strengthens R298 CP04 in its failing-rooted-P4 regime. No rooted-P4 exclusion needed. In a failed prescribed sign cut, the conflict graph BETWEEN distinct *actual complete trace classes* in either bank must itself carry polynomial **full AP** mass on the very narrow trace labels (not just a unary rooted-P4 packing). Moreover the paid chord can be attached to a literal original weak root, with every new two-label projection paid and fixed guard preserved. This is an exact same-carrier rank alternative, not arbitrary-H exclusion.

## 1. Hypotheses, narrow profiles and exact resampling

Original R35, m,u,v,K=e^-xi p^-xi, uv>=K m^s, M=p^-omega with actual hard exponent. Fix disjoint actual X,Y and a true required-e pair law W of mass g<=1, X marginal alpha, Y marginal beta, each <=D m^(1-Bs) with D polynomial and (B+1)s<1. Use w=u (internal red conflict) OR w=v (internal blue conflict), independently of requested e. Let A_j be exact trace classes of actual X labels to all Y: same bit to EVERY actual y. These classes are literal finite partition, no approximation. b_j=alpha(A_j). For any delta>0 mark
    S={x in X: b_{j(x)}<delta w_x},
    a=alpha(S).
All positive mass labels belong to classes with b_j>0. Resample x in same trace class using its old conditional alpha/b_j after keeping actual class,y marginal of W. Every replacement has same true required e to y. Marginals EXACTLY alpha,beta; point cap L(x,y)<=alpha_x beta_y/b_j. Removing output labels in S thus costs exactly a, and yields:
    **required full-AP mass >=g-a, old upper unaries, point <=D^2/(delta K) (m_x m_y)^(1-(B+1)s).** (299.1)
No need for trace classes to be graph modules internally. This exact conditional law is on same preassigned banks.

## 2. Old rank forces full AP boundary among the narrow labels

For any T>=1 with T D K^-1 M^(1-(B+1)s)<=1, sample actual labels x in S independently with probability T alpha_x/w_x, zero elsewhere. (The bound follows alpha<=D m^(1-Bs), w>=K m^s.) Original weight expected T a. Delete EVERY sampled label whose trace class has another sampled label in S. Conditional on x's inclusion, chance of another in its class at most
    T sum_{x' in S cap A_j} alpha_x'/w_x' <= T delta/b_j sum_{S cap A_j} alpha_x' <=T delta.
Here b_j<delta w_x' for EACH of those actual labels, not just class representative. Thus expected old weight after duplicate-class deletion >= T a (1-T delta). Actual remaining set has at most one label per trace class.

The conflict graph on remaining actual sample in consumed rank w consists entirely of sign-w pairs BETWEEN distinct trace classes in S. A weighted vertex cover with original w costs at least [w(sample)-1]_+, since remaining compatible set has old rank<=1. General fractional matching LP and threshold 1/2 cover rounding produce an actual conflict edge matching of weight at least half the excess, endpoint incident load<=old w. Average over SAME sample and true trim, selecting an orientation uniformly on each edge. Result is actual oriented pair law C on distinct labels with DIFFERENT exact Y traces, both marginal <=T alpha (total incident across both also <=T alpha), full cap
    **C(x,x') <= T^2 alpha_x alpha_x'/max(w_x,w_x'),    |C| >= [T a(1-T delta)-1]_+/2.** (299.2)
The pair cap follows independent raw selection and old smaller endpoint weight, no independence after trim needed. The mass inequality uses Jensen. This is polynomial full AP at exponent 1-(B+1)s when T,D polynomial. It is not necessarily a subprobability until scaled (total expected sample weight<=T; divide by T below). No local rank transfer.

For concrete parameters choose a0>0 polynomial threshold, T=4/a0, delta=1/(4T)=a0/16. If a>=a0, expected surviving rank>=3; |C|>=1. Divide by T, obtaining actual sublaw C0 of mass>=1/T=a0/4, unaries<=alpha, native cap T alpha_x alpha_x'/max(w_x,w_x'). If actual full AP max on X,Y under (299.1) is <g-a0, then necessarily a>a0, hence C0 on narrow profile boundary exists. This directly uses original rank sums without requiring class mass broad or conditional age regularity. If there are physically no sign-w edges between profiles, (299.2) recovers component route; if boundary native area/packing is too small, same conclusion (299.1).

## 3. Preserve actual weak root, append a paid boundary chord

Attach actual y conditionally on the SAME root x via original W(x,y)/alpha_x (zero if alpha_x=0) to C0(x,x'). Real triple U(x,x',y) has total mass |C0|, both source coordinate unaries<=alpha, y unary<=beta. Original (x,y) is sublaw of W (root mass<=alpha), always actual required e. All added labels distinct, x,x' same bank and y disjoint. Since C0<=T alpha_x alpha_x'/max(w_x,w_x'), conditional weight after summing original x gives
    **U_{x',y}(x',y) <= T alpha_x' beta_y /w_x' <= T D^2 K^-1 (m_x' m_y)^(1-(B+1)s).** (299.3)
This is full ordinary AP on the EXACT original X,Y banks (successor). In fact conditional paid new x' given old x,y has cap T alpha_x'/w_x'<=T D K^-1 m_x'^(1-(B+1)s); append any finite old history of W unchanged, not assuming its full law product. The old x-y face may be genuinely narrow, no full all-three AP claimed.

If successor desired-sign mass at (299.3) is polynomial, this itself gives required AP width. Otherwise trim that event, yielding actual x,x' internal conflict sign w, xy=e and x'y=opposite, with polynomial mass close to a0/4. Crucially x and x' differ on the actual newly attached y, not just some unknown witness of distinct full profiles. For real fixed guard z anticomplete X and complete Y, use w=u, and now the four labels literally induce P4 z-y-(red one of x,x')-(other). Reverse guard use w=v and complement P4. This yields a rooted P4 with full AP internal chord AND full AP wrong-sign successor, original weak root kept; not all faces of the whole quartic. It improves CP04's generic unary-only rooted P4 packing. No unrelated same-shore pair is called a prescribed legal X,Y edge.

## 4. Consequences and precise gap

This is unconditional for actual two banks and any actual sign in the original hard regime, no root P4 absence premise. Failure of narrow-role width now implies:
- most required weak law lies on labels whose exact trace classes are small RELATIVE to their own old compatible price (at every fixed polynomial precision);
- there is genuine paid FULL AP conflict on the very same narrow classes, both internal signs separately (no assertion the two flows identical);
- each boundary chord can be attached to real weak root, actual sign changes to same Y, and fixed distinguishing guard turns it into rooted P4.

The two flows separately do not imply simultaneous physical compatibility or force arbitrary H. A fixed H-free graph may contain many rooted P4s, and high information of the old trace classes is still compatible with these receipts. Need prove that on full original optimizer the profile-boundary obstruction creates an actual forbidden H or strict original score gain, or return to specified sign via genuine paid joint transitions. This is now a fully quantitative actual rank-profile gate rather than a mere condition of exact no-P4. General NRW OPEN. No Lean/formal compilation or extra agent run.