# R82 CP05 — stochastic overlapping approximate-module atlas, exact score invoice

PARTIAL but removes disjoint tag requirement in measured approximate-module comparison. Same original R35 LOG, CP17/19 and R82 CP04; auxiliary copies NEVER used as an H-free optimizer. Original comparisons only on the ACTUAL representative stock. Dot1 R96 416cfec72b6ec89585c651853b4b83f4ab126d9b; Dot3 R194 LOGCARD not imported; Astra CP13 d4c0d12d4309d9b8499805876e1e39f4c3bd9d59.

Let rho_(x,i)=q_i nu_i(x) be measured tag law with sum_i rho_(x,i)=m_x (complete sublaw using residual tags if needed). p_i(x)=rho_(x,i)/m_x, omit zero occurrences. Let D_G(m) be negative optimal sum log feasible stable/clique prices. Construct auxiliary occurrence graph: each x becomes its actual tag occurrences, cross-x bits unchanged, and each set of copies of a single x is independently chosen to be either independent twins or clique twins. Independent twins have old copied prices u'_(x,i)=p_i(x)u_x, v'_(x,i)=v_x; clique twins reverse split. These are feasible and optimal for the occurrence prior: original stable/clique Nash packets either take ALL corresponding copies or choose one with law p_i(x), according to twin type. Exact inclusion rho/w' follows. Thus
D_occ(rho)=D_G(m)+H(I|X).
This is an algebraic identity from old actual prices, not an application of original optimizer hypotheses on enlarged occurrence graph. Each tag cell contains one occurrence per x and induces the actual A_i graph.

Choose literal representative z_i in each A_i; auxiliary quotient on tags has actual z_i z_j sign when z_i !=z_j, and same-representative tags may be chosen either independent or clique twins (consistent within each equality class). Merge repeat representatives to actual induced stock T=G[{z_i}], prior bar q_z=sum_{i:z_i=z}q_i, Z=z_I. Exact twin identity yields D_Q(q)=D_T(bar q)+H(I|Z). Feasible baseline quotient prices tilde w_i are old u_z,v_z split by q_i/bar q_z in the appropriate sign for its twin type. All actual representative comparisons use T only.

## Actual conflict payment

For each sign separately and 0<gamma<1/2, choose local and quotient optimal feasible prices in floor class w>=gamma old baseline (convex mixture of original feasible baseline and any feasible price). Write a_(x,i) local and b_i quotient. There are genuine SUBprobability witness packet laws of inclusion (1-gamma)nu_i(x)/a_(x,i) and (1-gamma)q_i/b_i. Proof: parameterize prices w=gamma old+(1-gamma) fresh feasible, optimize log; gradient relative fresh is (1-gamma)prior/w, cone of active witness normals. Coefficients sum dot gradient fresh price<=1; fill missing mass with empty witness.

Sample quotient witness, then independent true local packets in chosen cells. Ideal occurrence inclusion is (1-gamma)^2 rho_(x,i)/(a_(x,i)b_i). For every actual wrong cross conflict (including equal physical x copies whose chosen occurrence twin bit conflicts with their quotient bit), delete cheaper OLD COPIED price endpoint, once per vertex overall. Final occurrence witness is genuinely homogeneous in occurrence graph. Let
Delta_ij^c=sum_{wrong (x,i),(y,j)} rho_(x,i)rho_(y,j)/max(w'_(x,i),w'_(y,j)).
Expected old copied price deletion <=
E_c=gamma^-2 sum_{i<j} [Delta_ij^c/(q_i q_j)] min{1,q_i/(gamma tilde w_i),q_j/(gamma tilde w_j)}.
Indeed probability both quotient cells chosen <=min(1,inclusion_i,inclusion_j); their local draws independent conditional on selection and local inclusion <=nu/(gamma w'). Multiply by cheaper old copied price. No repeated physical conflict cost silently excluded.

Mix resulting witness law with gamma original copied Nash law. Actual inclusion h>=gamma rho/w'. Compared to ideal mixed law, expected log-inclusion cost in rho is <=E_c/gamma via log ratio <=loss/(gamma rho/w'), and mixture/ideal factors cost <=-3log(1-gamma). For ANY actual homogeneous-packet law inclusion h and feasible prices a, Jensen gives D_occ>=E_rho log(h/rho), since sum a h<=1; exact at optimal Nash. Therefore summing signs,
D_Q(q)+sum_i q_i D(A_i,nu_i) <= D_G(m)+H(I|X)+err,
err= -6log(1-gamma)+(E_stable+E_clique)/gamma.
The local and quotient floor optima have D no smaller than unconstrained optima, so this direction is valid.

## Original score (literal representatives only)

H(q)+sum_i q_i H(nu_i)=H(m)+H(I|X), and H(q)=H(bar q)+H(I|Z). Original positive L on G is eta, original comparison on actual T is <=eta (<=0 if proper). Rearranging yields
sum_i q_i[D(A_i,nu_i)-sH(nu_i)]
 <= (1-s)[H(I|X)-H(I|Z)] + xi log(p y_T(bar q)) +err - eta*1[T proper].
This pays repeated tag redundancy exactly by H(I|Z), and the overlap copied-source entropy charge once by H(I|X). True rank-price and actual radius costs explicitly retained. Both independent and clique twin choices let split posteriority only in a rank where measured wrong conflict is cheap, preserving original unsplit tariff in the other rank; equality-copy errors must still be paid.

## Boundary

A tiny ordinary product error need not control Delta_ij^c: copied prices can be multiplied by tiny p_i(x), and quotient selection factors depend on actual tag masses/ages. Repeated representative mass can make y_T large. CP17 exact modules avoid such charges; CP05 is a measured approximate-overlap extension, not proof that arbitrary failed cyclic systems have a profitable atlas. No use of H-freeness of an auxiliary occurrence graph, no invented physical sign or transferred optimizer.
