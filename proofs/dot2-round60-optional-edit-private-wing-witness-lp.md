# R60 — Optional-edit LP for a literal cross-induced matching

PARTIAL. Safe worker, independent audit and Dot-2. Extends R59 safe-edit Hall to edits NOT assumed simultaneously H-safe. The output is a genuine shared packing of private-wing and H-witness records, not automatically a native law on the fixed banks.

## 1. Input and original price

Use R59 §1 original proper cardinal refund: old m_i≥γ/n, h0_i=m_i−γ/n≥0, s∈(0,1/2], original feasible stable/clique prices u,v. If F makes the optionally edited retained graph H-free, every feasible trial price pair on it has power sum ≤1−γ|F|/n (also ≤1 when F empty by same-order monotonicity of the graph radius under actual sparse-edge deletion). This follows by the original full optimization, not a local replacement optimizer. For a required negative bit exchange graph and complement, prices and H. Here write required bit positive.

Let M be a literal cross-induced matching between two disjoint physical banks, with each pair x_e,y_e oriented (possibly in different directions). Thus all off-diagonal cross edges are absent; signs within banks arbitrary. Pick 0<d_e≤m_{x_e}[(1+v_{y_e}/v_{x_e})^(1/s)−1]−m_{y_e} for each selected e. Unique 0<b_e≤v_{y_e} satisfies m_x[(1+b_e/v_x)^(1/s)−1]=m_y+d_e.

Each edge has a feasible orientation with d≥min(m_x,m_y): Bernoulli gives ((1+r)^(1/s)−1)((1+1/r)^(1/s)−1)≥1/s²≥4; if both raw demands were below min masses, both factors would be less than (m_y+min m)/m_x and (m_x+min m)/m_y, whose product≤4. Choose d=min masses if desired. All centers distinct even with varying orientation.

## 2. Finite optional-edit cover

Use variables f_z≥0 for real label deletion and g_e≥0 for restoring real matching edge e. Impose:
- For each private wing z∈W_e={z≠x_e,y_e: x_e z positive, y_e z negative}, f_{x_e}+f_z+g_e≥1.
- For every actual label set A of size h=|H| and every nonempty S⊂M∩E(G[A]) such that (G[A]−S)≅H, require sum_{z∈A}f_z+sum_{e∈S}g_e≥1.

The second constraint includes every subset of matching edges capable of creating an induced H, not just witnesses of simultaneous full deletion. Cost of g_e is d_e. Cost of f_z is ℓ_z=h0_z+d_e if z=x_e, otherwise h0_z. Let C_H=max(3,h+floor(h/2)). All constraints contain at most C_H different variables. Threshold a feasible fractional cover at 1/C_H, obtaining F labels, R restored edges, each constraint hit, integral total cost≤C_H fractional cost.

Construct actual edited graph G'=(G−(M\R))[V\F]. It is H-free: any new induced H has an actual nonempty set S of deleted matching edges in its label set A (G itself H-free); the corresponding constraint was hit, impossible because A∩F=∅ and S∩R=∅.

Call e active if e∉R and x_e∉F. For active surviving centers x, every W_e label belongs to F. If two active centers were adjacent, then either in opposite banks (impossible off-diagonal cross sign) or same bank, in which case the second center belongs to W_e of the first because the paired leaf has no off-diagonal cross edge to it. Thus they form an actual stable set even if initial centers were not stable.

On G' increase v_x by b_e for active surviving centers, and zero u_y for their surviving leaves; leave all other prices old. Feasible: every edited clique containing x can append paired y in the ORIGINAL graph after considering its unchanged other labels, because all private wing labels were removed and y itself cannot be in that clique. At most one boosted center per clique. Every edited stable set becomes originally stable upon dropping all zeroed leaves, since any new stable-pair conflict is one of the removed matching edges whose surviving endpoints have an active center. This verifies all actual price constraints.

The total trial power on G' is at least 1−m(F)+sum_{active}d_e: a leaf removed already incurs no separate power debit, so the inequality still holds if some active leaf lies in F. Original proper score yields sum_active d_e≤sum_F h0_z. Therefore D=sum_M d_e≤sum_F ℓ_z+sum_R d_e (any inactive demand lies in one of these bills, possibly both but never needed twice). Consequently every fractional cover costs≥D/C_H.

## 3. Shared physical packing dual and limitations

Finite LP duality yields a nonnegative packing of the EXACT private-wing and H-witness records above of total≥D/C_H. Each actual label z is used under cap ℓ_z, each actual matching-edge resource under cap d_e. No separate per-edge copy of the label tariff. An H-witness may use several edited matching edges, and each occurs only as a literal member of its record; if one wants a tagged edge, choose one of the actual S elements. All-subedit safety is no longer a prerequisite.

The private-wing label may itself be another matching center: the additional center deletion tariff d_e is essential, not a free old h0 refund. A matching-cut-immune H forces any edit-created H witness to use a label outside the two matching banks if its internal edited cross pattern is a matching cut. It does NOT force all packing mass to such witnesses: internal-center private records can pay it.

Pooling histories with weights λ_h and a common physical f_z gives label tariff h0_z times actual occupancy sum_h λ_h 1_{z∈candidate support_h}, plus actual center demands sum_h λ_h d_{h,z}. Thus a measured occupancy bound controls duplicate label costs. Without it, summing local packings is not original payment. In the hard scalar cold sample of T^O labels, D≈T^O/n is microscopic; dividing this by D does not by itself yield old atom-power caps, and a stable-packet center sample may have the same defect. A broad paid matching or an additional simultaneous source-localization theorem is still needed. This is a genuine original-price alternative, not a proof of arbitrary fixed-bank gate or EH.