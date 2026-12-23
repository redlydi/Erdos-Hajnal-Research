# Round 97 — Conditional rate–distortion gate inside the actual ineligible cofiber

**PARTIAL / Narrow-role width OPEN.** A new conditional information criterion converts any sufficiently accurate compressed decoder of the *actual ineligible subgraph in the reached role bank* into full original atom-power width. No ordinary-width/ordinary-unary assumption and no globally fixed deleted tester set. A cold full LP therefore enforces an information–distortion tradeoff on almost all original reached histories at every fixed precision exponent. This strengthens the exact bounded-signature gate in the specific case where testers are candidates in that SAME role bank. It does not show general H-freeness provides the decoder.

HEADs: Dot1 8e407eb53bd238529aab70f98fb31c6609a9ae82 (R68); Dot2 4d24955068e8b4bc73ab348a46ca283401041755 (R49); Dot3 b9eba8cc7dad8167e59c3d7c7d8920288cc7b29c; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Read new Dot1 R68 physical activity-paid receipts, conditional module-collapse §5 and audit, Dot2 R49 original price lists and code obstructions. Use original rank floors and actual grade replay R90, not Strict Overlap or new optimization.

## 1. Imported results and exact missing issue

Dot1 R68 §5 obtains actual same-history distinction with bounded exact ineligible signature count on a broad marginal stock, using global mark deletion and real module collapse. Its caveat about history-dependent tester caps is real: those marks do not produce one globally cheap deletion. We take a different input here: the actual candidates for ONE role inside one literal reached cofiber, and the ineligible stock is a subset of THESE candidates. We can prove a rate–distortion obstruction directly on each conditional grade, without needing a global module. This argument does not supersede R68's external-tester conclusion.

Dot2 R49 §1 bounds W=uv at atom scale after actual active clipping on paid unary, and §2 gives list-rent-to-flow under measured joint tag product-density. The list cost by itself does not control entropy of the list ID (a deterministic singleton-list decoder can have high entropy while every list rent <=1). R49 §3 supplies low fixed-complexity code obstructions; it does not assert arbitrary fixed H forces a low-complexity code. Our new criterion measures conditional mutual information of a stochastic code and actual bit error on the same ineligible graph; it permits arbitrary message alphabet and approximate signatures. For exact finite signatures entropy of the message is controlled by its count. No claim that bounded old price rent makes decoder information small.

## 2. A weighted row-ball bound with equality paid

Work with actual set U inside the original owner. Let sigma be any probability on U. Suppose maximum ordinary homogeneous size in G[U] in either sign is <=L (integer L>=1), max sigma_i<=b. For any binary word c:U->{0,1} (not assumed to be a real row), open simple adjacency G(x,y) (G(x,x)=0), define
    d_sigma(x,c)=sum_{y in U} sigma_y 1_{G(x,y) != c(y)}.
**Lemma 97.1.** For any r>=0,
    sigma{x:d_sigma(x,c)<=r} <= min(1,2L(r+b)).              (97.1)
The same holds if the word is defined on a larger actual bank and restricted to U.

Proof. Partition the ball into S_e according to c(x)=e for e=0,1. Let q_e=sigma(S_e)>0. Consider two independent labels with law sigma conditioned on S_e. The probability of failure of a DISTINCT pair in sign e is at least 1/L. Elementary weighted Turan proof: maximize ordered desired-distinct pair density on the probability simplex. If two positive-weight labels are not joined in the desired-sign simple graph, move their combined weight to the one having larger weighted desired row; objective not decreased because no loop or cross term for this pair. Repeat to obtain a clique support of size at most L. On that support density <=1-1/L by Cauchy. It follows that every original probability has failure >=1/L. This includes equality as failure for BOTH signs.

For a fixed x in S_e the sigma-mass of y in S_e failing the bit e is <=r because c(y)=e; additional collision failure <=sigma_x<=b (already included for e=1, safely overcharged). Divide by q_e and average x conditional on S_e to get 1/L<= (r+b)/q_e, hence q_e<=L(r+b). Sum. No transferred rank or new representative. QED.

Here the bound concerns row distance measured under the actual conditional prior of U itself. It is false to use an unrelated tester distribution as if rows on U were tested.

## 3. Exact information bound for arbitrary stochastic code on the same U

Choose X from sigma, then any finite-valued message C from an arbitrary actual conditional kernel given X. Given C=c predict a binary word w_c on U. Independently of X,C choose a test label Z from sigma. Define the actual average error
    err=Pr[G(X,Z) != w_C(Z)] = E d_sigma(X,w_C).
Let I=I(X;C) in nats. For every r>0 put beta=min(1,2L(r+b)).
**Theorem 97.2.**
    I+log 2 >= (1-err/r)_+ log(1/beta).                     (97.2)
A deterministic K-word code has I<=log K; no need to be deterministic. In particular with residual bit entropy
    h_res=H(G(X,Z)|C,Z)
the same bound applies with err replaced by h_res/(2 log 2), using a Bayes predictor on these actual inputs.

Proof. For the joint law of X,C the event S={d_sigma(X,w_C)<=r} has probability q>= (1-err/r)_+. Under the independent comparison sigma × law(C), lemma97.1 gives event probability q0<=beta. Relative entropy of joint law from that independent comparison is I. Apply the log-sum inequality on S and its complement: I>=q log(1/q0)+(1-q)log(1/(1-q0))-h_2(q)>=q log(1/beta)-log2, using continuous conventions if q0=0. This proves (97.2). For each C,Z, Bayes bit error min(t,1-t) <=h_2(t)/(2 log2) by concavity of binary entropy on [0,1/2], so the Bayes predictor gives the entropy version. QED.

The independent test label Z here is an actual candidate drawn from the SAME sigma, not an actual pinned partner from a different role and not an independent copy of a dependent given-history endpoint. Each code may depend on the entire fixed original history; the rate refers to the NEW trial candidate X, not information about the already exposed original label.

## 4. All-grade cofiber application with original full-record projection ceilings

Fix h>=2 original disjoint role banks, all literal induced signs and fixed external pins. P a true subprobability on genuine full records of mass a0>=p^-A0 and proper nonempty projection caps
    P_I <= p^A prod m_x^(1-ds)
for fixed A,A0,d>=0. As in R90 select a finest (smallest old atom) role X on at least 1/h of P; fix one other required-sign role Y (sign e). Preserve both role banks. Let b_sep be the actual other h-2 labels. With their actual separator marginal beta(b_sep), discard histories where beta(b_sep)<(a0/(8h))prod_{z in b_sep}m_z. Actual loss <=a0/(8h). In each surviving separator grade the X atoms by a=M0 exp(-j/s), atoms in (a exp(-1/s),a]. Discard conditional grades of mass gamma<a^s; their total conditional mass <=M0^s/(1-e^-1)=o(1). The resulting actual Q has mass >=a0/(2h) eventually. If starting with an actual cover-avoiding substock of mass a0-o(a0), same constants work; no requirement of an already warm full projection.

Let nu=nu_{b_sep,a} be its actual X conditional grade law, BEFORE any additional history selection depending on y. The true proper face consisting of b_sep and X gives
    nu(z)<=D_a m_z,    D_a=C0 p^(A+A0) a^(-Es),
    C0=8h exp(d(h-1)), E=d(h-1)+1, T_a=p D_a.               (97.3)
Indeed on original retained rows X is finest, all separator atoms >=a exp(-1/s), and divide by beta(b_sep) gamma. Thus every inverse old-atom normalization cost is absorbed at the same actual grade. Every label of nu satisfies all required bits to frozen separator and external pins on the original role bank.

For each actual history r of Q with actual kept y in Y, put
    V(r)=nu{z:G(z,y)=e},    B_r={z in supp nu:G(z,y)!=e}.
B_r is the ineligible stock INSIDE the candidate role bank. If V(r)<1/2, let sigma_r=nu(.|B_r), actual probability. Give X_trial (a new actual candidate, not the original recorded x) law sigma_r. On this physical candidate stock the old singleton floor W_z>=K m_z^s implies u_z,v_z>=K m_z^s, since both u,v<=1. Therefore max ordinary homogeneous size <=L_a=ceil(e K^-1 a^-s), each label of the grade having m_z^s>e^-1 a^s. Also max sigma_r<=2D_a a. No need K to be polynomially bounded away from zero beyond K>=p^-2 eventually.

Fix any F>4, constant independent of p and grade; take radius r_a=T_a^-F. Uniformly at the hard scale, 2D_a a=o(r_a), since 2D_a a T_a^F is a fixed p-power times a^(1-(F+1)Es)=o(1). Moreover
    2 L_a(r_a+max sigma_r)<=4 L_a T_a^-F,
    log(4L_a)<=4 log T_a
eventually: log L_a<=O(1)+2log p+s log(1/a), T_a>=p a^-Es and E>=1. Thus (97.2) yields for ANY actual code predicting rows on B_r, with rate I_r and distortion err_r measured under independent sigma_r test label,
    1 <= (I_r+log 2)/[(F-4) log T_a] + err_r T_a^F
                     whenever V(r)<1/2.                    (97.4)
Indeed if err_r/r_a>=1 trivial, otherwise divide (97.2) by (F-4)log T_a. Same bound with err_r replaced by H(G(X_trial,Z_trial)|C_r,Z_trial)/(2 log 2), all variables on this true history. A larger F is a stricter accuracy requirement; it is not legal to infer such distortion from a fixed finite approximation. For exact signatures one may use err_r=0, I_r<=log(number of true signature classes in this bank/grade). Codes may be history-dependent and stochastic. No need to bound the number of histories, number of grades, or s^-1.

## 5. Direct width theorem and exact cold inequality

Define code cost A_r=(I_r+log2)/[(F-4)log T_a]+err_r T_a^F on V(r)<1/2, and A_r=0 on the other histories (no decoder required on warm histories). Suppose any actual collection of such decoders satisfies
    (1/|Q|) sum_r Q(r) A_r <=1-eta0                       (97.5)
for some eta0>0 (inverse-polynomial suffices). Then at least eta0 |Q| of actual source mass has V(r)>=1/2, by (97.4). On those actual histories set
    L(r,z)=Q(r) nu_{b_sep,a}(z) 1_{G(z,y)=e,z!=r_X}.
All physical labels remain in original banks; all other roles, actual separator signs and pins unchanged. Distinct by disjoint banks and explicit exclusion of old x, and required X-Y sign literal. max nu<=D_a a=o(1) uniformly; hence total true replay mass >=eta0 |Q|/3. Its conditional tester/replacement kernel has entry <=C0 p^(A+A0) m_z^(1-Es), by m_z<=a in (97.3). Push each row to the true new record replacing X. Every nonempty projection not containing X inherits the actual original proper cap. For one containing X, multiply its new kernel cap by the original proper face cap of the retained roles (empty face <=1); this includes the FULL projection. Thus explicit enlarged cap p^A1 prod m^(1-Es) is valid with
    A1=2A+A0+ceil(log_2 C0)+2.
No stochastic rank-cost estimate or positivity of a nominal quotient used. This is a true polynomial full-law width on the SAME fixed banks, whenever eta0>=p^-D with D fixed.

Conversely, let M be optimum of the exact full LP with at least these enlarged caps. Every history with V>=1/2 contributes this legal replay, so Q-warm mass <=3M. It follows unconditionally for every such code collection on actual ineligible stocks that
    (1/|Q|) sum_r Q(r) A_r >= 1-3M/|Q|.                    (97.6)
If M=p^-omega this lower bound tends to 1. Thus at every chosen fixed precision F, cold width forces a precise original conditional information–distortion tradeoff on essentially the entire retained history mass. For example, any fixed C, if on polynomially many actual histories one has I_r<=C log T_a and err_r<=T_a^-F/4 with F>4+4(C+1), (97.4) fails eventually on all those ineligible branches. Equivalently a predictor of that rate/precision on each candidate cofiber with V<1/2 is impossible in a cold LP. A true Bayesian conditional entropy bound at that scale works equally well. The argument does not merely test the information of an original legal endpoint given its partner; the predicted rows are independent candidate trials restricted to the ineligible stock, as defined in §4.

## 6. Boundary

This is a rigorous entropy-to-legal-width gate on original fixed banks, with no ordinary cofiber mass threshold, no same-history global deletion assumption and no native-price comparison required. It broadens an exact bounded ineligible signature count to stochastic approximate decoders at arbitrary fixed atom-power precisions. The first open implication remains whether arbitrary fixed H and the full exact owner force a decoder meeting (97.5) on some reached cofiber, or a different strict original comparison / actual paid legal replay. Rank floor alone forces information complexity of the ineligible induced subgraph, not its compressibility. A decoder which records the trial label exactly has zero distortion but may use entropy of order log(1/a), far above the allowed rate O(log p+s log(1/a)); a bounded-price singleton list does not avoid this. No assumption of polynomial regularity, bounded VC or bounded equality-code dimension follows from forbidding arbitrary H. R96's simultaneously mosaic-free motif law does not yet provide this precise same-cofiber code. Narrow-role width OPEN; general EH unchanged.
