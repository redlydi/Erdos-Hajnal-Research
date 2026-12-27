# R114 CP09 — original uniform activity control bypasses tame-pivot restriction

Cycles lane result; checked by coordinator. CP07 b63dd4af15274685a21448b37a34dc53bd4ab3d9, CP08 a004182b7054a312bf4b54f5345243d5efa63b9a. R35 current original m,u,v, active mixture theta and pi_x=p m_x theta_x, no alternative optimization.

For every nonempty proper U of width w, (2) with old f=g=0 yields
pi(U)<=w[1+lambda log(1/w)+log(p y_U)]
<=w[1+(1+lambda)log(1/w)], lambda=s/xi,
since y_U<=min(1,1/(p w)), and lhs old price payoff -ln(alpha(U)omega(U))>=0 (drop eta>0). In particular ANY union D of k closed sparse-red neighborhoods, with k fixed, has d=m(D)<=k(1/p+M) and pi(D)=O(k log p/p), uniformly even for history-adaptive ultraancient guard labels. This is actual deterministic control, not an independence expectation.

For W=V minus D, w=1-d, let C_j be actual RED components with relative masses c_j=m(C_j)/w. Original (1) gives old score on W using radius upper 1/(pw):
L*=eta+xi(d-pi(D))/w+t log w >=eta - B,
B=(s d+xi pi(D))/w.
For each actual component normalize original weights by alpha(C_j),omega(C_j), use real local radius <=1/(pw c_j), and average proper scores. Entropy decomposes exactly, hence
0>=L* -t H(c)+sum_j c_j[-log(alpha(C_j)omega(C_j))].
Actual components are anticomplete, so sum alpha(C_j)omega(C_j)<=1, and Gibbs implies the last sum>=H(c). Thus (1-t) H(c)<=B and sum c_j[-log(alpha omega)]<= B/(1-t). The largest real C has c_C>=exp(-B/(1-t)) and alpha(C)omega(C)>=exp(-B/[(1-t)c_C]). For fixed k and late owners B<=p^(-1+o), so both original ranks on C are >=1-p^(-1+o).

Every label outside C with no red contact to C belongs to a true anticomplete stock F, so alpha(F)<=1-alpha(C)<=p^(-1+o); (3) implies m(F)<=p^[-(1-o)/s] after dividing by K and taking power 1/s. Same result with exponent t follows stronger ordinary rank bound. These estimates also tolerate deletion of an additional actual S with both m(S),pi(S)<=p^-D0 sufficiently deep, uniformly all chosen guard histories.

Consequently any archived real P3 x-y-z in sparse red orientation (xy,yz red,xz blue) can be extended to a true chordless hole through the SAME three labels, with negative signs from all added interior labels to all further fixed original guards, provided the old endpoints x,z have genuine ordinary conditional caps given the center y and guard history and already meet required old guard signs. Indeed remove N[y] and guard neighborhoods, choose largest C as above; all but p^-omega conditional mass of endpoints outside C have contacts to this very C. If endpoint is already in C, use it directly. Take shortest red path in C union {x,z}. It has no internal red chord and no interior neighbor of y or any guard, by actual membership; adjoining xy,yz forms the desired physical hole. If old endpoint itself belongs to guard neighborhood but old signs permit that, it need only have a contact into C. Additional negative signs to old guards for endpoints must already hold. No prescribed length.

For native-only endpoint prior rho_h the ordinary small mass of F_h cannot simply absorb an inverse ancient atom. The exact CP08 rank-defect transport with U=V, target C_h, a=1,b=alpha(C_h) does imply a genuine information threshold. A rho_h-mass e_h of sources anticomplete to C_h MUST go to the dummy. By binary KL,
e_h log(1/(1-b))-log 2 <= G_u(T_h,rho_h),
because actual cemetery mass >=e_h and D>=e_actual log(1/(1-b))-h_bin(e_actual). Since 1-b<=p^(-1+o), a lower fixed failure mass forces original one-sign price gain Omega(log p). With exactly original source barycenter m, average original (2) bounds the price by s I(H;Y)+xi E log(p y_h) (activity cancels), <=s I(H;Y)+xi log p. It suffices to group histories by their actual giant C_h and use only that giant tag information before disintegrating old histories, since failure is the same physical set for equal tags. Thus a systematic native-only failure forces genuine measured giant-tag information Omega((log p)/s). This information bound has not been ruled out in ultraancient R35 histories; no assertion that a native cap implies an ordinary conditional cap. This is the exact remaining age gap for the marked P3-hole extension.

No arbitrary fixed-length/positive extra chord closure. All sets and ranking comparisons are actual, no false global implication.
