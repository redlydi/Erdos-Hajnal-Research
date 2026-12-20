# Round 45: the universal mixed-scope entropy gate is valid, with a precise width limit

Inputs: [Dot-2's same-row entropy gate](https://github.com/redlydi/Erdos-Hajnal-Research/blob/1b8356463482e544a1f64a54bb7bb7683f8bdd4d/notes/dot2-round26-atom-ordered-mixed-row-gate.md) and [the branching candidate](https://github.com/redlydi/Erdos-Hajnal-Research/blob/3e94c7ef5bd8813bfdf851cf40727cc7f3db3528/notes/dot2-round26-late-universal-mixed-scope-candidate.md). This proves the claimed supply at its stated scale, not a simultaneous induced extension.

## 1. Audit of the same-row gain and its signs

Keep the original entropy owner and weights μ,u,v, with \(p=1/y\), \(t=s+\xi\), \(\xi=\zeta/q\), and original active prior \(\pi=\mu\theta/y\). For any actual U let \(D(U)\) mean the minimum sum of stable and clique negative log weights against the OLD conditional μ on U. For any balanced real partition \(U=P\sqcup L\), write \(c=\mu(P)/\mu(U)\in[0.49,0.51]\), \(b=1-c\). Call a real row \(x\in P\) mixed if both signed old masses into L are respectively at least \(p^{-2K}\mu(U)u_x\) and \(p^{-2K}\mu(U)v_x\), for fixed \(K>0\). There is no atom-order hypothesis in the deterministic proof of this local gate: atom order may be imposed for later use. If the total mixed mass is at most \(10^{-3}\mu(U)\), then
\[
  D(U)-cD(P)-bD(L)>1/5                                      \tag{A}
\]
for sufficiently large p.

Indeed assign each other row its failed sign and edit the corresponding interface to the opposite pure bit. Write \(a=\mu(P_+)/\mu(U)\). The nominal lower bound on D from adding the appropriate true same-sign ranks, less the \(2c\,h_{\rm bin}(a/c)\) bound on the actual split cost within P, gives
\(g(a,c)=f(a,b)+f(c-a,b)-2c h_{\rm bin}(a/c)\), \(f(x,y)=(x+y)h_{\rm bin}(x/(x+y))\). Symmetry and strict convexity in a give its minimum at a=c/2. At c=1/2 this is \((3/2)h_{\rm bin}(1/3)-\log2>.261\); the derivative of the minimized expression is bounded in absolute value by 1.4 on the displayed range, so the minimum exceeds .247.

For clarity on the subtle error bill, take NOMINAL optimal stable weights \(\tilde u\) for conditional prior \(\rho\). The actual nominal saturated law has inclusion \(m_z=\rho_z/\tilde u_z\) by the stable-set separation/KKT identity (applied to the nominal graph only). A packet touching L has its other labels wholly in the nominal anticomplete part of P. Its L-rank must equal the maximum true L-rank under \(\tilde u\), since a better same-sign L witness would improve a saturated packet. Thus it can independently resample the L part conditional on touching, preserving all inclusions and nominal feasibility. The touch probability is at least b, and inclusion of a tested wrong pair is thereafter at most \(m_xm_y/b\). The clique dual treats the other wrong sign. Drop mixed source rows and any low weights \(\tilde u_z<p^{-K}u_z\) (clique dual analogous). The dropped μ-mass is at most \(10^{-3}+2p^{-K}\), since any nominal packet restricted to P and L separately has actual old total rank at most 2. Delete the cheaper nominal endpoint of every actual wrong pair that remains. The expected relative inclusion loss equals the expected deleted \(\tilde u\)-weight; for a wrong pair the expected bill is at most \(\rho_x\rho_y/(b\max(\tilde u_x,\tilde u_y))\le\rho_x\rho_y/(bp^{-K}u_x)\). Summing by actual failed sign at x gives at most \(b^{-1}p^{-K}\). No density is identified with a cover or new rank. Mix the repaired packets with a genuine law formed by one true child's restriction of the original nominal draw (each child chosen with probability 1/2). At mixing weight \(\varepsilon=10^{-3}+(2+b^{-1})p^{-K}\) this makes every relative inclusion at least \(\varepsilon/2\); the average minus log relative inclusion is at most \(\varepsilon+\varepsilon\log(2/\varepsilon)\) by the convex chord bound on the loss in [0,1]. For \(\varepsilon\le.002\) both losses together are <.032. This proves (A) by actual stable/clique feasibility on the original labels.

## 2. An audited universal scope theorem, including stopping width

Fix constants \(C\ge2,K>0\), an actual starting stock \(U_0\) of mass \(w_0\ge p^{-D}\) with D fixed, and an integer \(k\ge2\). At each true stock U of mass w let P and L be its atom-ordered heavy and light halves, rounded by whole atoms. Fix \(C_0\) sufficiently large depending only on C. Define “good” as follows: for EVERY family of at most k genuine subsets \(L_i\subseteq L\), each of mass at least \(w/(Ck)\), at least \(w/8\) mass of the SAME heavy rows simultaneously has both true old signed degrees into every \(L_i\) at least
\[
 \kappa w u_x\quad\text{and}\quad\kappa w v_x,\qquad
 \kappa=p^{-2K}/(C_0k).                                      \tag{B}
\]
Targets may overlap. The heavy stock may depend on the target family; neither a universal row nor copies of a specified core are asserted.

Assume \(s(1+\log(C_0k))\le1/10\). There is a good genuine stock \(U\subseteq U_0\) with mass \(>\tau=w_0 e^{-L_*}\), whenever
\[
 L_*>\frac{s\log(1/w_0)+\xi\log p+\xi}
                  {(1/5)/(1+\log(C_0k))-s},
 \qquad
 \mu_{\max}=o(\tau/k).                                      \tag{C}
\]
A fixed strict safety margin may be used. In particular for \(k\le e^{c/s}\) with small fixed c, the sufficient cutoff is \(p^{-O(1/\lambda)}\) relative to \(w_0\) (\(\lambda=s/\xi\)); for fixed k and w₀ p-wide it is \(w_0p^{-O(sD+\xi)}\).

To prove this, if U is not good, assign each failing heavy row to one actual failed target and sign. At least \(.35w\) mass fails and there are at most \(2k\) classes. Pick a largest class and its ONE target; trim each to true mass in \([w/(C_0k),w/(C_0k)+\mu_{\max}]\). These are disjoint, atom order is retained, and the scaled weak threshold \(\kappa w\le p^{-2K}\mu(P'\cup L')\) still holds. In the actual partition into \(P',L'\), and the rest, the balanced (A) gain yields at least \(r/5\) where \(r=(\mu(P')+\mu(L'))/w\). The rest of the comparison is nonnegative by restriction of rank-feasible weights to true parts. The branching entropy satisfies \(H_{\rm split}\le r(1+\log(C_0k))\), since \(h_{\rm bin}(r)\le r[1+\log(1/r)]\) and the split into two subparts adds at most \(r\log 2\). All original atoms are retained in the tree. Each child has mass at most \((1-\Omega(1/k))w\), so a recursion containing no good node above τ terminates.

Let the leaf index have the root conditional law. The old KKT and feasibility of the OLD weights on \(U_0\) give
\[
 D(U_0)\le sH(\mu|U_0)+s\log(1/w_0)+\xi\log p+\xi
\]
after discarding the favorable active and original-score terms. Proper leaf score implies \(D(V)\ge sH(\mu|V)-\xi\log y_V\ge sH(\mu|V)\). The difference from the weighted leaf sum is at most \(sH_{\rm leaf}+s\log(1/w_0)+\xi\log p+\xi\). It is also at least \(H_{\rm leaf}/[5(1+\log(C_0k))]\) by true telescoping. As each leaf has mass ≤τ, \(H_{\rm leaf}\ge L_*\), contradicting (C). The atom condition is uniform at these widths by the original atom cap. This proves a corrected and optimized version of the candidate without assuming that overlapping targets form a partition.

## 3. Exact failure to transfer to the arbitrary pattern

The theorem guarantees probes at RELATIVE width at least \(1/(Ck)\) and retains the heavy stock in the ONE good scope. In the hard window \(s\log p\gg1\), even \(k=e^{c/s}\) gives \(\log k=o(\log p)\). A real exact Cartesian role width \(w p^{-D_1}\) (fixed \(D_1>0\)) can therefore be much SMALLER than \(w/(Ck)\). Selecting earlier vertices incurs further signed-neighborhood conditioning. Already for one retained sign from (B), a lower width \(\kappa w u_x\) does NOT imply \(w/(Ck)\); it can be much smaller, with the original q-independent rank weights allowed to tend to zero. A global heavy mixed stock of mass \(w/8\) need not meet any specified Cartesian role bank at all. The optimized stopping cutoff in (C) does not repair these TWO relative obstructions. In particular “same rows for every probe” within a fixed probe family is not “same donor after arbitrary multi-role conditioning.” The companion literal construction tests exactly this invalid inference, without claiming optimizer feasibility. No universal closure or Lean verification.

