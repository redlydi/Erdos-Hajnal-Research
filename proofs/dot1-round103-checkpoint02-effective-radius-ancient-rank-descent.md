# DOT-1 R103 CP02 — effective-radius original rank descent and ancient seed veto

**PROVEN under explicit stabilized both-orientation unliftable-type hypothesis of Dot2 R87 CP14/16.** Strict Overlap OPEN. New original R35 theorem, not local reoptimizer. Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Dot3 57ccde6385bfeb4013decf89436d9f390737b0a6, Astra d4c0d12, Grok 02608ab. Rank, bypass and adversarial audit lanes independently checked.

## 1. Effective radius depends on original rank ratio, not simply owner radius

Write P=ln p, lambda=s/xi, K=exp(-xi-xi P). For genuine U of old mass w>0 put R(U)=alpha_u(U) omega_v(U)/w^s. R35 (3) implies R(U)>=K and for EVERY T subset U:
 y_T(mu_T)>=e^-1 [p R(U)^(1/xi)]^-1 (m(T)/m(U))^lambda.   (103.1)
Indeed alpha(T)omega(T)<=alpha(U)omega(U) and R35 (3)'s first lower bound. This uses original prices and no measure replacement.

Preselect fixed finite stabilized class and labelled types T_+,T_- (order<=k) such that their literal negative relaxed lifts are absent in the respective signs, and forbidding the type within that class has an EH exponent with fixed positive constants. These are precisely the explicit extra inputs CP16 requires, fixed before optimization; external finite lift theorem not re-proved. Weighted Rodl as CP16 on each actual stock U' yields U0 of mass>=d0 m(U'), one sign with relative closed row<=1/(8k), provided relative max atom is sufficiently small. Justification: prime forbidden extension, independent-clone blowup omits it, rational approximation, unweighted Rodl, Bernoulli selecting ACTUAL labels, concentration, Markov and degree trim. Same fixed d0. No clone is used in subsequent ranks.

## 2. Local copy replay

When effective Q>=Q0 bounds p R(U')^(1/xi) and relative atoms tiny, (103.1) shows each sign's conditional open maximum in each residual T with m(T)/m(U0)>=Q^-3a0 at least Q^-2: take fixed a0>max(6,6/delta_EH) and Q0 sufficiently large, lambda<1/(6a0), d0^lambda>=1/2. Then y_T>= (2e)^-1 Q^-3/2 >=Q^-2; largest atom is below the bound when max_{U'} m/m(U')<=c Q^-(5a0+5). Draw N=floor Q^a0 iid actual mu_U0 labels. Repetitions cost <=N² max atom/m(U0), tiny by same margin. Encode each actual stable sampled subset in either sign by greedily testing maximum open row vertex: when member, record its sample position and delete closed neighborhood; otherwise discard just tested vertex. Until residual relative width Q^-3a0, at most 3a0 Q² ln Q<Q³ recorded deletions. Remaining actual set determined by recorded labels, of relative width<=Q^-3a0. Union bound over <=(N+1)^(ceil Q³+1) lists and ceil Q⁴ further sample positions gives probability <=2(N+1)^(ceil Q³+1)(N Q^-3a0)^(ceil Q⁴)<1/100 for Q0 fixed large. Thus both homogeneous numbers <=2Q⁴ with probability>=.9. Omission of T_sigma would contradict its EH exponent since N^delta_EH times fixed constant>2Q⁴. Uniform labelled-copy probability>=.8 N^-k>=Q^-D0, D0=a0 k+2. Works even bounded Q>=Q0.

CP14 proof now on U0: conditioned on other anchors, replacement stock for missing anchor doesn't depend on that label; union bound ensures all actual replacement stocks have relative mass >=Q^-D0/(2k) on one true T_sigma tuple. Greedy disjoint B_i of mass >=c Q^-D0 m(U0), remove anchors and B_i and their anchor closed neighborhoods using relative row<=1/(8k). Remains >=m(U0)/2; every x must entirely miss one B_i in the chosen red sign (else literal lift, donor chords truly free). Assign x to a failed i, one actual E of mass>=m(U0)/(2k), sign-anticomplete to corresponding saved B. In original orientation E-B anticomplete or complete according to sign. Absorb constants: m(B)>=m(U') Q^-D, m(E)>=d1 m(U'), fixed D,D0,d1>0 (d1<1). All atom rounding paid by above huge margin.

## 3. Ancient seed exclusion; transient-block correction

Fix actual starting U with R0=R(U)>=K, d=ln(R0/K), Qbase=max(Q0,p R0^(1/xi))=max(Q0,exp(d/xi-1)). Let C=ln(1/d1), Qblock=Qbase exp(C/xi). Define
 L=floor(1/s), r=8s d1^-1 Qblock^(Ds), Bwidth=D ln Qblock+C/s.
Assume r<1. Descend from U in blocks of L actual CP14 failures. Endpoints of successful blocks have R<=R0, but **transient nested E stocks need not**: during a block m(U')>=d1^L m(start), and monotone old rank product gives R(U')<=R(start)d1^(-sL)<=R0 exp(C). Thus Qblock, NOT Qbase, suffices uniformly for every copy replay.

Saved B_j are disjoint, and among those of same chosen sign literally mutually anticomplete or complete, since subsequent stocks stay in true failed E. Each has m(B_j)/m(start)>=Qblock^-D d1^L. If all R(B_j)>=r R(start), then for same-sign at least L/2 cells the corresponding actual old stable or clique rank relative to start is >=r(Qblock^-D d1^L)^s>=r Qblock^-Ds d1. Their real homogeneous witnesses unite inside actual start; sum <=1. But L/2>=1/(4s), so displayed r forces sum>=2. Contradiction. Thus one actual saved B drops R by factor strictly less than r, and is next block's start. Total negative log width cost per block, including all transient stocks, <=Bwidth.

Let Nblocks=ceil((d+1)/ln(1/r)). If relative atomic age
 ln(m(U)/max_{i in U}m_i) >= Nblocks Bwidth + C_atom ln Qblock+A0      (103.2)
for sufficiently large fixed C_atom>5a0+5,A0, every intermediate stock has required relative atom cap for copy replay and rounding. After Nblocks, R<K, impossible by (103.1). Therefore **no actual U meeting (103.2) with r<1 exists**. This exact relative statement applies even arbitrarily ancient stocks, not limited by global p-powers; it is a quantitative rank/relative-age alternative.

Concrete useful global regime: assume R0<=1, m(U)>=p^(-(1-eps0)/s) fixed eps0>0, and Ds ln Qbase<=(1-eps)ln(1/s), fixed eps>0. Then r<=8d1^-1 s^eps exp(DC lambda)=O(s^eps), so r<1. Qbase<=p late, d<=xi(ln Qbase+1). Total width debit Nblocks Bwidth divided by P/s tends to zero: bound by
 [1+2(xi(ln Qbase+1)+1)/(eps ln1/s)] (Ds ln Qbase+C1)/P
for fixed C1, since C/xi<=C/s eventually. First term <=Ds+C1/P=o(1), other term O((xi ln Qbase+1)/P)=o(1). Also ln Qblock<=P+C/xi=o(P/s). Hard max atom M<=exp(-(1-o(1))P/s) provides fixed eps0 margin satisfying (103.2). Contradiction, including bounded Qbase. In particular with U=V this improves CP16 little-o window to a fixed strict constant window DsP<=(1-eps)ln(1/s).

For P above that threshold, every such actual stock with R(U)<=1 must satisfy
 R(U)>exp[-xi(P-(1-eps)ln(1/s)/(Ds))].
When threshold RHS<1, this also holds for R(U)>1. Real price floor strictly improved over K. No assertion that absent Strict Overlap supplies a seed. In particular singleton Euler R=K exp(eta+xi p theta_i) is nearfloor for typical atoms, but singleton relative age is zero, violates (103.2). Low native visibility source trims of stable rank O(t) do not imply this R threshold in deep sP>>ln(1/s) because dividing by m(U)^s may be expensive. Thus the remaining activation cannot be claimed from this result alone.

Audit: original finite input in BOTH orientations is crucial; Qblock transient correction independently verified; copy proof needs actual relative atom viability not fixed absolute p power; no rank reset, actual homogeneous unions, all width paid. Next: use failure-class source losses or actual q-root packet law to FORCE a nearfloor diffuse seed, or force simultaneous both-native visibility without the rank seed. PARTIAL.