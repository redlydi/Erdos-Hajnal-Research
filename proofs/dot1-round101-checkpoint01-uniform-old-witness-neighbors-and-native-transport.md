# DOT-1 R101 CP01 — uniform many-neighbor theorem on every old stable witness and exact conditional native transports

PROVEN original R35. R101 start 80cd4d61 (R100). Sync Dot2 b577e30 R85 CP20, decd026 CP21, Dot3 de93b93 R198, Astra d4c0d12, Grok 02608ab. Root, rank and bypass lanes, explicit audit below. Does not replace pinned donor types with free random colors.

## 1. Uniform old stable-witness neighborhood lower tail

Let I be ANY actual u-saturated stable witness, not a random witness; u(I)=1. For each J⊂I put T_J={x:N[x]∩I⊂J}. For every actual stable S⊂T_J, S union (I\J) is disjoint and stable, hence alpha_u(T_J)<=u(J). Sharp original hereditary floor (R35 proper comparison, py_T<=1/m(T)) yields
   m(T_J)<= exp(xi/t) u(J)^(1/t), t=s+xi.
The same is valid for ANY actual stable I of old rank >=1-e, with u(J) replaced by e+u(J). Equality vertices included in N[x]; if x∈I it is counted once.

Fix a∈(0,1), θ=p^-a. Sample independent actual J⊂I by retaining each label with probability θ. Since original max u<=1/p+M<=2/p and total old u(I)<=1, weighted Chernoff gives Pr[u(J)>2θ]<=exp[-(2 ln2-1)θ/(max u)]. Direct proof: take normalized weights u_i/max u∈[0,1], use e^(λr)<=1+r(e^λ-1), λ=ln2, multiply mgfs. Therefore for d_I(x)=|N[x]∩I| and integer k,
  θ^k m{d_I(x)<=k} <= E m(T_J) 
       <= exp(xi/t)[(e+2θ)^(1/t)+exp(-c θp) (1+e)^(1/t)].
Saturated e=0. If e<=p^-c0, choose a<min(c0,1) and use e+2θ<=3θ. For k<=floor((1-ε)/t), fixed ε>0, the resulting old mass is superpolynomially small uniformly in the actual witness I: first term <= exp[(xi+ln3-a ε ln p)/t]; second negligible since hard R93 s ln p>=constant gives 1/t=O(ln p) and p^(1-a) dominates log²p. This is a true physical COUNT of distinct neighbors; not a rank lower bound for their sum. Can subtract one identity if x∈I, use k-1 open neighbors.

In particular for independent random partition of I into any fixed number l of colors, under any polynomially ordinarily dominated x-prior independent of color choices (and for a fixed I) almost every x has actual neighbors in every color with probability tending to one: uniform low-count tail plus l(1-1/l)^(k-1). This is only free coloring; original pinned 11/10/01 stocks are NOT independent colors. If I depends on x through original history, uniform old bad mass alone does not bound conditional source with inverse atom caps. Actual measured original information or independent initial I needed.

For a fixed actual C⊂I of rank r, the same subset sampler inside C yields
  θ^k m{|N[x]∩C|<=k} <=exp(xi/t)[(e+u(I\C)+2θ r+δ)^(1/t)+tail]
with weighted tail by Chernoff at mean θr (or use upper threshold 2θr and exp(-c θ r/max u)). For r bounded below const one obtains count Ω(1/t) in C outside exp(-Ω(1/t)) old mass with fixed small θ. For tiny r=o(t), yields no useful count; rank of each pinned word stock in the R100 reservoir is NOT known.

## 2. Exact original native transport per actual stable witness

For ANY actual stable S, draw independent original saturated stable I. There is real transport from rows u_a,a∈S to columns ≤u_y,y∈I along literal closed red edges (including identity), point cap min(u_a,u_y). For every source subset S', replacement of I∩N[S'] by S' gives u(I∩N[S'])>=u(S'), exactly Hall. Arc cap min redundant from vertex capacities. Choose such actual flow and average I. Result Γ_S has row EXACT u_a, column<=m_y for EACH S, point cap
   Γ_S(a,y)<=u_a m_y/max(u_a,u_y)
because Pr(y∈I)=m_y/u_y. Diagonal cost ≤m_a per source row. When S saturated, columns EXACT m (both total one), no normalization. If desired target forbids one actual set E, discard those columns at cost at most m(E) uniformly every S. For a-specific masks this is not automatic.

Equivalent direct proof for per-witness closed arc capacities: cut with S'⊂S,Y⊂V, combine actual S' and I\Y, delete cheaper endpoints at conflicts or duplicate identity. Unit stable budget forces raw bill≥u(S')-u(I∩Y); averaging yields old native capacity sum on S'×(V\Y)>=u(S')-m(Y). Holds even unbalanced actual S, total row u(S). Mirror original clique blue closed arcs. The conditional aggregate point inequality sum_{a∈S}Γ_S(a,y)<=m_y is stronger than averaging ordinary receiver unaries. Crucial caveat: Γ_S chosen AFTER actual S, so cannot inherit arbitrary preselected native row masks.

## 3. Conditioned alternating checkerboard and approximate-defect use

Conditional on an actual root x, independently choose old saturated stable I∋x and clique C∋x by actual KKT probabilities (positive). Then sample one SAME y from m, and choose a∈I conditional on y from Γ_I, b∈C conditional on y from mirrored Γ_C. Exact column m for EVERY I,C gives x,y independent original m if x~m (or source arbitrary ordinary x). Actual signs x−a, x+b, y+a, y−b, after equality removal. a=x and b=x cost ≤u_x and v_x on that conditional packet draw, y=a or b equality mass bounded by ∑_{label in packet}m(label), which is negligible for actual stable/clique packets by old individual floor and M; a=b≠x impossible since I,C intersect only x. No a-b sign nor x-y sign prescribed. This is an actual rooted checkerboard, not the fixed banks Strict Overlap.

For flat actual stable source packet S with weighted incidence c alpha, c=(1-t)e^-xi B^-t, divide Γ_S(a,y) by u_a then sample a according to incidence. Averaged donor law native, column ordinary after dividing c, and for EVERY conditional S aggregate sum_{a∈S}u_a rho_{a,S}(y)<=m_y. In R100 CP06 approximate domination deletion type(i) this would improve inverse-square defect to inverse-single-price sum_{z∈Δ}m_z/u_z provided the actual S-dependent donors satisfy needed native masks and local descendant sampling viability. Not asserted for arbitrary fixed original donor kernel. Type(ii) source rank defect still physical.

## 4. Fresh source-containing and bank-width limits

Dot2 R85 CP19 gives averaged actual history KL-to-guard payment, CP20/21 exact same marginals in moderate entropy-width regime, not single lap. On fixed literal marker-neighborhood cells or q-cofiber width<=1/p, t log(1/w)>=t ln p-O(t)→∞ (R93 s ln p>=c, t/s→∞), so moderate-bank circulation cannot be invoked there. Dot3 R198 source-containing quantitative root lower tail under R64 uniform cardinal W is sound but not imported as a R35 cardinal bound. R35 weighted analogue via original hereditary radius: for B={x∈U:m(N_sign(x)∩U)<d}, m(B)^(1+λ)<=ep max(d,M) because both-sign-min radius y_B<=max(d,M)/m(B); if U contains root and observed face is ordinary capped, choose d inverse-poly to pay almost all roots. Root inside eligible stock is essential; cannot infer source-excluding reentry from it.

First remaining gap: actual many-neighbor and conditional packet transport enable new same-witness approaches, but do not prove all three original pinned leaf contacts on one x. R101 preliminary, Strict Overlap OPEN.