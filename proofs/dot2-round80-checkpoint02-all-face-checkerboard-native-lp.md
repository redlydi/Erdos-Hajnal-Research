# R80 CP02 — all-face checkerboard packing without age-spread hypothesis
PROVED (rank lane, root verification). Major improvement over R79 CP17 c7b94db6 and R80 CP01 83c1eeef. **Local checkerboard full generic face gate**, not general cyclic consistency. Sources baseline 23736f2bc44fbc8db868f0224df6fe24a72289e2; Dot1 R95 CP01 (baseline 5564ab0a), Dot3 R192, Astra CP13 d4c0d12d4309d9b8499805876e1e39f4c3bd9d59.

## Theorem
On actual disjoint X,Y, let R(x,y) and B(x,y) be probability laws supported on literal red and blue respectively, with same exact unaries b_X,b_Y (positive on support). Both obey relative old native cap L b_x b_y/max(w_x,w_y), w=u on red, v on blue, L>=1. Let r_z=m_z^(1-C s) with C fixed sufficiently large, 0<1-Cs. Require b_z<=r_z, both native kernels conditional on either end <=r(other), and beta_y=b_Y(y)/(u_y v_y)<=r_y. Explicitly these follow from b<=p^A m^(1-gs), u,v>=K m^s and
 L p^A K^-1 M^((C-g-1)s)<=1,
 p^A K^-2 M^((C-g-2)s)<=1,
 C>g+2,
where M=max m, K<=1. If stronger Euler product floor uv>=K m^s use K^-1 and C-g-1 in second inequality. These are actual measured scales; no bounded age spread.

Then there is actual ordered checkerboard sublaw gamma of mass >= epsilon=1/(800000 L²) (and may restrict to exactly epsilon) on labels (x,y,x',y'), all distinct, x,x'∈X and y,y'∈Y, with xy+,x'y−, x'y'+,xy'−. For **every** nonempty subset of its four roles, every point of the corresponding physical projection has mass <=product of r_z on retained roles. No same-shore sign is asserted and no stronger explicit native denominator cap on an individual face claimed.

## Proof
Define genuine Markov path P(x,y,x')=R(x,y)B(x',y)/b_Y(y), with endpoints marginal b_X and path endpoint joint Q(x,x'). For each x,x' define D^+=N_R(x)\N_R(x'), D^-=N_R(x')\N_R(x). Native bounds give
 Q(x,x') <= L² b_X(x)b_X(x') sum_{y∈D^+} beta_y.
Conditionally on x the full path (y,x') has product cap r_y r_x', and EACH subset cap by actual sub-Markov integration. No bound on beta sum globally. 

Take finite LP maximize mass of actual ordered checkerboards with all nonempty face constraints as stated. If optimum<epsilon, dual has nonnegative prices ell_F(z_F) on actual ordered projected faces, with total budget sum_F sum ell_F(z_F)prod_{z∈F}r_z<epsilon and sum ell_F on each actual ordered checkerboard>=1. Define U(x,y,x') as sum of prices over faces that omit y'; V(x,y,x',y') sum over faces containing y'. Define U_x=E_{P|x} U, V_x=E_{P|x} sum_{y'∈D^-} beta_y' V. A face NOT containing x contributes at most its full dual budget to the appropriate load for EACH root x: by per-face conditional path cap, and beta_y'<=r_y' for V. Split root-containing contributions U_x^1,V_x^1; sum_x r_x U_x^1<=epsilon and sum_x r_x V_x^1<=epsilon (indeed their combined cost <=epsilon). Contributions omitting x are <=epsilon each. This uses actual conditional path probabilities, not sum of raw atom powers over omitted labels.

Put delta=1/8, epsilon=delta/(10^5 L²). Delete roots Z where U_x^1>1/64 or V_x^1>delta/(256 L²). Then sum_Z r_x <=64epsilon+256L²epsilon/delta <1/100. Since b_X<=r and total b_X=1, some root remains. On EACH remaining root x, U_x<=1/32 and V_x<=delta/(128 L²), by chosen epsilon. Thus under P(.|x):
- U>1/2 has probability <=1/16;
- on U<=1/2, every y'∈D^- completes a literal checkerboard, so V>=1/2 by dual. Therefore Pr(U<=1/2 AND beta(D^-)>delta/(2L²)) <=4L² V_x/delta<=1/32;
- Q(x,x')<delta b_x b_x' has conditional probability <=delta, by summing Q/b_x on such endpoints;
- x'∈Z has conditional probability <=sum_Z r_x'<1/100 by true path unary cap.
Their union has probability less than one. Hence there exists actual path with x' outside Z, beta(D^-)<=delta/(2L²), and Q(x,x')>=delta b_x b_x'. From native endpoint bound, beta(D^+)>=delta/L². Consequently A(x)=sum_{y∈N_R(x)} beta_y strictly exceeds A(x') by >=delta/(2L²). EVERY residual root has such strict descending arc to another residual root. Finite support makes this impossible at a root minimizing A. (All sums finite, regardless magnitude.) Contradiction to dual. LP primal yields gamma. Distinctness follows literally from opposite cross signs. 

The argument uses exact matched unaries to form actual P with correct b input; no independent endpoint selection after conditioning. It pays all face constraints together by actual rooted conditional caps. It upgrades singleton packing WITHOUT sample cardinality or approximate order/dictionary exposure assumptions. Mass polynomial if L polynomial. A single checkerboard motif can be used as input to measured proper-face/Cartesian replay when additional actual requirements are established. It does NOT supply arbitrary marked multi-port configurations or a prescribed longer cycle with internal chords, nor exact common old marginals for the newly packed checkerboard. Next extend private-wing descent to multiple endpoint profiles or use a checkerboard as a physical synchronizing switch with common state LP.
