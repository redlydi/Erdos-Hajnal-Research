# R83 CP10 — receiver polymatroid from exact old Euler deletion; target credit

Status: PROVEN quantitative stronger global receiver constraint. Rank lane derivation, root checked exact score sign, submodular closure and dual. Independent audit requested. Applies to collective actual anchored disagreement CP03–06. R35 LOG only. Resolves additive receiver slack at total mass scale; not arbitrary pinned cyclic target.

Original m,pi,s,xi,t,eta,D0=d/lambda as CP01. For any actual set K put f=m(K), define

g(K)=f+[t(1-f)log(1/(1-f))+xi(pi(K)-f)]/D0,

using 0 log(1/0)=0. Then g(empty)=0,g(V)=1. For a proper nonempty complement T=V minus K, w=1-f, old Euler and actual sparse-radius bound y_T(m_T)<=1/(pw) yield

0>=w L_T(old)>=w eta+t wlog w+xi(f-pi(K)).

Therefore g(K)>=m(K) (trivial for endpoints). Also g<=sigma(K), since (1-f)log1/(1-f)<=f and sigma=m+(s m+xi pi)/D0. g is submodular: concave h(f)=-(1-f)log(1-f) of the additive mass plus modular terms. It need not be monotone. Set g_up(S)=min_{K superset S}g(K). This is normalized monotone submodular: for minimizers K_A,K_B, submodularity gives g(K_A)+g(K_B)>=g(K_A union K_B)+g(K_A intersect K_B)>=g_up(A union B)+g_up(A intersect B). Also m(S)<=g_up(S)<=g(S)<=sigma(S), g_up(V)=1.

Replace common coordinate receiver budget sigma in CP03–06 by the single stronger family of all actual receiver set budgets

    receiver mass on S <= g_up(S) for every S subset V.

Same stated mass, actual source bounds and pair/full history caps hold.

## Finite polymatroid flow cut theorem

For finite real rows with cap a_i, arc capacities c_iy, and receiver submodular normalized monotone f=g_up, exact max flow value equals the minimum over row subset B and receiver set K of sum_{i outside B} a_i + sum_{i in B,y outside K} c_iy + f(K). Self-contained proof: upper bound any cut. LP dual has nonnegative alpha_i, beta_iy, gamma_S, alpha_i+beta_iy+v_y>=1, v_y=sum_{S containing y}gamma_S, objective sum a alpha+sum c beta+sum f(S)gamma_S. Truncate alpha,v to [0,1] and beta to (1-alpha-v)_+ for lower estimate. Greedy prefix differences of normalized monotone submodular f give a nonnegative vector r with r(T)<=f(T) and r·v=integral_0^infty f({v>=t})dt: sort v decreasing, r_y=f(prefix)-f(previous), and submodularity telescopes along any subset. Thus Lovasz integral <=sum gamma_S f(S); truncating v only decreases integral. For t in [0,1] cut B_t={i:alpha_i<t}, K_t={y:v_y>=1-t}. Integrated cut cost equals sum a alpha+sum c(1-alpha-v)_++ integral_0^1 f({v>=t})dt, <=dual objective. Some cut no more expensive. Finite LP strong dual proves equality. No assumption independent of physical receiver labels.

## Original strict comparison with this receiver cap

Run CP03 exact collective source cut proof. If failure, mincut B_i,K with g_up(K); enlarge K to a minimizer superset of K for g_up(K). Crossing arc area can only decrease, retaining cut violation; use g(K) on enlarged set. Proof of source-retained mass becomes sum b_i>=g(K)-m(K)+.75 epsilon Q0 after discarding low relative retention. Same actual representative, cleanup and native mismatch invoice as CP03, same local debt.

Keep the ORIGINAL exact Euler deletion term rather than its crude additive upper bound. With w_K=1-m(K), deleting just K costs EXACTLY

-t w_K log w_K + xi(pi(K)-m(K)) = D0 [g(K)-m(K)].

It cancels against retained mass just established. Additional actual deletion E of mass e satisfies t(w_K-e)log(w_K-e)-t w_Klog w_K>=-t e (derivative xlog x <=1 on [0,1]); activity change contributes xi(e-pi(E)), so extra loss <=s e+xi pi(E), as previous CP03 proof. w_K-e>0 from kept true cells. Radius/native/floor estimates unchanged; yields strict original proper score contradiction. This proves CP03 with g_up receivers. CP05 actual source assignment and CP06 guard averaging preserve every such receiver budget by convexity, even if tags overlap and have arbitrarily small demands. Singleton bounds <=sigma keep all projected history and atom-power estimates intact. No foreign budget duplicated.

## Genuine target credit and diagnostic

For a fixed actual target Y, define

credit(Y)=1-g_up(V minus Y)
 = max_{W subset Y} [m(W)-(t m(W)log(1/m(W))+xi(m(W)-pi(W)))/D0].

It is nonnegative, and if an actual flow has mass >=1-delta its physical receiver mass on Y is >=credit(Y)-delta. If all other source tags have anchors and sources with literally identical traces on Y, only the designated remaining tags can carry this flow into Y (anchored disagreement forbidden on other tags). For designated tags whose anchors have the opposite required bit on Y, every such return is a true DIRECT prescribed-sign pair. The amount forced is credit(Y)-delta; no old additive slack O(s) subtracted. This also applies with partial source mass Q via deficit relative to 1. In particular credit(Y)>=m(Y)/2 if log1/m(Y)<=D0/(4t), D0≫xi. An actual tiny active-rich subset W can give positive credit even when Y tiny. A low-activity ultraancient target may have credit zero: not magically eliminated.

Missing universal step: construct a full viable original history/source law whose other tags' trace codes agree with their anchors on prescribed Y, OR pay a strict original rank contradiction for their wrong returns. This exact code/credit gate is narrower but remains unpaid for arbitrary fixed cyclic banks. No full proof or general EH claim.
