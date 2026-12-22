# Round 40 · The universal positivity gate on the planted banks

**PARTIAL.** We eliminate the choice of *both* incident edge laws in the transported case of R36. A failed joint test forces one sparse exceptional relation between markers and apices. Off that relation the product of the two remaining ordinary degrees at the private donor is charged at the single old donor price. The exceptional relation works simultaneously for **all** replacements of both edge laws. An original-score comparison on the same cut forces the two native degrees to be large on most donors in the R36 moderate range. This gives a price and concentration alternative there, without assuming the R38 posterior budget slack. Failure in that range also forces arbitrarily large polynomial arrays of two simultaneous matchings with the same middle labels and no marker–apex edges, with small homogeneous numbers on all three shores (§5.2). This pattern is not excluded for general fixed $H$.

[Audit and finite checks](../notes/astra-round40-independent-audit.md) · [Handoff and source revisions](../notes/astra-round40-handoff.md)

## 1. What is held fixed

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md), [R36 §§1–5](astra-round36-strict-overlap-final.md), [R38 §1](astra-round38-original-price-joint-closure.md) and [R39 §§1–3,6](astra-round39-unified-original-optimizer-closure.md). In the sparse orientation $+$ is an edge, $-$ a distinct nonedge. Old stable and clique prices are $u,v$, respectively. Both budgets equal one. On the original graph $V$ the objective
$$
 sH(\lambda)+E_\lambda\log(u'v')-\xi\log y_{\operatorname{supp}\lambda}(\lambda)
$$
has maximum $\eta>0$ at $(\mu,u,v)$ and maximum at most zero on every proper support. The radius is the maximum of the largest atom and the smaller maximum open row mass in the two signs. Write $m_i=\mu(i)$, $1/p=y_V(\mu)$, $t=s+\xi$, $K=e^{-\xi}p^{-\xi}$. Work along the hard limit of R35 with $s,\xi,s/\xi\to0$, $p\to\infty$ and $\max m_i\le p^{-(1-o(1))/s}$. A fixed power always means a power of this same $p$.

The original stationary active probability is $\pi$. The upper bound on the joint mean log gain at a probability $\lambda$ on its actual support $C$ is
$$
 B(\lambda)=sD(\lambda\Vert\mu)+\xi\log(p y_C(\lambda))
 +\xi(1-E_\lambda\pi_i/m_i)-\eta {\bf1}_{C\ne V}.
$$
Write $g_v(\lambda)$ for the local optimal clique log gain over the old price. For the maximum old stable weight $\alpha(C)$,
$$
 \alpha(C)\ \ge\ e^{-B(\lambda)+g_v(\lambda)},\qquad
 \alpha(C)\ \ge\ e^{-\xi}\mu(C)^t.                         \tag{40.1}
$$
The first trial divides the old stable prices on $C$ by their actual rank and simultaneously uses the local clique optimum. For the second use $\mu_C$ and $y_C\le1/(p\mu(C))$. The comparisons use the support actually left by a cut.

The target is the **averaged**, possibly sign-restricted planting of R36. All restrictions below take place inside the prescribed banks. At an original plant we use the product marker priors on the R36 restrictions, the common donor source $U$, and its real receipt to $W$. Marker banks and $D$ are disjoint, $U,W$ and the two initial private stocks inside $D$ are disjoint after the R36 allocation. We do not start with a prescribed posterior core. The assertion allows reassembly on the same planting. It does not change a pinned core when the latter is an input.

## 2. A test before fixing either incident law

Consider a transported side with marker $a$, private donor $z$ and apex $x$, of respective probabilities $\tau,\rho,\nu$ on disjoint actual stocks $A,Z,X$. For the other side interchange the marker names. The candidate triples are all actual $az+,zx+$. We temporarily allow $ax+$ and explicitly remove it in §4. Use these seven upper bounds on a single nonnegative array of triples.
$$
\begin{array}{c|c}
\text{projection}&\text{ceiling}\\ \hline
 a,z,x\ \text{separately}&\tau_a,\ \rho_z,\ \nu_x\\
 az&\tau_a\rho_z/\max(u_a,u_z)\\
 zx&\rho_z\nu_x/\max(u_z,u_x)\\
 ax&\tau_a\nu_x\\
 azx&\tau_a\rho_z\nu_x/u_z
\end{array}                                                     \tag{40.2}
$$
Let $L$ be the maximum mass. Neither edge marginal is fixed. In particular a candidate need not have the form of a specified first kernel times a last flow. For a sampled side of R36 the test instead uses the true $zx+$ network with unaries $\rho,\nu$ and the same $zx$ cap. Its marker is already attached by a list.

For the transported test choose deleted unary sets $A_0,Z_0,X_0$, deleted true edge sets $P\subset A\times Z$, $Q\subset Z\times X$, and a relation $E\subset A\times X$. Let $B_z,C_z$ be the markers and apices still joined to $z$ after the unary and incident edge deletions. Take both empty at deleted $z$. Define
$$
\begin{aligned}
 D_0={}&\tau(A_0)+\rho(Z_0)+\nu(X_0)
 +\sum_{P}\frac{\tau_a\rho_z}{\max(u_a,u_z)}
 +\sum_{Q}\frac{\rho_z\nu_x}{\max(u_z,u_x)},\\
 R_z={}&\frac{(\tau\otimes\nu)((B_z\times C_z)\setminus E)}{u_z},\\
 \mathcal C={}&D_0+(\tau\otimes\nu)(E)+\sum_z\rho_z R_z .
\end{aligned}                                                    \tag{40.3}
$$

**Proposition 40.1.** On the named stocks,
$$
                 L\le \min\mathcal C\le7L.                       \tag{40.4}
$$
Indeed, charge a triple first to a deleted unary or incident edge, next to its history in $E$, and finally to its full entry. This proves the first inequality. Conversely take an optimal fractional packing dual of (40.2). Mark each resource of dual weight at least $1/7$. Every triple uses a mark. Use the unary and pair marks as the five deletions and $E$. Each remaining triple outside $E$ has a marked full entry. Thus (40.3) costs at most seven times the dual objective. This also follows by saturating resources greedily to a maximal packing. The minimization contains no packet law.

For two such private systems on the same $W$ let $F$ be the maximum common apex load in total mass. A sampled system is allowed in place of either one. If $F$ is small, a **single** partition $W=W_A\sqcup W_B$ has $L_A(W_A)+L_B(W_B)\le2F$ with the original unnormalized terminal restrictions. Indeed maximize the sum of the pointwise minima, write the minimum by a terminal simplex, interchange the finite convex programs, and assign each terminal to the larger multiplier. On a part of $\mu_W$-mass at least $1/2$ reconditioning the terminal costs at most two, by scaling every array back by that mass. Thus one actual part $X$ has
$$
                  L(\mu_X)\le4F .                            \tag{40.5}
$$
No two terminal partitions are intersected. In particular if this part is transported, its one $E$ works even against choices of the two edge laws made *after* learning the cut.

## 3. What the original optimum forces on this cut

Here is the quantitative step. For a transported part write $h=\mathcal C$, and let $\delta\in(0,1)$, $d>0$. Delete also the markers and apices with $E$-row or column probability greater than $\delta$. Their respective masses are at most $h/\delta$. Continue to use $B_z,C_z$ for the smaller sets. They satisfy
$$
 b_z=\tau(B_z),\quad c_z=\nu(C_z),\qquad
 (\tau\otimes\nu)(E\cap(B_z\times C_z))\le\delta\min(b_z,c_z).
                                                                  \tag{40.6}
$$
Use the original $R_z$ as an upper bound after this trim. Define
$$
 D_A(z)=\sum_{a\in B_z}\frac{\tau_a}{\max(u_a,u_z)},\qquad
 D_X(z)=\sum_{x\in C_z}\frac{\nu_x}{\max(u_x,u_z)} .
$$

Suppose the first receipt already available on $Z$ is a real edge measure with donor marginal $f\rho$, marker marginal at most $\tau$, and the $az$ ceiling of (40.2), $0<f\le1$. This is precisely $f=\ell\mu(Z)$ upon restricting the R36 flat receipt to $Z$ with $\rho=\mu_Z$. The receipt serves only to prove a degree bound. It imposes no conditional law on the triple.

**Theorem 40.2.** For $d\le f/2$,
$$
 \rho\{D_A<d\}\le 2(h+h/\delta)/f .                         \tag{40.7}
$$
Let $T=\{z:D_X(z)<d\}$, $q=\rho(T)$ and take $\rho=\mu_Z,\nu=\mu_X$. For $q>0$ and $X'$ the undeleted apex set of positive mass, put $r=\nu(X')$. On $T$ remove the deleted donors first, writing $T'=T\setminus Z_0$, $q'=\rho(T')$. If $q'>0$, full original optimality requires
$$
 \boxed{\quad
 (1-t)e^{-\xi}\big(\mu(T')^t+\mu(X')^t\big)
       \le 1+\frac{d}{r}+\frac{h}{q'r}.
 \quad}                                                       \tag{40.8}
$$
In particular this is a strict original-score test on the very sets left by the simultaneous cut. The stronger left side obtained by using any two genuine old flat incomes at their conditional priors also holds.

**Proof.** The first receipt loses at most $h+h/\delta$ to the unary and first-edge deletions. Every low row loses at least $(f-d)\rho_z$. For the second assertion the entire positive arc bill between $T'$ and $X'$ at their conditional priors is at most $d/r+h/(q'r)$. The first term counts surviving arcs and the second restores **all** deleted $Q$ arcs on these sets.

By (40.1), on every nonempty $J\subseteq S$ the stable rank is at least $e^{-\xi}\mu(S)^t\mu_S(J)^t$. This implies a law of genuine stable sets on $S$ with exact old weighted incidences $(1-t)e^{-\xi}\mu(S)^t\mu_S$. To see this, for any nonnegative test function $l$ the support function of the downward closed incidence hull dominates $e^{-\xi}\mu(S)^t\sup_a a\mu_S(l\ge a)^t$. Integrating the decreasing quantile against the bound proportional to $q^{-t}$ proves the separation inequality. Draw these two laws independently on $T',X'$. Delete a cheaper endpoint of every actual positive cross pair. Its expected cost is at most the conditional arc bill because the product of the inclusion factors times $\min(u_z,u_x)$ gives the inverse maximum price times the two incomes. The remainder is one stable set. This proves (40.8). If the numerical inequality fails, at least one underlying subset rank bound fails. Dividing by that rank at its conditional prior as in (40.1) strictly beats the original allowed comparison. No exterior fold or additional receiver payment has been added. $\square$

**Consequences on the same donors.** Except on donor mass at most
$$
 \frac{2(h+h/\delta)}{f}+q+\frac{h}{\epsilon},
$$
we have $D_A,D_X\ge d$ and $R_z\le\epsilon$. For every such donor
$$
 \begin{split}
 b_z,c_z&\ge d u_z,\\
 \max(b_z,c_z)&\le\delta+\epsilon/d,\qquad
 u_z\le\delta/d+\epsilon/d^2,                               \tag{40.9}\\
 \text{either}\quad b_z c_z&\le \epsilon u_z/\theta,\qquad
 \text{or}\quad
 (\tau_{B_z}\otimes\nu_{C_z})(E)>1-\theta
 \quad(0<\theta<1).                                          \tag{40.10}
 \end{split}
$$
In fact $b_zc_z\le\epsilon u_z+\delta\min(b_z,c_z)$ by (40.6). Divide by the smaller mass to get (40.9). Removing at most $\epsilon u_z$ from the rectangle proves (40.10). The conclusion on the rectangle uses ordinary conditional measures. It need not survive an arbitrary tilt towards small prices. The following estimate handles that issue.

**The uniform statement for native edge laws.** Take *any* true first and last subflows $P(a,z),Q(z,x)$ on the declared stocks obeying the unary and corresponding incident caps of (40.2). They need not be the laws used to obtain (40.7) or (40.8). Set
$$
 J(a,z,x)=P(a,z)Q(z,x)/\rho_z,\qquad
 R(a,z,x)=\frac{u_z}{\max(u_a,u_z)\max(u_x,u_z)} .
$$
For each $L_0\ge1$ the same sparse $E$ satisfies
$$
 \boxed{\quad J\{(a,x)\notin E,\ R(a,z,x)\le L_0\}\le L_0 h .\quad} \tag{40.11}
$$
Indeed $J$ obeys both input marginal bounds and all unaries. Discard its mass on the five deleted resource sets for at most $D_0$. On the displayed event the product of the two entry caps divided by $\rho_z$ is at most $L_0\tau_a\rho_z\nu_x/u_z$. Sum on the unmarked incident pairs outside $E$ and use (40.3). This step keeps the single donor denominator even if all three old prices have unrelated scales. One can instead use the actual ratio $J u_z/(\tau_a\rho_z\nu_x)$ in (40.11). The price-only event is convenient because it holds uniformly over input laws.

If $J$ has mass $g>0$ and its high-ratio mass is $b$, its normalized history projection pays
$$
 D((J/g)_{AX}\Vert\tau\otimes\nu)
 \ \ge\ [1-(b+L_0h)/g]_+\log(1/h)-\log 2                  \tag{40.12}
$$
for $0<h<1$, by grouping at $E$. In particular the price obstruction and the history obstruction are measured on the **same** experiment. A rare history cannot be charged again as a large mean log price.

### 3.1 A guaranteed common law for the two incident edges

For any $T_0\subseteq Z$ with $\rho(T_0)=w>0$ where the first receipt has donor marginal $f\rho$, take actual stable packets at $\mu_{T_0},\mu_X$ as above. Write $b_S^*=(1-t)e^{-\xi}\mu(S)^t$. A maximum fractional matching of the real positive cross pairs on these two packets with old endpoint capacities has expected mass at least $b_{T_0}^*+b_X^*-1$. Indeed the complement of a minimum weighted vertex cover is stable. Independence and the smaller endpoint bound give the native cap. Multiply this flow by $w$ to restore $\rho,\nu$ and use it as $Q$. Use the actual first receipt as $P$. Then
$$
 |J|\ \ge\ f w [b_{T_0}^*+b_X^*-1]_+ .                    \tag{40.13}
$$
This law uses both incident edges at the **same actual** $z$. In particular (40.11) is not just a test of empty sets of second flows whenever the displayed lower bound is positive. No $(a,x)$ or triple payment is inferred for $J$ itself.

## 4. Restoring the planting and its signs

We explain how the small value used in §3 arises without an assumption of common private histories. Use the actual R36 preparation, including its stabilized finite-age hypothesis for §5 there. This is the only use here of the forbidden graph for the preparation. For a fixed absent graph with no such prior stabilization the argument starts at the stated product stocks. No age hypothesis is created after choosing the optimizer.

Fix any $J_0\ge1$, put $D_*=10(J_0+1)$ locally, $H_*=\lceil 20(D_*+1)\rceil$, and take R36 marker and common-stock accuracy $E_*=100(H_*+1)$. Choose the preparation and bands with this $H_*$. In R36 §3 only the threshold $H_*$, the list bounds and the first receipts are needed here. Before its two last-edge tests there are, on a set of polynomial planting mass and successful independent lists of probability $1-o(1)$,

* the two restricted product priors at each plant and a common $U$ of polynomial mass, with each marker missing at most $p^{-E_*}$ of $\mu_U$ and wrong marker sign at most $p^{-E_*}$ under the product,
* the common receipt with load $\ell\mu|_W$, source bound $\mu_U$ and true positive pair cap, and two assigned private stocks $Z_i$ disjoint from each other, $W$ and $U$,
* for a sampled side a unique marker position on each private donor, no list hit on $W$ or the foreign private stock, and for a transported side marker visibility under its prior below $p^{-H_*}$ on all three stocks and a true first receipt of load $\ell\mu|_{Z_i}$.

Uniformly, $\ell=b/4$, $b=(1-s)Kp^{-Ls}$ at a fixed preparation exponent $L$, and all three widths are at least $c b/(2+\lceil H_*\log_2 p\rceil)^2$ for an absolute $c>0$. Thus $\ell$, $f$ and these widths are $p^{-o(1)}$. This is an obtained width of the exterior stocks, not an ordinary width for a posterior fiber. The input marker banks, plant law and sign probability still have exactly the R36 hypotheses. In particular sampled lists need not have bounded size. Each has at most $2p^{H_*}$ positions for large $p$.

Run §2 on the two private systems with apex prior $\mu_W$. Make one refinement for every transported system. In addition to its $Z_i$ array allow a second array (40.2) with private donor prior $\mu_W$ inside the same common stock, using actual edges $zx+$ (hence $z\ne x$). Give the two arrays separate resources, with their **summed** apex load bounded by $\mu_W$. This is an extra permissible donor choice in the original $D$, never a substitution of marker or plant banks. The original $Z_i$ array alone is still a valid test. The common partition proof works unchanged and (40.5) holds separately for each option on that same part. If donors from the two systems coincide before filtering, the opposed marker words remove the coincidence. All private estimates below for the sum allow a factor two for the two options, and each incident or full entry uses its own donor prior. If $F\ge p^{-D_*}$, thin the two systems to the same submeasure $d_x$ and put $r_x=d_x/\mu_W(x)$. Retain only $r_x\ge p^{-D_*}/2$, losing at most half the threshold. Independently draw the two arms conditional on this **same** $x$, and draw the common donor by the original positive kernel $Q_x$. Use $d_x$ unnormalized. Each conditional private law is its subarray at $x$ divided by $d_x$. For a transported side it follows from (40.2) that
$$
 \Pr(a\mid x)\le 4p^{D_*}\tau_a,\qquad
 \Pr(a,z\mid x)\le 2p^{D_*}\tau_a\rho_z/u_z .                \tag{40.14}
$$
Here and below the notation on the left means the mass of the particular label or pair. A sampled side has marker marginal bounded by its list counting measure and conditional donor probability at most $2p^{D_*}\rho_z/\max(u_z,u_x)$. The real $Q_x$ has bound $\mu_U(q)/(\ell\max(u_q,u_x))$.

A transported marker sees $x$ or the other private donor with total cost at most $8p^{D_*-H_*}$ by (40.14) and conditional independence. Sampled exclusions hold already. Dropping filters, the marker sign error after list averaging is at most $(2p^{H_*}+4p^{D_*})^2 p^{-E_*}$. For a missing common-donor bit use $d_x\le\mu_W(x)$ and $\sum_x\mu_W(x)Q_x(q)\le\mu_U(q)/(\ell\mu(W))$. The cost summed over both markers is at most $2(2p^{H_*}+4p^{D_*})p^{-E_*}/(\ell\mu(W))$ after averaging. These estimates apply even when the favorable list event is selected from the lists. For error bounds integrate the nonnegative majorants on the original independent lists, counting zero outputs on unused outcomes. Consequently favorable plants and lists of joint relative probability at least $1/4$ give polynomial retained mass. This constant suffices for the failure argument. All four donor/apex words are now $11,10,01,00$ with all three positive spokes. No donor chord was tested.

For completeness the history and each full arm are bounded, after list averaging, by a fixed power times $\tau_A\tau_B m_x$ and $\tau_A\tau_B m_x m_z/u_z$ respectively, with the appropriate donor in the latter display. This follows by multiplication at $x$ using (40.14), the sampled counting measures and the $Q_x$ bound. For the transported own pair $az$ and either spoke, marginalize the other kernel first to recover the corresponding array of (40.2). For sampled own pairs bound the marker by list counts times the actual donor unary. For any foreign marker pair with a donor use the marker marginal bound at $x$ and integrate the donor unary. Common contacts use the preceding $Q_x$ marginal. Thus all required pairs have the original symmetric inverse-maximum caps up to fixed powers. In particular the retained negative pairs have ordinary product domination, which suffices for the old $v$ cap. The separate marker banks, $U$, the positive spokes and the opposed words prevent any role collisions. If the plant label must also be distinct, its collision is charged by the uniform polynomial role bounds times $\max m_i$ conditional on the plant, as in R36.

Restore the product restriction probabilities at that plant and then the original plant weights. A single polynomial downscaling pays all projections, including a fixed factor for pooled uses. The R36 §4 minimum and Jensen calculation therefore applies to the actual signed integral. This is a joint success on the original planting. It uses no signed arc on an auxiliary graph.

## 5. The resulting unconditional implication

**Theorem 40.3.** In the stabilized planted regime of R36, suppose polynomial joint success fails (maximum mass negligible along the sequence). For every fixed $J_0\ge1$ with the preceding choices, on a positive fraction of the prepared experiments there is one of the following outcomes on a part $X$ of at least half the common stock.

1. A sampled side admits a genuine positive native cut of cost at most $4p^{-D_*}$ against $X$ with the original conditional unaries.
2. A transported side admits the single deletion and history relation (40.3) with $h\le28p^{-D_*}$. The first receipt is present, and (40.7)–(40.13) apply to this same cut.

Indeed the alternative follows from §4 and (40.5). In case 1 remove the two unary sets of a minimum cut. All remaining positive edges between the two stocks have total native bill at most $4p^{-D_*}$ before reconditioning.

In particular, suppose
$$
                  \limsup t\xi\log p<\log 2 .                 \tag{40.15}
$$
This is the previously studied moderate range. No lower bound on $b/t$ is required. Then only outcome 2 is possible. Moreover on **$1-o(1)$ of its actual donor prior**, after the paid deletions, with $d=f/(2\log p)$,
$$
\begin{gathered}
 D_A(z),D_X(z)\ge d=p^{-o(1)},\qquad
 b_z,c_z,u_z\le p^{-2J_0},\\
 \boxed{\quad b_zc_z\le p^{-2J_0}u_z
 \quad\text{or}\quad
 (\tau_{B_z}\otimes\nu_{C_z})(E)>1-p^{-J_0}.\quad}             \tag{40.16}
\end{gathered}
$$
Both row and column masses of the one exceptional $E$ on the retained sets are at most $p^{-3J_0}$. On those same experiments there is a real two-edge law $J$ of mass $p^{-o(1)}$ as in (40.13). Every such native product law, even with both edges rebuilt, satisfies (40.11). In particular all except $28p^{J_0-D_*}$ of its mass has
$$
 (a,x)\in E\qquad\text{or}\qquad
 u_z>p^{J_0}\max(u_a,u_z)\max(u_x,u_z).                       \tag{40.17}
$$

**Proof.** Each fixed relative restriction $S$ of the indicated exterior stocks satisfies
$$
 -\log b_S^*\le t(\xi+Ls)\log p+
 O(t\log(2+H_*\log p)+t)=t\xi\log p+o(1).
$$
Here $t\sim\xi$, (40.15) bounds $t\xi\log p$, and $L,H_*$ are fixed before the limit. The sum of two such incomes exceeds one by a fixed constant. Case 1 contradicts the actual stable budget by the independent deletion argument of (40.8). In case 2 choose $\delta=p^{-3J_0}$ and $\epsilon=p^{-4J_0}$. The first exception in (40.7) is $o(1)$. If $q$ failed to tend to zero, some fixed relative restriction $T'$ would make (40.8) impossible, since $r=1-o(1)$ and $d\to0$. Thus $q=o(1)$. Apply (40.9)–(40.10) with $\theta=p^{-J_0}$. Finally (40.13) with $T_0=Z$ gives the asserted mass, and (40.11) gives (40.17). This is a fixed-precision assertion. Stocks and masks may change with $J_0$. $\square$

The precise price distinction in (40.17) is useful. On the high-ratio portion $u_a,u_x<p^{-J_0}$ and $u_z<p^{-J_0}$, but these three separate smallness statements do not imply the multiplicative inequality. For example $u_a=u_x=q$ and $u_z=q^3$ have ratio $q$. The restoration of the *whole history* still matters even on such donor prices.

### A consequence for all possible correlations through the donor

Write
$$
 S_{az}=P(a,z)/\sqrt{\tau_a\rho_z},\qquad
 T_{zx}=Q(z,x)/\sqrt{\rho_z\nu_x}
$$
on positive supports. For every choice in (40.11), with the same $g,b$ as in (40.12),
$$
       g\le b+L_0 h+\sqrt h\,\|ST\|_{\rm F}
         \le b+L_0h+\sqrt{h\min(\operatorname{rank}S,\operatorname{rank}T)} .
                                                                  \tag{40.18}
$$
Indeed $ST$ is the history projection of $J$ divided entrywise by $\sqrt{\tau_a\nu_x}$. Cauchy on $E$ gives the first inequality. Each factor is a contraction by weighted Cauchy and its two genuine unary caps. Thus every singular value of the product is at most one. These are ranks of normalized **real edge measures**, unrelated to homogeneous-set ranks. For $h=0$ the first inequality is read directly from the empty exceptional relation on positive supports.

For instance in (40.15), if the product supplied by (40.13) has less than half its mass on the price alternative of (40.17), then **both** matrices have rank at least $p^{D_*-o(1)}/252$ (using the actual $p^{-o(1)}$ lower bound on $g$). This requirement applies to every admissible rebuilding with the same mass and price condition. Testing only one poorly mixed transition could not establish it. The history relation was fixed before choosing the transition. Conversely any such experiment violating the first inequality of (40.18) at the failure cutoff excludes that arm of the partition. No upper rank bound is imported from fixed induced exclusion.

### 5.2 Two simultaneous induced matchings with the same middle labels

There is a consequence that removes the numerical mask and price alternatives from the **pattern** conclusion. Use the extra option on $W$ in §4. In (40.15), for every fixed $k\ge 4$ a failure forces, on one prepared experiment, $n=\lceil p^k\rceil$ triples
$$
 (a_i,z_i,x_i)\in A\times Z\times X
$$
with all labels distinct, such that
$$
 a_i z_j+\ \Longleftrightarrow\ i=j,\qquad
 z_i x_j+\ \Longleftrightarrow\ i=j,\qquad
 a_i x_j-\quad\text{for all }i,j .                             \tag{40.19}
$$
On **each** of the three shores both homogeneous numbers are at most $2p^2+2$ eventually. Every $x_i$ still has its genuine common-donor kernel. No joint private-arm cap on the selected array is asserted. The squared sample size in this argument costs no inverse price.

**Proof.** Set $J_0=8(k+1)$ before preparation. Use (40.13) on $Z$ with mass $g=p^{-o(1)}$. First bound unwanted diagonal $ax+$ under $J$. Its projection on $a,x$ has unaries $\tau,\nu$ as upper bounds and entry at most $\tau_a\nu_x/\max(u_a,u_x)$, by applying the first edge cap and the last unary, then vice versa. Write $M$ for the mass of its positive part $G$. If $M\ge p^{-J_0}$, set $C=\{z\in X:G_Z(z)\ge M\nu_z/2\}$, renaming the second endpoint of $G$ as a private donor. Then $\nu(C)\ge M/2$. The new array
$$
                    G(a,z)\nu_x{\bf1}_{zx+}
$$
obeys (40.2) at donor and apex prior $\nu$ by direct summation. The $ax$ ceiling follows from the first unary, and the full entry from the first pair. Its mass is at least
$$
 \frac{M}{2}\sum_{x,z\in C}\nu_x\nu_z{\bf1}_{zx+}
 \ \ge\ \frac{M\,\mu(X)^{s/\xi}}{2ep}(M/4)^{2+s/\xi}.
$$
The second bound is R35 (20) on the literal polynomial-width $C$, counting ordered pairs. Restore both priors to $\mu_W$ by multiplying by $\mu_W(X)^2\ge1/4$. The result exceeds $2p^{-D_*}$ eventually, contradicting the partition bound on the internal option with terminal restricted to $X$. Hence $M<p^{-J_0}$. This use of the internal option requires no new common donor on the private label.

Remove from $J$ the unary and incident deletions of (40.3) and the diagonal positives just treated. The remaining law $J'$ has mass $g'\ge g-h-p^{-J_0}=p^{-o(1)}$. Do **not** condition away the history relation $E$. Draw $n$ iid triples of $J'/g'$. For $i\ne j$ consider $(a_i,z_i,x_j)$. Its law is bounded by
$$
 \frac{\tau_a\rho_z\nu_x}{(g')^2\max(u_a,u_z)}
 \le \frac{\tau_a\rho_z\nu_x}{(g')^2 u_z}.
$$
If $z_i x_j+$ is a deleted last edge, use independence of $z_i,x_j$ to charge its ordinary probability to the deleted native bill divided by $(g')^2$. Otherwise the full triple is in the surviving rectangle. Its history in $E$ costs at most $(\tau\otimes\nu)(E)/(g')^2$ by independence of $a_i,x_j$. Outside $E$ the displayed bound charges it to the last term of (40.3). The total is at most $h/(g')^2$. Reversing the argument on $(a_j,z_i,x_i)$ uses the last edge cap and gives the same bound for $a_j z_i+$. This is the reason for keeping **both** incident tariffs. An independent foreign $a_i x_j+$ costs at most $p^{-H_*}/(g')^2$ by transported visibility. Summing these errors over ordered distinct indices gives $o(1)$. Repetitions within any shore would force a forbidden foreign positive by the corresponding diagonal edge. Distinct shores are disjoint.

For clarity, the sample estimate used here is the distinct-label encoding of [Dot-3 R62 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/bdf89b54c71d4ecea27c83a60e737cc999584e50/proofs/dot3-round62-density-uniform-gate-and-grade-free-lifting.md), specialized to fixed polynomial domination. Each shore is iid with prior $\le p^{C_*}\mu$ for some fixed $C_*$, by the three unaries, the actual preparation and $g'$. Stop the original maximum-row or atom encoding at original width $w=p^{-C_*}n^{-3}$. By the original radius floor each recorded member removes a fraction at least $w^{s/\xi}/(ep)$, recording just that atom when the atom wins. Hence at most $R=\lceil ep w^{-s/\xi}\log(1/w)\rceil+1\le p^2$ positions are recorded. The stopped set is determined by that list and has draw mass at most $n^{-3}$. Exposing the list positions and taking a union bound, the probability of $R+2$ further positions in that set is at most $(n+1)^{R+1}n^{-2(R+2)}$ per sign. The finite union over signs and shores is $o(1)$. No independence between shores inside a triple is needed. This proves (40.19). $\square$

Thus a hereditary lower bound $c n^\gamma$ on a homogeneous set on **any one** of the three shores of every such actual array, with fixed $c,\gamma>0$, would suffice in (40.15) by taking $k>3/\gamma$. This is a more structured array than a single matching. We have no such theorem for arbitrary forbidden $H$. In particular the three internal graphs must not be assigned independently chosen induced patterns at the same indices.

## 6. Boundary

R36 gave a sparse cut for one selected last transfer. R37 §6 tested both directions on reciprocal stocks with the two first kernels frozen. Here the transported triple LP allows both incident laws to change, including non-Markov assignments of the tag conditional on the last edge. Its cover forces (40.16) and (40.17) with one history relation before those changes. The proof uses no independent-master converse. The unaries are ceilings, so the exact-completion losses of Dot-3 R60 are unnecessary. This does not make the R39 audit B master certificate necessary.

The missing implication is still substantive. Outside (40.15) the native cut in outcome 1 or the low second degree set of (40.8) can have too little stable income for this argument. Inside (40.15) the positive law of (40.13) pays the two incident edges, and **may fail precisely on the product history or the full triple**. We have no estimate from fixed exclusion and full optimality that forbids both alternatives in (40.16)–(40.17). A proof via this route needs to exclude the small partition on adequate planting mass. The full-core R39 dual might also be positive by a construction outside these exterior stocks. A failure of this sufficient construction would not refute that assertion.

For arbitrary prescribed two-cofiber input with a weak sign law, neither (40.8) nor the R39/Dot-3 incidence equivalence forces a positive native optimum without further structure. No hard-owner counterexample has been obtained. Universal positivity, Strict Overlap and general Erdős–Hajnal remain open here.
