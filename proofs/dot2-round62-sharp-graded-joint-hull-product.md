# R62 — Sharp joint hull price, including ancient physical banks

Kraft worker, independently checked elementary inequality (100,000 numerical tests; proof below). This complements actual broad-cover contradiction, but does not extract a cover.

Let Z be a fixed actual bank, σ its original normalized restriction, and suppose every nonempty real S⊂Z has β_u(S)β_v(S)≥Lσ(S)^ε for 0<L≤1, 0<ε<1/2. Here β are actual original stable/clique price ranks. Let B_u,B_v be incidence hulls with the same prior σ (see R62 hull duality). Then
B_u B_v ≥ L exp[-O(ε log(1/ε))].
This retains a single ε exponent, no bound on |Z| or local age.

The exact finite hull dual writes B_u=1-Eσ f+h, B_v=1-Eσ g+j, 0≤f,g≤1, h=β_{uf}(Z), j=β_{vg}(Z). For 0<δ<1/2, clip f,g below δ to zero; group all other values in fixed multiplicative bands ratio 1+δ, giving N=O(δ^{-1}log(1/δ)) bands per coordinate, including the zero band. Discard cells with σ mass below θ. The removed mass η≤N²θ. For every retained cell, both single price floors (other price ≤1) and the product floor yield, for clipped values,
f≤min(1,h/L'), g≤min(1,j/L'), fg≤hj/L', where L'=L θ^ε/(1+δ)².
Indeed h and j dominate the cell ranks times its respective band lower endpoints. The same conclusion holds when one clipped value is zero.

Elementary lemma: for any law supported in that compact region, (1-Ef+h)(1-Eg+j)≥L'. If h=0, f=0 and g≤min(1,j/L'), giving second factor ≥L'; similarly j=0. Otherwise write p=min(1,h/L'), q=min(1,j/L'), c=hj/L'. If c<pq, the upper convex-hull boundary is the segment from (p,c/p) to (c/q,q), because the hyperbola is convex and lies below that chord. The product is decreasing coordinatewise and concave along the segment, so its minimum is at an endpoint. At the first endpoint if p=1 then h≥L', j≤L'/h and the product is h+hj(1-h/L')≥L' (for h≤1; if h>1 the product is at least hj and direct use j≤L'/h gives h+hj-h²j/L'≥1, since j≤L'/h). If p=h/L'<1, the second coordinate is j, and the product is 1-h/L'+h≥L'. The other endpoint is symmetric. If c≥pq, evaluate at (p,q): when both equal 1, hj≥L'; when p<1 and q=1, j≥1 and the product is ≥L'; when both <1, c≥pq requires L'=1. This proves the claim (original ranks ≤1 in our application).

Loss from restricting to retained cells is relative: original loss expectation 1-Eσ f≥(1-η)(1-E_ret f), and h≥(1-η)h. On retained cells clipping below δ adds at most δ/(1-δ) times the original loss, so each original hull is at least (1-η)(1-δ) times its clipped retained expression. Thus
B_u B_v ≥ (1-η)^2(1-δ)^2 L θ^ε/(1+δ)^2.
Take δ=ε and θ=ε/N².

On the R58 owner the global proper-power floor (R139) supplies L=K μ(Z)^ε. This theorem therefore avoids both doubling ε and an additive error that would swamp tiny L. A local radius version uses L_Z=e^η γ^c μ(Z)^ε(Y_G/Y_Z)^ξ and exponent ε+ξ(1+1/q_Z), from the proper comparison and actual closed-radius restriction; the grading loss must then be calculated using that larger exponent. No control of a cold quotient follows merely from this hull product.
