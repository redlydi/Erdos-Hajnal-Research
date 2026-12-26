# R104 CP05 — balanced age-power splitter forced by original entropy repair

**PARTIAL.** Descent lane with coordinator proof checking. Independent audit requested. In hard R35 with s log p>=1, a true comparable-age stock of adequate atom-power width cannot be an approximate module even at its true ancient scale. This strengthens the exact/nonconstant splitter of R101 CP02 and R104 CP04. It does NOT supply simultaneous splitters for different pinned stocks.

## 1. Statement

Use original R35 m,u,v,p,s,xi,t,eta, K=e^-xi p^-xi, alpha=omega=1; s,xi,s/xi→0, M<=p^{-(1-o(1))/s}. In this statement assume s log p>=1 (so xi>=1/log p late). Fix J>=1, B0>0. Let a be any physical age scale with a<=M, actual nonempty B⊂V with
 a^J<=m_x<=a (x∈B), b=m(B)>=a^(B0 s), b<=1/(4p).
There exists a fixed C=C(J,B0) such that the actual exterior labels y for which BOTH
 m(N(y)∩B)>=a^(Cs) b,   m(B\N(y))>=a^(Cs) b
have ordinary original mass >a^(Cs), eventually uniformly in absolute age a. Thus at least polynomial-in-atom-power relative mass on both sign cells, not merely a nonconstant trace. Guards already constant on B are automatically outside this balanced index set. No prescribed external bank, no common splitter for many stocks.

## 2. A fixed-prior entropy repair inequality (one old rank at a time)

Suppose T⊂V deleted, U=V\T, d=m(T)<1/2, z=1−d, ρ=m_U. Keep B⊂U, b'=b/z. Choose actual representative r∈B. Define G' on same U by retaining all internal B and exterior-exterior bits, and replacing B-exterior cross bits by the respective actual r-exterior bit. It is an auxiliary graph for entropy accounting ONLY, not asserted induced or H-free. Its quotient Q by the genuine module B is the actual induced representative graph G[{r}∪(U\B)].

For one sign w=u or v, D_w(U) denotes optimized negative log-price cost at prior ρ on actual U; let hat w be its feasible optimizer. Factorized optimized price tilde w on G' at ρ is w_Q(B) w_B(x) on x∈B, quotient w_Q(y) on exterior singleton y, using exact Shannon factorization for substitution (R23). In particular all these prices feasible in their actual respective graphs. Matched packet J' on G' is obtained by sampling a quotient saturated packet, then if it includes B sampling independent local saturated B packet. X∣J' has law tilde w supported on J'; unconditional X∼ρ, H(X∣J')=D'_w. For x∈B,y outside, actual joint inclusion satisfies
 Pr(x,y∈J') <= ρ_x ρ_y/(b' tilde w_x tilde w_y)
since quotient co-inclusion <=Pr(y∈Qpacket), and w_Q(B)<=1.

Trim inside B the bad local price rows w_B(x)<ω0 w_x/α_w(B), where 0<ω0<1. Fixed-prior local KKT against old normalized feasible w/α_w(B) gives conditional bad mass <=ω0, so ρ-mass <=ω0 b'. On good x, tilde w_x>=b' ω0 w_x, since w_Q(B)>=b' and alpha_w(B)<=1. In J', delete all bad inside labels, then always a cheaper TILDE-price endpoint for every cross conflict under ORIGINAL U witness sign. Surviving sets are true original compatible witnesses. Let e=Pr(X deleted). The pair cap and conditional X law give expected conflict bill <=ρ_xρ_y/[b' max(tilde w_x,tilde w_y)]. Using the good INSIDE price yields the directed bound
 e <= ω0 b' + (1/(ω0 b'^2)) sum_{x∈B,y∈U\B,wrong cross bit} ρ_xρ_y/w_x.
Note denominator w_x, not max(w_x,w_y); no exterior bad-price trim needed. Overcount conflicts safely; if x was already bad omit that pair from actual deletion. 

Entropy repair: on nondeleted X output surviving original witness, on deleted X output a new TRUE original U matched packet conditional on X (from hat w). Write q_x=Pr(X=x and deleted)<=ρ_x, sum q=e. Conditioning original matched law on q/e using its true conditional packet channel gives
 e H_{q/e}(X∣packet) >= sum_x q_x log(1/hat w_x) − e D(q/e||ρ)
 >= sum_x q_x log(1/hat w_x) − e log(1/e).
This is exact relative entropy chain: X-prior modification costs D(q/e||ρ), and conditional KL is no larger. In contrast in original J' conditional deleted entropy times e is <=sum q log(1/tilde w), by feasible tilde weights (log-sum on the conditional support). On retained X, passing from J' to its surviving witness is a function given deletion event, so cannot reduce conditional entropy. Paying binary event entropy gives
 D'_w−D_w(U) <= h_bin(e)+ e log(1/e)+sum_x q_x log(hat w_x/tilde w_x).
This comparison uses maximal conditional entropy over actual compatible witnesses (matched weight dual), not a false assertion that G' itself is H-free.

Let G_w=E_ρ log(hat w/w)>=0. KKT against the old feasible w yields E_ρ(w/hat w)<=1. Thus E_ρ φ(w/hat w)<=G_w, φ(t)=t−1−ln t>=0, and sum q ln(hat w/w)<=G_w+e. For the other ratio, old restricted representative prices are feasible in actual Q, so E_{ρ on outside}(w/tilde w)<=1 by quotient KKT. Jensen gives outside contribution sum q ln(w/tilde w)<=e_out ln(1/e_out). On B, local KKT against w/α_w(B), w_Q(B)>=b', and α<=1 imply E_{ρ_B} w/w_B<=1. Jensen then gives inside contribution <=e_B ln(1/b')+e_B ln(b'/e_B)=e_B ln(1/e_B). Summing inside/outside gives <=e ln(2/e). All zero masses interpreted continuously. Hence
 D'_w <= D_w(U)+G_w+O(e ln(2/e)) = −E_ρ ln w + O(e ln(2/e)).
Absolute log ages cancel. This is a fixed-prior comparison to OLD actual prices, even after common outside deletion; no optimizer transfer.

## 3. Force an actual balanced exterior set

Assume balanced splitter mass <=a^(Cs) for some sufficiently large fixed C. Put ε=a^(Cs), D0 all exterior labels with minority B-bit mass >=ε b, so m(D0)<=ε. For y outside B∪D0, choose its majority bit (minority <=ε b, equality harmless); choose representative r by m_B. Expected exterior mass where r has minority bit <=ε. Fix one actual r with this bound, delete T=D0 union those exterior labels, d<=2ε. No deletion touches B. On remaining U all changed cross bits of G' have ordinary m-product total <=ε b. Indeed at each retained exterior label, r has majority bit and at most ε b old labels in B differ. Quotient Q is physically induced on r and all other exterior U labels.

For either old sign w, singleton R35 floor implies w_x>=K m_x^s>=K a^(Js) on B. Thus directed mismatch sum in §2 <=K^-1 a^(-Js) ε b/z². Choose ω0=a^(E s) for fixed E>=4; get for each sign e<=ω0 b'+K^-1 a^((C−J−E)s)/b. Take C>=J+E+2B0+12, enlarged by a fixed amount if desired. Since b>=a^(B0 s), a^s<=p^(-1+o), K^-1=p^o, and xi>=1/log p, it follows uniformly that both e ln(2/e)=o(ξ b). For completeness each bound is b times an extra fixed positive power of a^s; the log factor is O(1+s ln(1/a)) (upper estimates can use monotonicity of e ln(2/e) for sufficiently small e), which is overwhelmed by that power. Also (s+ξp)d=o(ξ b). No fixed lower bound on η.

Under pushed ρ on Q, all old rows outside B increase by at most ε b/z when replaced by representative, its own exterior row was already original; max pushed atom <=1/(pz) (b<=1/(4p), other atoms tiny). Thus radius <=(1/p+ε b)/z, excess score penalty <=ξ p ε b after multiplying by z. R101 CP02 uniform actual local entropy invoice (101.2) on B gives D_B(m_B)−sH(m_B)>=c0 ξ(1−max m_x/b), with max m_x/b<=a^(1−B0 s)=o(1). Since G' is exact module substitution, entropy chain relative to TRUE quotient Q gives an improvement of b times this invoice over the G' score. Apply fixed-prior repair §2 for both ranks, then original Euler score on U as in R101 (deletion penalty (s+ξp)d). We conclude
 z [L(Q,pushed; optimal true quotient prices)−η]
 >= c0 ξ b(1−max m_x/b) −(s+ξp)d −ξ p ε b − z·O(sum_{signs} e ln(2/e))
 >0 eventually.
Actual Q proper since B has at least two labels (indeed b>>a), so original proper support comparison gives score<=0, contradiction. No assertion that edited G' is proper H-free: only Q, which is an actual induced representative graph, is tested. This proves §1 under its stated hard regime. QED.

## 4. Boundary

The balanced splitter can be returned with conditional law <=a^(-Cs)m_y by ordinary normalization, but its source may be much older than y. A retained source age can pay that inverse factor; omitting source histories needs further true marginal arguments. The proof does not give a pooled balanced splitter flow for overlapping arbitrary histories, which would require simultaneous approximate-module edits rather than exact modules from CP04. Most importantly it only forces one true broad split, not every prescribed sign on multiple original cells. A missing H profile can leave many other balanced splits. Full Cyclic Consistency/EH remain OPEN.
