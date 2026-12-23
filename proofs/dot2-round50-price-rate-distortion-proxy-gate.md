# Round 50 — Price-sensitive conditional rate–distortion and the common proxy decoder gate

**PROVEN.** Synthesis and independent derivations from R97, R49 common physical proxy dual, and true old price constraints. Removes arbitrary grade normalization from the binary decoder criterion; gives an explicit common-orientation proxy information test on the original named banks. No proof that arbitrary fixed H provides the requisite decoder.

## 1. Signed old-price row-word inequality (no minimum atom or homogeneous count)

Let U be any true physical induced stock, σ any probability on it. Old feasible stable/clique weights u,v, open adjacency G(x,x)=0, predicted binary word c defined on U, not necessarily a true row. Write d(x,c)=Σ_{z∈U}σ_z 1[G(x,z)≠c(z)], w_c(x)=u_x if c(x)=0, v_x if c(x)=1. Partition U by c(x)=e. On each part run independent exponential clocks of rates σ_x, retain a physical label only if its clock is minimum in the literal wrong-sign CLOSED neighborhood in that part. Retained set truly homogeneous in its corresponding sign (stable for 0, clique for 1). Its expected old w_e-weight≤1, and its individual inclusion equals σ_x/(actual wrong closed mass). That denominator≤d(x,c)+σ_x. Thus for each e separately
    Σ_{c(x)=e} σ_x w_c(x)/(d(x,c)+σ_x) ≤ 1.              (50.W)
No row-rate, grade, or uniform atom assumption; equality paid even for predicted 0. 

For any stochastic actual code X→C for X~σ, word c_C predicts its row. Under the independent comparison σ×law(C), the expected ratio w_C(X)/(d(X,c_C)+σ_X)≤2. Variational KL gives
    I(X;C)+log2 ≥ E log[w_C(X)/(d(X,c_C)+σ_X)]
                ≥ −log E[(d+σ_X)/w_C(X)].
Also E[log(w_C/(d+σ_X))]_+≤I+log3, since under independent comparison max(1,ratio) has mean≤3. Sharper sign-cost: use per-code q_e=Pr(c_C(X)=e|C). Multiply (50.W) on each part by q_e. KL now gives
    I(X;C)+H(c_C(X)|C) ≥ E log[w_C(X)/(d+σ_X)]
                        ≥ E log w_C(X)−log(err+Σσ_x²).
Can replace w_e by separately feasible true trial prices on each actual part; no transfer between different induced supports. If a grade floor w≥K e^-1 a^s applies, err+collision≥(K e^-1 a^s/2)exp(−I), improving R97 radius/Markov version. Stronger actual rate-distortion tradeoff; not an entropy upper bound.

For an arbitrary tester law ν_C on actual U depending on the actual code and differing from the source σ, same clock proof on ν_C gives E_ind[(ν_C(X)/σ_X) w_C(X)/(d_{ν_C}(X,c_C)+ν_C(X))]≤2. Hence expected positive log under true joint ≤I+log3. Zero density coordinates treated with ratio zero. If supplied tester kernel k(z|x,c) dependent, actual missing error-set measure E^- =Σ_{wrong z}[ν_c(z)−D k(z|x,c)]_+ for D≥1 gives d_ν≤D d_k+E^-; same invoice with denominator D d_k+E^-+ν_c(x). No independent tester inferred. If all real disagreements omitted, E^- remains unpaid.

## 2. Unconditional pooled binary decoder-to-PROXY and native

Fix original true banks X,Y, priors σ,τ. Required sign e. For each actual y let B_y=X\N_e(y), M_y=σ(B_y). Trial/test prior on ineligible B_y is the SAME actual σ_y=σ|B_y/M_y (omit M_y=0). Let any actual history-specific code C_y of X_trial~σ_y predict its row on B_y. Define
    E_y=Σ_{x,z∈B_y} σ_xσ_z E_C[1(actual bit differs from predicted c_C(z))/w_C(x)],
    A_y=Σ_{x∈B_y} σ_x² E_C[1/w_C(x)].
R50.W gives EXACTLY M_y²≤2 exp(I_y)(E_y+A_y), with I_y actual conditional input-code information. Thus true raw direct sign mass c≥1−sqrt(2 Σ_y τ_y exp(I_y)(E_y+A_y)). Both R49 coupled packet proxy β and unit native n are ≥c: use singleton homogeneous packet mixes with incidence σ,τ in both shores and real product σ_xτ_y on legal arcs (old w≤1). Hence explicit polynomial surplus pays direct original requested pair without new bank or conditional normalization. If σ atom-paid A_y≤p^A K^-1 M_owner^(1-(d+1)s), negligible uniformly.

Stronger pooled bound avoiding exponential cost for rare histories: M=Σ τ_y M_y=1−c, D=Σ τ_y(E_y+A_y), I_bad=Στ_y M_y I_y/M. Then
    M² ≤ 2 exp(I_bad) D.                               (50.P)
Indeed on B_y mass positive log M_y≤I_y+log2+log((E_y+A_y)/M_y). Average with weights τ_y M_y/M; E log M_y≥log M by convexity t log t, and E log((E_y+A_y)/M_y)≤log(D/M). If codes exist on all records, I_bad≤I(X;C|Y)/M by chain rule for actual bad-label event. This uses actual conditional trial law, not mutual information of original legal Q alone. A low rate O(log p) and sufficiently small rank-scaled double-wrong distortion directly forces legal raw mass. More generally begin with ONE actual pre-legality JOINT proxy-feasible reference R on all original pair labels, whose legal restriction satisfies existing half-caps, and disintegrate its genuine R_X|y for both bad trial/test labels. Averaging over true R_Y gives same normalized conclusion for its actual legal fraction; scale by its original mass. Does not declare a separately supplied path proposal proxy-feasible.

For arbitrary h, R97 actual finest-role grade re-entry applies with the new criterion on each true ineligible cofiber. On R97's retained ρ≤2C p^A m^(1-Es), σ_x/w_C(x) negligible, all signs unchanged. A measured O(log p) rate with error of order p^-F w_C(x) on most actual independent candidate trials rules out that ineligible branch, giving real warm replay and every fixed old atom projection as in R97; relative native additionally requires the corresponding actual conditional link price (binary case above is direct). This avoids R97's extra T_a^-F grade normalization for the condition itself. Coldness supplies a precise necessary old-price distortion debt, not a cheap encoder.

## 3. Direct common oriented proxy certificate through a decoder

Take R49's actual coupled LP optimum β. Use one actual trimmed orientation dual after unary marks, with oriented degrees K_x=τ(N^{Xpaid}(x)) and K_y analog, ALL physical legal arcs on that fixed cut. Every anti-e homogeneous set on X∪Y has ΣK≤4β by single shared dual support budget (sum of X/Y support maxima, no separate normalization needed). For fixed actual trial prior ρ on a billed shore and word c, let E={x: predicted self bit is anti-e} and h_x=d_ρ(x,c)+ρ_x. Clocks choose an actual anti-e homogeneous set in E so
    Σ_{E} ρ_x K_x/h_x ≤4β.
Thus for a stochastic code X→C with mutual info I and actual success q=Pr[c_C(x)=anti-e and h_x≤L K_x], under the independent comparison its event probability≤4βL. Binary log-sum gives
    β ≥ (4L)^−1 exp[−(I+log2)/q]                       (50.O)
for q>0. If the upper probability cap exceeds one the resulting lower bound remains trivial but valid. To remove the self-bit condition, take ANY feasible opposite price b on the true trial stock. On anti-e self-color multiply by b≤1; on e self-color clocks select actual e-homogeneous, b-budget≤1 and K_x≤4β by singleton dual. Hence Σ ρ K_x b_x/h_x≤8β and
    β ≥ (8L)^−1 exp[−(I+log2)/q],
    q=Pr[h_x≤L K_x b_x].
Both are exact common-dual invoices with no min atom. The first is especially useful when b tiny. If original true weak law survives unary deletion, one paying orientation retains g≥(1−4β)/2. Choose ρ the actual normalized law of that paid endpoint under this oriented sublaw. Because true opposite unary dominated by its original prior, K_x≥gρ_x (sum actual true oriented pair masses), so the equality penalty in first test already paid by L≥1/g. O(log p) rate, q≥constant, L polynomial force β and hence original native polynomial by R49. If candidate cofiber/histories vary, apply each condition using its actual rates and marks from ONE dual; pool by log-sum only for genuinely shared budgets. This does not claim existence of a decoder on arbitrary fixed-H paid stock. Sparse matching may require nearly complete row ID. 

## 4. Alternative weighted and actual-radius row-ball bounds (audits)

For a true simple desired sign e graph, feasible w_e on its actual cliques, and probability p, weighted Turán strengthens to
    1−p^T A_e p≥(Σ p_i sqrt(w_e(i)))².
Minimize the difference on simplex; if two support vertices not joined, at fixed sum moving their weights makes p^TAp affine and negative square concave, so some endpoint no greater. End on actual clique and Cauchy with Σ w≤1. On a σ-row ball S_e with c(x)=e, q=σ(S_e), b=max σ, gives (Σ_{S_e} σ_x sqrt(w_e))²≤q(r+b), equality already counted when e=1. Hence mass tail on S_e where w_e≥t bounded by (r+b)/t. For p_*=min(u,v), integrating E over both balls gives Σ_ball σ p_*^(1+δ)≤2(1+δ)(r+b)/δ. Weighted log-sum of actual stochastic code event gives I+log2≥q log(1/B)+(1+δ)E[1_event log p_*] with B that upper bound; replaces worst-grade price by actual mean rent, still only necessary.

If actual σ≤D_a μ, R35 proper comparison on S_e also gives r_σ(S_e)≤(r+b)/q and ≥(ep)^-1(q/D_a)^λ, hence ordinary mass of the full row ball≤2[ep D_a^λ(r+b)]^(1/(1+λ)), take minimum with R97. At ultra-fine log T_a≫log p, this gives information radius exponent close to F rather than F−4 in R97. Again does not invent a cheap decoder.

Fixed H gives genuine joint row-complexity restrictions, but §2–3 still need forced compatible codes or different strict score gain; universal arbitrary-bank capacity OPEN.
