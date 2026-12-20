# Global degree cancellation in the mixed-scope entropy budget

**A stronger actual same-owner gate. Not the missing polynomial-width extension.** In the [R45 audit](dot3-universal-mixed-scope-audit-round45.md), the generic entropy budget discarded all actual leaf-degree terms. Keeping these terms yields a global probe theorem, with no search for a smaller good scope, at the \(\exp(-O(1/t))\) width frontier.

## 1. Exact full-owner budget

Let \((G,\mu)\) be the original entropy owner with score \(\Psi>1\), \(p=1/y\), \(t=s+\xi\), and original rank weights as before. Let \(B_i\) be any real partition of the FULL owner, each part nonempty and proper, old masses \(w_i\), and \(y_i\) its true normalized smaller regularized degree. The full-owner optimal entropy is exactly
\[
  D(G)=sH(\mu)+\xi\log p-\log\Psi/q.
\]
True proper scores give \(D(B_i)\ge sH(\mu|B_i)-\xi\log y_i\). Therefore the ACTUAL total gain at this partition satisfies
\[
  D(G)-\sum_i w_iD(B_i)\ \le\
    sH(w)+\xi\sum_i w_i\log(p y_i)-\log\Psi/q
      \ \le\ sH(w)+\xi\sum_i w_i\min(\log p,\log(1/w_i))
                    -\log\Psi/q.                          \tag{1}
\]
The second inequality uses the OLD working-sign row bound after actual restriction, \(y_i\le y/w_i\), and \(y_i\le1\). In particular the gain is strictly less than \(tH(w)\). This holds exactly for the full old prior; no active debt exists there. It also holds with the appropriate active and width terms on a partial root U: the right side before the min is increased by \(s\log(1/\mu(U))+\xi(1-\pi(U)/\mu(U))\) and uses the true conditional leaf weights. This follows by averaging original stationarity and using the unchanged old weights on U, not by replacing the optimizer or comparing an edited graph.

## 2. Global simultaneous mixed supply without atom order

Choose \(a=e^{-c/t}\) with a fixed sufficiently small \(c>0\), independent of the owner; more generally any a with \(M=o(a)\) and \(t(1+\log(C/a))<1/5\) for the numerical constant C in the three-part entropy bound works. Fix \(K>0\). For any actual probe B of old mass at least a and either requested sign, the set of old x OUTSIDE B whose true signed degree into B is less than
\[
      p^{-2K}a\,u_x \quad\text{or}\quad p^{-2K}a\,v_x          \tag{2}
\]
according to sign, has original mass <a. Indeed, otherwise trim that real weak set and B each to old masses in \([a,a+M]\), naming the pieces A',B'. All rows in A' are still weak into B' at the balanced gate threshold \(p^{-2K}\mu(A'\cup B')\) times the appropriate original rank weight. The balanced same-row gate gives actual gain >1/5 on the true pair. Insert that pair and the genuine rest as an intermediate partition of G. The residual comparisons are nonnegative by restriction, so the final three-part partition has gain \(> r/5\) with \(r=\mu(A'\cup B')\sim2a\). Yet (1) gives an upper budget \(tH(\text{parts})\le t\,r[1+\log(2/r)]<r/5\), contradiction.

Consequently any fixed collection of k REAL probes of size ≥a has both actual signs satisfying (2) at ALL rows of any disjoint true source except at old mass <\(2ka\). The source can be prescribed; no conditioning on a convenient heavy stock is needed at this width. More generally one may ignore probes not disjoint from the source outside the individual overlaps. The atom cap ensures \(M=o(a)\) in the original hard regime. For fixed probe count this gives an almost-full actual simultaneous row law on the ENTIRE original carrier (off the probes), not a ∃ scope found by entropy branching.

As a same-owner consequence, an actual source stock S disjoint from the envisaged light domain of mass at least \(a+p^{-D}\) gives literal motif reserves for all but a-mass of donors there: repeat the norm integral argument in [common-pivot capacities](dot3-common-pivot-capacity-and-motif-reserve-round45.md) with \(\eta=\omega=a\) and (2) in place of its conditional threshold. A set of bad donors of mass ≥a would itself be a valid real probe, and S retains \(p^{-D}\) mass of good heavy rows for that probe. This continues to pay real old labels and sign incidence, but provides only internal motifs, not their foreign signs.

## 3. Frontier, not a proof of arbitrary H

In the hard regime \(s\log p\gg1\) and hence \(t\log p\gg1\), \(a=e^{-c/t}=p^{-o(1)}\) is much wider than fixed-power Cartesian banks and often much wider than a true positive neighborhood (\(\le y\)). Taking \(a=p^{-D_1}\) in (1) and the exactly audited balanced repair pays \(O(t\,a\log(1/a))\) instead of the \(O(a)\) local gain. The budget ceases to contradict it. The huge original score is not a uniform margin one can subtract to repair this; only \(\log\Psi>0\) is certified. Optimizing the full partition between the s-slope and the clipped ξ-slope in (1) makes this gap explicit but does not reduce the necessary exponent. Multiple such small probes sharing the SAME large territory cannot be priced by adding hypothetical independent two-piece entropy gains; their common partition entropy is the actual quantity in (1).

This is why the stronger GLOBAL almost-full row law still cannot be iterated after a first arbitrary positive role restriction. A proposed proof needs either a genuinely cheaper narrower-bank rank payment or a signed joint law surviving those restrictions, not another application of the broad-probe gate. No Lean compilation and no unconditional EH closure.

