# R291b — reoptimize prior after passive witness cover: exact ACTIVE-ROW deficit, not blanket π(D)

PROVED. Strengthens R290c witness deletion payment using full variational optimum, not fixed normalized original prior. A cheap passive cover is now obstructed only if a real surviving near-active row mixture **misses the old active cover**. Gives actual row dual and original score deficit, with variance. Cannot simply discard high active mass c(D); availability of a balancing cover not proved.

## 1. Exact proper edited row minimax

Same full positive original R35 owner. Make any real edit on active stock A only, choose actual feasible edited positive u',v' with price gains Gamma_i=ln(u'_iv'_i/(u_iv_i)), supported only A. Suppose actual passive D outside A hits every edited forbidden witness, so G'[T], T=V minus D, allowed proper if D nonempty. Restrict prices; no price transfer. Let P'_T be actual convex hull of red-open row indicators and atom rows on retained edited graph, real radius y'(rho)<=max_{r in P'_T} E_rho r. For each actual probability rho supported T, old Euler gives
 L(G'[T],rho;u',v')-eta
 =-sD(rho||m)+E_rho Gamma+xi[p E_rho theta-1-ln(p y'(rho))]
 >= -sD(rho||m)+E_rho Gamma+xi p(E_rho theta-max_{r in P'_T}E_rho r).
Proper score <=0 for ALL rho. Finite convex-concave minimax plus exact Gibbs on actual retained labels gives ONE actual row mixture r' in P'_T with
 **sum_{i in T} m_i exp([Gamma_i+xi p(theta_i-r'_i)]/s)<=exp(-eta/s).** (291.2)
If D empty and edited graph allowed use RHS 1 (graph-wide full optimum), no spurious proper -eta. This is exact compared to coarse passive mass cost: prior optimisation incorporated; no minimizing row separately per history.

Lift r' uniquely using its chosen mixture of literal rows: restore the entries of each row on D according to FULL edited graph same row center and atom identity. Denote lifted real mixture rbar, agrees on T; since edits confined A and D passive, rbar on D uses ORIGINAL signs to its actual centers. Write w=m(T), d=m(D), pi'(D)=p sum_D m_i rbar_i, and e_row=y-E_m rbar (can negative if rows increased, otherwise >=0). G=sum m_i Gamma_i=sum_T m_i Gamma_i. Jensen in (291.2) with weights m|T yields
 **G+w eta <= -s w ln w + xi[pi(D)-pi'(D)-p e_row].**     (291.3)
This is a necessary ORIGINAL score inequality for actual passive witness deletion, *some single actual surviving row mixture*. Exact net ACTIVE MASS DIFFERENCE, not charging all pi(D) pessimistically. With unrounded no-increase-radius edits (R290 star/spoke) e_row>=0. Even a high pi(D) deletion is cheap if every candidate surviving mixture has comparable hit on D; original score forces literal row avoidance if gain large.

If receiver mass compensation r_i^0>=0 used as R289c so actual full edited rows at m-r^0 <=y, then e_row>=-sum r_i^0 rbar_i. Formula still exact; row term incorporates actual measured compensation, not guessed xi*p times rounding. Can prefer exact R289c Gibbs variant on compensated priors if sharper. If multiple edits only on A, all preserved row bits on D remain original.

## 2. Strong retained field variance

Set a_i=(Gamma_i+xi p(theta_i-r'_i)+eta)/s for proper support. From sum_T m_i e^{a_i}<=1 and total retained mass w,
 sum_T m_i(e^{a_i}-1-a_i)<=d-[G+w eta+xi(p e_row-pi(D)+pi'(D))]/s.
On actual unchanged-price i outside A, Gamma_i=0. Scalar e^a-1-a>=(1/(2e))min(a²,|a|) gives
 **sum_{i in T minus A} m_i min(
      [xi p(theta_i-r'_i)+eta]²/s, |xi p(theta_i-r'_i)+eta|)
 <=2e[s d-G-w eta+xi(pi(D)-pi'(D)-p e_row)].**           (291.4)
RHS nonnegative. Thus not only must sufficient ACTIVE DEFICIT on deleted passive labels pay positive trial G, but the carried surviving new row field must have small measured deviation on all unchanged passive labels once that budget nearly tight. No inference that r' has same centers as theta or comes from nearby old atom; actual graph convex hull only, row mixture chosen once.

## 3. Concrete sufficient balancing cover criterion

For no-increase-row edit (all actual red rows at m <=old y, M<=y), pick actual passive witness cover D (R290c). If for EVERY surviving actual red row center i
 p[y-m(N_{G'}(i))] + p m(N_G(i) intersect D) >= pi(D)-epsilon,
and actual surviving atom rows respect same deficit (e.g. pM<=1-pi(D)+epsilon),
then by averaging any rbar, pi'(D)+p e_row>=pi(D)-epsilon. Equation (291.3) yields
 G+w eta <= s d+xi epsilon.
Hence even a cover of LARGE old active mass can be cheap if actual surviving row hits balance the average original active hit. This is directly measurable row geometry, no prior active mixture guessed. More generally delete additional genuine passive high-radius/cold-to-D row centers to meet condition, include their true witness cover/ordinary mass and recompute pi on union (no repeated charging). Existence of cheap balanced cover not forced by H-free. If row center lies inside active stock it cannot simply be deleted without paying trial gain; condition checks actual surviving rows.

A useful immediate structural alternative: for measured trial gain G much larger than s d, any surviving proof-allowing row mixture must miss original active mass on D by at least (G+w eta-s d)/xi+p e_row. Thus actual permitted witness deletion forces one literal collection of high original-row values and low old-red contact to passive witness stock, with unchanged-price field variance (291.4). This is an exterior COLD CUT on actual row centers vs actual cover, not a direct X-Y contact and not an assertion that all centers in mixture individually cold. 

## 4. Gap
Passive hypergraph dual R290c previously charged s m+xi pi on every deleted label. Variational (291.2)-(291.3) shows actual radius/active restoration can cancel most of that active bill if balanced witness cover possible. Need force such cover or contradict cold surviving row mixture using actual original rank and fixed H. This does not yet turn wrong exterior blocker into required fixed bank. No merely local price change considered global proof, no Lean. NRW OPEN.
