# R84 CP01 — exact receiver-credit obstruction from the target's OWN old entropy-rank debt

Status: PROVEN obstruction to CP10 certificate, not a counterexample to R35 or EH. Start 35a86659b62231cf4d64c2852667b8a526449758. Synced Dot1 0e524fdd4928e41c55b632e2b2b3022e27a85951 R98 CP07, Dot3 2e00074dda5e2dd2376fdd69d6eb8fe2356bd90d R196 (actual balanced witness proof read), Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9 (exact R35 curvature read). Rank lane insight and root Euler proof.

Let D>0 be actual certified debt for source contraction (CP10 uses D0=d/λ). Original target Y with m(Y)<=1/p, all actual atoms m>0. For every nonempty W subset Y put w=m(W), and define its old entropy-rank debt
  B(W)=-s H(m_W)-E_{m_W} log(uv).
The original R35 exact Euler identity averaged on W gives
  η+t log w+ξ(π(W)/w-1)=-B(W)+ξ log(pw).
Consequently the exact CP10 complement credit with D in place of D0 has summand
  F_D(W)=w+(t w log w+ξ(π(W)-w))/D
         =w[1-(B(W)+η+ξ log(1/(pw)))/D].
Empty summand zero. (This equality only computes a candidate credit; to enforce the receiver polymatroid with D, all retained source debt comparisons must actually certify D.)

For D=D0 from CP01, uniform local debt on EVERY diffuse proper stock with max m_W<=ζ=exp(-A0 ξ/s²) says B(W)>=D0 using the actual OLD feasible prices u,v. Thus on every such W, pw<=1 implies F_D0(W)<=-wη/D0<0. Any positive credit comes from NONDIFFUSE W, hence w<M_Y/ζ where M_Y=max_{y∈Y}m_y. Moreover original exact proper-support comparison gives η+t log w+ξ(π(W)/w-1)<=0, hence F_D(W)<=w(1−η/D)<=w, whether diffuse or not. Therefore
  credit_D0(Y)<=min(m(Y),M_Y/ζ).
This is stronger than CP12's incompatibility with low activity, and independent of how activity concentrates. In particular if measured target conditional m_Y(y)<=p^B m_y^(1−gs) and M_Y very ancient, then
  credit_D0(Y)/m(Y) <= p^B M_Y^(1−gs) exp(A0 ξ/s²).
For hard old atom log1/M_Y >= (1-o(1))log p/s, ξ→0, s log p bounded below by a positive constant, this is smaller than p^{-C} for every fixed C late: A0 ξ/s² divided by log p/s is A0 ξ/(s log p)=o(1), gs→0. No assertion for other regimes without that comparison. Thus even a genuinely high-active diffuse prescribed narrow target cannot have polynomial relative credit from this uniform debt method.

Necessary new route: for any positive diffuse summand F_D(W), the source certified debt D must strictly exceed target OLD B(W)+η+ξ log(1/(pw)); if w=p^{-C}, C>1, the additional radius term alone is ξ(C−1)log p. Any uniform D that is also a lower bound for target B(W) cannot work. One must obtain asymmetric/heterogeneous source debt, different conditional reference, or entirely different rank mechanism. This obstruction does not rule out actual direct contacts or their native mass; it is a numerical limitation of a particular global receiver-polymatroid certificate.

For active-star mixtures α_v supported literal max open sparse rows (atoms strictly smaller than 1/p), define r_y=π_y/m_y=pθ_y. Joint P(v,y)=α_v p m_y 1_{y∈N(v)} has target π, source α, KL to α⊗m=log p, I(V;Y)=log p−D_KL(π||m). Also E_α pπ(N(v))=E_m r². This provides an exact activity moment identity, but the proved diffuse credit obstruction shows it cannot on its own supply polynomial credit at the CP10 debt. In low E r², D(π||m)<=log E_m r² (Jensen under π), not pointwise comparability. Do not treat high activity as escape from the debt inequality.

Next: derive heterogenous debt/target-local certificate from actual score, or bypass global receiver credit with multi-bank conditional transport. General cyclic consistency OPEN.
