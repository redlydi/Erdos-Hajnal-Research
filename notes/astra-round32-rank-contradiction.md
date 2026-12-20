# Round 32 · Correlated clique ranks and the cost of deleting a support

All quantities here refer to [the same weighted graph](../proofs/astra-round32-strict-overlap-final.md). Use $q_0,d,C,H,\eta$ from [Theorem 2](astra-round32-common-apex-mass.md). We give a literal corner theorem, a separate estimate for actual optimizer deletions, and a flow on the edges that their posterior witnesses have to pay.

## 1. Two thin private wings

**Theorem 3.** For all sufficiently late members with $g(p^{-H})\ge0.99$ there is an actual planted history and a single eligible apex seeing all three wings. This conclusion needs no lower bound on either private mass. If the second condition of (7) holds we have the quantitative law of Theorem 2. In the remaining case this proof gives literal existence. The numerical premise need not hold on the full optimizer sequence.

Suppose there is no literal corner. By Theorem 2 and (9) of the common-mass note, the event
$$
\mu(Q_{ab})\ge p^{-q_0},\qquad \mu(P_{ab}),\mu(R_{ab})<p^{-d}      \tag{15}
$$
has probability at least $3/4$. Fix one true $Y_0$ where it has conditional probability at least $3/4$. Here the two marker priors are genuinely independent and each is dominated by $p^{D_*+h}\mu$. By averaging, the $a$ with conditional row fraction at least $1/2$ have mass at least $1/2$. Some $b_0$ then has good neighbors among those rows of prior mass at least $1/4$. Let $A_0$ be these neighbors, fix $a_0\in A_0$ and take $B_0$ to be the good row of $a_0$. Every cross pair in $A_0\times B_0$ is in the planted support because all labels see this same $Y_0$. We do not require (15) on that entire rectangle.

Put $U=D\cap N(b_0)$ and $U_z=D\cap N(z)$. Then
$$
\mu(U)\ge p^{-q_0},\qquad
\mu(U\setminus U_z)\le 4p^{-d}\quad(z\in A_0\cup B_0).             \tag{16}
$$
For $A_0$ this follows through $b_0$. For $B_0$ compare first with $U_{a_0}$ and use the two differences from (15). Use the two conditional marker probabilities normalized on $A_0,B_0$.

Draw a clique packet on $U$ with weighted inclusion $b_U\mu_U$, $b_U=(1-s)K\mu(U)^s>0.98$. For each label $z$ the expected $v$-weight in the packet missed by $z$ is at most $4p^{-6}$ by (16). With probability $1-O(p^{-6})$, on **both** sides fewer than $1/10$ of the prior mass miss more than $1/100$ in weight, by two applications of Markov. Meanwhile the packet has weight at least $9/10$ with probability at least $0.8$, since its weight is at most one. Choose a single clique $C_0$ satisfying all three tests. Discard the indicated high-loss markers. The retained sides $A_1,B_1$ each have mass at least $p^{-(D_*+h)}/5$.

## 2. A prefix of one physical clique

On $C_0$ put $H_z=C_0\setminus N(z)$ for each retained marker. These are actual missing labels. For opposite markers $a,b$ the holes are disjoint or nested. Otherwise choose
$$
x\in H_a\cap H_b,\qquad
y_1\in H_b\setminus H_a,\qquad y_2\in H_a\setminus H_b,\qquad
y_+\in C_0\setminus(H_a\cup H_b).
$$
The last set has weight at least $0.9-0.02$. These are four distinct labels of the same clique in $D$. They have the four required words $00,10,01,11$ and all three apex edges. The guards are distinct and outside $D$. This would be a corner. No sign inside one bank is used.

Starting with $C_0$, repeatedly intersect every hole with the remaining clique, select one of greatest remaining $v$-weight and remove its remaining part. Keep the identity and side of that marker. If this stops before removed weight $1/3$, every retained marker sees all of the rest. The old clique budget is exceeded since $\omega(A_1)\ge0.99$ and the remaining weight exceeds $0.9-1/3$.

Otherwise stop at the first prefix of removed weight at least $1/3$. Its union $S$ has weight at most $1/3+1/100$. Some one side, say $A_1$, supplied parts with union $S_A$ of weight at least $1/6$. For **every** $b\in B_1$ whose hole meets $S_A$, look at a step where this occurred. At that step the two remaining holes were still nested if intersecting. The opposite one was no larger than the chosen one. Strict positivity of all weights forces inclusion, including in the tie case. Therefore the whole original $H_b$ lies in $S$, allowing earlier removals.

Split $B_1$ by whether its hole meets $S_A$. One part has mass at least $p^{-(D_*+h)}/10\ge p^{-H}$. The disjoint part is complete to $S_A$. The meeting part is complete to $C_0\setminus S$. Use the actual maximum clique of the larger part and the actual indicated subclique. In either case
$$
1\ge\omega(V)\ge
g(p^{-H})+\min(1/6,\ 0.9-1/3-1/100)>1.15 .                    \tag{17}
$$
This is a strict excess in the original clique budget. It uses no estimate for the mass of one atom-truncated donor block. Both payments use a fixed physical clique, and only **one** of the two alternatives in the minimum is charged.

The proof would still work with parameters giving packet income greater than a chosen clique threshold by a fixed margin, small individual holes, and a positive excess in (17) with the corresponding constants. In particular no asymptotic assumption $t\log p=o(1)$ has been inserted into the full problem. Small positive integrals do not give exact nesting. Four labels in one random clique have correlated inclusions, and the unary packet estimate cannot be multiplied four times. This is the quantitative limitation of this step.

## 3. A proper-support inequality on the actual optimizer

In this section assume the full score hypotheses from (2) of the main proof. Put $\theta_i$ equal to the convex mixture of active row indicators in the [original stationarity identity](https://github.com/redlydi/Erdos-Hajnal-Research/blob/aa5c84ba7ed91d0088025f30620a8a92d847e7b3/notes/dot2-round23-entropy-prime-cover-lift.md), $\pi_i=p m_i\theta_i$, and $\Lambda=s\mu+\xi\pi$. Thus $\pi$ is a probability, $\Lambda(V)=t$, and $\pi\le p\mu$. The stationarity relation in the notation of this round is
$$
s\log(1/m_i)+\log(u_i v_i)=q^{-1}\log\Psi-\xi\log p-\xi+\xi p\theta_i.
$$
Indeed on the sparse branch the penalty is the maximum of finitely many linear rows inside the logarithm. At an interior maximum the convex hull of the active gradients projected to the probability tangent space contains zero, since strict separation would give an increasing direction. Averaging the resulting equation fixes the constant and $\sum m_i\theta_i=1/p$.

For $W$ of mass $a<1$, compare at the actual conditional prior on $E=V\setminus W$ with the old weights divided by their two actual ranks. For $0<a<1$, minimality and $y_E\le 1/(p(1-a))$ give
$$
\log P(E)\ge q^{-1}\log\Psi+t\log(1-a)
                     +\xi\frac{a-\pi(W)}{1-a}.                    \tag{18}
$$
This follows by averaging the displayed stationarity identity over $E$, adding $s\log(1-a)$ for the conditional entropy and subtracting $\log P(E)+\xi\log y_E$. In particular, using $-\log(1-a)\le a/(1-a)$ and $1-z\le-\log z$,
$$
1-\alpha(E),\ 1-\omega(E)\ \le\ 1-P(E)\ \le\ \frac{\Lambda(W)}{1-a}.       \tag{19}
$$
The last bound holds for $W=\varnothing$ by saturation. At uniform active load $\pi=\mu$ the last term of (18) is zero. Dropping the active term before averaging would instead lose an extra factor $e^{-\xi}$ in the near-full floor. That loss hides the violation exhibited in the main proof. The near-full calculation refines the use of inherited floors here and is consistent with the residual entropy calculation in Dot-2 Round 23 §5.3.

**Additional joint regime.** For a fixed actual pair with all three wing widths $w_i\ge p^{-d}$, put $b_i=(1-s)K w_i^s$. For the corresponding cold sets $E_i$ defined by $n(x,F_i)<\eta$ inside $X_{ab}$, (11) gives $1-\alpha(E_i)\ge b_i(1-\eta/w_i)$ directly. Apply (19) with $W=V\setminus E_i$ when $E_i$ is nonempty. This gives
$$
J(a,b)\ge \eta^3\left[1-p^{-c}-2/p-
             \sum_i\frac{t}{b_i(1-\eta/w_i)}\right]_+ .           \tag{20}
$$
For example $\min_i b_i\ge 12t$ gives $J\ge\eta^3/2$ for large $p$. On any planted set of such pairs of probability at least $p^{-j}$ the direct law of Theorem 2 has mass at least $p^{-j-3H}/2$ with the same projection ceilings. This application does not need $g(p^{-H})\ge0.99$. The restriction to three broad stocks and the income test are real conditions.

## 4. Paying a variable posterior with one saturated budget

Use [Round 31 §4](../proofs/astra-round31-strict-overlap-closure.md) on a fixed real $b$. Write $\gamma$ now for its **normalized** private transport, $\sigma$ for its second marginal, $m$ for the mass before normalization, and $\tau$ for its source cap before normalization. Thus $\sigma\le\mu/(mb_1)$ and $\gamma(a,z)\le\tau_a m_z/(m u_z)$. Write $L_x$ for the actual marks missed by $x$ with the designated strong common and weak first private contact ($n_2(x,P_{ab})<\delta_0$). Here $n_2$ uses the Round 31 weights $m_z^{1-2s}$. Put $h_x(z)=\Pr_\gamma(a\in L_x\mid z)$ and fix $0<\theta\le1$. This scalar $\theta$ is unrelated to the active-row vector. Then
$$
\sum_{z\in N[x]}\frac{\sigma_z}{u_z}h_x(z)
 \le\frac{\delta_0}{mK^2}.
$$
Indeed the diagonal has incompatible $a$ signs. Expand the posterior, use the actual private edges and $u_z\ge K m_z^s$ twice. This is a joint statement at the tested $x$.

Set $b_*=(1-s)K(mb_1)^s$, $e=\delta_0/(mK^2\theta)+\max_z m_z/u_z$. For $T$ any subset of the donor support put
$$
c_T(x)=\sum_{\substack{z\in T\cap N(x)\\h_x(z)<\theta}}\sigma_z/u_z,
\qquad W_T=\{x:c_T(x)>\kappa\},\quad \kappa>0.
$$
For diagonal costs below use the following convention. When the packet has weighted marginal $b_*\sigma$, an overlap at $x$ can be paid by discarding the **packet copy** of weight $u_x$, at mean cost $b_*\sigma_x$. For a fixed stable witness $I$ this sums to $b_*\sigma(I)$. Instead of assuming this small for an arbitrary $\sigma$, take
$$
e'=\delta_0/(mK^2\theta)+\max_z\frac{m_z}{mb_1 u_z}.
$$
Indeed $\sigma(I)\le\max_z(m_z/(mb_1u_z))\sum_{x\in I}u_x$. The ordinary $e$ above would correspond to a matched second packet and is not used for a fixed witness.

Take a true maximum stable set $I$ in $V\setminus W_T$. Independently use a single packet of weighted inclusion $b_*\sigma$ restricted to $T$. Delete conflicting labels of $I$ for positive edges, once each, and a duplicate packet copy for equality if necessary. The cold posterior bill per source label before its weight is at most $b_*\kappa$, the high posterior bill at most $b_*\delta_0/(mK^2\theta)$. The real rank inequality and (19) imply
$$
b_*[\sigma(T)-\kappa-e']\le 1-u(I)
 \le\frac{\Lambda(W_T)}{1-\mu(W_T)}.                             \tag{21}
$$
For $\mu(W_T)=1$ use the next bound directly. In particular any strict reverse of (21) supplies a definite excess using this specific $I$. Rearranging, since $\sigma(T)\le1$,
$$
\sigma(T)\le \kappa+e'+\ell(W_T),\qquad
\ell=\mu+\Lambda/b_* .
$$

**Consequent flow.** There is one sublaw of mass at least $1-\kappa-e'$ on distinct real positive pairs $(z,x)$ with $h_x(z)<\theta$, first marginal at most $\sigma$, second at most $\ell$, and edge ceiling
$$
\frac{\sigma_z\ell_x}{\kappa u_z}.                               \tag{22}
$$
For any cut $T,C$, the crossing edge capacity is $\sum_{x\notin C}\ell_x c_T(x)/\kappa\ge\ell(W_T\setminus C)$. Add the target cost $\ell(C)$ and the source cost $1-\sigma(T)$. These are all finite cuts. The cap has total $\ell(V)=1+t/b_*$. In particular the second marginal has missing mass against $\mu$ of at most $\kappa+e'+t/b_*$, by bounding its excess over $\mu$ by $t/b_*$. A fixed forbidden apex set $Z$ may be dropped for a further loss at most $\ell(Z)$. This latter cost includes the actual $\pi(Z)$, which can be much larger than $\mu(Z)$.

This argument uses real positive conflicts, with equality paid separately, and a single optimizer. It controls the possible concentration of the residual flow. It does not force its destinations to have both of the missing private and common signs at a shared history. In particular $h_x(z)$ may vanish on every actual residual edge in the literal absence case. Neither (19) nor (21) proves that a cut with the required strict reverse always exists.

## 5. Quantitative audit of the two thin wings

Here is what survives without assuming literal absence in §1. The conclusion distinguishes an actual six-label law from an unavoidable repeated $00$ contact. It explains a possible failure of replacing nesting in §2 by approximate nesting.

Suppose $g(p^{-H})\ge0.99$ and the second condition of (7) fails. Construct $U,A_0,B_0$ as in §1 for a $Y_0$ with conditional (15) probability at least $3/4$. Such labels exist since (15) has probability at least $7/8-p^{-6}$. Keep one such label fixed. All pairs below are supported by this same planting. Put $w=\mu(U)$ and $L_2=2H+10$.

**Claim.** There is a sublaw of mass at least $0.9$ on actual triples $x,a,b$ with $x$ missed by both marks, with the following simultaneous properties. On one fixed $U_0\subseteq U$, each such $x$ has common-positive neighbor mass at least $p^{-q_0-2}$ and
$$
\nu_2(N(x)\cap U_0\setminus N(a)),\
\nu_2(N(x)\cap U_0\setminus N(b))\ge p^{-L_2},\qquad \nu_2(i)=m_i^{1-2s}.
\tag{23}
$$
Every projection of the sublaw has a ceiling $p^{4H}$ against the product of $\mu$ on the apex and $\nu_1$ on retained markers. Either a joint corner law of mass at least $0.4$ has all six-role projection ceilings $p^{4H+2L_2+q_0+6}$ against $\nu_2$ products, or on mass at least $0.5$ of this same sublaw the apex has an actual further $00$ neighbor stock inside $U_0$ with $\nu_2$ mass at least $p^{-L_2}/2$. On this latter alternative the two $00$ labels both have broad common-positive contacts with respect to the same $a,b$. The base marker distribution here can change from its planted prior. This is a capacity test on supported pairs, without a claim about (12) of Round 31.

**Proof.** The deletion scan of (13) on $U$ gives unordered edge weight at least
$$
D=e^{-1}p^{-1}(w/2)^{2+\lambda}.
$$
Repeatedly remove any vertex with remaining internal degree mass below $D/(2w)$. Total deleted edge weight is at most $D/2$, so there is a nonempty $U_0$ of minimum degree mass at least $D/(2w)\ge 2p^{-q_0-2}$ eventually. Its mass is at least this large. By (16) and $d=q_0+6$, at every vertex of $U_0$ all but at most $8p^{-d}$ of that degree sees both markers, uniformly over $A_0\times B_0$.

Use the conditional original probabilities $\rho_0,\rho_A',\rho_B'$ on $U_0,A_0,B_0$. Each of the corresponding clique packets can be thinned to the same income $b'=0.98$. On genuine negative pairs between $U_0$ and $A_0$ there is flow of mass at least $2-1/b'$ with margins bounded by the two priors and capacity
$$
b'\rho_0(x)\rho_A'(a)/\max(v_x,v_a).
$$
Indeed on every cut $S,T$ independently draw the two clique packets restricted to $S,T^c$. Remove the cheaper endpoint on every nonedge conflict. Expected rank at most one gives
$b'(\rho_0(S)+\rho_A'(T^c))-(b')^2\sum_{S,T^c}\rho_0(x)\rho_A'(a)/\max(v_x,v_a)\le1$,
where the sum uses only the conflicting pairs. This is the asserted cut inequality. Apply the same proof to $B_0$. Disintegrate both flows against the original $\rho_0$ and use the product of their successful subkernels at that **one** $x$. Since the two row masses are in $[0,1]$, the resulting total is at least $1-2(1/b'-1)>0.95$. The upper projection bounds follow from $\mu(U_0)\ge p^{-q_0-2}$, $\mu(A_0),\mu(B_0)\ge p^{-(D_*+h)}/4$ and $v_i\ge K m_i^s$. For an omitted marker retain only its row bound of one.

The crucial test is internal to the negative fiber. On **any** actual $F$, let
$$
E=\{x\in F:\nu_2(N(x)\cap F)<p^{-L_2}\}.
$$
For $z\le M$ set $E_z=E\cap\{m_i\le z\}$. Every internal open degree mass there is at most $p^{-L_2}z^{2s}$ and every atom is at most $z\le p^{-L_2}z^{2s}$ for large $p$. Applying the actual degree floor to $E_z$ yields
$$
\mu(E_z)\le (ep^{1-L_2})^{1/(1+\lambda)} z^{2s/(1+\lambda)} .
$$
Integrating the atom distribution as in Theorem 2 gives
$$
\nu_1(E)\le \frac{2}{1-\lambda}(ep^{1-L_2})^{1/(1+\lambda)}
 M^{2s/(1+\lambda)-s}.
$$
In the negative flow for fixed $a$, use the opposite endpoint of the edge ceiling, $1/\max(v_x,v_a)\le1/v_x$, to pay this estimate with $F=U_0\setminus N(a)$. The total loss is at most $\nu_1(E)/(K\mu(U_0))$ with the uniform bound just derived, hence $o(1)$. Repeat with $b$. This proves (23) and the mass claim.

The two contacts in (23) are respectively $01$ plus $00$ and $10$ plus $00$. If the $00$ contribution is below $p^{-L_2}/2$, each private norm is at least $p^{-L_2}/2$. At those same triples use conditional $\nu_2$ on the private neighbors and conditional $\mu$ on the common neighbors. Their three costs are bounded by $2p^{L_2},2p^{L_2},p^{q_0+2}$, giving the asserted joint projection ceilings. If these triples have mass less than $0.4$, the other alternative holds. No common negative label is treated as a private one. The internal estimate for $E_z$ would fail if $x$ were outside the fiber $F$, which is precisely why it does not by itself control a difference of two holes.
