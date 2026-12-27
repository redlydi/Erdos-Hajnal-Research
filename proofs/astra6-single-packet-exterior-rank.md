# Exterior rank for a single packet of common donors

**PARTIAL for Strict Overlap.** All prices, vertices and measures below refer to [R35 §1](astra-round35-strict-overlap-full-optimization.md). The result concerns one actual stable packet through the original donor. Even when its weight is below the cost of the forbidden region, the entire packet can send its old weight to exterior centers other than the original center. The assignments share the old vertex capacities. They use actual incidences on a single retained submeasure. The recipient set for each individual donor is stable. Stability across different donors is a separate issue.

## Retaining both ends at once

Use a nonnegative law $H(a,b,q,x)$ on the original histories with $q$ the planted donor, $x\in X_{ab}$ and $qx$ positive. Suppose

$$
 H(a,b,q,x)\le D_0 R(a,b)\frac{m_q m_x}{\max(u_q,u_x)}.
 \tag{1}
$$

No conditional independence given an endpoint is needed. The input of [Astra-5 §1](astra5-exterior-pairs-on-one-saturated-stable-set.md) after averaging over its reference set has (1) with polynomial $D_0$ on its good pairs. The measure on the actual planted triples is only thinned. Extra labels are kept by disintegration. In particular nothing here imposes a new choice of the two markers.

Write $U=1/p+M$ and partition the edges at fixed markers by
$w/2<\max(u_q,u_x)\le w$, $w=2U\,2^{-j}$ for $j\ge0$. Fix any inverse power $\epsilon=p^{-E}$ and set
$$
 B_w=K(\epsilon w^2)^s,\qquad L_w=B_w/8 .
$$
For large $p$, $B_w/w\ge p^{1-o(1)}$ uniformly since $2s<1$ and $U=(1+o(1))/p$.

There is a single submeasure $W\le H$, losing at most $32D_0\epsilon U$, with the following simultaneous properties at every retained marker pair and scale.

* At each fixed $x$, the masses $W(a,b,q,x)$ as $q$ varies are a nonnegative linear combination of vectors $u\,{\bf1}_C$, for genuine stable packets $C$ of common donors in $D'\cap N(x)$ with $u(C)\ge L_w$.
* At each fixed $q$, the masses $W(a,b,q,x)$ as $x$ varies are a nonnegative linear combination of vectors $u\,{\bf1}_A$, for genuine stable packets $A$ in $X_{ab}\cap N(q)$ with $u(A)\ge L_w$.

Only positive entries of the same $W$ occur in either representation. Both statements also hold with additional fixed conditioning labels if (1) holds with $R$ replaced by a probability on the fixed labels and markers. When the added labels represent actual extra guards, all restrictions already imposed on $H$ remain literal.

### Proof

First pack one coordinate at a time on the original edge masses. For example, at fixed $a,b,x,w$ take any stable set of positive residual donors of old weight at least $B_w$, subtract the largest possible multiple of its $u$ vector and keep this multiple as a packet. Repeat until impossible. The residual support has old stable rank less than $B_w$, so its original mass is less than $\epsilon w^2$ by R35 (3). By (1) its residual edge mass is at most $2D_0 R(a,b)m_x\epsilon w$. Repeat at fixed $q$ for the other coordinate, starting with the same $H$. This is the weighted packing estimate of [R110 CP04 §1](https://github.com/redlydi/Erdos-Hajnal-Research/commit/23765fb5a7fe8cd11364e4965eec524a3af16c40) used directly on the measures. Summing $\sum_j w=4U$ gives a total of at most $16D_0\epsilon U$ for the two residues. The number of occupied scales can be arbitrary.

The issue is to make the two packings valid on exactly the same edges with exactly the same masses. Split each edge into records by giving it its two packet names, independently **conditional on the edge**, in the proportions of the two decompositions. Use a null name for a residue. Remove records with either name null. Repeatedly deactivate a packet name if less than $1/4$ of its initial mass remains, deleting every remaining record bearing that name. All sets are finite.

If the final deleted mass is $r$ and the initial deletion is $e$, then $r\le e+2r/4$. In fact each deactivated packet is charged at most a quarter of its initial mass, and all its initial records belong to the final deletion. Each record has just two names. Hence $r\le 2e$. Project the surviving records back onto the actual edges to obtain $W$.

Within any surviving packet $S$ of initial incidence $\lambda u\,{\bf1}_S$, the remaining incidence is $\lambda u_i h_i$ with $0\le h_i\le1$ and $\sum_S u_i h_i\ge B_w/4$. Decompose $h$ into extreme points of
$$
 [0,1]^S\ \cap\ \{z:\ \sum_S u_i z_i=\sum_S u_i h_i\}.
$$
Each extreme point has at most one fractional entry by a two-coordinate perturbation. Round that entry randomly to zero or one preserving its mean. Every resulting subset has weight at least $B_w/4-w\ge L_w$. It stays stable, and the convex combination gives the exact remaining incidence. Applying this independently to the two lists of packet names changes neither edge mass. This proves both representations.

## What this buys at an actual fixed packet

Fix a positive edge $(a,b,q,x)$ of $W$. Choose one donor packet $C$ through $q$ at $x$. For **each** $c\in C$ there is a stable exterior packet $A_c$ through $x$ at $c$ of weight at least $L_w$. In particular this holds on the same realization of $C$, without summing over possible first donors to enlarge the set of contacts. Every $z\in A_c$ has $W(a,b,c,z)>0$.

Take any $C_0\subseteq C$ containing $q$ with $L_w/8\le u(C_0)\le L_w/4$. Such a subset exists by starting with $q$ and stopping at the lower threshold, since all prices are at most $w=o(L_w)$. After seeing all the packets choose any forbidden set $F$ of old weight at most $L_w/4$, even depending on the entire record. Put $T_c=A_c\setminus(F\cup\{x\})$. Then $u(T_c)\ge L_w/2$. Consequently
$$
 f(c,z)=u_c\,\frac{u_z{\bf1}_{z\in T_c}}{u(T_c)}
 \quad(c\in C_0)
$$
has row sums exactly $u_c$ and column sums at most $2u(C_0)u_z/L_w\le u_z/2$. All recipients are real $00$ labels inside $D$. The entire charge is at least $B_w/64$, exceeding either root price by a factor $p^{1-o(1)}$. There is no subtraction of $m(V\setminus D)$ or $m(N(a)\cup N(b))$ from this possibly very small weight.

An individual exterior packet can also be chosen with its exact probabilistic cost. At a positive edge choose its packet with probability proportional to the contribution of that packet to the edge, then sample the variable endpoint with law $u/u(S)$ in that packet. The old and new endpoints are exchangeable given the fixed endpoint and the packet under $W$. The new edge has exactly law $W$, including the two markers and scale. The reverse operation uses the other representation. Any finite sequence of these operations specified in advance preserves $W$ at every step. The original record may be kept throughout. This equality of measures does not apply to adaptively chosen successful steps, and the deterministic flow $f$ above is a local old-rank statement only.

## Scope of the conclusion

The assignment above pays for exterior vertices on individual stable sets. For comparison see [the pair estimate](astra5-exterior-pairs-on-one-saturated-stable-set.md). It uses separate stable $A_c$ for distinct $c$. Their union need not be stable or lie in one saturated reference set. The shared column bound alone cannot be used as if it were the incidence of such a set. Every member of $C_0$ is still common to both markers and every $T_c$ still misses both. The argument does not assert a private donor or a lower bound for $J$.

## Application to the original scalar integral and the private donors

The following implication uses the complete order of [R127 CP01 §1](https://github.com/redlydi/Erdos-Hajnal-Research/commit/c400126c55e288503d887fb9cdd28a1b79c0a72a) and the original-history construction of [R271b §§1–3](https://github.com/redlydi/Erdos-Hajnal-Research/commit/7341c82de56b1c3567867c23c8514c23569dbe14). It gives an absence of edges between two entire stable sets containing the originally sampled vertices if the numerical integral is too small. Both sets can be retained together with the preceding exterior assignments. It does not use a copy hypothesis on the hereditary class.

Let $\Pi(q,a,b)$ be the R35 planting, with pair marginal $R$. Write $j=\mathbb E_R J$, $[d]=\min(1,d)$ for $d\ge0$. Use a root measure $H$ as above with, in addition,
$$
 H_{abq}\le\Pi,\qquad
 H_{abx}\le D_0 R(a,b)m_x .
 \tag{2}
$$
We may take $|H|=1-o(1)$ and $D_0=p^{O(1)}$. Indeed take the ordered triple from $\Pi$ and apply the one-role construction of R271b to $q$ with guards $a,b$. The individual reference for $q$ is $m_A m_B$ with multiplier $p^{\beta+2h}$. Here $m_A,m_B$ are the original **conditional** probabilities. The construction caps the column at fixed good markers by $p^{o(1)}m_x$ under the conditional law. The edge cap before averaging is $\Pi(q,a,b)m_x/\max(u_q,u_x)$. Drop pairs with $R(a,b)<p^{-1}m_A(a)m_B(b)$ at cost at most $1/p$, giving (1). Take the target $D$ minus the marker neighborhoods. At fixed markers the conditional source lies in both neighborhoods, so equality of source and target is impossible. No deletion of $D'$ is necessary. More generally, if equality is allowed in a packet cut, include equality among the conflicts and delete the diagonal from the averaged law. The potential mass lost in that variant is at most $\max_q m_q/u_q\le K^{-1}M^{1-s}$ by (1) of R35. The cost of deleting one of two equal copies is exactly $u_q$, covered by the same cheaper-endpoint bound.

Independently of $(q,x)$ **given the original pair**, attach the two private donors $y_A,y_B$ by the product version of R271b applied to $R$ with roots $a,b$ and exterior $D$. There is an ordinary one-coordinate reference for either marker by (4) of R35 and the bank masses. Denote the two substochastic kernels by $k_i(y\mid a,b)$ for $i=A,B$, with marker $a_i=a,b$ respectively. Each is supported on the literal private word of its marker, with
$$
 k_i(y\mid a,b)\le m_y/\max(u_{a_i},u_y).
 \tag{3}
$$
Write $e_i=\int(1-|k_i|)\,dR=o(1)$. The private labels cannot equal $q$ or $x$ because their words differ. No sign to $q$ is imposed. These kernels refer to the unaltered pair law. In particular no positive rectangle or independently replanted markers enter the argument.

### Keeping the private label and controlling the entire set used with it

Fix $L\ge1$, for instance an arbitrary fixed power of $p$. At fixed $a,b,i$ apply the one-coordinate packing above to (3) in the bands $w/2<\max(u_{a_i},u_y)\le w$. Residual mass is at most $8\epsilon U$. In a packet $S$ of incidence $\lambda u\,{\bf1}_S$, the input label has conditional distribution $u/u(S)$. Realize it by a uniform point on a circle of circumference $u(S)$ partitioned into arcs of lengths $u_y$. This is an attachment to the **old** $y$ by conditioning on its arc. Starting at the point, travel a distance $\min(u(S),Lw)$ and let $T_i$ be the set of labels visited. Then
$$
 y_i\in T_i,\qquad u(T_i)\ge \min(B_w,Lw),\qquad
 \Pr(z\in T_i\mid a,b)\le 2(L+1)m_z/u_z .                  \tag{4}
$$
The probability denotes mass before normalizing the successful records. In a given packet the mass of hitting the arc of $z$ is at most $\lambda (Lw+u_z)$. Sum over that label's packets using $\sum\lambda\le k_i(z\mid a,b)/u_z$ and $w<2\max(u_{a_i},u_z)$. The set is stable and all its members have the same private word. In particular one may take $L=p^d$ for any $0<d<1$ and get rank at least $p^d\max(u_{a_i},u_{y_i})$ eventually. The inclusion charge in (4) has no inverse marker price.

### The numerical alternative

For $x\in X_{ab}$ use the full two traces in $D\cap N(x)$, ordered by the R35 tariff $m_z/u_z$, breaking ties deterministically. Let $i=i(a,b,x)$ be the smaller side. Write $c=n(x,Q_{ab})$ and $d_i$ for the native mass of the private word of this side at $x$. Subtracting the common term gives $d_i\le d_{j'}$ for the other side $j'$. In particular
$$
 \int [c][d_i]^2\,dR\,dm_x\le j .
$$
No part of this ordering uses $q$. By (1) and (2) we have $H_{abx}\le D_0R(a,b)m_x[c]$. Let $P$ denote the actual law after attaching both private sets, before checking their edges to $x$. With $B=2(L+1)$, (4) gives
$$
 \begin{split}
 P\{N(x)\cap T_i\ne\varnothing\}
 &\le D_0\int [c]\min(1,B d_i)\,dR\,dm_x\\
 &\le D_0 B^{2/3}j^{1/3}.
 \end{split}                                                     \tag{5}
$$
Indeed $\min(1,Bd)\le B^{2/3}[d]^{2/3}$ and $[c]\le[c]^{1/3}$. Integrate by concavity, extending by zero on the ineligible rows. Thus even a contact with a member of the **whole selected set**, on mass $v$, proves $j\ge v^3/(D_0^3 B^2)$. In particular the cost is not multiplied by the number of labels in the set.

Here is the simultaneous conclusion on the complementary event. Write
$$
 G=K\epsilon^s,\qquad
 \mathcal L=e_A+e_B+16\epsilon U+D_0B^{2/3}j^{1/3}
                +8D_0(16\epsilon U+2\epsilon).
$$
A submeasure of mass at least $|H|-\mathcal L$ retains all six labels and both $T_i$'s. At every retained record, in addition to the two incidence decompositions above with the extra labels fixed, there are actual stable sets $X^*,Q^*$ satisfying
$$
 \begin{gathered}
 x\in X^*\subseteq X_{ab},\qquad q\in Q^*\subseteq D'\cap Q_{ab},
 \qquad u(X^*),u(Q^*)\ge G/16,\\
 E(X^*,T_i)=\varnothing,\qquad
 i(a,b,x')=i\quad(x'\in X^*).
 \end{gathered}                                                    \tag{6}
$$
Every member of each set occurs in that role on the same retained measure with $a,b,y_A,y_B,T_A,T_B,i$ fixed. The sets $X^*,Q^*$ are marginal witnesses. Cross incidence between every member of $Q^*$ and every member of $X^*$ is not claimed.

To prove this, first delete the event in (5) and record the selected side. Use the fixed environment $(a,b,y_A,y_B,T_A,T_B,i)$ with reference $\Lambda$ given by $R$ times the two attached private sublaws times counting measure on the two sides. Its mass is at most two. The remaining records are bounded by $D_0\Lambda\,m_qm_x/\max(u_q,u_x)$, and each individual endpoint by $D_0\Lambda\,m$ using (2) and the good-pair restriction. Increase $D_0$ to include the latter restriction if necessary. The ordering test only removed records.

Form the two conditional packet lists as before, and two more lists at each environment by packing the projected $x$ and $q$ masses separately without price bands at threshold $G$. On either extra list the residual support has mass below $\epsilon$ by the hereditary floor. Assign the extra packet names by disintegrating their projected masses at the actual endpoint. Null-name deletion over the four lists costs at most $2D_0(16\epsilon U+2\epsilon)$. In the removal procedure use threshold $1/8$ for all four lists, so the final deletion is at most twice the initial one. Round each surviving packet as before. In the conditional lists the final weight is at least $B_w/8-w\ge B_w/16$, and in the marginal lists at least $G/8-U\ge G/16$. For the conditional lists use $L_w=B_w/16$ in the exterior assignment formulas, giving total assignment at least $B_w/128$. These are the only changes to the earlier constants. The slack in $\mathcal L$ covers the total removal. No discarded-edge denominator is used to restore mass. Every possible $x'$ in this environment misses the entire fixed $T_i$, proving (6).

### Remaining rank comparison

In particular $X^*\cup T_i$ is one genuine stable set. More strongly, let $Z$ be the whole projected support of $x$ at this retained environment, and $b_i=\min(B_{w_i},Lw_i)$ with $w_i$ the private edge band. Then $\alpha(Z)\le1-b_i$ since **all** of $Z$ misses the same $T_i$. For every probability $\rho$ on every nonempty $S\subseteq Z$, R35 (2) therefore gives
$$
 -\log(1-b_i)+G_v(S,\rho)
 \ \le\ sD(\rho\Vert m)+\xi\log(p y_S(\rho))
       +\xi(1-p\mathbb E_\rho\theta)-\eta.                       \tag{7}
$$
Here $G_v$ is the optimum expected log ratio over the true clique budget on $S$. Use the old stable prices divided by $1-b_i$ for the trial. All these supports are proper since the markers are absent. One may use $u(T_i)$ in place of $b_i$.

On superpolynomial numerical failure one can choose any fixed power $L$ and then $\epsilon$ sufficiently small at a fixed power. The mass in (6) is then $1-o(1)$ for the near-full construction. It also retains actual exterior assignments at every surviving edge. The obstruction is precise. The rank $G/16$ is an absolute subpower lower bound, but it can be well below one, and $Lw_i$ can still be below every fixed inverse power. The right side in (7) has not been shown too small in this regime. Moreover a vertex in $T_i$ is private but has the **wrong** sign to the center on (6). Nothing here changes that sign.

## A single protected stock on the original saturated reference set

This section combines the two exact incidence decompositions with the [same-word matching](https://github.com/redlydi/Erdos-Hajnal-Research/blob/03f6b209427cb4ed378a327e2719de6164824a18/proofs/astra6-same-deficient-word-matching-and-numerical-bound.md). The point of the combination is that every recipient of one matching misses **every** member of one chosen stable private set, with the original private donor still present. The whole set of possible recipients, with the reference set allowed to vary, pays the same LOG inequality. An estimate just for one random recipient would not imply this.

Take the output in §§1–4 of that note with its parameters $e,g,\tau,\Delta$ and write $L_0=p^e$, $B_0=d+\beta+2h$ in its notation. Use $D_0\ge L_0p^{B_0}$, keeping $L$ for (4) above. The initial measure on $(a,b,I,x,C,q,z)$ has mass at least
$$
 1-\Delta-p^{-\omega(1)}-D_0j/\tau^2 .
$$
Here $I$ is one original saturated stable set, $C$ is an actual stable common packet at $x$ with $u(C)\ge p^g u_x$, the conditional donor law is $u|_C/u(C)$, and each donor $c\in C$ sends $u_c/8$ to the possible $z$ in $I$ under one matching of column capacities $u_z$. The two centers have the same smaller side $i$ and both smaller private tariffs are below $\tau$. The two projections $(q,x)$ and $(q,z)$ satisfy (1) and (2) after averaging $I$, using the respective displayed bounds of the matching. Denote the matching matrix by $F(c,z)$.

There is a thinning, after attachment of the two private sets as above, of total surviving mass at least
$$
 1-\Delta-p^{-\omega(1)}-D_0j/\tau^2-e_A-e_B-16\epsilon U
       -4\big(2B\tau+2D_0\epsilon(32U+3)\big),
 \qquad B=2(L+1).
 \tag{8}
$$
In the regime $j=p^{-\omega(1)}$ choose $\tau$ sufficiently small at a fixed power after $L$, and $\epsilon$ sufficiently small after $D_0$. Then (8) tends to one. The following hold on this **same** measure.

1. With $a,b,y_A,y_B,T_A,T_B,i$ fixed, let $Z$ be the union of the two projected center supports. Every label of $Z$ misses the same $T_i$. In particular (7) holds on this entire union. There are stable packets of weight at least $G/64$ through each of the three individual roles $q,x,z$ in its respective projected support. Also both edge projections $(q,x)$ and $(q,z)$ admit both incidence decompositions at their own scales, with weight at least $B_w/64$.
2. On each surviving matched record there is a stable $C'\subseteq C$ through the retained $q$, of weight at least $p^g u_x/2$. Every $c\in C'$ sends $u_c/256$ into $I\cap Z\setminus\{x\}$ on actual positive edges with common column capacities $u$. Each used recipient has price at most $u_x$, so at least $p^g/512$ different recipients occur on this one stable set. Every recipient misses **the same entire** $T_i$ as $x$. One can take its row distribution to be the actual post-thinning distribution of $z$ conditional on the matched record and $q=c$.
3. In particular, if $A'$ is the union of the positive columns of this last matching and $\{x\}$, then $A'\cup T_i$ is a literal stable set of weight at least
$$
 u_x+p^g u_x/512+\min(B_{w_i},Lw_i).
$$
The individual incidence bounds on both edges and the original pair-of-centers bound are still valid for the submeasure. The separately obtained larger packets of weight $B_w/64$ are not identified with $C'$.

**Joint deletion argument.** Attach the private kernels before testing either center, independently of the entire matched record given the markers. Delete incidences on which $x$ or $z$ sees $T_i$. Their total mass is at most $2B\tau$ by (4) applied to each fixed matched history. For the other deletions prepare seven lists on the pre-deletion incidence measure. At each environment as in item 1 use two conditional lists for each of the two edges and three marginal lists. The reference $\Lambda$ has mass at most two as before. Consequently the sum of all null-name losses is at most $2D_0\epsilon(32U+3)$. Assign names conditionally at their respective projections and retain the original record index. This operation only splits records and leaves their total masses unchanged.

There are also two nested families of groups. A group $P$ fixes the original matched packet record, including $F,I,x$ and the private environment, before revealing $q,z$. A row $P_c$ within it fixes the donor $c$. Before any deletions,
$$
 |P_c|/|P|=u_c/u(C),\qquad
 \Pr(z\mid P_c)=8 F(c,z)/u_c .
$$
Delete the contacts and null names specified above. Repeatedly perform any applicable deletion until none remains.

* Delete all remaining entries of a name in any of the seven lists, or a row $P_c$, if less than $1/32$ of its initial mass remains.
* Delete an entire $P$ if its nonempty rows have less than half the initial $u$-weight of $C$.

Zero groups need no action. The procedure is finite. If the total loss in this procedure including its starting deletions is $r$, each of the seven lists and the row family costs at most $r/32$ in further deletions. Indeed the full initial mass of every deleted name or row belongs to the final loss. For whole groups $P$ the cost is at most $r/2$ by the initial row formula, and such groups are disjoint. Hence
$$
 r\le 2B\tau+2D_0\epsilon(32U+3)+(8/32+1/2)r .
$$
This gives (8). Round the seven remaining lists as in the two-list argument, now subtracting at most $w$ from $B_w/32$, or $U$ from $G/32$. The rounding is a representation of each projection and does not change $r$ or alter the joint records.

At any surviving $P$, take $C'$ to be exactly its nonempty rows. Each retains at least $1/32$ of its original mass. Thus its actual conditional law $k_c(z)$ is bounded by $256 F(c,z)/u_c$. The flow $u_c k_c(z)/256$ is bounded entrywise by $F$, and only surviving incidences occur. The lower bound on $u(C')$ follows from the second deletion rule. This proves all three assertions. The post-deletion donor distribution need not be exactly proportional to $u$ on $C'$; its ratio to the normalized $u$ law is between $1/32$ and $32$. No such change of density is charged to the original projected submeasure.

The matching is now on one original saturated set and the forbidden contacts are excluded simultaneously on the actual private set. This still gives no contradiction if $Z$ has enough stable deficit to accommodate $T_i$. The total weight of $I\setminus Z$ has no proved upper bound smaller than $u(T_i)$. A strictly positive lower bound for $j$ at a fixed inverse power remains unproved.
