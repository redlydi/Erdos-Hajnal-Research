# R80 CP13 — Near-full rooted checkerboard under ordinary product cap

Dependencies CP02 (18ed575), CP05 (c1b7bfc). Independent rank lane. This is stronger root retention under a narrower, explicit cap.

Let X,Y be disjoint banks with probability b_X,b_Y. Red and blue laws R,B have these exact common marginals, literal opposite signs, and pointwise caps L b_x b_y. For x,z∈X write a(x,z)=b_Y(N_R(x)\N_R(z)), d(x,z)=a(x,z)a(z,x), where N_R is the LITERAL red neighborhood (not just flow support). For every S⊂X of mass q>0,
 E=Σ_{x∈S,z∈X} b_x b_z d(x,z) ≥ q³/(256 L⁸).
Consequently for any ε>0, after discarding mass ≤ε from the prescribed X root prior, one has a real checkerboard rooted at each retained x with law on remaining roles having joint cap δ^-1 product b, δ=(ε/(16 L⁴))²; all conditional projections obey the same cap.

Proof: Q(x,z)=Σ_y R(x,y)B(z,y)/b_y is stationary with both marginals b_X, Q≤L² b_x b_z a(x,z). Set A(x)=b_Y(N_R(x)), φ(x)=b_X(S∩{t:A(t)≤A(x)}), right-continuous. Let U=ΣQ(x,z)(φ(z)−φ(x))_+ and D the reverse drift; stationarity gives U=D. To estimate U, sum over anchors t∈S with A(x)<A(t)≤A(z). On A(x)≤A(t)≤A(z), a(x,z)≤a(x,t)+a(t,z)≤√d(x,t)+√d(t,z). This bounds U≤2L²√(q E): after summing Q cap over x,z,t, each term uses a pair with one anchor in S and Cauchy–Schwarz. Also outgoing mass from S with A(z)≥A(x) ≤L²√(q E) by a(x,z)≤√d(x,z). Strictly downward moves from S with φ(x)−φ(z)≤t0 have mass≤L² t0: for each z the S ranks with φ(z)<φ(x)≤φ(z)+t0 have b_X-mass≤t0 (right-continuity treats ties); if A(z)<A(x) and x∈S, φ(x)>φ(z). Set t0=q/(4L²). If E<q³/(256L⁸), U<q²/(8L²), nondecreasing outgoing mass<q/16, small downward mass≤q/4; thus downward mass with drift>t0 is >q/2, D>q²/(8L²), contradiction.

If S={x:Σ_z b_z d(x,z)<δ}, then qδ>E≥q³/(256L⁸), so q<16L⁴√δ. At remaining x, independent samples z∼b_X,y,y'∼b_Y satisfy xy,zy' red and zy,xy' blue with probability exactly Σ_z b_z d(x,z)≥δ (sets of y and y' disjoint, z distinct from x). Restriction and normalization yields conditional face caps ≤δ^-1 product b and exact retained original root mass b_x. No independence asserted after conditioning.

Limit: the ordinary product upper bound cannot in general be obtained from old native caps on ultraancient labels. CP02 gives generic all-face caps there but not nearfull old-root domination. This theorem does not prove arbitrary fixed chord completion.