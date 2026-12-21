# Round 36 — simultaneous active-measure rank certificates and strict-overlap synthesis

**PARTIAL.** Universal strict overlap is not closed. Work on the exact minimum-order entropy owner of Astra 56fa40b, not an edited graph. This file records the central new common-measure certificate; subsequent sections/companion notes distinguish the unresolved implication.

## 1. One explicit measure for every actual restriction (AM)

Use Astra Round 35 §1 notation, with original optimum eta>0, t=s+xi, sparse open degree cap 1/p, exact active row mixture theta, and pi_i=p m_i theta_i, sum pi_i=1. Put
    nu=(s mu+xi pi)/t .
This is one probability on the original labels. For a proper nonempty actual T, w=mu(T), let G_T be the FULL two-price gain at mu_T (not just rooted gain). Since p y_T(mu_T)<=1/w, taking both actual optimized prices in Round35 (2) gives
    G_T+eta <= t log(1/w)+xi(1-pi(T)/w).                 (AM1)
Exponentiate and use exp(z)>=1+z:
    exp(-(G_T+eta)/t) >= w exp[(xi/t)(pi(T)/w-1)]
                       >= (s/t)w+(xi/t)pi(T)=nu(T).   (AM2)
In particular
    alpha(T) omega(T) >= exp(eta) nu(T)^t
because G_T>=-log(alpha(T)omega(T)). This is a true simultaneous floor in a NEW explicitly identified probability; do not identify it with mu or use it for the original matched laws.

The same AM1 before exponentiating gives
    nu(T)<= w[1+log(1/w)-(G_T+eta)/t] <= w[1+log(1/w)]. (AM3)
The last bound holds also on V. If L_i=nu_i/m_i, for a>=1 the set T={L_i>=a} has w<=exp(1-a), and nu(T)<=a exp(1-a) (w(1+log(1/w)) is increasing on [0,1]). Thus nu places only O(delta log(1/delta)) mass on any real set of mu-mass delta. For fixed D, trimming L_i>2+D log p loses O((log p)p^-D); the surviving nu is at most O_D(log p) times mu. Also nu>=s/t mu. In the Round35 residual window (19), s log p is bounded below and xi log p~log log p, so s/t>=Omega(1/log log p).

This resolves the issue of active mass concentrated on a polynomially small excluded stock. It does NOT give the original matched stable or clique law at nu. For all actual proper T simultaneously the additive measure exp(eta/t)nu has mass >1 and is dominated on T by exp(-G_T/t).

## 2. Arbitrary randomized overlapping support comparison (RC)

Let T_j be actual proper supports, and c(j|i) a stochastic channel supported on i in T_j. Write w_j=sum m_i c(j|i), rho_j(i)=m_i c(j|i)/w_j; ignore zero w. Let G_j(rho_j) be the full actual weight gain on T_j at rho_j (the left maximum in Round35 (2)). The barycenter is exactly mu, so summing (2) cancels active row terms exactly:
    eta + sum w_j G_j(rho_j)
       <= s I_mu(i;j)+xi sum w_j log(p y_Tj(rho_j)).   (RC1)
For a family of fixed baselines with log-ratio gains l_j(rho_j) and one common price change, replace the left sum by sum w_j l_j+Gamma_st+Gamma_cl using Round35 (6). Proper support and the real barycenter are necessary; if any support is V, omit its share of eta.

For 0<=g_j<=-log(alpha(T_j)omega(T_j)), and probability lambda on the index set, put
    D_i=sum_{j:i in T_j}lambda_j exp(g_j/t);
    c(j|i)=1_{i in T_j}lambda_j exp(g_j/t)/D_i.
Assume D_i>0 for all labels. Extend y homogeneously to submeasures and set R_j=p y_Tj(1_Tj mu/D). Then direct substitution in RC1 (G_j>=g_j) gives
    eta+s E_mu log D +t KL(w||lambda) <= xi sum w_j log R_j. (RC2)
Indeed I=sum w_j(g_j/t+log(lambda_j/w_j))-E log D; log(p y_Tj(rho_j))=g_j/t+log(lambda_j/w_j)+log R_j. All terms g_j cancel. If D_i>=1 globally, R_j<=1 by the original sparse row and atom caps, giving a contradiction. This is a genuine weighted fractional cover test with actual row loads, not a deletion of edges. AM2 already implies the coarse weighted covering obstruction: every fractional cover sum_{j:i in T_j}c_j>=1 has sum c_j exp(-G_Tj/t)>=exp(eta/t). RC2 can be stronger when actual row loads are small even though some D_i<1.

For overlap gain, let P_j^r be the actual witness incidence hull for baseline sign weights a^r_{ji}, and B a physical subset. Define c_j(B)=max_{actual witness I in T_j}sum_{i in I cap B}a^r_{ji}. The common-price gain with barycenter rho_bar satisfies
    Gamma_r >= D_Ber(rho_bar(B)||sum w_j c_j(B))
when the first probability is larger than the second (otherwise bound zero).
Take the single price f=t0 1_B, t0>=0: H_j<=log(1+(exp(t0)-1)c_j(B)), because every witness has weight <=1. Jensen and optimizing t0 prove the claim. This tests one common real set of labels and does not add costs over repeated restrictions.

## 3. Cold-source simultaneous rank test (CS)

Take a finite collection of real source priors tau_j outside a genuine eligible apex scope X. They may overlap. Define
    d_j(x)=sum_{y in N(x)} tau_j(y)/max(u_y,u_x).
For a nonempty index subset I, let kappa_I be the greatest expected OLD stable weight of a real stable packet supported on the union of its sources whose weighted inclusion at y is <=R sum_{j in I}tau_j(y); R>0 fixed for the test. This finite LP uses one packet, not separate packets summed without conflict checks. Let E_I={x in X: d_j(x)<v_j for every j in I}, with R sum_{j in I}v_j<1. Then
    (1-R sum_I v_j) alpha(E_I) <= 1-kappa_I.          (CS1)
Indeed sample this one source packet and add one actual maximum old stable set of E_I. Delete the cheaper endpoint of every true cross edge. The expected bill at x in that maximum set is at most R u_x sum_I d_j(x). Distinct physical source labels charged at most once in the actual deletion; upper bound may overcount. Thus AM2 implies
    nu(E_I)<= exp(-eta/t)
               min(1,(1-kappa_I)/(1-R sum_I v_j))^(1/t). (CS2)
If E_I empty the inequality is automatic. The analogous clique test uses actual nonedges, v-weights in place of u-weights. For a single source, with exact weighted packet inclusion b tau and R=b, this implies the uniform common receiver law
    nu({x in X:d_j(x)<v}) <= exp(-eta/t)(1-b(1-v))^(1/t)
using the sharper deletion of the fixed E maximum endpoint (or direct interpolation CS1 with R adjusted). Specifically cheaper-endpoint charge <=b v alpha(E), giving alpha(E)<=(1-b)/(1-bv)<=1-b(1-v). There is no assumption of independence between receivers.

If m triples of sources are all failed (each x in X cold to at least one arm of each triple), every x in X belongs to at least binom(m,r) of the real E_I, |I|=r. Consequently the following is a necessary certificate:
    binom(m,r) nu(X) <= exp(-eta/t) sum_{|I|=r}
           min(1,(1-kappa_I)/(1-R sum_I v_j))^(1/t). (CS3)
More generally count actual cold multiplicities instead of binom(m,r). This converts multiple histories into one simultaneous old-rank payment without pretending that independent witnesses share a donor. If a family with large kappa_I for enough physical unions can be forced, CS3 gives a strict contradiction. No such family has yet been forced from arbitrary marked strict overlap.

## 4. Exact scope of the remaining obligation

Astra35 supplies joint common-apex laws in its income range, real two-source trims otherwise, and approximating trace rectangles only at a refined exponent. AM replaces the crude entropy sum by an explicit common measure, RC keeps the row toll, and CS permits collective actual packet payment. A single cold class may still have cost O(b_L) much smaller than t. A bound on the number of sources or the existence of separately available arms does not prove a large kappa_I. The original owner, source priors, and actual induced signs are unchanged throughout. No full proof is claimed.
