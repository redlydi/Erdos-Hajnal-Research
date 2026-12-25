# R76 CP07 — missed stationary cycle forces a physical reverse private-wing extension

Same actual original R35 owner. Uses CP06 stationary double lap, R70 exact native marginals, R75 relative-profile transitions. Dot1 317e0982; Dot3 698046a2; Astra d4c0d12. No transfer from R64.

## Exact reverse-wing law (arbitrary signed relation)
Let X,X' be two actual labels in one role bank with IDENTICAL marginal law under a probability P, and Y a real label in a disjoint donor bank. Let R(x,y) be either the required literal edge or required literal nonedge relation, same sign for both x,x'. Suppose P almost surely satisfies R(X,Y) and not R(X',Y). Let nu and sigma be actual base probabilities on the two banks and suppose the true three-face satisfies
 P_{X,X',Y}(x,x',y) <= C nu(x)nu(x')sigma(y)
for finite C>=1. Other coordinates/history in P may be arbitrarily correlated. They need not be conditionally independent of these three labels.

Then extend the ENTIRE original law by an independent trial Z~sigma and retain exactly the events R(X',Z), not R(X,Z). The true retained mass is >=1/C. All four labels are physically distinct (opposite signs force X!=X', Y!=Z; banks disjoint), with actual sign matrix
                 Y   Z
             X   1   0
             X'  0   1 .
Here 1 denotes R, not necessarily a positive edge. All prior physical requirements on the original tuple and history remain literally true. Both own-bank signs are free. The normalized extension inherits each old actual face cap with factor <=C, multiplying by sigma at faces containing the new label. In particular with age-power caps C on the old inputs and same-tier nonzero priors, the new law retains full age-power caps and polynomial-in-age mass.

Proof: define A(x,x')=sigma(R_x \ R_{x'}), B(x,x')=sigma(R_{x'} \ R_x), and q=P_{X,X'}. If r=q/(nu x nu), the triple bound and all actual prior signs imply r<=C A pointwise, including zero cases. Thus
 E_q A >= (1/C) E_{nu x nu} r^2 >= 1/C
by Jensen/Cauchy-Schwarz and E r=1. Equal actual endpoint marginals give E_q(A-B)=E sigma(R_X)-E sigma(R_X')=0. Hence E_q B>=1/C. But E_q B is exactly the mass of the new real extension under P times sigma. Retaining event only decreases all unnormalized old marginals and all marginal upper bounds; normalization costs <=C. No swapping of other history coordinates and no resampling X. Additionally E_q(A B)>=1/C^3: r A B>=r^2 B/C and Cauchy-Schwarz gives E r^2 B>= (E r B)^2/E B>=1/C^2.

If caps are only global age-power on a tier, work within a genuinely common tier conditional law with identical X marginals, and use the explicit C on that tier. One cannot independently condition endpoint grades and assume equality persists.

## Consequence for cyclic failure
In CP06's actual two-lap law, if no prescribed signed cycle exists (with no additional chords), every staircase bridge is wrong. At cut i, set X=X_i, X'=X_{h+i}, Y=X_{i+1}, relation R the actual required seam sign. Stationarity gives equal X marginals, and the original transition X--Y is true, whereas X'--Y is wrong. A capped three-face extends by a SAME-PHYSICAL-PAIR reverse donor Z in precisely the original role i+1, producing the opposite private wing. This is stronger than two marginal private contacts: the whole historical path is retained under the same extension. If using the trimmed path for caps, its two repeated endpoint marginals need not remain equal; prove the cap on the untrimmed law or use explicit approximate equality: |E_q(A-B)|<=TV(P_X,P_X'), so extension mass >=1/C-TV. This quantified correction is necessary.

## Remaining gate
An absent cycle forces a literal mixed two-by-two switch when the true return law has the stated cap; a Ferrers seam forbids such a switch. However the switch need not have the additional next-role signs, and may occur in H-free graphs with fixed H. It is not a cycle closure, nor a strict full-original-score contradiction. To close arbitrary cyclic composition, one must show the reverse wing permits returning through the remaining pinned path with all chords, or obtain one actual original-price invoice for many switches. No independence of reverse donors for different cuts has been established.
