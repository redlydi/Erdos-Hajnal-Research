# Prescribed physical pairs under the original R35 optimizer

**PARTIAL.** The first result removes the dominant-bank restriction from synchronized comparison. It gives simultaneous power inequalities on actual records, including a tail estimate at every fixed power of the younger grade. Section 4 specifies what this still does not prove.

## 1. Target and inputs

Use [R35 §1](astra-round35-strict-overlap-full-optimization.md) with all its quantifiers. The graph is a genuine member of the chosen proper hereditary class. Its positive full optimizer has probability $m$, stable and clique prices $u,v$ with both budgets one, score $\eta>0$, regularized radius $1/p$, and $s,\xi,s/\xi\to0$, $p\to\infty$, $M=\max m_z\le p^{-(1-o(1))/s}$. Write $A_z=\log(1/m_z)$ and $K=e^{-\xi}p^{-\xi}$. The only original inequalities needed here are
\[
 u_z v_z\ge K m_z^s,\qquad
 sH(\nu)+E_\nu\log(ab)\le \xi\log y_{\mathrm{supp}\,\nu}(\nu)\le0
 \tag{1}
\]
for every probability on a proper support and every positive pair of feasible prices on it. The first is original Euler and the second is the minimum-order comparison. Feasibility always refers to actual stable sets and cliques.

Use the prunable two-bank target in [Dot-3 R282 CP05 §1](https://github.com/redlydi/Erdos-Hajnal-Research/blob/508736290b0e4d3bd9f9784bdfdfb7af86f0accb/proofs/dot3-round282-checkpoint05-exact-all-age-information-and-two-rank-invoice.md). Fix arbitrary disjoint physical banks $X,Y$, including their fixed pin requirements, and a sign. There is a probability $P$ on genuine pairs of that sign, with upper marginal budgets $\sigma,\tau$ (probabilities) at most $p^C m_z^{1-Bs}$ pointwise, for fixed $B,C\ge0$. Thus the marginals equal those budgets. The goal is a sublaw on **all legal pairs** with those upper budgets, mass at least $p^{-D}$ and pointwise cap $p^D(m_xm_y)^{1-Ds}$ for some fixed $D$. A polynomial initial mass can be normalized and finally rescaled with a fixed change of constants. No per-label lower bound is requested.

On a countersequence the maximum legal mass tends to zero faster than any power for every fixed exponent. Indeed failure of uniform fixed powers permits diagonalization using increasing common exponents for cap and required mass. The finite flow cut (source and sink budgets as above) then removes labels with combined budget $p^{-\omega(1)}$, leaving
\[
 \sum_{\text{legal surviving }xy}(m_xm_y)^{1-Ds}=p^{-\omega(1)}
 \quad\text{for every fixed }D. \tag{2}
\]
Take one cut at a sufficiently slowly increasing exponent and use monotonicity. Restrict $P$ to the surviving labels. Even the total mass of any legal law satisfying a fixed AP point cap there is superpolynomially small, regardless of unary inflation.

Write $L=\min(A_x,A_y)$ and $U=\max(A_x,A_y)$ on a record. For any fixed $d$ the records with $L\le ds(L+U)$ already have a full cap by the older unary alone, since $(1-Bs)U\ge(1-(B+d)s)(L+U)$. Thus discard superpolynomially little further mass and take
\[
 L>d s(L+U),\quad d=d_n\to\infty,\quad d\le s^{-1/2},                 \tag{3}
\]
by another slow diagonal choice. This is the easy-age argument of Dot-3 R282 CP03 §3. It imposes no fixed ratio bound.

Disintegrate by which bank contains the younger endpoint (break ties consistently) and just its dyadic grade $g/2<e^{-sL}\le g$, $g=2^{-j}$. Put $h=\log(1/g)$. Then $h\ge(1-o(1))\log p$ and $sU\le(h+\log2)/(ds)$. Discard cells of mass below $g^2$, costing $O((M^s)^2)=o(1)$ by the geometric series. The exponent 2 can be any fixed larger number for higher precision. Write $P_0$ for the true conditional law in any retained cell. Its marginals satisfy
\[
 (P_0)_i(z)\le p^C g^{-2}m_z^{1-Bs},\qquad m_z^s\le g
 \quad(i=X,Y).                                                     \tag{4}
\]
This disintegration never divides the younger prior by the mass of an arbitrarily fine older grade.

## 2. Equal coefficients and the record penalty

Compare [Dot-3 R294f](https://github.com/redlydi/Erdos-Hajnal-Research/blob/b8e42b5376d1ed3b2bc201e57a7b13ed739cb968/proofs/dot3-round294f-age-balanced-synchronized-reference-reset.md). Set $\kappa=\sqrt{s+\xi+1/d}$ and $t_0=2s+\kappa$. On actual probabilities $Q\ll P_0$ with marginals $\rho_i$ maximize
\[
 J(Q)=\sum_{i=X,Y}\big(sH(\rho_i)+E_{\rho_i}\log(a_i b_i)\big)
             -\kappa D(Q\Vert P_0),                                \tag{5}
\]
also optimizing separate feasible price pairs on the two actual marginal supports. The auxiliary problem drops the radius and uses one whole-record penalty. Its connection to the original score is (1) on both proper banks. Compactness gives attainment by allowing zero prices at zero prior, with the upper semicontinuous convention for the weighted logarithm. All used prices are positive. Write $J_*=-\Delta$.

**Proposition 1.** Uniformly over these cells,
\[
 0\le\Delta\le 2\{s(C\log p+2h)+B s^2 U_{\max}+\xi(1+\log p)\}
             \le C_1(s+\xi+1/d)h.                                  \tag{6}
\]
Here $U_{\max}$ is the largest age in the cell. For every $R\ll Q$, with marginals $\nu_i$, and arbitrary feasible comparisons $(a_i',b_i')$ on their supports, let $f_i=a_i'b_i'/(a_i b_i)$. Then
\[
 \sum_i E_{\nu_i}\log f_i
 \le s\sum_i D(\nu_i\Vert\rho_i)+\kappa D(R\Vert Q)
 \le t_0 D(R\Vert Q).                                               \tag{7}
\]
In particular for any comparisons on the two full marginal supports,
\[
 E_Q ( f_X(x) f_Y(y) )^{1/t_0}\le1.                                \tag{8}
\]
Each bank separately has $E_\nu\log f_i\le t_0 D(\nu\Vert\rho_i)$ for **every** prior on its support. Both banks use the same maximizing $Q$.

**Proof.** By (1) each score in (5) is nonpositive. Evaluate (5) at $P_0$ with the two old restricted price pairs. The loss per axis is at most $sD((P_0)_i\Vert m)+\xi(1+\log p)$ by (1). Use (4) and (3). Keeping $\xi\log p$ intact is essential when $U/L$ is unbounded.

Vary $Q$ on its positive records holding the prices fixed. Differentiating on that simplex and averaging gives on every such record
\[
 \sum_i [s\log(1/\rho_i(z_i))+\log(a_i b_i)(z_i)]
           -\kappa\log(Q/P_0)=-\Delta.                              \tag{9}
\]
Evaluate the trial at $R$ with its own feasible prices and subtract the $R$-average of (9). Optimality gives (7), with the last step by marginalization. Exponential tilting of $Q$ by $(f_X f_Y)^{1/t_0}$ gives (8) directly. For a single bank use $R=\nu Q(\text{other endpoint}\mid z_i)$ and keep the other prices, so $D(R\Vert Q)=D(\nu\Vert\rho_i)$. This proves all assertions. $\square$

## 3. Simultaneous transfer on the physical pairs

For every fixed $\alpha>0$ the $Q$-mass of records where $Q/P_0>g^{-\alpha}$ is at most
\[
 \exp\big(-(\kappa\alpha h-\Delta)/(2s)\big)=g^{\omega(1)}.           \tag{10}
\]
Indeed condition (9) on that event of mass $q>0$. The expected bracket on each axis is at most $s\log(1/q)$ by (1) on the conditional support, using the optimizing prices there by restriction and adding $sD(\nu_i\Vert\rho_i)$. Now use (6), $\Delta/(\kappa h)\to0$ and $\kappa/s\to\infty$. The same charge at an individual endpoint gives $Q\{\rho_i/(P_0)_i>2g^{-\alpha}\}\le 2g^{\omega(1)}$ by projecting the good record submeasure.

By (8) changing only one price to its original competitor gives
\[
 \rho_i\{a_i<g^\alpha u\},\quad \rho_i\{b_i<g^\alpha v\}
          \ \le\ g^{\alpha/t_0}.                                   \tag{11}
\]
Consequently on both untrimmed optimizing banks there are good labels of combined exceptional mass $g^{\omega(1)}$ on which
$\rho_i(z)\le 2p^C m_z^{1-(B+2+\alpha)s}$ and both price comparisons in (11) hold in the good direction. We use comparisons **before** trimming. The bound (10) is relative to the supplied law, not its product of marginals.

In particular, on either bank fix any physical partition into cells of probabilities $q_j$ under $\rho_i$. Use the [phase transport construction, §§1–2](astra62-nrw-02-phase-entropy-and-native-transport.md) at the optimizing prices. Its required inputs are just feasibility and the cell optima. Averaging the single-bank form of (7) for the conditional priors gives the two reversible conflict laws with
\[
 I_+(\text{sender};\text{received cell})+I_-(\text{sender};\text{received cell})
          \le t_0 H(q).                                             \tag{12}
\]
This also holds jointly **summed over both banks** with right side $t_0 H(J)$ when the two partitions have the same tag $J$ on $Q$-almost every record, by (7) conditioned on that tag. In general the two single-bank bounds hold without identical tags. No estimate on the entropy of an individual receiving label was substituted for (12).

For clarity, take any split of either marginal support into halves of masses $1/2+o(1)$ (available by (4), (10) and the hard maximum atom). Each received side is conditionally within $o(1)$ of fair on average by (12) and Pinsker. Hence the flow from the first to the second has mass $1/4+o(1)$. Delete from this flow the endpoints failing (10)'s marginal test or (11), and endpoints where the local cell price in the relevant sign is less than $g^\alpha$ times the bank price. The latter have conditional mass at most $g^\alpha$ by the cell optimum's directional derivative towards the bank price. By the two marginals this loses $o(1)$. Formula (10) of the phase construction bounds each remaining arc by $O(g^{-2\alpha})\rho_i(x)\rho_i(x')/\max(w_x,w_{x'})$ with $w=u$ or $v$ original. This is a fixed AP charge and can be divided by the input marginal to give a conditional bound on the new endpoint. Thus the original one-sided movement of R294g is available on **both** banks, even for an unbounded ratio of ages. There is no hidden summation over age grades of the other endpoint.

## 4. Gap

For a paid internal move on either shore keep the exact other endpoint by disintegration of $Q$. The new cross projection has a full AP cap by the conditional bound just proved, after deleting the bad partner labels as well. If the requested sign has positive fixed mass there, (2) fails. Otherwise almost every such move has the opposite sign. The implications (7)–(12) hold on separate bank graphs, so they do not imply (12) on their union. In particular (8) does not bound the cost of switching banks. The next step is a joint physical comparison on the cut, or a contradiction to (2) from the dependence of the two rank systems on the same records.

## 5. Exact joint packet feasibility with both power balls and every exterior set

Here is a consequence of failure on the *whole physical relation*. It strengthens separate high normalized ranks to an exact simultaneous feasibility assertion. In particular there is no rank error term on rare exterior profiles.

Write $w$ for the price consumed by the requested sign ($u$ for red conflicts, $v$ for blue), and $c_i$ for the corresponding optimizing price from (5). A compatible set contains no conflict of this sign. In a retained cell there exist sets $S_X,S_Y$ inside the actual positive marginal supports and exponents $r\to\infty$ such that
\[
 Q\{(x,y)\notin S_X\times S_Y\}=g^{\omega(1)}\quad\text{or smaller}.
\]
For every pair of nonnegative functions $b_i$ supported in $S_i$ with $\|b_i\|_{L^{r'}(\rho_i)}\le1$, $r'=r/(r-1)$, **one real compatible set law** on the union has inclusions
\[
 \Pr(z\in I)=\rho_i(z)b_i(z)/c_i(z),\qquad z\in S_i.                  \tag{13}
\]
In fact any two individual laws on these sets with these inclusions can be coupled, preserving each entire law, with no cross conflict. Neither a restriction on the number of atoms in a packet nor any factor depending on the smallest old price is needed in (13).

Consequently for any actual compatible exterior $O$ disjoint from $S_X\cup S_Y$, let $T_i(O)$ consist of labels in $S_i$ compatible with every member of $O$. For every nonnegative price $w'$ feasible in this sign on the induced union with $O$,
\[
 w'(O)+
 \left\|{\bf1}_{T_X(O)}\,w'/c_X\right\|_{L^r(\rho_X)}
 +\left\|{\bf1}_{T_Y(O)}\,w'/c_Y\right\|_{L^r(\rho_Y)}
 \le1.                                                             \tag{14}
\]
In particular this holds simultaneously for the actual original price $w$ and all $O$, with norms measured against the unrenormalized $\rho_i$. The two norms can choose different amplifying subsets.

**Proof.** Fix first any integer $r\ge2$ and take $n$ sufficiently late that $r\le1/t_0$. For any feasible price $f$ in the given rank on bank $i$, (8) gives $\|f/c_i\|_{L^r(\rho_i)}\le1$. Zero entries follow by mixing with $c_i$ and taking the limit. Hölder gives $\sum f_z \rho_i(z)b_i(z)/c_i(z)\le1$. This proves that the indicated vector is in the convex hull of indicators of compatible sets. Indeed that hull is downward closed, so a separating linear functional could be taken nonnegative and scaled by its positive maximum over actual compatible sets, contradicting this inequality. No independence of labels within a packet is used.

For the simultaneous part start with $S_i^0$ the good labels in §3 at $\alpha=1$. There
\[
 \rho_i(z)\le 2p^C m_z^{1-(B+3)s},\qquad
 c_i(z)\ge K m_z^{2s},
\]
using $m_z^s\le g$. For $z$ on axis $i$ and opposite axis $j$, let
\[
 d_i(z)=\sum_{z'\in S_j^0:\,zz'\ \mathrm{conflict}}\rho_j(z')c_j(z')^{-r}.
\]
For every fixed integer $N>0$,
\[
 \sum_{z\in S_i^0} \rho_i(z)c_i(z)^{-r}d_i(z)
 \le 4p^{2C}K^{-2r} g^N
       \sum_{\mathrm{legal\ surviving}\ xy}(m_xm_y)^{1-(B+3+2r+N)s}.
 \tag{15}
\]
Indeed the extra factor $(m_xm_y)^{Ns}$ is at most $g^N$ on the tested labels, even if the two tested labels do not come from one original record. The legality here is exactly the required bit across the two fixed physical banks. By (2) the right side is $o(g^N)$ for every fixed $r,N$, uniformly in the chosen cell. Remove from each $S_i^0$ the labels with $d_i(z)>(c_i(z)/4)^r$. This deletes at most $4^r$ times (15) in marginal probability. We can choose one sequence $r\to\infty$ sufficiently slowly for both losses to be $o(g^N)$ for every fixed $N$, by imposing the bounds for the first finitely many $N$ at each stage. The previous good-label deletions have the same tail property.

Take any two individual laws from the claim. For any **fixed** compatible packet $I_i$ in $S_i$, the opposite packet conflicts with it with probability at most
\[
 \sum_{z\in I_i}\sum_{z'\sim z}\rho_j(z') b_j(z')/c_j(z')
 \le\sum_{z\in I_i}d_i(z)^{1/r}
 \le\tfrac14\sum_{z\in I_i}c_i(z)\le\tfrac14.
\]
Only actual conflicts are summed. The symmetric bound holds for every fixed opposite packet. In the bipartite graph of compatible packet pairs, any nonempty family on one side with probability at most $3/4$ has neighbors of probability at least $3/4$. A family of probability greater than $3/4$ reaches every positive-probability packet on the other side. These are all weighted Hall inequalities. Couple with both exact packet marginals and take the union. This proves (13). Finally choose the norming nonnegative $b_i$ separately for each restricted function in (14) (zero for a zero norm). Both packets then lie in $T_i(O)$ almost surely. Adjoin the same $O$ to the union and average its price. This proves (14). $\square$

The exact coupling is on **compatible sets**. Its purpose is to test how original price and exterior slack can pay for a failed cut. It does not give a requested conflict. For $O=\varnothing$, (14) forces a loss on at least one shore relative to its optimizing price. The next issue is whether the entire family (14) can coexist with the original optimum when the exterior distinguishes the two shores.

## 6. A two-rank obstruction on the same paid records, with a single receiver budget

We now feed (13) back into original saturation. This section tests one arbitrary receiver cost in each sign, including costs depending on the whole actual receiving packet. The factor 2 below is due to the two **simultaneous** sender demands in the cold rank.

Let $w$ be as in §5 and $\bar w$ the other original price. For $l=w,\bar w$ let $c_i^l$ be the corresponding price on bank $i$ in (5), and $\lambda_i^l=l/c_i^l$. Fix in each rank an arbitrary distribution of original $l$-saturated compatible sets $I$ (even one specified set). Give each possible $I$ any costs $h^l_I(z)\ge0$ on $z\in I$, with
\[
 b_l= E_I\sum_{z\in I} l_z h^l_I(z).
\]
For a real sender $x$ let $F^l_I(x)$ be the minimum cost of distributing one unit on $I$ by equality or actual $l$-conflicts, with individual caps $l_z/\max(l_x,l_z)$. Write $F^l(x)=E_I F^l_I(x)$. The minima exist by matching the singleton to the saturated set. Row minima only make the following necessary test more permissive.

On the §5 sets $S_i$,
\[
 \sum_{i=X,Y}\|{\bf1}_{S_i}\lambda_i^w F^w\|_{L^r(\rho_i)}\le b_w,
 \qquad
 \max_{i=X,Y}\|{\bf1}_{S_i}\lambda_i^{\bar w} F^{\bar w}\|_{L^r(\rho_i)}
 \le b_{\bar w}.                                                    \tag{16}
\]
To see this choose the norming $b_i$ of (13) for the first two functions. For every realized source packet $A$ send the **whole original price** $w|_A$ into $I$. Indeed for every $D\subseteq A$, the vertices of $I$ outside its closed conflicts can be adjoined to $D$, so the available receiving weight is at least $w(D)$. Weighted Hall gives the simultaneous matching with each individual transfer at most the smaller endpoint weight. Division by the sender price yields precisely the allowed row cap. Thus $\sum_{x\in A}w_x F_I^w(x)\le\sum_{z\in I}w_z h_I^w(z)$. Average using (13) independently of $I$. For the other rank take the individual packet construction from §5 separately on each axis. This proves (16). For indicator prices on a subset of $I$, the row minimum is exactly the positive part of one minus the total permitted capacity outside that subset. For general costs it is the integral of the corresponding deficits for upper level sets, by filling the cheapest allowed slots first.

Write $S=S_X\times S_Y$. On actual records put
\[
 L(x,y)=\prod_{i=X,Y}\lambda_i^w(z_i)\lambda_i^{\bar w}(z_i),\qquad
 D(x,y)=\prod_{i=X,Y} F^w(z_i) F^{\bar w}(z_i).
\]
Then
\[
 \big(E_Q {\bf1}_{S}(L D)^{r/4}\big)^{4/r}
                 \le (b_w b_{\bar w}/2)^2.                           \tag{17}
\]
Indeed Hölder on the **same** record law gives the product of the four marginal norms in (16), and the first two have product at most $(b_w/2)^2$. No independence between ends is asserted.

The original price ratio term has a lower bound uniform at the younger grade scale. From (9) exactly,
\[
 L=e^\Delta(P_0/Q)^\kappa
      \prod_i \frac{u_{z_i}v_{z_i}}{\rho_i(z_i)^s}.
\]
On $S$ discard the exceptional records of (10) at $\alpha=1$. Then $\rho_i/m\le2p^C g^{-3}m^{-Bs}$, so
\[
 L\ \ge\ \exp[-\kappa h-2\xi(1+\log p)
         -2s(\log 2+C\log p+3h)-2Bs^2 U_{\max}]
       =: e^{-\epsilon_n h},\qquad \epsilon_n=o(1).                   \tag{18}
\]
Use (3) and (6). In particular if a subset of the good records of mass $q>0$ has $F^w(x),F^w(y),F^{\bar w}(x),F^{\bar w}(y)\ge d_*>0$, then
\[
 b_w b_{\bar w}\ge 2d_*^2 q^{2/r}e^{-\epsilon_n h/2}.                 \tag{19}
\]
One rank may be left untested by using cost identically one. This is a joint obstruction even for real conditional demands on a tiny part of the record law. For $q\ge g^C$ and constant $d_*$, the cost is at least $g^{o(1)}$, which can tend to zero. A contradiction at arbitrarily old grades cannot be obtained by treating this last bound as a constant.

**An application to removal of common physical receivers.** Use the genuine original matched distribution of $I$ in the $w$ sign. Let $Z$ be an arbitrary set, possibly including both banks, and take $h_I={\bf1}_Z$ so $b_w=m(Z)$. For an actual contact outside $Z$ put
\[
 k_x=\sum_{\substack{z\notin Z:\\z=x\ \mathrm{or}\ xz\ \mathrm{conflict}}}
                  m_z/\max(w_x,w_z).
\]
Convexity of the positive part gives $F^w(x)\ge(1-k_x)_+$. With $h^{\bar w}=1$, on the event both $k_x,k_y\le1-d_*$, (17)–(18) give the sharper $m(Z)\ge2d_* q^{2/r}e^{-\epsilon_n h/2}$ since only two factors of $D$ were reduced. Thus for **any** $Z$ with $m(Z)\le g^c$ for fixed $c>0$ the two rows cannot both be deficient on more than $g^{\omega(1)}$ record mass at a fixed positive deficiency. The quantified bound is uniform per choice of $Z$ and does not permit a different $Z$ for each record.

The test is necessary for the cold cut. Its open case allows both rows to send to large exterior stocks. Neither such a delivery nor a path through a shared receiver is a direct legal pair on $X,Y$.

## 7. A two-sided information test for witnesses forcing the actual sign

This test concerns an arbitrary explanation of the requested sign, possibly different for every record. It is useful when one tries to make an original sign deletion and pay for a failure by a common exterior witness. It rules out a cheap explanation even to **one** of the two ends. It does not assert that a graph edit is an admissible R35 comparison.

Further restrict $S_i$ at cost $g^{\omega(1)}$ in $\rho_i$. There is an integer $\ell\to\infty$ with $\ell s=o(1)$ such that for each remaining sender $z$ on axis $i$,
\[
 \sum_{\substack{z'\in S_j:\\zz'\ {\rm legal}}}
                m_{z'}^{1-\ell s}\le g^\ell,\qquad j\ne i.           \tag{20}
\]
Indeed start with fixed $\ell$. Average the left side in $\rho_i$ on the previous $S_i$, using (4) and the good marginal bound in §3. For any fixed $N$ the average is at most
$2p^C g^N\sum_{\rm legal\ surviving}(m_xm_y)^{1-(B+3+\ell+N)s}$, by $m_z^s\le g$. Use (2), Markov, then diagonalize slowly in $\ell$ and $N$. The conclusions of §§5–6 persist on subsets by the same arguments.

Let $W$ be any law of actual legal records in these sets. Let $J$ be a finite extra observation, possibly randomized conditionally on the record. Suppose that for each value $j$ its conditional support has the following property. There is a vertex of $S_Y$ incident in the requested sign with **all** its $X$-labels, and a vertex of $S_X$ incident in that sign with **all** its $Y$-labels. These two witnesses need not be sampled independently, or at all. Then on **each** axis
\[
 I_W(z_i;J)+D(W_i\Vert m)
      \ \ge\ \ell\big(h+sE_W A_{z_i}\big).                          \tag{21}
\]
In fact the conditional support on that axis has total reference $m^{1-\ell s}$ at most $g^\ell$ by (20) for the opposite witness. Apply log-sum to the conditional probability against this unnormalized reference and average. Expanding the conditional divergence against $m$ proves (21). In particular when $W_i\le g^{-C'} m^{1-B's}$ for fixed $B',C'$, each mutual information is at least $(\ell-\max(B',C'))(h+sE_W A_{z_i})$. This applies to every further conditioning of the good record law of probability at least a fixed power of $g$. Equivalently a random list of $k$ such explanations from which an explanation can always be selected loses at most $\log k$ in this lower bound, by revealing the selected index. There is no assumption that a label is determined by the explanation.

Here are three applications with actual certificates. In each, $J$ names the type and the indicated data, without separately specifying the endpoint roles by label.

* A compatible set for the other rank containing the ends. Their respective intersections with that set form a legal rectangle.
* A compatible core $O$ in the cold rank, excluding the ends, witnessing $w(O)+w_x+w_y>1$, with $x,y$ both compatible with $O$. In a fixed fiber of $J$, take a largest-$w$ label among its $Y$-labels. For every $X$-label the same strict inequality holds with this maximizer, so the pair must conflict by original feasibility. Reverse the axes to obtain the other witness. The conditional support need not itself be a rectangle. In particular this covers a rank violation on erasing **one** conflict at fixed prices.
* An ordered core with two designated vacant roles in an actually forbidden induced graph, for which flipping just the sign on $xy$ would complete the forbidden graph. Include the graph and role designations in the data. Every conditional endpoint satisfies the specified words on that same core, and disjointness of the banks prevents collisions. Thus all cross pairs in the fiber have the required original sign by omission. This argument works for any specified family of forbidden induced graphs, including the full list of obstructions to hereditary membership. It requires no assumption that a particular defect motif is certified.

All three imply (21), even for an arbitrary mixture of the types. In the first case the set itself can contain the endpoint labels, and its identity can be expensive. In the last two cases nothing here requires that **every** pair be essential to the original graph. The estimate only applies when certificates actually exist. To finish by this route one needs a way to control the information of an actual certificate, or to exploit the high information forced by (21) in a legal original comparison.

## 8. Simultaneous original price tests around a common perturbed prior

We give a full-score comparison for the **entire weak law**, including stars and arbitrary degrees in its support. In contrast with [Dot-3 R282 CP07](https://github.com/redlydi/Erdos-Hajnal-Research/tree/508736290b0e4d3bd9f9784bdfdfb7af86f0accb/proofs), this will need neither a large disjoint matching of comparable atoms nor a VC bound nor certification of a vertex-deleted graph. The key is to remove exceptional *row vertices*, at a cost charged by their total old mass, and use convexity to pass from single-coordinate tests to joint ones. Every test uses the same original graph.

In a retained cell take $W$ equal to $Q$ conditioned on $S_X\times S_Y$, and $\nu=W_X+W_Y$ (mass two). The following proof also works for $P_0$ without conditioning. On this support let $a=\max m_z$ and $R=\max(\nu_z/m_z)$. By (3), (4) and §3,
\[
 a\le e^{-h/s},\qquad \log R=O(\log p+h+sU_{\max})=o(h/s).
\]
Choose $L\ge2$ with $s\log L=o(1)$, for example $L=\exp(s^{-1/2})$. Put $\beta=1/(4LR)$ and $t_z=\beta\nu_z/m_z\le1/(4L)$. Independently at each vertex form an unnormalized full prior $q_z=m_z B_z$ with
\[
 \Pr(B_z=L)=t_z/(2L-1),\qquad
 \Pr(B_z=1/2)=t_z(2L-2)/(2L-1),\qquad
 \Pr(B_z=1)=1-t_z.
\]
Thus $E q=m$. For any positive vector $b$ define
\[
 G_w(b)=\max_{w'\ {\rm feasible}}\sum_z b_z\log(w'_z/w_z),
 \qquad w'(b)=\text{its unique optimizing price}.
\]
The two signs are tested separately. The functions are convex, nonnegative, homogeneous, and their gradients are $\log(w'(b)/w)$, by the unique maximizer (or use these vectors as subgradients throughout).

**Proposition 2.** On the same graph with no orientation change required,
\[
 E[G_u(q)+G_v(q)]\le 2s\beta\log L+o(s\beta).                         \tag{22}
\]
Also, for the scalar $\phi(r)=r-1-\log r$,
\[
 E\sum_z q_z\sum_{w=u,v}\phi(w_z/w'_z(q))
            \le 2s\beta\log L+o(s\beta).                             \tag{23}
\]

**Proof.** Write $J=\sum q_z$, $\delta=e^{-h/(8s)}$. For each original sparse open row the unnormalized change is a sum of independent centered variables bounded in absolute value by $La$. Its variance is at most $2La\beta$, since $E(B_z-1)^2\le Lt_z$. Delete the vertex of each row increasing by more than $\delta\beta$, obtaining $T$, and write $d=m(V\setminus T)$. Bernstein's inequality for each individual row gives
\[
 E d\le \exp(-\delta^2\beta/(6La))=:\zeta.
\]
There is no union bound over the graph. Every atom is below $1/p$ for large indices even after multiplication by $L$. All row sums on $T$ are at most $1/p+\delta\beta$ before normalization. Let $J_T=q(T)$. For any two feasible prices on $V$ put $f_z=\log(u'_zv'_z/(u_zv_z))$. Apply the full or proper comparison to $q|_T/J_T$ with those restricted prices. Use the original active-row mixture $\theta$ in R35 (1), dropping any favorable proper gap. This gives
\[
 \sum_T q_z f_z
 \le s\sum_T q_z\log B_z -(s+\xi)J_T\log J_T
      +\xi J_T\log(1+p\delta\beta)
      +\xi\big(J_T-p\sum_T q_z\theta_z\big).                        \tag{24}
\]
When $J_T=0$ both sides are zero. Since $EJ=1$, $E\sum q_z\theta_z=1/p$ and $J-J_T\le Ld$, the expected last term is at most $\xi p L\zeta$. Use $-r\log r\le1-r$ for the second term. The expected first sum before the factor $s$ is at most $2\beta\log L+L\zeta\log2$, since $E B_z\log B_z\le t_z\log L$.

It is important that the chosen prices can be the full optimizers **before deletion**. For either such price the original optimum implies $\sum m_z w'_z/w_z\le1$ by a one-sided derivative. Since $\log_+ r\le 2\sqrt r$, the omitted positive contribution satisfies $\sum_{V\setminus T}q_z(f_z)_+\le4L\sqrt d$. This avoids any upper bound on the ages outside the banks. Combining these estimates in (24) proves (22), since $\log(Lp/\beta)=o(h/s)$, $\log(1/s)=o(h/s)$ and $\zeta$ is doubly exponentially small in $h/s$. For (23) use the reverse derivative at $w'(q)$ to obtain $\sum q_z w_z/w'_z(q)\le J$ in each sign. $\square$

**Corollary 3 (two physical coordinates at once).** There is one common positive background $q$ such that, outside $o(1)$ mass of the actual $W$ records, $q_x=m_x,\ q_y=m_y$ (here take $L\to\infty$). On every such good record the following conclusions hold simultaneously in both ranks. Put $b_*=\min(m_x,m_y)$ and let $e_z$ denote a coordinate vector.

1. For **every** $d$ supported on $x,y$ with $\|d\|_1\le b_*/4$,
\[
 \max_{z=x,y} |\log(w'_z(q+d)/w_z)|=o(1).                            \tag{25}
\]
This includes transfer in either direction between the two matched ends.
2. For $D=(L-1)b_*/4$ the same conclusion holds for **every** simultaneous increase $D\le d_x,d_y\le 2D$ and no change elsewhere. For each such choice with $c=w'(q)$ and $c'=w'(q+d)$ the whole price response satisfies
\[
 \sum_z(q+d)_z\phi(c_z/c'_z)\le o(1)(d_x+d_y).                       \tag{26}
\]
Only the common *absolute increment* uses the smaller atom. No ratio of ages or masses is bounded.

**Proof.** For $z$ with $\nu_z>0$ force $B_z$ to any one of $1/2,1,L$ leaving all other variables unchanged. Its probability in the initial experiment times its multiplier is at least $t_z/3$ for each of the three choices. Hence by (23) the sum over forced choices, integrated in $z$ against $\nu$ and in the remaining background, of the two $\phi$ terms at $z$ is $O(s\log L)=o(1)$. Also the expected $W$-mass with either background multiplier changed is at most $1/(2L)$. By averaging and Markov take a single background so that except on $o(1)$ record mass the two multipliers are unchanged and at each of the three tests of each coordinate the corresponding log ratios have absolute value at most a common $\varepsilon=o(1)$. Here $\phi$ tending to zero forces its argument to tend to one.

For a fixed such pair and sign write $G=G_w$. For each axial displacement $a e_z$, $-m_z/2\le a\le (L-1)m_z$, the two boundary subgradients give $G(q+a e_z)-G(q)\le\varepsilon |a|$. On the convex hull of these four axial extremes, interpolation of the appropriate two extremes with the origin gives
\[
 -\varepsilon\|d\|_1\le G(q+d)-G(q)\le\varepsilon\|d\|_1.              \tag{27}
\]
The lower bound uses the subgradient at the origin. For $\|d\|_1\le b_*/4$ one may move a further $\pm b_*/4$ along either axis in this hull. The two difference quotients in (27) bound the corresponding log ratios by $3\varepsilon$, proving (25). For the larger positive increments the hull still contains $d$ since $\sum_i d_i/((L-1)m_i)\le1$. The derivative towards $c$ at $c'$ gives the left side of (26) at most
$G(q+d)-G(q)-d\cdot\log(c/w)\le2\varepsilon(d_x+d_y)$.
Each tested coordinate has mass at least $D$ and $d_x+d_y\le4D$, so $\phi(c_z/c'_z)=o(1)$ there. This yields the second conclusion. $\square$

The new input is a uniform response for both coordinates of the **same weak record** at a common background, including very large multiplicative increases on the smaller atom. The background differs from $m$ only on a random sparse selection of the original labels. The varying optima in (25)–(26) still need not use the same distributions of saturated packets. Controlling the change in *which whole exterior sets* can support the two labels remains necessary if one wants to infer a conflict across the cold cut from this response.
