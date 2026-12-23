# Round 115 — Diffuse genuine active-row law from full optimization, and its same-bank receipt

**PARTIAL / Narrow-role width OPEN.** R114's exact Hall occupancy bill leaves a high-original-activity receiver alternative. We prove that the *original stationary field* can be approximated by a genuine near-active row law with polynomially capped physical centers, using only the actual full optimizer comparisons. This is not a new unverified balancing mixture: its receiver field is quantitatively close to the original stationary one. It allows the R114 shared active payment to be realized as actual signed tagged triples with a native product cap along the active arm, and gives a direct conditional native return on the specified bank when the active center is already eligible. The foreign-center and wrong-sign cases remain open.

HEAD synchronization, unchanged elsewhere: Dot1 22280ce75949a7ad39802a72643e85294bf6c3f9, Dot2 96ca1df80d83828ed58cbddd11bfe568c0a43e10, Dot3 f015188019dc517df34f0cc8eb2e500e0e6b845f, Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: R104 exact original score comparison, R94 old stationary field (which did NOT bound row center marginals), R114 pooled occupancy Hall transport. No new agents or Lean.

## 1. True original rows and their center tariff

Use full original hard optimizer m,u,v,p,s,xi, eta>0, xi>0, y=1/p in the chosen sparse orientation, and original stationary R=p theta, pi=mR. In particular E_m R=1, 0<=R<=p. Old stationarity and comparison are exactly
    log(uv)=s log m+eta-xi log p+xi(R-1),
    score on full owner <=eta, on each true nonempty proper induced support <=0.
Let lambda=s/xi and c_z=(1+lambda)m_z+pi_z. This is an actual center tariff, c(V)=2+lambda, c_z<=(1+lambda+p)m_z. Here c denotes this vector, not a normalized measure.

Use the finite collection of original atom and chosen open rows ell_{z,j}, center z, type j. For every row, E_m ell<=y. For open rows ell_{z,open}(x)=G(z,x) (complement graph if that is the chosen sparse orientation), and atom rows are literal indicators of center z. Put a_{z,j}=1-p E_m ell_{z,j}>=0 (row slack). The original theta is the old stationary field, not a newly optimized row law; E_m theta=y. All row definitions are fixed on the original labels.

## 2. Capped approximation to the old stationary field

Fix 0<epsilon<=1. Take
    q=min(1/2,epsilon/(8 lambda)),   c0=epsilon q/24,
with q=1/2 if lambda=0. Thus 2 lambda q<=epsilon/4. Let h be any actual function with E_m h=0, |h|<=1, rho=m(1+q h). Its exact D=D(rho||m)<=q^2 by log(1+t)<=t and E_m h=0.
For each original row define
    T_{z,j}(h)=p E_m[(ell_{z,j}-theta) h]-a_{z,j}/q.

**Lemma 115.1 (large genuine high-row center stock).** The set of actual centers having at least one row with T_{z,j}(h)>=-epsilon has c-mass at least c0.

Proof. Suppose F is this actual set and c(F)<c0. In particular F not all V, r=rho(V minus F)>=1-(1+q)c0>1/2. Define
    L=max_{center z outside F,j} E_rho ell_{z,j}.
The true unnormalized retained selected-orientation radius is at most L: removing actual columns from nonnegative rows only decreases their values. L>0 by atom rows of retained labels. Apply the full or proper score comparison to actual retained prior rho|A/r and BOTH ORIGINAL weights restricted unchanged. Substitution of old stationarity yields, dropping the additional nonnegative r eta credit when F is nonempty,
    xi r log(p L) >= xi q E_m(R h)-sD
         -xi sum_F rho(R-1)+s sum_F rho log(1+q h)
         +(s+xi)r log r.
For F empty use full optimum, r=1, with no eta credit, and same inequality. This is also the elementary original zero-support deletion ledger, with no rank reoptimization. Since -r log r<=1-r=rho(F) and log(1+q h)>=log(1-q),
    r log(p L) >= q E_m R h -lambda D
          -(1+q)[pi(F)+lambda(1-log(1-q))m(F)].
Use log(pL)<=pL-1 and subtract r q E_m Rh. Because |E_m Rh|<=1 and 1-r<= (1+q)m(F),
    r[(pL-1)-q E_m Rh] >= -lambda D-3c(F).
Here (1+q)[pi(F)+(lambda(1+log 2)+q)m(F)]<=3c(F). By the row definitions the bracket is q max_{center outside F,j} T_{z,j}(h). Therefore
    max_{center outside F,j} T_{z,j}(h)
        >= -2 lambda q -6 c(F)/q >= -epsilon/2.
This contradicts the definition of F because all its outside rows have T<-epsilon. QED.

**Theorem 115.2 (diffuse true stationary approximation).** There exists ONE genuine row probability nu over actual labeled rows with
    sum_j nu_{z,j} <= c_z/c0                                 (115.1)
for every physical center, and with A(x)=E_nu ell(x),
    E_nu a <= q epsilon,
    sum_x |p m_x A(x)-pi_x| <= 2 epsilon.                    (115.2)
The probability law uses true original rows, including their physical centers and labels.

Proof. For every h of Lemma115.1, restrict and normalize the center tariff on its high-row center stock, and at each such physical center choose a true row with T>=-epsilon. This law belongs to the convex compact set of row probabilities satisfying (115.1); its expected T>=-epsilon. The h-domain is the convex compact cube with m mean zero. Finite bilinear minimax gives one nu such that E_nu T(h)>=-epsilon for all h. In particular
    E_nu a/q + p inf_{k real} E_m |A-theta-k| <= epsilon.  (115.3)
Indeed the negative minimum of the centered bounded test is its weighted L1 distance from a constant (use the weighted median, and choose values at ties to make the test centered). Write d=E_nu a>=0. The signed mean E_m(A-theta)=-d/p. For every k, E_m|A-theta|<=2 E_m|A-theta-k|+d/p by the mean bound on |k|. Taking inf in (115.3), d<=q epsilon and p E_m|A-theta|<=2 epsilon (q<=1/2). QED.

For fixed epsilon lower bounds p^{-C} and lambda bounded, c0 has a polynomial lower bound in p. More generally the exact quantitative cap is c0^{-1}=24/(epsilon min(1/2,epsilon/(8lambda))). The proof uses the actual ability to delete a small physical center stock, not an asserted diffuse representation of the old stationary field. The latter could be supported by very few saturated centers; the approximate representation here may use near-active rows. No uniqueness of row law is assumed. The proof does not imply the exact stationary field has a perfectly diffuse law for epsilon=0.

## 3. Physical active receipt on the original Hall receiver stock

Write nu_{a,open} for the genuine open-row part. Define
    L(a,z)=p nu_{a,open} m_z 1_{G_sparse(a,z)=1}.
Include the atom part L_atom(a,z)=p nu_{a,atom} m_z 1_{a=z} temporarily. The respective entries are distinct-center literal sparse edges and literal diagonal pairs. Their combined receiver marginal is tilde pi_z=p m_z A(z); it is a subprobability of total mass 1-E_nu a. It approximates original pi in L1 within 2epsilon. Their combined center marginal is <=nu_a, and each true open edge has
    L(a,z) <= (p/c0)c_a m_z
           <= (p(1+lambda+p)/c0)m_a m_z.                   (115.4)
Atom mass is at most p max_z m_z, so can be discarded at that actual cost even if many centers use atom rows.

Import R114.2 on the exact disjoint original X,Y: obtain true signed tag flows f_{x,e,z} with source demands d_{x,e} and shared receiver cost s m_z+xi pi_z. Let g=sum d_{x,e}. Split each receiver's combined flow proportionally into ordinary part up to s m_z and active remainder <=xi pi_z. Ordinary total <=s m(Y). Clip only the active part into xi tilde pi_z capacity, proportionally across actual incident source tags. This deletes at most 2xi epsilon total. Let the retained active array be f'_{x,e,z}. Disintegrate over the ACTUAL row centers and types by
    T(x,e,z,a,j)= f'_{x,e,z} L_j(a,z)/tilde pi_z
when tilde pi_z>0, and zero otherwise. Here L_open=L, L_atom as above. Sum over a,j preserves the retained signed original f' exactly. Sum over x,e is bounded by xi L_j(a,z), so the active budget is paid once, across all source tags and both signs. Drop atom cases.

**Theorem 115.3 (active receipt).** The resulting genuine nonnegative law of records (x,e,z,a) has mass at least
    [g-s m(Y)-2xi epsilon-xi p max m]_+.                    (115.5)
Every record has x,z in the original specified banks, G_original(x,z)=e, and genuine sparse-sign adjacency a,z, a distinct from z. Its active-arm projections obey
    sum_{x,e}T(x,e,z,a)<=xi L(a,z)
             <= xi p(1+lambda+p)m_a m_z/c0,                (115.6)
and its center unary <=xi c_a/c0. Both actual bank unaries along the original f' are preserved or diminished and remain under their original old-price bills. The physical a can equal x when e is the sparse sign; no additional distinctness or cross sign between a,x is asserted. For opposite e they necessarily differ. This is an auxiliary actual receipt, not a native cap for x,z.

No independence of centers and source tags is assumed; the conditional kernel is the actual common receiver law obtained by minimax. The original source signs and receiver labels never move.

## 4. Same-bank active return and quantitative limitation

Consider one required sign e equal to the chosen sparse sign. Let X,Y carry actual bank priors sigma,tau with m|X<=D_X sigma, m|Y<=D_Y tau, D_X,D_Y>=1. Let zeta be mass of records T with that e and center a in the SAME specified X bank. Project onto (a,z), summing over x. These are literal required-sign pairs in X times Y. By (115.6) and the row cap, after dividing by
    C=max(1, xi p (1+lambda+p) D_X D_Y / c0),
this is a feasible original native sublaw: arc bound <=sigma_a tau_z, hence <=sigma_a tau_z/max(w_e(a),w_e(z)), because old prices<=1. Center unary <=xi c_a/c0<=xi(1+lambda+p)m_a/c0; receiver unary <=xi tilde pi_z<=xi p m_z. The same C covers these unaries. Consequently the desired native optimum on the **unchanged** banks satisfies
    n >= zeta/C.                                            (115.7)
This conclusion permits a different physical label within X, as allowed in the two-bank gate; it does not preserve an externally pinned x. For an opposite-sparse-sign target the active arm has the wrong required sign, and (115.7) cannot be applied. Even for sparse sign, if all true centers lie outside X their paid cap is on a foreign interface and is NOT a native return. This is the first remaining issue, not a proof of universal G(C).

In R114's concentrated-active-cover branch, the old receiver active measure on the actual cover is >=kappa c/(2xi). Choosing epsilon small relative to kappa c/xi ensures this active measure remains visible under the genuine diffuse approximation. More explicitly tilde pi(C_Y)>=pi(C_Y)-2epsilon. This controls the accuracy required of the row law on that physical stock; it does not force any of its active centers into the required source bank. Nor does an arbitrary Hall demand always have large active part; (115.5) records precisely the ordinary and approximation deductions.

## 5. Audit and open implication

Finite deterministic JS checks: 2,989 randomized actual score-deletion residual inequalities and KL bounds; 300 eight-label actual row-law examples checking 19,200 physical active arc caps, 2,400 center unaries, and 36,000 tagged active receipt cap/sign inequalities. The finite minimax and score derivations are mathematical arguments, not conclusions from tests. The examples do not assert existence of a full hard optimizer; no Lean certificate or new agent run.

Unlike R112/R113 the new approximate stationary row law has **paid physical center identities** and both coordinate caps for actual active edges, without requiring mandatory old rank occupancy to prove Theorem 115.2. It addresses the high-activity mechanism identified by R114. The first open implication remains to force original-bank required-sign return (possibly with other fixed role-compatible centers) from the fixed-H restriction and these new active/foreign receipt alternatives, or to derive strict original score gain when the required source cannot be reached. The arbitrary-H native gate of R62 remains unproved. Narrow-role width OPEN; general EH OPEN.
