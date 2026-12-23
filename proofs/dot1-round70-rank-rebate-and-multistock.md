# R70 documentary recovery (R71): original rank rebate and multi-stock return

Status PARTIAL. The file at fcd2dfa2 accidentally duplicated the common-scaffold text. This replacement restores the omitted mathematical argument. The separate common-scaffold and simultaneous-class-separator proofs remain unchanged. No claim of Strict Overlap closure.

## 1. Old-price broad-source rebate

Use Dot2 R50.B (fixed-H static-price rebate), with its actual original optimizer and paid-prior hypotheses. Write t=s+xi, K=exp(-xi)p^(-xi), Gamma=Gamma_H>0 for the R50.B rebate. For a true stock S of width at least p^(-L) and its original conditional prior, the feasible rank normalization on S gives
    alpha_u(S) omega_v(S) >= exp(Gamma) K mu(S)^s.
For any true paid conditional source sigma<=p^L mu, the original lower rank bound with the same improvement applies to restrictions with sigma-mass at least q0=p^(-B), for each fixed B (all such normalized priors are paid). In particular the quantile separation proof of Astra R35§3/31§1, integrating q^(-s) for q>=q0, gives old stable-packet inclusion b' sigma up to discarded mass O(q0), where b'=(1-s)exp(Gamma)K p^(-Ls); equivalently one can use the capped LP on retained broad source trims in R35 (11). Do not apply an improved constant to arbitrary atomically small subsets. For fixed prepared L and actual stabilized relative-copy hypotheses of R35 Theorem 4, its rank income comparison and all broad source trims (their mass lower bounds are p^(-L)) therefore work in the enlarged sufficient regime b'>=2t with strict uniform slack against the harmless q0 error (or strict liminf b'/t>log 3 for three required sources). This does not cover every hard parameter sequence. Failure implies (xi+Ls)log p >= log(1/t)+Gamma-O(1). The R35 construction itself supplies all required actual roles within this sufficient regime.

## 2. Simultaneous native bank flows
Fix the actual R35 original planted law: q0~mu_D', independently A_i and B_j from the original positive marker fibers at q0. Each cross slot (A_i,B_j) has exactly the old law R. If a guard is prescribed use the actual prepared rectangle with all cross signs correct except measured error, and charge that bad panel by the union bound. Free guard needs no charge. Let S be a true donor stock of width W>0, possibly chosen after a separate initial anchor pair. Partition S by its full actual joint words on a panel of L markers on each side. Split a cell >1/2 into <=3 actual pieces of mass <=1/2, possible by the hard max atom bound; write C_j for the nonempty cells and c_j=mu(C_j), sum c_j=W.

Dot2 R42.2 on the real cut C_j,V\C_j gives true positive flow Q_j with marginal ceilings mu_Cj and mu_(V\Cj), old normalized pair cap m_z m_x/[c_j(1-c_j)max(u_z,u_x)], and mass >=c_j^t/64. Multiply by c_j(1-c_j) and sum over j, keeping actual z and x and the source index j. The pooled source marginal <=mu, receiver <=W mu, and actual pair cap <=m_z m_x/max(u_z,u_x) since source cells disjoint. Let d_j(x)=Lambda(C_j,x)/m_x. Then
    0<=d_j(x)<=c_j,  sum_j d_j(x)<=W,
    E_mu sum_j d_j(x) >= sum_j c_j^(1+t)/128
       >= W^(1+t) exp(-t H(c/W))/128.                 (R70.recover.1)
Jensen proves the last inequality. This is actual native mass, not raw cross density.

## 3. Restore actual full word cells, not purported neighbors
Discard x outside D or x adjacent to a panel marker, losing at most W(mu(D^c)+2L/p) by the true original row and marginal bounds. (R71 improves this deletion.) For valid x and each panel pair let d_F(x)=sum_{j:word F}d_j(x) for F=11,10,01. Each d_F<=min(1,n(x,F)) by the actual old pair cap and total row <=1. Delete every cell with the least of these three word-loads, with deterministic ties; pay the union once. At the end no surviving complete word set can contain all three words for any panel pair. The exact expected lost total e satisfies
    e <= W(mu(D^c)+2L/p)+sum_{i,j} J(A_i,B_j)^(1/3).   (R70.recover.2)
For each pair the geometric-mean bound on min d_F and Jensen under the original mu give this estimate; average over panels costs only L^2 (E_R J)^(1/3), because every slot has exactly the old planting law. Never postselect the winning slot and treat it as old R.

Restore ALL actual physical vertices in each surviving word-cell. Its membership is independent of whether the restored label neighbors x; the restored union is a literal no-cross word palette but NOT in general a subset of N(x). Write A_x for its index set. With e_j=E_mu[d_j(x)1_{j notin A_x}], sum e_j<=e, the actual occupancy p_j=Pr_mu(j in A_x) satisfies
    c_j p_j >= c_j^(1+t)/128-e_j.                      (R70.recover.3)
This is the simultaneous complement receipt proof, not an actual new graph or quotient.

## 4. Global coverage and external one-bank lists
Suppose e/W<=p^(-gamma), W>=p^(-B), and t log k=o(log p) with k the real number of cells. Remove c_j<Wp^(-gamma)/k and e_j>p^(-gamma/2)c_j; total discarded width <=W(p^(-gamma)+p^(-gamma/2)). All remaining p_j >= (Wp^(-gamma)/k)^t/128-p^(-gamma/2)=ell=p^(-o(1)). Taking N>=C log(p)/ell independent mu apices, expected uncovered mass of the remaining cells <=Wp^(-C); hence one actual collection of N palettes covers all except the stated width. For each palette, form the graph of distinct A-words and B-words; every joint word has a canonical minimal neighbor on at least one side (R69.14), otherwise the three actual donors with the two differing bits produce 11/10/01. Each endpoint can receive at most one such oriented edge. Across N palettes give each covered joint word its first palette and one such oriented endpoint. Thus the original donor word law pi=(c_j/W), aggregating split equal-word classes, satisfies
    sum_{covered (u,v)} min(pi_U(u),pi_V(v))<=2N,
    Pr_pi[both pi(V|U),pi(U|V)<=delta] <=2N delta+uncovered relative mass.
There are two actual external list decoders of at most N partners, at least one succeeding on each covered word. This is not an internal donor self-test as in Dot3 R98.

With polynomial width W, L=O(1/s), L<<p and tL=o(log p) (e.g. use L<=log p/sqrt(t) without invoking a stronger asymptotic), the count k<=2^{2L}+2 has the asserted property. If L=O(1/s), the fixed-H lower lambda log p >= c_H loglog p and xi->0 imply t/s=O(1/lambda)=o(log p). Cold J makes (R70.recover.2) small for suitable fixed gamma and guard accuracy.

## 5. Anchor and separator prerequisites
For an initial independent planted pair a1,b1 take S=D' intersect N(a1) intersect N(b1) before fresh panels. Its width is >=mu(D')p^(-2h-C) except probability p^(-C), directly from R35(4); hence all restored cells lie in N(a1), satisfying the enlarged atom <=y condition for the original simultaneous class-separator. The retained good actual atom ages log(1/m_z)>=c_H s^-2 log(1/s) by R50 permit c_j^-1<=poly(p) m_z^-s on nonexceptional true cells with c_j>=Wp^(-C)/(2^{2L}+2), L=O(1/s), including half-width residual restrictions. Thus R50.B and original R70 separator may be applied. Every sampled marker is constant on its own full-word cells. Those splitters are exterior to the palette, but need not be eligible old A/B testers or adjacent to the former x.

R71 supplies a stronger sparse co-hit deletion, entropy smoothing, and a polynomial-size coarse cross-laminar partition even after restoring whole cells. See its separate proof. The actual old-price mixed hinge is in the R71 rank-payment proof, not in this recovered file.

**OPEN:** no inference from global external word simplicity to an internal same-posterior tester or the missing positive private receipt. No new optimizer, no graph edits, no general EH claim.
