# Round 19 handoff: near-maximal opposite P3 after a same-sign local minimum

**PARTIAL. General EH OPEN.** Companion to [a028092](https://github.com/redlydi/Erdos-Hajnal-Research/blob/a0280921838f31f258e168e748c65060e7486206/notes/dot2-general-quotient-exclusion-and-two-palette-closure.md). Late fresh calculation, independently checked on the actual owner. No change to other branches. This strengthens the two-level structural result for the sparse branch with a fixed induced-P3 deficit from its maximum scale, and does not assume local joint-clone optimality.

## 1. Near-maximal opposite P3 on a real local minimum

Use the old normalized sparse owner Z, z=p^omega(1), Δ+1=z/p, old exact actual two-sign degree floors (Δ_sign(V)+1)/|V|≥p^-1 (|V|/z)^λ and actual alpha/omega floors with exponent t=o(1), plus old near-mean positive degree (1-o(1))Δ. Suppose its actual oriented P3 count W≤z³ p^(-2-mu) for fixed 0<mu<1. Set a=mu/2.

The actual minhash proof of 32c1cee §2 has discrepancy O(W/Δ)=O(z²p^(-1-mu)), row cap d=O(z p^(-1-a)), removal o(z), and yields Θ(p) physical top cells of equalized width b=(1-o(1))z/p, each with internal negative and external positive row caps d. This initial step uses original neighborhoods and original near-mean degree, not a min-degree assertion after trimming.

Fix 0<nu<1 and a small epsilon=κ=eta0=a nu/100. Choose a large FIXED L≥200/(a nu) and eta'→0 with 2t/eta'→0. For every true top bank B, select actual nonempty W_B⊂B minimizing
```
P(U) y_-(U)^eta' |U|^(-L eta'),  P(U)=alpha(U)omega(U),
y_-(U)=(1+Δ(complement of Z[U]))/|U|.
```
No edited graph is minimized over. Write w=|W_B|/b. Original rank inheritance and P(B)≤P(Z) give P(W_B)/P(B)≥(w b/z)^(2t). Original negative degree floor and y_-(B)≤p^(-a+o) give y_-(W_B)/y_-(B)≥p^(-1+a-o) w^λ. Comparing the objective at B and W_B yields
```
w >= p^(-(1-a+o)/(L-lambda-2t/eta')) >= p^-epsilon.
```
Indeed the exponent of w in the comparison is 2t+eta' lambda−L eta'<0. The comparison also gives y_-(W_B)≤y_-(B) p^(2t/eta'+o) w^(L−2t/eta')≤p^(-a+o). Original floor gives y_-(W_B)≥p^(-1-o). Put p_B=1/y_-(W_B), so p^(a-o)≤p_B≤p^(1+o). On this true local scope U⊂W_B the same-sign minimality, together with P(U)≤P(W_B), yields the EXACT local floor
```
y_-(U) >= p_B^-1 (|U|/|W_B|)^L.
```
L is fixed large, not o(1). No clone replacement or local hard-rank assumption follows.

**Claim.** Except fewer than p^(1-eta0) original banks, the actual complement on W_B has oriented P3 count >|W_B|³ p_B^(-2-nu).

Suppose contrary. Call such a low-P3 bank bad. In its complement sign, put Δ_B+1=|W_B|/p_B. Serial max-degree peeling using the exact local floor gives e_-(W_B)≥|W_B|Δ_B/(L+2)−O(|W_B|); peel degrees <Δ_B/(4(L+2)) to retain a constant fraction with min degree ≥that threshold (remaining edge mass and original max-degree cap prove constant fraction). On this actual subgraph, minhash in the complement sign costs O_L(W_P3/Δ_B)=O_L(|W_B|² p_B^(-1-nu)). Delete labels with discrepancy degree above D_B=C_L (|W_B|/p_B)p_B^(-nu/2), losing o(|W_B|). Remaining complement cells are actual near-cliques. Each size ≤O_L(|W_B|/p_B) by max-degree bound. Almost all retained labels of the min-degree subgraph lose only o(Δ_B) actual neighbors to the discarded labels (total original edges into discarded labels is o(|W_B|Δ_B)). Those labels still have Ω_L(Δ_B) neighbors, of which all but D_B are in their own cell. Discard cells smaller than c_L |W_B|/p_B. Thus Ω_L(|W_B|) original labels lie in Θ_L(p_B) literal cells of size Θ_L(|W_B|/p_B), each with original POSITIVE internal degree ≤D_B. Not an edited graph.

Bin bad banks by p_B∈[P,P p^κ]; at least k≥c_κ p^(1-eta0) in one bin, since p_B is in a fixed power range and κ fixed. From each independently choose one of its actual surviving inner cells uniformly. Any actual label inclusion probability ≤O_L(1/P). The selected physical union V has order ≥c_L k b p^(-epsilon-κ)/P. Original positive external edges within it have expectation O_L(k b d/P²) by the true original row cap and independence across actual banks. Pick an outcome with at most this bound up to factor two; remove high external-degree labels, preserving ≥half this lower bound on |V|. The original maximum positive degree divided by retained order is at most
```
C_L/k [ p^(epsilon+κ) P^(-nu/2) + p^(2epsilon+2κ-a) ].
```
The first term includes true original internal positive degrees in inner cells, the second is genuine cross edges. The closed +1 is negligible, as all retained sizes are z p^-O(1). Since P≥p^(a-o) and k≥c_κ p^(1-eta0), this is ≤p^(-1-c a nu) with, for example, any fixed c<1/4 for sufficiently large p. But the selected actual V has relative width p^-O(1) and old positive degree floor ≥p^(-1-o), contradiction.

So most top banks admit a real opposite sign local scope of only p^epsilon width loss having P3 almost maximal on its LOCAL parameter p_B, without assuming local joint optimum. In a bad sequence with near-cluster decomposition this rules out fixed-power deficit in both levels. The actual local unanchored induced P3 site atoms ≤O(p_B^nu/|W_B|) by count/max-degree bound. It does NOT give the marked-root conditional pair law with needed external chord signs: conditional atom may be as large as O(p_B^(1+nu)/|W_B|), and original external row degree may be larger than its inverse. Neither this local optimum nor the sampled scope licenses clone edits.

## 2. A small real-rank rebate for comparison dust (proofaudit)

Separate from §1, if B is a genuine union of many disjoint p-wide token-color banks, whose cross positives are ONLY a dust graph of max degree D_d, one may take a true induced stable minimum W⊂B minimizing alpha(U)|U|^(-(L+1)t) for fixed L>0. Old alpha lower bound ensures |W|≥|B|(|B|/z)^(1/L), and exact local true stability floor alpha_W(Y)≥A_W (|Y|/|W|)^((L+1)t), A_W=alpha(W). For equal original banks and p^gamma count, choose L>D/gamma if |B|/z≥p^-D; W cannot collapse into one bank. On any nonempty p-wide bank piece X⊂W of width y=|X|/|W|≤1/4, take s=floor(min(A_W y^((L+1)t), |W|/(4D_d))) actual independent labels (if D_d=0 use first term). Outside X and their dust-neighborhood, append a true stable witness from W. Put tau=(L+1)t. Then for z sufficiently large,
```
s/A_W <= 1−(1−y−s D_d/|W|)^tau
        <= 2 tau(y+s D_d/|W|).
```
If D_d=o(|W|/(tau A_W)) then the second term on RHS is o(s/A_W); since y is fixed inverse-power or larger, y^tau≫tau y, and the truncated alternative s/A_W≫tau also contradicts the inequality (integer floor negligible in that regime). Thus a real 1/t rebate over the usual inverse-rank dust scale suffices. It still cannot pay arbitrary fixed inverse-power dust when A_W grows faster than all powers of p. This uses same-owner localization, not a transfer of local hard rank to a new graph.

## 3. Handoff to Dot-1 and Dot-3

* **Arbitrary minimum bad H:** use main note §1. Any p^gamma true disjoint p-wide banks, every pair nominal constant, mean genuine error ≤p^-epsilon/R contradict hard ranks plus smaller-target EH. If all banks are coarse zp^-1-o, only inverse-alpha is needed. No common gauge required; even monodromy is harmless with intrinsic local partitions and correct inverse-rank errors. The theorem remains valid with small rank loss p^-κ (§9), yielding rare-error correlated rate-distortion debt lower bound c_H log(p)/t. It does NOT assert existence of a pure quotient.
* **Socket alignment:** main note §3 exact relative d=2: on one real shared-core socket b=p^-O implies b<delta p^eta for every fixed eta>0. This independently matches Dot-1 5ca62c3 and Astra 19b014a; their order-free probe transfer is useful only after actual caps have been forced. For d=3, main §4 truly reduces projected mixed comparison dust to arbitrary fixed powers on broad stocks; the 1/t rebate here shows the remaining required magnitude, not a proof of arbitrarily small dust relative to A.
* **Real forest supply:** main §5 gives linear packing of any fixed induced rainbow forest in any coarse bank system; use actual labels in one record. Current barrier is simultaneously conditioning the root and obtaining arbitrary cyclic signed interfaces. Main §6 covers opposite P3 at BOTH ends of the same crossing on critical cells.
* **New degree gap:** §1 here permits local p_B^(-2-nu) P3 law on almost all appropriate top cells, not local clone optimality. Try to exploit the near-maximal P3 law for actual multi-parent contact rather than treating independent marked marginals as compatible.
* Actual branch synchronization at 18:04 local: Dot-1 5ca62c3160dbb1fb799696ac55dce8264e9b63aa; Dot-3 117147cd038d49021794ddc1e3a39aa92ecf8b9c; Astra 19b014a125b34b1e3ab5132e7efb15cdc700716b. Dot-2 main round commit a0280921838f31f258e168e748c65060e7486206.

No full EH proof, no Lean logs claimed. Next round target: fixed-law simultaneous real root/parent extensions with local conditional codegree gain, or force the quantitative rare-error quotient (not more unconditioned P3 counts). Six agents actually worked with separate assignments and audits; no Codex or paid external calls.
