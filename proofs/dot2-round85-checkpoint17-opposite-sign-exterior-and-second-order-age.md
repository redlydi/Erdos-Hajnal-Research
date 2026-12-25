# R85 CP17 — literal guarded exterior receiver and second-order age gate

Rank lane, root directly checked Dot-1 R98 CP05 §2 from 42092152c88a89cdfda58f7ad897119991fbeefe, and R85 CP08 original comparison. PARTIAL in original sparse orientation. No LOGCARD transfer.

For a fixed actual guard union F with m(F)≤C/p (including all prohibited labels), define
 d_F(x)=Σ_{y~x,y∉F} m_y/max(u_x,u_y),  T={x:d_F(x)≤1/2}.
Dot-1 R98 CP05 §2 proves uniformly in F that m(T)<p^−D for every fixed D late in the original hard regime. Strengthen this to an exact original stable price bound α_u(T)≤2(m(F)+m(T)). Indeed take an actual max old stable witness P⊂T, independently draw an original saturated stable packet I and restrict I to V\(F∪T). Its expected old rank is ≥1−m(F)−m(T). Add P, remove the cheaper original endpoint for every genuine red conflict; expected deletion at a∈P is at most u_a d_F(a)≤u_a/2 because each original incidence in I is m_y/u_y. This gives a true stable witness of expected weight at least 1−m(F)−m(T)+α_u(T)/2≤1. This bound is valid for T of any size, no atom floor in the deletion cost.

For any actual source prior ν with b=ν(T)>0 let ρ=ν|T/b. The proper-support full old comparison with feasible prices u/α_u(T),v gives
```
log(1/α_u(T)) ≤ s D(ρ||m)+ξ log(p y_T(ρ))+ξ(1−p E_ρ θ)−η
               ≤ s D(ρ||m)+ξ log p+ξ.
```
Here y_T≤1, θ≥0 is old active row, and T is proper (if empty the claim is vacuous). This follows by the same literal price rescaling and old Euler algebra as CP08. Thus if m(T)=o(1/p), C>0 fixed,
```
s D(ρ||m) ≥ (1−ξ)log p−O_C(1).
```
In particular if ν_x≤p^A m_x^(1−gs), with g>0 fixed, then
```
s log(p^A/b)+g s² E_ρ log(1/m_x) ≥ (1−ξ)log p−O_C(1).
```
So a polynomial bad source mass b≥p^−D would require conditional mean atom age at least [(1−ξ)log p−O_C(1)−s(A+D)log p]/(g s²). If ν is supported on age≤log p/(2g s²), such bad mass is superpolynomially small uniformly in F for all fixed A,D,g as s,ξ→0. Ordinary cap (g=0) works directly by entropy inequality. This is a second-order age threshold, not a universal atom-age assumption.

**Actual history use.** Given a real preexisting donor/guard tuple law with one positive parent x and fixed finite negative roles b_j, condition on the actual other labels h and set F_h to the union of N[b_j], all used labels, and any prescribed excluded sets of total old mass O(1/p). The uniform theorem applies to each conditional x law if it satisfies an ordinary cap or the above measured second-order age cap uniformly (or except a measured small history mass). Discard actual bad x rows; same initial history law retained as a sublaw. On each survivor sample ONE y outside F_h adjacent to x with normalized weights m_y/max(u_x,u_y). Since d_F>1/2, the conditional point bound is ≤2m_y/max(u_x,u_y), yielding old native cap ≤2m_y/u_y≤2K_old^−1 m_y^(1−s). y misses every required negative guard, avoids all actual tuple labels, and sees the same actual positive parent. This proves an exterior cofiber return, not a return to a predetermined receiver bank or a many-positive apex. All signs explicitly checked; extra unspecified bits are free. For all-face posteriors of a complete enlarged law use CP14's measured conditions; a forward cap alone does not establish every old role posterior after additional conditioning.

For Dot-1: this strengthens actual one-positive guarded return from R98 CP05 to measured ancient parent laws up to age log p/(2g s²), but does NOT force an x seeing both of the private donor banks fixed by R98 CP05 §1. For Dot-3: conditional actual atom-power width can be propagated for the new role, with the original age obstruction explicitly quantified. Arbitrarily deep age and prescribed receiver placement remain open.

## Strengthened rank-lane addendum

For any 0<c<1−ε0 with ε0=max_x m_x/u_x and T_c={x:d_F(x)≤c}, take ANY actual stable S⊂T_c, remove only F∪S (not all T_c) from I, and perform the same cheaper-endpoint deletion. Exact rank gives (1−c)u(S)≤m(F)+m(S)≤m(F)+ε0 u(S); hence α_u(T_c)≤m(F)/(1−c−ε0), independently of m(T_c). If m(F)=0 then T_c is empty. This works even if F is much smaller than every fixed inverse power. Using Dot-1 R93 CP05 (ce721e14, actual proof read) on the proper T_c at the same conditional ρ with max ρ≤exp(−A(H) ξ/s²) yields sH(ρ)+E log(uv)−logα≤−D0 for D0<d/λ late. Thus
```
s D(ρ||m) ≥ log[(1−c−ε0)/m(F)]−ξ log p+D0+η−ξ.
```
Without that additional measured diffuse hypothesis omit D0, as in the main theorem. If c=1−p^−a, a∈(0,1), and F old mass≤C/p, the same source calculation allows mean age up to a fixed fraction of (1−a)log p/(g s²). A true receiver row then has normalization >1−p^−a and conditional cap (1−p^−a)^−1 times the original native kernel. This is still a free exterior destination, not an arbitrary prescribed third bank.
