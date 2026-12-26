# R108 CP01 — polynomial lower bounds on BOTH clipped original packet debts

**PROVED in the stabilized hard R35 class. PARTIAL for cyclic consistency/general EH.** This materially strengthens the R107 CP03 zero/near-minimum theorem: the excess cannot be hidden on rare rows with enormous raw native degree. The proof uses genuine saturated old-price packets, actual positive clique extraction, and the original fixed-type copy hypothesis. No graph edits used as hereditary comparisons. Independent MAX audit PASS.

Inputs: Dot-2 R107 CP03 f9ded6df858114da5bbbb0636344425eac1e1ae5 and final e321ba44f522f9b7b9405ff3638baa38f9fa4903; original Astra R35 56fa40b5868f6d734115c2f08eca4e3cd4695d16 §§1,4, (20); Astra CP30 2365d0437a75d08844ce14ed6b9b60eea836b808 (full actual proof read); synchronized Dot-1 R124 2a4fe30098f3361df57af4101e8d5d647ca59c57, Dot-3 R248b 5bc109c76a49382be1976f219f126761549fa2eb, Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok R3 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. Statement; original labels and definitions

For the stable sign use old positive prices u, actual independent packets I of u-rank one with u_x Pr(x in I)=m_x (R35 fixed-prior optimum), and
```
d_x(J)= sum_{y in J: y=x or xy red} min(u_x,u_y)/u_x,
C_s= E_{x~m,J} min(1,d_x(J)-1),
H_xy= m_x m_y/max(u_x,u_y) on red/equal pairs, zero otherwise.
```
All d_x(J)>=1: the conflicting stock in J has u-rank >=u_x by replacing it with x; if any conflicting label has price >=u_x, its single term reaches one, otherwise the minimum sum is that entire conflicting rank. Equality labels included. Let C_c mirror this with v, original saturated clique packets and blue/equal pairs.

**Theorem.** There is a fixed exponent D, depending only on the fixed stabilized omission-copy parameters, such that eventually C_s>p^-D and C_c>p^-D, separately. In particular both raw min-debt gaps exceed p^-D. Unlike the raw gap, C_s,C_c are bounded by one and an arbitrarily enormous surplus on a vanishing fraction of actual (label,packet) records cannot establish this result.

## 2. Robust joint law after deleting overloaded rows

Take k independent true saturated stable packets I_i. For each bank tag physical copies of its labels, with equality across distinct tags counted as a conflict edge. Any stable tagged set projects injectively to a true stable set, so its original rank <=1. For 0<delta<1, delete a tagged label x in bank i if d_x(I_j)>1+delta to ANY other original packet j. Write Z for sum of the old weights removed over all k banks. Since old weighted inclusion is m, 
```
E Z <= k(k-1) C_s/delta.
```
Let r be the smallest surviving rank and decrease weights in the other banks (by arbitrary fractional soft scaling, never increasing their original weights) to common total r. Then r>=1-Z, actual stable rank <=1=r+D0, D0=1-r<=Z. Every pair minimum conflict cost B_ij<=1+delta<=r+(delta+D0), since each kept row's ORIGINAL full packet minimum cost was <=(1+delta)u_x. No normalized cap on the scaled rows is presumed.

Here is the extension of R107 CP03 to a rank slack D0. Pair Hall gives partial edge flow F of mass >=r-D0, row/column caps the scaled weights, hence total min-minus-F slack <=delta+2D0. One initial pruning with parameter tau=sqrt((delta+2D0)/r), remove edges F<(1-tau)min costing <=(delta+2D0)/tau per pair; in the surviving graph remove other incident edges whenever a label has one later neighbor in increasing (weight,tie) order, exactly as CP03. Each such row cost <=tau w_x/(1-tau). Total removed min cost Delta<=C k² sqrt((delta+2D0)r) for tau<=1/2. For larger tau or r<=1/2 the final bound is vacuous, use zero law. The resulting pair graphs are star forests, and one actual min-endpoint deletion per removed edge proves edited stable rank <=r+D0+Delta. This edited graph is used ONLY to find positive cliques and compare stable witness weights, NEVER a physical H-free comparison or a source of negative signs.

Use the CP03 root peeling proof with initial rank slack D0+Delta and pair debts <=r+delta+D0. Under a clique decrement a in each bank, residual total falls by a and each pair cost falls by at least a. Each row excess e_(x,j)=sum min - w_x is nonincreasing under the decrements, even when weights change order. Initial total e^+ per ordered pair <=delta+2D0+Delta by Hall deficit. At a root pivot, append its clique and restore the old stable-rank bound by charging its earlier neighbors only (its sum of row excesses). Each pivot fully consumed, so entire extra slack <=k(k-1)(delta+2D0+Delta). At all residual stages the rank slack is at most D*=D0+Delta+k(k-1)(delta+2D0+Delta). CP03 §3 applies verbatim with residual pair excess delta+D0: nonroots colorable by k-1 colors except bad or orphan rows paid by e^+,e^-; reject roots that hit a later neighbor in pivot bank, then each nonadjacent pair of chosen later neighbors lies in different actual edited star components, and a random one-side-per-component stable set accounts for their pivot-bank neighborhood overlap. Thus all excluded roots have total rank <=20k^5(delta+D0+D*), and actual positive k-clique peeling stops only when residual rank is at most C k^7 sqrt(delta+2D0), with C absolute (e.g. 10^4 suffices with the generous CP03 constants). Output a joint actual clique sublaw of mass at least 1-Z-C k^7 sqrt(delta+2Z), clipped at zero. Its conditional tag marginal <= original u, even if a physical label appears in several tags; no independence after this joint selection.

Average over packet tuples and symmetrize roles. Obtain an exchangeable physical k-clique sublaw with mass q and deficit
```
1-q <= E Z + C k^7 sqrt(delta+2 E Z).
```
The physical pair marginal Q<=H: conditional on the independent packet tuple a particular pair contribution is <=min(u_x,u_y) on actual conflict/equality pairs present in both packets, and independent initial packet inclusion gives exactly the capacity H upon averaging. Each singleton marginal Q_x<=m_x. An output may have equal physical labels across different tags; the positive clique in G consists of its distinct labels, and the following quadratic test is valid even with equalities.

## 3. Approximate positivity on an old price band, without assuming finite raw global debt

For any a>0, restrict the first label to u_x>=a. A row has d_x(J)<=1/u_x<=1/a. The exact averaged pair row identity is
```
H_x-Q_x = m_x(E_J d_x(J)-1)+(m_x-Q_x).
```
The first term integrated over this price region is <=delta+C_s/(a delta), since on the good event excess <=delta, and bad event has m-weighted probability <=C_s/delta. Consequently H-Q nonnegative with mass on this row region at most delta+C_s/(a delta)+1-q. For any real bounded f supported there, exchangeability and the nonnegative square of the sum of f over k coordinates imply
```
sum_xy H_xy f_x f_y >= -||f||inf² [1/(k-1)+delta+C_s/(a delta)+1-q].     (108.1)
```
No claim of small TOTAL H-Q outside high-price rows. This is the needed repair of using raw min-debt as the hypothesis.

## 4. A physical P3 rectangle contradicts approximate positivity

The actual R35 radius/greedy scan in (20) gives, for any actual stock T of fixed polynomial width, ordered area in either sign >= (m(T)/2)^(2+lambda)/(e p), up to a harmless weaker absolute factor. Reason: repeatedly delete a maximum required-sign row until half the stock is removed; on all remaining stocks of mass at least half the initial width, (3) and ultra-small atoms force the required open row mass >=c p^-1 m(T)^(1+lambda), then sum the deleted-row areas with old m weights. This works in the complement also, irrespective of which sign was sparse.

Set a=p^-4 and S={u<=a}. For x in S let B=u(J intersect S intersect N[x]) (closed conflict neighborhood). B<=1 and B<=a d_x(J), since both prices <=a. Averaging over J and x shows the closed ordinary conflict area of S is <=a(1+delta)m(S)+C_s/delta. Thus when C_s/delta is deeply polynomially small, S cannot have mass >=p^-1/4 by the actual area floor. Split remaining prices [a,1] into ratio-1.01 bands. Some band T has m(T)>=c/log p >=p^-1/10 late.

There is polynomial mass of centered induced red P3s within T. Indeed if its ordered triple area <p^-20, remove all centers whose opposite (blue) leaf area among their true red neighbors in T exceeds p^-8; lost original mass <=p^-12. Remaining T' has mass >=p^-1/10/2. By (3) some x in T' has red-neighbor stock V_x in T' of mass >=p^-2. By construction blue area in it <=p^-8; (20) in the blue sign gives >=c p^-1 (p^-2)^(2+lambda)>p^-6 late, contradiction. Both edge signs literal. Randomly color the stock by three roles; some coloring retains >=p^-21 ordered actual P3 area on disjoint banks, hence each bank width and conditional product count >=p^-21.

Astra CP30 §3 (2365d043...) now gives disjoint actual substocks X1,X2,X3, each mass b_i>=p^-B with a FIXED B, having all pairwise required signs uniformly to precision p^-1. Required signs are red 12, red 23, blue 13. This invokes the original stabilized preselection: F=H0-v has certified omission exponent AT THE CLASS SELECTION stage; CP30 §§1–3 prove the rectangle from the copy probability R35 §4 through independent complete induced lists, never assuming EH for H0. B depends on that finite input and the above count exponents, not on k,delta or the debt. Read actual proof at cited SHA. All prices in the same ratio-1.01 band [a0,1.01a0], a0>=a. Set f=1/b1 on X1, -sqrt(2)/b2 on X2, 1/b3 on X3, zero elsewhere. For late p, using even .01 error suffices:
```
sum H_xy f_x f_y <= [4 + .02 -4 sqrt(2)*.99/1.01]/a0 < -1/a0 <= -1,
||f||inf² <= 2 p^(2B).
```
Internal costs included at max 1/a0, including diagonal. Wrong red13 contributes <=.02/a0; red12 and red23 give the negative term. Thus no hidden negative sign inferred by deleting edges.

Take K0=ceil(2B)+4, k=ceil(p^K0), delta=p^(-100K0), assume C_s<=p^(-202K0-10). Then EZ<=2 k² C_s/delta<=delta eventually, so 1-q<=delta+Ck^7 sqrt(3delta) and each term in the bracket of (108.1) is o(p^-2B). Also C_s/delta deep enough for the above low-price exclusion. This contradicts the strict negative quadratic test. Therefore C_s>p^(-202K0-10). Apply the same proof with original v and saturated clique packets, red and blue exchanged, obtaining C_c>p^-D with common maximum fixed exponent. QED.

## 5. Scope and actual missing step

This rules out a low CLIPPED excess regime in either sign, even when huge unreconciled surplus lies on ultraancient rows. No minimum atom, no ordinary lower support bound on individual saturated packets, no raw-debt upper bound imposed. Actual high-clipped-excess rows remain: their excess is genuinely positive on polynomial measure of label/packet records. It does NOT imply a common stationary law conditional on a planted q,x, nor do the packet pair correlations give the desired arbitrary mixed chords. Need convert this broad measured old-price branching into same-history laws or charge it once against the full original R35 objective. High raw/clipped debt by itself is not a forbidden graph. Independent mathematical audit PASS, including generalized rank slack, row identity, parameter order, CP30 actual fixed-type dependence, and sign-mirror. General EH OPEN.