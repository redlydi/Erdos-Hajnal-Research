# R193 — Effective-rank history gate: forgotten components, singular spectra, and nearfull original capacity

**PROVEN. Narrow-role width OPEN.** R192 required exact rectangular reference after recording the physical history (or paid mean information for constant loss). The present extension permits a genuinely nonrectangular, coarsened reference with a measured conditional second likelihood moment, bounded algebraic/effective rank, or hidden Markov links of low second moment. It recovers nearly ALL of the original actual weak law with full caps, permitting arbitrarily deep inverse-age deficit and unchanged physical labels. Finite mixtures of a fixed inverse-age-power number of rectangles are a special case, but the number of hidden histories may be arbitrarily large under the operator criterion. No assumption of exact independence of actual endpoints, or of retaining all hidden messages. We give exact limits: a rank/second-moment bound is not forced by ordinary-unary weak law or by arbitrary fixed-H exclusion in known arguments.

Synced Dot1 850fb890fb0083b4a69876ac3874a439f6578a1a, Dot2 5f0c4ea4a014641b0519f2cbe4be1d6a70d5be88, Dot3 c49fe47840ac033bf5db8b5da2be97ac6e1b510e, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. Read actual Dot1 R95 CP01/03/04/05, Dot2 R80 CP01/05/08. CP05 Dot1 exact global both-sign marginal age-power transport is global, not an arbitrary cut. CP08 Dot2 success-amplification changes original root marginal and needs measured genuine sequential success; not the nearfull inherited law sought here. The finite-mixture observation was also independently derived in background audit after R192; the present second-moment/spectral version removes its literal component count, and applies to an actual weak law itself without constructing a hidden index. No R35 score imported. No Codex, new research workers or Lean.

## 1. Conditional likelihood moment on the SAME recorded history

Use R192 notation: P a genuine actual legal sublaw on real roles (X,Y,Z), g=|P|>0, all distinct physical labels, prescribed real banks/signs. Here Z is the RECORDED frozen-label tuple. R is a probability reference on the same recorded roles; it may be a coarsened reference for an unobserved fuller transcript, and need not give legal induced tuples. Reference is used only for the inequality, not placement. Assume pointwise P<=C R. Let real conditional marginals alpha_z=R_X|z, beta_z=R_Y|z; set
    R'(x,y,z)=R_Z(z) alpha_z(x) beta_z(y).
Define for q>1
    J_q(R)=sum_{z,x,y} R(x,y,z) [R(x,y,z)/R'(x,y,z)]^(q-1).
Use zero terms on R-zero tuples. Every R-positive term has R' positive. J_q>=1 by Jensen or Holder; J_2 is squared likelihood L2 against the product-at-each-history reference. We assume a MEASURED upper bound, not that the reference factors exactly. In particular J_q=1 when it really does factor.

For the actual normalized law Q=P/g with actual conditional endpoint marginals sigma_z,tau_z, let E_z be the actual eligible pair relation, on which Q|z is supported. Then
    E_{Q_Z} d_z >= (g/C)^(q/(q-1)) J_q(R)^(-1/(q-1)),
    d_z=(sigma_z times tau_z)(E_z).                         (193.1)
Indeed the total Renyi moment sum Q^q/(R')^(q-1) <=(C/g)^q J_q(R); Jensen for log under Q bounds D(Q||R') <=[q log(C/g)+log J_q]/(q-1). Chain by Z and expand relative to alpha_z beta_z to dominate average CONDITIONAL mutual information. The actual support relation gives log(1/d_z)<=I_Q(X;Y|z), and Jensen proves (193.1). R192's sharper g/C bound when R itself is rectangular is still preferred in that special case. For q=2 the new lower bound is g²/(C² J_2). No component index in the recorded history required. If C,g^-1,J_q fixed inverse powers of a=M^s0 and q>1 fixed, (193.1) is precisely an age-power ordinary conditional density on the SAME actual cofibers as R188.

## 2. Nearfull actual-law recovery, with arbitrarily deep inverse-age trim

Suppose h=|Z|+2 fixed and all proper faces of actual P have ordinary old product cap B prod m (including P_ZX, P_ZY); in R64 genuine generic age-power proper caps imply this by R188. Fix arbitrary 0<eta,delta<1/4. Put
    T=(C J_q(R)/(eta g))^(1/(q-1)).
Trim actual records where R/R'>T. Loss <=C R{R/R'>T}<=C J_q/T^(q-1)=eta g, by Markov under the genuine reference R and actual domination. Call remaining actual sublaw P1<=P, g1>= (1-eta)g. On exactly those recorded histories and actual labels
    P1<=C T R',
with RECTANGULAR reference R' defined on the original Z. Apply R192 §2 to P1 with its actual inherited proper caps, actual mass g1 and trim delta. Obtain P*<=P1<=P of mass >=(1-4delta)(1-eta)g and
    P*(x,y,z) <= C T B²/(delta^4 g1²) prod_all m.          (193.2)
Every actual old sign and label stays unchanged. All proper faces still dominated by original P. This proof includes no false independence of accepted records and no conditional prior renormalization on another carrier. It works if a forgotten transcript creates actual dependence in R; one pays the measured likelihood moment, not an assumed rectangular factor. Taking eta and delta to be arbitrary fixed deep powers of a keeps (193.2) a fixed inverse age exponent whenever C,g^-1,B,J_q are such and q>1 fixed. Thus robustness stronger than a mean-KL bound, whose Markov trim coefficient would be exponential in 1/eta.

## 3. Spectral characterization of the reference moment (q=2)

For each R-positive history z, delete zero-marginal labels only for the following numerical matrix. Define normalized actual-label table
    A_z(x,y)=R(x,y|z)/sqrt(alpha_z(x) beta_z(y)).
Then ||A_z||_op<=1 as an operator between ordinary Euclidean spaces: for vectors f,g, scale them by inverse square roots of their marginals, and Cauchy-Schwarz under the true joint probability gives
    |sum f_x A_z(x,y) g_y| <= ||f||_2 ||g||_2.
The constant functions represented by sqrt(alpha),sqrt(beta) give singular value 1 (not necessarily unique). Hence
    J_2(R)=sum_z R_z ||A_z||_F²
          =sum_z R_z sum_i s_i(A_z)^2
          <=sum_z R_z rank(A_z).                           (193.3)
All singular values in [0,1]. Rank here is ordinary algebraic rank of the specified normalized table, not a graph adjacency rank or real homogeneous rank. Thus measured mean algebraic rank <=a^-K is sufficient, even when nonnegative rank/number of actual hidden components is far larger. Likewise a measured uniform or average spectral tail receipt
    sum_z R_z (k_z+sum_{i>k_z}s_i(A_z)^2) <=a^-K
is sufficient, because each leading s_i²<=1. A small CUT norm, spectral OP-norm alone, or closeness of a table's leading modes with no measured tail control does NOT bound its Frobenius mass; omit no such qualification. This connects the old-age width gate to a single actual spectral energy criterion.

### Arbitrarily many hidden components under conditional Markov factorization

Suppose R given z has a genuine latent L (possibly enormous finite alphabet, not an actual role to be embedded), such that X,Y are conditionally independent given (L,z). Write lambda_z for its true probability. Define normalized operators U_z(x,l)=R(x,l|z)/sqrt(alpha_z(x) lambda_z(l)), V_z(l,y)=R(l,y|z)/sqrt(lambda_z(l) beta_z(y)), omitting zero rows. The actual mixture identity gives exactly A_z=U_z V_z. Both operators contractions by the same Cauchy argument. Thus
    ||A_z||_F²<=min(||U_z||_F²,||V_z||_F²)
and
    J_2(R)<=E_{R_Z} min(J_2(X,L|z),J_2(L,Y|z)).          (193.4)
Here J_2 of a conditional link is its true squared likelihood moment against its own product marginals. The inequality follows from elementary Hilbert-Schmidt composition ||AB||_F<=||A||_F||B||_op and mirror. For a finite Markov path conditioned on z, the normalized path factors multiply exactly, so the endpoint moment is bounded by the MIN of the measured link moments; no cumulative product of tariffs. If at least one link for each z is ordinary-product-dominated by K_z or real relative old-native dominated by L_z on actual R64 old-priced labels, then its conditional moment <=K_z or <=L_z W, respectively. If the measured R_Z expectation of these minima is a fixed inverse power of a, (193.1)-(193.2) apply. The actual reference may have many hidden states and nonrectangular coarsened histories, but the links and conditional Markov factorization must genuinely be proved for that reference. A Markov path unconditionally is not assumed to be Markov under arbitrary conditioning. This is a more flexible measured spectral continuation of the one-sided R192 protocol and Dot1 CP07 actual ordinary-seam path, not a replacement of literal named-bank edges by paths: the RETURNED P* is a subset of P which already had the required direct signs.

In particular finite mixture R(X,Y|z)=sum_{j=1}^{r_z} w_zj alpha_zj beta_zj of literal endpoint-product reference distributions implies rank(A_z)<=r_z and J_2(R)<=E r_z. No recoverable hidden index is required. The same result follows by the direct finite-mixture trimming proof: for uniform r_z<=r let t=eta g/(C r). Lift P to component via actual reference posterior R(j|x,y,z), trim components with w_zj<t (loss <=C r t), then forget component again. Each retained beta_zj<=beta_z/t, and retained reference mixture <=alpha_z beta_z/t, so projected P1<=C/t times R'. This yields (193.2) with the same multiplier C² r/(eta g), agreeing with q=2 and (193.3). Physical labels and the recorded history are unchanged. More generally Renyi moment satisfies
    J_q(R) <= E_{R_Z} sum_{j:w_zj>0} w_zj^(2-q)
by data processing of power divergence on the link X-L followed by channel L->Y, since alpha_zj/alpha_z<=1/w_zj. For q=2 this gives mean count; for 1<q<2 it may be much smaller when weights are highly unequal. This follows by Jensen conditional on the image under the same channel, so does not assume distributions of actual accepted components independent. All moment hypotheses here are measurable; arbitrary unknown coarsening can fail them.

## 4. Direct weak-law criterion: effective rank of its ACTUAL conditional pair

There is also a version with NO external reference domination or initial paid pair: let Q=P/g be the genuine given weak history law, define its own actual conditional endpoint probability matrix
    H_z(x,y)=Q(x,y|z)/sqrt(sigma_z(x) tau_z(y)),
and K=E_QZ ||H_z||_F². Then
    E_QZ d_z >= 1/K.                                     (193.5)
By Cauchy on actual support E_z, its marginal-product mass times sum Q(x,y|z)^2/(sigma_z tau_z) >= (sum Q(x,y|z))²=1; harmonic-arithmetic mean inequality on true histories proves (193.5). This applies even to a merely proper-paid law without knowing its full cap.

Moreover if original proper faces P_F<=B prod m, one may retain P*<=P of mass >=(1-2eta)g with full cap
    P*(x,y,z) <= K B²/(eta² g) prod_all m                 (193.6)
for 0<eta<1/2. Under Q the actual conditional likelihood ratio Hratio=Q(x,y|z)/(sigma_z tau_z) has expectation K. Discard its values>K/eta (loss<=eta g). Discard actual histories with P_z<eta g prod_Z m (loss<=eta g). For the remaining original records,
    P(x,y,z)<= (K/eta) P_zx P_zy/P_z
      <= K B²/(eta² g) prod_all m,
as claimed. No replacement of any label. If K fixed age-power this yields arbitrarily deep inverse-age error and actual ALL face recovery. It also supplies a sharp alternative to R192's mean-entropy criterion: a mean conditional second moment controls nearfull recovery at fixed-power deficits, whereas a mean log likelihood by itself only controls constant-fraction recovery at fixed exponents.

Therefore any actual conditional weak law whose averaged required-sign product density is super-age-small must have K exceeding every fixed inverse power of a by (193.5). This is high conditional spectral energy on the actual weak pair matrix, not just high algebraic rank: all its singular values are <=1. For example many nearly independent small singular modes can also cause that energy; no claim that many near-1 singular values are necessary. A diagonal matching coupling on n uniform labels gives H=identity and K=n, showing why ordinary-unary paid marginals, even exact, do not suffice. Conversely a huge latent alphabet may have H rank one, if both conditional links erase that information. This is explicit quantitative distinction between the narrow-role capacity obstruction and nominal number of hidden histories.

## 5. R64 application and exact remaining gap

In actual R64, a=M^s0 and W inverse-age-powered from R188. If reference C,B,g^-1 and weighted spectrum/mixture moment are fixed inverse powers of a, (193.2) gives the desired original-law full face cap with arbitrarily small inverse-age deficit; R185/188 actual all-order viable support then R191 common stationary replay apply on the same owner. No separate native repair needed. Likewise (193.6) with bounded actual K gives old-record recovery even when input pair lacked a separate paid absolute native cap. Dot1 CP05 global signed age-power transport may supply paid global starting laws; conditioning them on arbitrary microscopic roles is not justified by this theorem, and a global m marginal does not force any required signed edge between the specified disjoint cofibers. Dot2 R80 CP05 common-root projection LP is genuine but does not bound conditional likelihood moment on arbitrary pinned histories. Dot1 R95 CP01's binary discrepancy entropy saturates even at microscopic ordinary density; cannot pay an induced matching near-pure approximation by treating small ordinary density as small entropy. The spectral moment criterion explicitly reveals the additional required control.

First remaining implication: show that the full original R64 optimizer plus fixed induced-H exclusion forces a fixed inverse-age bound for conditional likelihood moment or comparable density on the SAME reached two physical banks, or a strict original score improvement. In a sufficiently chosen legal weak history we need actual measured spectrum/mixture complexity, not a nominal rank bound on another carrier. R192 last-message leakage and R193 large second moment can both occur in support-level parity/matching models. No proof that the full optimizer eliminates those conditional spectra on arbitrary prescribed banks. Narrow-role width OPEN; complete general EH OPEN.

## 6. Audit

3,000 finite random high-imbalance product-mixture tables checked J_2 <= both actual link moments and number of components, and direct finite-mixture threshold trim inequalities. Analytic operator proof does not rely on these experiments. Reference is a probability on recorded labels, not a new local optimizer; only likelihood bounds and true KL/Cauchy are used. Returned legal laws P* are actual sublaws, not reference-generated surrogate embeddings. All cuts/conditioning retain the exact original history; Markov assumptions apply conditional on that recorded history, not just unconditionally. No independent worker/Lean or fixed-H optimizer experiment.
