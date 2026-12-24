# C4 flip attempt: sequential triangle cancellation and the warm intermediate

Status: **obstruction**.

This note attacks the Dot-2 R67 residual that cycles of length at least 4 are unsolved, and specifically that two successive triangle flips do not cancel a shared chord because the second intermediate pattern may be warm. The original global optimizer is not replaced by a LOGCARD-only or fixed-reference Gibbs model. General Erdős–Hajnal is not claimed.

The proved statement is an obstruction lemma of type (C). A simultaneous C4 sign-flip theorem of type (A) is not proved. A finite countermodel of type (B) is not obtained.

## 1. Setup

Let \(X_0,X_1,X_2,X_3\) be finite role stocks, and let \(\mu_i\) be reference subprobability measures with \(\mu_i(X_i)\le 1\). Write
\[
\mu=\mu_0\otimes\mu_1\otimes\mu_2\otimes\mu_3.
\]
A signed pattern \(F\) on these four roles prescribes one bit on each of the six pairs. The product density of a signed pattern \(G\) is \(\operatorname{dens}(G)=\mu(G)\).

Let \(f\) be a probability on \(X_0\times X_1\times X_2\times X_3\), supported on tuples realizing \(F\). Assume every nonempty proper face of \(f\) is paid:
\[
f_S\le L\prod_{i\in S}\mu_i
\]
pointwise, for a constant \(L\ge 1\). This is the proper-face hypothesis used by the R67 cactus argument. Cold and warm below refer to product density relative to polynomial scales in \(L\).

Label the cycle \(C_4\) by edges \(01,12,23,30\), and the chords by \(02,13\). The four triangles are
\[
T_{012},\ T_{023},\ T_{013},\ T_{123}.
\]
The two triangles \(T_{012}\) and \(T_{023}\) share the chord \(02\). Their symmetric difference is the cycle:
\[
F\oplus T_{012}\oplus T_{023}=F\oplus C_4.
\]
The pattern \(F\oplus C_4\) flips the four cycle bits and keeps both chord bits.

R67 proves that a normalized weak law on a required triangle, with proper pair faces at most \(L\mu_i\mu_j\) and subprobability references, forces
\[
t+u\ge\frac1{24L^4}
\]
for the two monochromatic product densities of that triangle. The same note records that cactus composition stops at triangle blocks, and that two successive triangle flips do not simply cancel a shared chord.

The input used below is that R67 triangle inequality, including its validity for subprobability references. The independent R67 audit accepted the constant \(24\). The new work is the four-role lift, the warm-intermediate corollary, and the quantified examples.

## 2. Supporting density lemmas

These lemmas explain why the C4 problem is a chord-coupling problem. They do not give the simultaneous flip.

### Lemma 2.1 (each prescribed pair is product-dense)

If \(f\) is supported on a prescribed bit of the pair \(ij\), and the pair face satisfies \(f_{ij}\le L\mu_i\mu_j\), then
\[
(\mu_i\otimes\mu_j)(\text{prescribed bit on }ij)\ge\frac1L.
\]

Proof. The pair marginal \(f_{ij}\) is a probability supported on the prescribed bit. Therefore
\[
1=\sum f_{ij}\le L\sum_{\text{prescribed}}\mu_i\mu_j=L\cdot(\mu_i\otimes\mu_j)(\text{prescribed bit}).
\]

### Lemma 2.2 (both chords)

Under the four-role hypotheses of Section 1,
\[
\operatorname{dens}(\text{both chords of }F)\ge\frac1{L^2}.
\]

Proof. The two chords occupy disjoint vertex pairs, so the product measure factorizes. Lemma 2.1 gives density at least \(1/L\) on each chord.

### Lemma 2.3 (cycle bits, chords free)

Assume \(f\) is supported on the four prescribed cycle bits of \(F\), and every proper face is paid by \(L\). Then
\[
\operatorname{dens}(\text{prescribed cycle})\ge\frac1{L^2}.
\]

Proof. Condition on the opposite pair \(P=(v_0,v_2)\). The edge \(02\) is a chord, so this pair is not a cycle edge. Write \(f_P=\rho\cdot(\mu_0\otimes\mu_2)\). The pair-face cap gives \(\rho\le L\), and \(\int\rho\,d(\mu_0\otimes\mu_2)=1\).

Let \(W_1(P)\) be the set of \(v_1\) realizing the two prescribed cycle bits from \(v_1\) to \(P\), and define \(W_3(P)\) likewise. The triple face on roles \(0,1,2\) is paid, and \(f\) is supported on the cycle bits, so
\[
f_P(P)\le L\,\mu_0(v_0)\mu_2(v_2)\,\mu_1(W_1(P)).
\]
Hence \(\mu_1(W_1(P))\ge\rho(P)/L\), and likewise \(\mu_3(W_3(P))\ge\rho(P)/L\). Given \(P\), the two cycle-neighbourhoods \(W_1(P)\) and \(W_3(P)\) are independent for the cycle bits. Therefore
\[
\operatorname{dens}(\text{prescribed cycle})
\ge\int\mu_1(W_1)\mu_3(W_3)\,d(\mu_0\otimes\mu_2)
\ge L^{-2}\int\rho^2\,d(\mu_0\otimes\mu_2).
\]
Cauchy–Schwarz and \(\mu_0(X_0)\mu_2(X_2)\le 1\) give \(\int\rho^2\ge 1\).

The same argument does not apply to the flipped cycle: the given weak law is supported on the original cycle bits.

R67 Section 4 already shows that paid proper faces do not force the full pattern \(F\) to be product-dense. Lemmas 2.2 and 2.3 are compatible with that diagnostic: the chords can be dense, the original cycle can be dense, and their intersection can still be rare. The flipped induced pattern \(F\oplus C_4\) asks for the flipped cycle together with the original chords.

## 3. Four-role triangle lift

### Theorem 3.1

Under the hypotheses of Section 1, for every triangle \(T\) on three of the four roles,
\[
\operatorname{dens}(F)+\operatorname{dens}(F\oplus T)\ge\frac1{24L^4}.
\]

Proof. Relabel so that \(T\) is the triangle on roles \(0,1,2\), and write \(D\) for role \(3\). Let \(f_D\) be the marginal of \(f\) on \(D\), and set
\[
r(d)=\frac{f_D(d)}{\mu_D(d)}
\]
on the support of \(\mu_D\). The singleton face is proper, so \(r(d)\le L\).

Fix \(d\) with \(f_D(d)>0\). Restrict roles \(0,1,2\) to the cofibers of labels realizing the prescribed \(F\)-bits to \(d\). Write \(\nu_i\) for the restricted reference measures. These are subprobability measures. Every tuple in the support of the conditional law of \(f\) given \(d\) lies in those cofibers, and the remaining three bits among roles \(0,1,2\) are exactly the bits of \(T\).

Normalize the conditional law:
\[
g_d=\frac{f(\,\cdot\,,d)}{f_D(d)}.
\]
A pair face of \(g_d\), for example on roles \(0,1\), is controlled by the triple face of \(f\) on roles \(0,1,3\):
\[
f_{01D}(a,b,d)\le L\mu_0(a)\mu_1(b)\mu_D(d).
\]
On the cofibers one has \(\nu_i=\mu_i\), so
\[
(g_d)_{01}\le\frac L{r(d)}\,\nu_0\nu_1.
\]
The same bound holds for the other two pairs of \(T\). Thus \(g_d\) is a normalized weak law on the required triangle bits, with subprobability references \(\nu_i\) and pair-face constant
\[
L_d=\frac L{r(d)}.
\]
The singleton cap \(r(d)\le L\) gives \(L_d\ge 1\).

Apply the R67 product-root triangle inequality to \(g_d\):
\[
t_d+u_d\ge\frac1{24 L_d^4}=\frac{r(d)^4}{24L^4},
\]
where \(t_d\) is the \(\nu_0\otimes\nu_1\otimes\nu_2\) density of the original triangle bits, and \(u_d\) is the corresponding density of the flipped triangle bits.

The cofiber restriction freezes every bit from roles \(0,1,2\) to \(d\). Therefore \(t_d\) equals the \(\mu_0\otimes\mu_1\otimes\mu_2\) mass of triples that complete \(F\) together with this \(d\), and \(u_d\) equals the corresponding mass for \(F\oplus T\). Integrating against \(\mu_D\),
\[
\operatorname{dens}(F)+\operatorname{dens}(F\oplus T)
=\int(t_d+u_d)\,d\mu_D
\ge\frac1{24L^4}\int r(d)^4\,d\mu_D(d).
\]

It remains to prove \(\int r^4\,d\mu_D\ge 1\). Let \(m=\mu_D(X_D)\le 1\). Then \(\int r\,d\mu_D=1\), because \(f\) is a probability. If \(m=0\) there is nothing to prove, since \(f\) cannot be a probability. Otherwise let \(\pi=\mu_D/m\). Then \(\mathbb E_\pi r=1/m\), and convexity of \(x\mapsto x^4\) gives
\[
\int r^4\,d\mu_D=m\,\mathbb E_\pi[r^4]\ge m\bigl(\mathbb E_\pi r\bigr)^4=m^{-3}\ge 1.
\]
This completes the proof.

The same conclusion holds with the original four-role constant \(L\), rather than a larger conditional constant, because the fourth-moment integral absorbs the loss from rare cofibers.

## 4. Obstruction lemma

### Corollary 4.1 (cold \(F\) forces every triangle intermediate to be warm)

Under the hypotheses of Section 1, if
\[
\operatorname{dens}(F)<\frac1{48L^4},
\]
then for every triangle \(T\),
\[
\operatorname{dens}(F\oplus T)\ge\frac1{48L^4}.
\]

Proof. Theorem 3.1 gives \(\operatorname{dens}(F\oplus T)\ge 1/(24L^4)-\operatorname{dens}(F)>1/(48L^4)\).

### Corollary 4.2 (sequential cancellation on a shared chord)

Suppose one attempts to produce \(F\oplus C_4\) by two successive R67 triangle flips on triangles that share a chord, starting from a fully paid weak law on \(F\). The intermediate pattern after the first flip is \(F\oplus T\) for one of those triangles.

If the first flip is invoked because \(F\) is cold at the triangle scale, in the sense \(\operatorname{dens}(F)<1/(48L^4)\), then Corollary 4.1 forces the intermediate to have product density at least \(1/(48L^4)\). At that scale the intermediate fails the same coldness test that licensed the first flip.

R67 cactus composition requires globally cold fully paid reentry of the current full pattern. Product-density warmth of the intermediate already blocks that cold-reentry hypothesis. A warm product density also does not by itself supply a new fully paid weak law on the intermediate.

This is the precise form of the R67 remark that the second intermediate pattern may be warm. The necessity statement uses the coldness hypothesis on \(F\). Without that hypothesis the intermediate need not be warm: Section 5 records a host in which one triangle intermediate is empty.

## 5. Quantified examples

### 5.1 Half-graph on four equal ordered banks

Let \(m\ge 4\), and let each role stock be \(\{0,1,\dots,m-1\}\) with uniform reference measure \(1/m\). Declare a pair red when the earlier cycle label is at most the later one, using the cycle order \(0,1,2,3,0\), and declare each chord red under the same order on its two labels. Let \(F\) be the all-red \(K_4\).

The only red \(K_4\) records are the diagonal tuples \((k,k,k,k)\). The uniform law on those \(m\) records is a weak law on \(F\). Every proper face of size \(s\) has mass \(1/m\) on each diagonal atom and product reference mass \(m^{-s}\), so the exact face constant is
\[
L=m^2,
\]
attained on triple faces.

Exact product densities, verified by enumeration in the checker:

| \(m\) | \(L\) | \(\operatorname{dens}(F)\) | \(\operatorname{dens}(F\oplus C_4)\) | \(\operatorname{dens}(F\oplus T_{012})\) | \(\operatorname{dens}(F\oplus T_{023})\) |
|---|---|---|---|---|---|
| 4 | 16 | \(1/64\) | 0 | \(9/256\) | 0 |
| 8 | 64 | \(1/512\) | 0 | \(91/2048\) | 0 |
| 12 | 144 | \(1/1728\) | 0 | \(935/20736\) | 0 |

The intermediate count for \(T_{012}\) is
\[
\#\{a>b>c,\ b\le d\le a\}=\sum_{a=2}^{m-1}\frac{a(a-1)(a+4)}6.
\]
For \(m=8\) this count is \(182\), and \(182/8^4=91/2048\).

On this host the induced flip \(F\oplus C_4\) is absent, and the cycle-only flipped density is also \(0\). The sequential route through \(T_{012}\) meets the intermediate density \(91/2048\), which tends to \(1/24\) as \(m\to\infty\). The opposite order, through \(T_{023}\), meets an empty intermediate. Thus sequential cancellation fails on this host, and one of the two orders exhibits a warm intermediate.

The original density \(\operatorname{dens}(F)=m^{-3}\) remains larger than \(1/(48L^4)=1/(48 m^8)\). The half-graph is therefore a quantified sequential obstruction with a warm intermediate, and it is not an instance of the cold hypothesis in Corollary 4.1. It also does not refute a bound of the form \(\operatorname{dens}(F)+\operatorname{dens}(F\oplus C_4)\ge c L^{-C}\), because the sum equals \(m^{-3}=L^{-3/2}\).

The half-graph has large homogeneous sets. It is a role-panel example, not a hard optimizer and not an Erdős–Hajnal counterexample.

### 5.2 R67 Section 4 affine diagnostic, exact values at \(d=5\), \(M_0=2\)

Use the R67 construction with \(r=4\): independent uniform \(y_i\in\{0,1\}^5\), labels \(x_i=3y_i\) for \(i<3\), and \(x_3=y_0+y_1+y_2\). Condition the weak law on the most common squared-distance pattern
\[
D_{01}=D_{02}=D_{12}=18,\qquad D_{03}=D_{13}=D_{23}=6,
\]
which has mass \(15/256\). Compare every proper face with the unconditional actual stock measures. The exact face constant is
\[
L=\frac{262144}{405}.
\]
The exact product densities are
\begin{align*}
\operatorname{dens}(F)&=\frac{405}{8388608},\\
\operatorname{dens}(F\oplus T_{012})&=\frac{405}{16777216},\\
\operatorname{dens}(F\oplus T_{023})
=\operatorname{dens}(F\oplus T_{013})
=\operatorname{dens}(F\oplus T_{123})
&=\frac{5265}{8388608},\\
\operatorname{dens}(F\oplus C_4)&=\frac{18225}{4194304}.
\end{align*}
Theorem 3.1 holds on this instance: each lift sum is far above \(1/(24L^4)\). The flipped density satisfies
\[
\bigl(\operatorname{dens}(F)+\operatorname{dens}(F\oplus C_4)\bigr)L=\frac{91}{32}.
\]
The original pattern is rarer than the flipped pattern, and three of the four triangle intermediates are warmer than \(F\). The intermediate \(F\oplus T_{012}\) is slightly rarer than \(F\).

The cold threshold is
\[
\frac1{48L^4}=\frac{8968066875}{75557863725914323419136},
\]
and \(\operatorname{dens}(F)\) is larger than this threshold by a factor greater than \(10^8\).

The same coldness comparison was computed exactly on further members of the same diagnostic:

| \(d\) | \(M_0\) | \(L\) | \(\operatorname{dens}(F)\) | cold vs \(1/(48L^4)\) |
|---|---|---|---|---|
| 6 | 2 | \(4194304/3645\) | \(3645/268435456\) | no |
| 7 | 2 | \(134217728/76545\) | \(76545/17179869184\) | no |
| 8 | 2 | \(536870912/229635\) | \(229635/137438953472\) | no |
| 3 | 8 | \(274877906944/38475\) | \(2565675/70368744177664\) | no |

In every computed instance \(\operatorname{dens}(F)\) remained above \(1/(48L^4)\). Those computations are diagnostics. They do not decide the asymptotic R67 claim that \(\operatorname{dens}(F)=\exp(-\Theta(d^2))\) while \(L=\exp(O(d))\).

R67 already records that this diagnostic violates the hard rank floor. It is not an optimizer counterexample.

## 6. What was not proved

### 6.1 Simultaneous C4 flip (A)

The target inequality
\[
\operatorname{dens}(F)+\operatorname{dens}(F\oplus C_4)\ge c L^{-C}
\]
with absolute constants \(c,C>0\), and with no coldness assumption on any intermediate, remains open.

The obstruction is the mixed-sign rematch. In the R67 triangle argument, each of the two non-root roles has one bit to a new root, so the rematch is binary and the complementary event is the fully flipped triangle. On \(C_4\), after conditioning on an opposite chord pair, each of the remaining two roles has two cycle bits to the new opposite pair. A rematch can realize mixed cycle signs. Those mixed tuples are neither \(F\) nor \(F\oplus C_4\). A Cauchy expansion that ignores the mixed states does not close.

A nine-pattern enlargement that keeps one chord and allows several partial cycle flips is a different statement. Even if such an enlargement is valid, it does not isolate \(F\oplus C_4\).

Lemmas 2.2 and 2.3 give separate density for the original chords and the original cycle. They do not give density for the flipped cycle with the original chords retained.

### 6.2 Countermodel (B)

No finite host was found in which all proper faces are paid by \(L\), and both \(\operatorname{dens}(F)\) and \(\operatorname{dens}(F\oplus C_4)\) are smaller than every fixed inverse power of \(L\). The half-graph kills the flip and keeps \(\operatorname{dens}(F)=L^{-3/2}\). The R67 diagnostic kills \(\operatorname{dens}(F)\) relative to a long asymptotic comparison, while the computed flipped density stays comparable to \(L^{-1}\).

A countermodel to (A) would also have to state which optimizer hypotheses it violates. None of the panels in this note satisfies the hard rank floor of the original optimizer.

### 6.3 Even-cycle parity

If one assumes only that each cycle pair has positive density in both bits, an even cycle can have both monochromatic product densities equal to zero. The standard two-label parity host realizes that. The weak-law and proper-face hypotheses are stronger than pair densities alone. Lemma 2.3 uses those stronger hypotheses for the original cycle. The parity host is therefore an obstruction to a pair-density shortcut, not a countermodel to Theorem 3.1.

## 7. Skeptical checks

1. The constant \(24\) is inherited from R67. The lift proof reduces to that inequality after cofiber restriction. If the R67 constant were larger, the lift constant and the threshold \(1/(48L^4)\) would change by the same factor. The qualitative obstruction would remain.
2. The lift uses singleton face caps to keep \(r(d)\le L\), hence \(L_d\ge 1\). Pair and triple caps alone would not justify that reduction if a singleton density exceeded \(L\).
3. Product-density warmth of \(F\oplus T\) is weaker than possession of a fully paid weak law on \(F\oplus T\). The sequential scheme needs the stronger paid-law input for a second triangle flip. Corollary 4.2 uses warmth only to deny cold reentry.
4. Corollary 4.1 is an implication from cold \(F\). The half-graph shows that an intermediate can be empty when \(F\) is only polynomially rare. The quantified warm intermediate on that host is \(F\oplus T_{012}\), not every triangle intermediate.
5. The R67 affine diagnostic, at every exactly computed size in this attempt, has \(\operatorname{dens}(F)\) above \(1/(48L^4)\). It illustrates rarity of \(F\) relative to \(F\oplus C_4\), and it does not by itself instantiate Corollary 4.1.
6. The checker `/tmp/eh-research/check_c4_flip.py` verified the half-graph table, the R67 \(d=5\) exact densities, the lift on 126 random four-role hosts, and Lemmas 2.2 and 2.3 on those hosts. Those checks are not a proof of (A).
7. No substitution of the original optimizer was used. No general Erdős–Hajnal claim is made.

## 8. Remaining gap

The missing theorem is a simultaneous bound for \(\operatorname{dens}(F)+\operatorname{dens}(F\oplus C_4)\) under proper-face caps, with constants independent of the host, and with no assumption that a triangle intermediate is cold. Sequential two-triangle cancellation does not supply that theorem: in the cold regime for \(F\), every first intermediate is product-warm at scale \(L^{-4}\).

A proof of (A) would need a rematch or counting argument that controls mixed cycle signs while preserving both chords. A countermodel of type (B) would need a growing family with paid proper faces and both induced densities superpolynomially small in \(L\).

General Erdős–Hajnal remains open.
