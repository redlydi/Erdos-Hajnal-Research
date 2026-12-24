# R60 — Native foreign component faces, exact old packet symmetry

PARTIAL. Kraft and Dot-2. This enhances the independently sampled fixed-target return of R60, without changing either owner or fixed bank.

## 1. Symmetry of an entropy-maximal old packet law

Let w be the original normalized price of a homogeneous type opposite the desired sign e. Let Π maximize Shannon entropy amongst laws on actual w-saturated compatible packets I with weighted incidence m. Write q_i=m_i/w_i. This finite nonempty convex family is compact. Draw I,K independently from Π. On the symmetric difference I△K form the literal graph of e-conflicts: all such conflicts go between I\K and K\I; labels in I∩K are present in both packets and are compatible with every label in their union.

Any connected component can be swapped between the two packets. All resulting packets are compatible: a conflict would have to be an edge between different components. Their total w-weight is 2 and neither weight exceeds 1, hence each is saturated. The multiset of labels is unchanged.

Condition on common labels, symmetric-difference labels and their conflict components, but forget the orientation of each component. Conditional uniform independent fair orientations maximize entropy on that finite orbit. Replacing the pair law by this symmetrization leaves each output packet's individual incidence q unchanged (the pair remains symmetric), so each output marginal is an admissible old packet law. Its total pair entropy is at most twice H(Π) by subadditivity and entropy maximality. Since the original iid pair already attains twice H(Π), the conditional law must already be uniform on every positive-mass orbit. This argument also handles zero-probability packets without assuming finite Lagrange multipliers.

For distinct labels x,a that are not in the same actual conflict component of the symmetric difference (common labels may be treated as separate singleton slots), it follows that

 Pr(x,a∈I, separated) = Pr(x∈I,a∈K, separated) ≤ q_x q_a.             (60.C1)

Here the event separated also requires both labels in the union. Common labels belong to both outputs deterministically; the equality holds in that case as well. If x,a belong to the same difference component and both lie in I, there is an actual even-length e-path between them in the conflict graph of I and K; the path has no e-chords when chosen shortest, with same-side pairs w-compatible.

## 2. Integrate with exact original-root history and independent target

Use the hypotheses and independent packet construction in dot2-round60-independent-packet-native-foreign-return.md. Sample I conditional on the original physical root x of H=(h,x); K is a new independent Π-packet, independent of all original data and J~Π_Y. Keep all original labels. Construct the actual Hall flow after deleting J from I. K can be drawn after the flow; it does not influence it. Denote z'=a the matched source and z the receiver.

Restrict to x≠a and the separated event in (60.C1). The old history/replay density is P(h,x)/q_x on I containing x. Since the target packet J is independent and replayed column capacity φ(a,z)/χ_z≤min(w_a,w_z)1_{a∈I,z∈J}/χ_z, (60.C1) implies

 P_sep(h,x,a,z) ≤ P(h,x) m_a τ_z / max(w_a,w_z).                  (60.C2)

This is the actual full joint atom-power cap on this measured sector; the factor 1/q_x cancels exactly, including all original h. Root+new-source face is ≤ C T P(h,x)m_a by summing z; receiver face remains ≤P(h,x)τ_z; new pair face has the separate native bound of the independent construction. Old projections are only thinned. Required edge a−z is literal; if a differs from x the x−a bit is the compatible sign. On cold original X×Y, x−z is overwhelmingly the opposite bit by the unchanged history-receiver product. Any further bits involving former history must be checked, not inferred.

If x=a the original prescribed source has been recovered, and can be counted directly (subject to the applicable actual pair cap). The remaining non-separated sector contains a literal same-side connected component from x to a in I△K, plus the required edge a−z. An even path followed by an edge is not automatically an induced path to z, since z may have other incidences into K or I. Neither this path nor the new three-role full cap proves the arbitrary-H extension. In particular no positive lower bound on the separated sector was established: one large alternating conflict component can carry all retained records. 

## 3. Exact remaining condition

One sufficient measured criterion for a polynomial fully paid exterior triple is P_sep≥T^(-B) for fixed B; (60.C2) proves this directly. A universal localization theorem must instead force adequate matched-source mass in X, or use same-component and exterior records to give an original-score contradiction. Independent receiver replay is only for a common fixed physical Y; conditioned banks depending on h require additional joint control. No circular use of the desired gate.