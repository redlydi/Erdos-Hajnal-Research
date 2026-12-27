# R112 CP01 — transposed anchored trace exclusion and complement activation at the original history

**PROVED, PARTIAL.** Original R35 LOG only. Parent c75a573300121d4d8685c4163584e799328a09e8. Synchronized Dot1 R129 a1d40c70ef6ba7cb8eca3c936e80d730a42c8407, Dot3 R277 3665130c111ae2cd63a4e998b8909043ef8cabbb, Astra 5fc24a5cfca968db4c0cf05554d88ad79b26578a, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Ancient and price lanes; proof checked below. R111 CP08 and Dot3 R277b actual proofs read.

## 1. Transposed bad-root invoice, both donor signs

Keep genuine disjoint Q,X, m(V\X)<=d0<=p^-c. For sigma in {red,blue}, say qx is bad if q∈Q,x∈X,qx red and NO literal 3+/1− cross square with qx in any of its three positive slots, donor chord sigma, receiver chord blue. Write Y_x=X\N[x], S(q,x)=N(q)∩Y_x and b=d0+2/p+M. For such an anchor and EVERY q'∈Q with qq' of sign sigma:
* if q'x red, N(q')∩Y_x=S(q,x), since any symmetric-difference label gives the square;
* if q'x blue, q' is anticomplete to S(q,x), since any common red receiver gives the square with qx in the other positive slot.

For each real y∈X let
  A_y={q∈Q: exists x∈X with qx bad, y∈S(q,x)}.
This quantifies over **all** bad x, not one selected coupling. Put a_*=(b/K)^(1/s). Then
  m(A_y) <= [ep max(M,a_*)]^(1/(1+lambda)) = p^-omega(1)
uniformly y. Indeed take any q0∈A_y and its witnessing x. Every r∈A_y with q0r of sign sigma sees y. The above alternatives force rx red and N(r)∩Y_x=S(q0,x). The actual whole clone stock C={r∈Q:N(r)∩Y_x=S(q0,x)} has old stable rank <=b: any actual stable C-packet can join the original saturated stable witness restricted to Y_x\S(q0,x), expected retained rank >=1-b. Thus m(C)<=a_* by R35 (3), regardless of sigma, and the maximum sigma open row in A_y is <=a_* in original mass. Apply R35 radius floor (3) on the true proper support A_y (empty trivial); y_A <= max(M,a_*)/m(A_y). This proves the claimed bound with constant e and no age restriction. For sigma blue one also directly gets alpha_u(A_y)<=b by taking an arbitrary stable S⊂A_y, choosing q0∈S, and joining S to the same actual restriction of the old witness.

Consequently any real law on (h,q,x,y) carried by these bad roots and actual qy+,xy−, distinct labels, and with aggregate ordinary q,y projection <=L m_q m_y for fixed polynomial L, has total mass <=L sup_y m(A_y)=p^-omega(1), even if qx is arbitrarily concentrated at ultraancient old u-prices. It also holds conditional on an actual external history h with its own fixed Q_h,X_h and uniform constants, if the q,y ordinary product bound is paid against that history reference; arbitrary unconditional unary marginals do not suffice. This is a transposed exclusion: R111 CP08 bounded bad q at fixed old x, whereas the new stock is uniform across every possible bad x after fixing the *new* y.

If all actual positive qx are bad, ordinary red area A=Σ_{q∈Q,x∈X}m_qm_x1_{qx+} must be p^-omega(1). Otherwise along a fixed-power subsequence, q with d(q)=m(N(q)∩X)>=A/2 have total mass >=A/2. Each such B=N(q)∩X has polynomial mass. By (3) and ultra-tiny M it has some blue open row of original width >=d(q)^(1+lambda)/(ep); every y in that row has witnessed bad x and belongs to A_y. Thus Σ_y m_y m(A_y)>=(A/2)^(2+lambda)/(ep), contradiction. This does NOT bound native area without the additional original ordinary product cap.

## 2. Source-side exact anticomplete replay

For a bad qx, put U=Q∩N_sigma(q), U_+=U∩N(x), U_-=U\N(x). From §1 every label of U_+ has the same Y_x-trace, so m(U_+)<=a_*; every label of U_- misses x AND every actual y∈S(q,x). Hence for **one** original bad (q,x) the same physical U_- is anticomplete to the entire old blue-side positive-return stock. This holds regardless of how many such return roles are subsequently selected and does not infer a joint law from marginals.

If input q has ordinary marginal <=L m_q, then for any fixed desired loss p^-D choose fixed E large enough, e.g. E>2(D+log_p L+3) for eventual lambda<1. The actual stock T={q∈Q:m(Q∩N_sigma(q))<p^-E} has y_T<=max(M,p^-E)/m(T), hence m(T)<= (ep max(M,p^-E))^(1/(1+lambda)) by (3), and its input mass is <=p^-D eventually. Thus outside that loss U_- has width >=p^-E-a_* >=p^-E/2. Drawing from its actual conditional normalized ordinary prior costs <=2p^E m per new label. Fixed omission-certified internal motifs may be selected there using the existing certified copy-floor, with the original root q,x and all S(q,x) negative guards retained. This yields genuine arbitrarily many bounded-arity **negative** incidences, not the missing positive incidence.

## 3. Exact interface and next step

R277b can activate a new ordinary q-positive label via a two-hop actual replay. The transposed invoice excludes activation at a blue-side y relative to an old bad x if the q,y product is ordinary paid, but not activation at red-side y. Its other alternative uses a new free donor from X, not prescribed Q. CP04 same stable packet return preserves all q'-guards for q' sigma-related to q by §1, but its q,y product can be native, not ordinary. Hence neither forces a 3+/1− on the original root at ancient prices. Next: use this synchronized clone/anticomplete structure with a single actual old-clique or old-stable price replay; do not charge separately selected source kernels. No proof of universal cyclic law or EH.
