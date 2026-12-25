# R82 CP13 — Prime veto and actual packet information debt

Status: PROVEN diagnostic and structural constraints, not extraction. Full R35 LOG only (Astra original R35 proof and CP13 d4c0d12d4309d9b8499805876e1e39f4c3bd9d59); original eta>0 and every proper actual support has score <=0 for every feasible prior/prices. Write t=s+xi<1, original m,u,v, y=max(atom,min(max open red row,max open blue row))=1/p in chosen sparse sign. Stable ranks alpha_u, clique ranks omega_v. Logs natural.

## Exact module veto

Any nontrivial exact proper module C with old mass w<=y yields an immediate contradiction. Let R=alpha_u(C), S=omega_v(C). Form actual representative quotient Q, replacing C by a single genuine representative, with pushed prior and quotient prices R,S at it. Every quotient homogeneous witness can substitute a real maximum old-price homogeneous witness in C (same bit to all exterior labels), so prices feasible. On actual C use conditional prior and u/R,v/S, feasible. Both supports proper. The objective eta=sH(m)+E log(uv)-xi log y decomposes exactly as

eta=L_Q + w L_C + xi[log y_Q+w log y_C-log y].

Indeed entropy splits and the log-price normalization terms cancel. The original chosen sparse sign has quotient open rows <= original y (representative row excludes own module; exterior sees entire module or none). Max quotient atom <= y. Hence y_Q<=y and y_C<=1. Both L scores <=0, contradiction.

If w>y, no actual exterior vertex is sparse-sign complete to C, so exact module is sparse-sign anticomplete to exterior E. In that case the sparse-compatible rank (stable if sparse sign is edge, clique if sparse sign is nonedge) satisfies R_C+R_E<=1. Normalize both prices on each of C,E by their own original local ranks. The other ranks are <=1. Log-sum gives w log R_C+(1-w)log R_E<=-h_bin(w), while entropy split contributes s h_bin(w). By the original chosen sparse sign, local y_C<=y/w and y_E<=y/(1-w); the radius bracket contributes at most xi h_bin(w). Thus

eta <= w L_C+(1-w)L_E -(1-s-xi)h_bin(w)<0,

contradiction. Consequently the original positive-score owner is prime in the exact graph-theoretic sense. This is a standalone derivation of the exact-module veto, not a novelty claim over earlier normalization work. Approximate or partial modules are NOT proved to be exact; exterior rows must be paid.

## Genuine packet information debt on a forest of high conflict pairs

Use original saturated stable Nash packet law: record I is an actual stable set with old u-weight one, b^I=u|I is a probability, and E_I b^I=m. Independently sample J from the same packet law. For every fixed I,

E_J (b^I⊗b^J)(red edge or equality) <=1/p+M<=2/p

by the original sparse red OPEN radius and largest atom M (exchange colors if needed). Thus for a fixed forest of pairs on k packet positions, under independent original packet sampling, probability that every pair has actual red-or-equality conflict density >=a is at most (2/(ap))^{|E(F)|}: peel leaves and condition on the parent packet. For any correlated actual packet-record law Pi under which that event has probability beta, data processing of relative entropy under this event indicator gives

D(Pi || independent original packets) >= beta |E(F)| log(ap/2)-h_bin(beta).

This is a genuine simultaneous entropy debt on the same packet records, not a sum of uncorrelated local invoices. If a legal physical k-role law P gives labels, attach the actual independent conditional Nash packet laws given each label x, with posterior Pr(I|x)=Pr(I)b^I_x/m_x. The joint KL relative to the independent label-and-packet reference is exactly D(P||m^k), and its packet marginal KL is at most that by data processing. No lower bound on packet density is assumed for P.

Limitation: general atom-power bounds can permit a large information debt. The above gives the required lower bound for near-saturated connected atlases; neither a universal upper bound on this debt nor near-saturation of arbitrary failed cyclic systems follows. In particular prime veto cannot be applied to a partial parity structure without establishing that its exterior is exactly uniform.
