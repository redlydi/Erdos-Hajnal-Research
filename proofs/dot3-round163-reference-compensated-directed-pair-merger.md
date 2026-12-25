# Round 163 — Reference-compensated directed pair merger: odds threshold below S

**PROVEN full-score directed Hall with improved extreme-odds gate; Narrow-role width OPEN.** R162 paid the prescribed separator orientation whenever old compatible-price occupancy ratio exceeded order S. Here we also merge the actual prior/reference mass on the chosen surviving real endpoint. Exact old reference stationarity cancels the FIRST-order reference/prior mismatch, leaving only a quadratic xi^2/c tax. For balanced old pair masses the required price-odds threshold drops from order S to order E+xi^2/c, with explicit Hall cost for arbitrarily narrow tags. The operation works for EITHER literal pair sign; the radius Taylor term always uses the original winning sign. This is a genuine smaller induced-graph comparison, not a reconstruction used as an embedding. The remaining extreme odds, product cap and opposite-bank eligibility are not closed.

Sync Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 0d08ae1842f064eaa7ce9fa3bf3a02e118eff6c6; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: actual R162 directed old-price transfer, R64–R65 owner, R63 selectable reference derivative, R64 exact logcard star bound. No new agents, Codex or Lean.

## 1. Owner and quantitative constants

Use the separately selectable R64–R65 owner with original positive m,lambda,u,v, eta>0 and original Gibbs
    uv lambda^c = exp(eta) f(n)^E Y^xi m^S,
    S=c+E, c=s-epsilon>0, E=epsilon+zeta,
    f(k)=k^(zeta/E)/(1+log k)^(chi/E), chi=2epsilon.
Let e0 be the original winning closed-sign orientation for weighted radius Y. Write Y_e0(lambda)=M_e0(lambda)^(1/q) with integer q>=2 and actual adjacency kernel A_{xy}=a0+1_{x=y or xy has sign e0}. Every probability reference has a0<=Y_e0<=1+a0. Old stationarity and comparison:
    c m_z=[c-xi(1+1/q)]lambda_z+xi(omega_z/q+beta_z),
    gamma lambda_z<=m_z<=L0 lambda_z.
Here gamma=1-xi(1+1/q)/c>0, L0 as actual R63–65 derivative bound, gamma<=1<=L0. Define
    Delta=L0/gamma-1<=1/2.
This holds in stated small parameter hierarchy with fixed a0,q and xi/c->0. For every x,y, ratio (lambda_y/m_y)/(lambda_x/m_x) differs from 1 by at most Delta. For any nonempty retained stock T, r=m(T), ell=lambda(T), |r/ell-1|<=Delta also.

Use R64 logcard actual proper comparison with original restricted reference: for real deletion F with T=V minus F, d_F=m(F), k_T=|T|, r=1-d_F>0, and Y_e0(lambda_T) its actual restricted original winning-sign radius, the exact Gibbs comparison factor (before replacing radius by star bound) is
    U_F^e0= exp(-eta/S) (f(k_T)/f(n))^(E/S)
                  ell^(c/S)(Y_e0(lambda_T)/Y)^(xi/S).
The proof of R64.H3 and its logcard modification bounds THIS expression by r+T_F/S with
    T_F=E d_F-(zeta-chi)|F|/n+(xi/q)E_star[(N_F-1)_+]
        <= S d_F.
This follows by the weighted star upper bound on the same original e0, not minimum-radius improvement after restriction; hence usable for our Taylor baseline. F empty can use U_F^e0=exp(-eta/S)<=1 (our final comparison will delete an actual mate and be proper), T_F=0. Thus
    S r log(U_F^e0/r)<= T_F.                             (163.1)
If F all labels, every selected tag is discarded and no score trial is needed.

For explicit Taylor constant put R0=(1+a0)/a0,
    C_H=(q+1)R0^q+((q+1)^2/q)R0^(2q),
    C_T=16 C_H/gamma^2.
On the probability simplex, |D^2 log Y_e0[alpha,beta]|<=C_H ||alpha||_1||beta||_1. Indeed the degree-(q+1) star polynomial M has first derivative norm <=(q+1)(1+a0)^q and second derivative norm <=q(q+1)(1+a0)^q in these directions; use M>=a0^q and differentiate (log M)/q. This applies up to zero reference coordinates by continuity and positive a0. Constants depend only on original radius parameters.

## 2. Exact directed pair merger and compensated score inequality

Let disjoint actual oriented pairs i=(s_i,t_i) of arbitrary literal sign e_i, with compatible old price w^i=v for edge, u for nonedge. Their desired directed splitter stock D_i^s consists of real exterior labels z compatible with s_i and incompatible with t_i for this sign. Let F be any actual deletion such that selected surviving pairs R remain with no such splitter in T=V minus F (e.g. union of their D_i^s, discarding pairs hit by F). Assume R nonempty, d_F<=gamma/2. Put r_i=m_si+m_ti and B=sum_{i in R}m_ti.

By R162, simultaneous transfer of compatible price w_ti to s_i, zero compatible price at t_i, preserves actual feasibility on T for both true signs separately. Proof uses append all absent mates to a real compatible packet, with their mutual signs following from actual directed dominance; no requirement that e_i=e0. Now DELETE all actual mates t_i, obtaining true proper induced graph T' with order k'=k_T-|R|. Shift each old prior and reference mate mass to its actual surviving source s_i, then normalize once by original totals r=m(T),ell=lambda(T). Denote new prior nu and reference lambda'. All other prior, reference and price coordinates unchanged before normalization, and transferred feasible prices restricted to T'. This is an allowed full proper-graph trial with real old vertex identities. In particular no virtual duplicated role is used.

Expand its score exactly from original Gibbs. With
    z_i=w^i_ti/w^i_si,   R_i=m_ti/m_si,   L_i=lambda_ti/lambda_si,
the unnormalized pair contribution beyond original Gibbs baseline is
    r_i [log(1+z_i)-S log(1+R_i)+c log(1+L_i)].
Indeed new source product is original product times (1+z_i), source prior/reference are r_i/r and ell_i/ell, and unchanged labels' Gibbs ratios are one before normalization. Direct substitution yields
    sum_R r_i [log(1+z_i)-S log(1+R_i)+c log(1+L_i)]
     <= S r log(U_F^e0/r)
            + r xi[log Y_e0(lambda')-log Y_e0(lambda_T)]
            - r E log(f(k_T)/f(k')).                    (163.2)
The original full score of this proper comparison is <=0. We used Y(T',lambda')<=Y_e0(lambda'), not an unproved assertion about winning sign. The displayed cardinal refund has the correct favorable sign by monotonic f. The true T' radius is the old kernel evaluated on lambda' with zero coordinates at deleted labels.

Taylor-expand radius difference around OLD lambda. Write lambda_T on original labels with zeros in F. Then ||lambda_T-lambda||_1=2lambda(F)<=2d_F/gamma, and direction lambda'-lambda_T shifts normalized mate mass, with l1 norm 2 sum_R lambda_ti/ell <=4B/gamma since ell>=1/2. The Hessian bound in section 1 and integral along segment give
    log Y_e0(lambda')-log Y_e0(lambda_T)
       <= D log Y_e0(lambda)[lambda'-lambda_T]
              + C_T B(d_F+B).
The gradient term is known EXACTLY by original stationary derivative:
    xi D log Y_e0(lambda)[lambda'-lambda_T]
       = (c/ell) sum_R (m_si L_i-m_ti).
The constant derivative term -(c-xi(1+1/q)) cancels because the shift has total zero. Inserting in (163.2), using (163.1) and r<=1, moving this linear term to the left:
    sum_R [r_i(log(1+z_i)-S log(1+R_i)+c log(1+L_i))
                            +(rc/ell)(m_ti-m_si L_i)]
       +r E log(f(k_T)/f(k'))
             <= T_F + C_T xi B(d_F+B).                   (163.3)

Crucial cancellation: write a_i=m_ti/r_i and L_i=R_i(1+delta_i), |delta_i|<=Delta. Then
    log((1+L_i)/(1+R_i))=log(1+a_i delta_i),
    m_ti-m_si L_i=-m_ti delta_i.
For |x|<=1/2, log(1+x)-x>=-2 x^2. Together with |r/ell-1|<=Delta we have
    r_i log((1+L_i)/(1+R_i))+(r/ell)(m_ti-m_si L_i)
      =r_i[log(1+a_i delta_i)-a_i delta_i]
                                 -(r/ell-1)m_ti delta_i
      >= -3 Delta^2 m_ti.
The first-order m/lambda mismatch cancels against the true old winning-radius derivative. No coarse loss c log(L0/gamma) per pair (which would cost order xi).

The exact measured inequality is therefore
    sum_R [r_i log(1+w^i_ti/w^i_si)
           - E r_i log(1+m_ti/m_si) - 3c Delta^2 m_ti]
       +r E log(f(k_T)/f(k_T-|R|))
           <= T_F+C_T xi B(d_F+B).                      (163.4)
All old prior and rank weights on one original graph. The error concerns the total actually shifted mate mass B, never the number of banks. The extra cardinal refund need not be dropped if useful. No monotone-radius assertion when e_i differs from e0; the actual smooth derivative estimate is valid for old e0 regardless of the transferred compatible e_i.

## 3. Hall consequence at a strictly smaller measured odds threshold

Fix g>0 and suppose every directed pair tag under consideration obeys the MEASURED pairwise condition
    r_i log(1+w^i_ti/w^i_si) >= E r_i log(1+m_ti/m_si)
                                      +(3c Delta^2+g)m_ti. (163.5)
This condition replaces R162's occupancy-odds test, not implied yet for all desired orientations. Define
    B0=min(gamma/2,1/2,g/(4 C_T xi))>0.
Assume each original mate atom <=B0/2 (e.g. n>=2C1/B0 in R65). With b_i=min(m_si,m_ti), for EVERY subset I of actual disjoint tags,
    sum_{i in I} b_i <= L m(union_{i in I} D_i^s),
    L=max(1/B0,1+2S/g,4S/(g B0)).                      (163.6)
Proof: take F equal to that true union, discard tags hit by F losing at most m(F) in b-mass by disjointness. If d_F>=B0 the total b<=1 gives the first term. Otherwise surviving pairs have exact directed dominance, d_F<gamma/2. If their total mate mass B<=B0, use (163.4),(163.5), drop favorable cardinal refund: g B<=T_F+C_T xi B(d_F+B)<=S d_F+(g/2)B. Thus B<=2S d_F/g, and restore discarded b. Empty survivors trivial. If B>B0, choose a real subfamily of the surviving pairs of total mate mass B' between B0/2 and B0: greedy addition until B0/2 reached, each atom <=B0/2. Keep the SAME real F, and transfer only this subfamily, whose directional dominance is unchanged. The previous inequality on this subfamily gives d_F>=g B0/(4S), so total b<=1 gives the third term. This is a true measured batch test with same real deletion; no counting a gain twice.

Weighted Hall exactly as R162 now gives a common actual directed splitter law with exact b_i tag mass and old tester column cap L m_z. Under f_i<=D m_si^(1-a) and <=D m_ti^(1-a) and original atom ratio, rescale rows to exact original f, tester cap L D(n/c1)^a m_z<= L D(C1/c1)^a m_z^(1-a). Both desired splitter signs literal. This is paid unary only.

For balanced original masses m_s=m_t, the new directional test simplifies to
    w_t/w_s >= exp(E log 2+(3c Delta^2+g)/2)-1.           (163.7)
Choosing g=E makes RHS O(E+c Delta^2) at small parameters, with c Delta^2=O_{a0,q}(xi^2/c). Both are o(S) in the usual diagonal E<<xi<<c, xi/c->0. For example E of order s^3, xi of order s^2, c~s gives threshold order s^3 instead of order s. Hall constant may be large but explicit parameter-only. Thus the original desired orientation can be far more price-imbalanced than allowed by R162. With unequal m ratios the exact condition (163.5) must be used; no unproved balance assumption or silent role swap. The condition on mate atom and the batch constant are explicit and cannot be dropped for a finite owner without proof. The result is independent of the absolute narrow-stock mass.

## 4. Audit and exact remaining gap

Analytic audit: directed dominance after actual deletion, simultaneous transfer is R162's genuine append-mate argument; removal of actual mates creates real smaller H-free graph, no graph edit or substituted labels; old Gibbs expansion same prior/reference normalization on T; old radius polynomial evaluated with zero coordinates exactly equals induced radius in chosen sign, so no orientation transfer assumption; original stationary gradient c m/lambda cancels linear term in the real shift; Hessian bound uniform on simplex at a0>0 including small references; mismatch residual sign uses log(1+x)-x>=-2x^2, ratio r/ell term paid once; extra cardinal term is favorable and never used with wrong sign; actual batch test uses same F, no sums over overlapping deletions. Hall supply is min of two genuine old atom masses (discarded hit can be charged once); actual arcs are specified directional splitters, not a posterior mixture passed as product. No Lean/new worker.

The result exploits full variable-reference comparisons beyond R162 and improves the extreme directional-odds barrier by a full power hierarchy in balanced masses. Yet (163.5) can still fail when w_t/w_s is extraordinarily small; no proof under full optimizer that it must hold for every required orientation. Even when it holds, the directed Hall only gives old unary tester congestion, not full mixed product cap. The exact first missing implication is still to turn the paid same-direction splitter incidence into the needed native return on the originally specified banks, or show strict full optimizer violation from its residual cap/eligibility obstruction. General EH and Narrow-role width remain OPEN.
