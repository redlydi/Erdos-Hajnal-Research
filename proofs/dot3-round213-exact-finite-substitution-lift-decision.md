# R213 — Exact finite decision theorem for arbitrary substitution lift seeds

PROVEN finite characterization and terminating witness/obstruction algorithm, under an arbitrary FIXED finite menu of allowed substitution generators. It handles every target graph H, all labelled induced signs, repeated indices and apex cases, both orientations by complementation. This is a decision theorem about the finite seed/one-lift component, NOT the missing extraction theorem from the original hard optimizer. EH and all three global barriers remain OPEN.

Start Dot3 0c3aa38da905c00d6227cb30d3e91fb897b3c2cd (R212). All partners synced and unchanged: Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Re-read the actual path-paper §2–3 argument [arXiv:2611.01963v1](https://arxiv.org/html/2611.01963v1): substitution inflation and one-lift obstruction are distinct from the leaf-reducibility/local-alternative hypotheses of its full EH proof. No new agents, no Lean. This round stops the need to try unboundedly many increasingly large lexicographic seeds from any one fixed menu.

## 1. Complete finite profiles, not unary/pair marginals

Fix an arbitrary target H, h=|H|>=3. Let G be a finite list of nonempty permitted generator graphs containing K_2 or the edgeless two-vertex graph (one suffices). The substitution class C_G is generated from singleton leaves using those graphs as quotient factors. We make no assumed bound on size or depth of Q in C_G.

Use ordinary literal two-labelled lifts with apex o, labels z_i,b_i, offdiagonal z-involved bits equal to Q, optional b-b graph a spanning subgraph of Q, and arbitrary diagonal bits.

Define a finite universe U_h of ordered role types of arity 0<=r<=h. A type specifies:
- one bit z/b per role;
- a partition of the roles into index classes, each of size at most two, and a class of size two has opposite labels;
- all binom(r,2) actual adjacency bits of the r distinct physical vertices.
The arity-zero type is allowed. No apex is counted in these types. All orders and all restrictions are included when defining actual profiles. A crude bound is
    N=|U_h| <= 1+sum_{r=1}^h r^r 2^{r+binom(r,2)}.
A partition remembers physical equality of INDICES, not equality of chosen vertices: z_i and b_i are different actual vertices.

For a genuine lift L of Q let S(L) subset U_h be the set of all types occurring among real distinct nonapex vertices. Define the upward family
    A(Q)={S subset U_h : some genuine lift L of Q has S(L) subset S}.
It is finite, nonempty, and upward closed. For any actual induced Q' in Q, restriction to its actual indices plus apex gives a genuine lift of Q', so A(Q) subset A(Q').

Call a type H-bad if either it has arity h and its actual graph is isomorphic to H, or it has arity h-1 and adding one new vertex complete to its z-labelled roles and anticomplete to its b-labelled roles gives H. A profile-set S is SAFE if it contains no H-bad type. Safety is downward closed. Including the same-index partition is not needed to identify H by its graph, but IS needed for exact composition; we keep it throughout.

Thus Q forces H in every literal lift iff A(Q) has no safe member. This tests EVERY possible copy, including those using both labels of an index, not just transversal copies. No hidden relaxation.

## 2. Exact finite composition operation

For any generator P on r' children, a spanning subgraph T of P, and profile-sets S_1,...,S_{r'}, define Phi(P,T;S_1,...,S_{r'}) as follows. A type t of arity <=h belongs if its roles can be assigned to children such that:
(i) its within-child restriction belongs to S_i for each i, including the empty restriction;
(ii) no index class crosses children;
(iii) for a pair of roles in different children i,j, its actual bit equals P_ij unless BOTH labels are b, in which case it equals T_ij.

This operation is finite and monotone in each S_i. If S_i are genuine lift profiles on Q_i, and the optional b-mask between different child stocks of P[Q_1,...,Q_{r'}] is precisely the uniform T-bit on each child pair, the actual full profile (excluding apex) is EXACTLY Phi. One inclusion follows by restricting any actual tuple to each child; the other selects one actual tuple of the demanded local type in each child, all distinct because the child stocks are disjoint, and the cross signs follow from uniform T. There is only one apex, omitted in the composition and tested by H-bad afterwards.

This is why the construction does not rely on arbitrary cyclic marginal gluing. The required complete between-child signs are actually supplied by a uniform mask in this finite abstract lift. Below we explain the precise finite Ramsey mechanism extracting that uniformity from EVERY lift of a suitable inflated seed. The argument does not assert such mask homogeneity on prespecified weighted physical banks.

## 3. Exact obstruction invariant and decision theorem

Theorem 213.1. Exactly one of the following holds for fixed H,G:

(I) There exists a finite Q in C_G such that every ordinary literal lift of Q contains H.

(II) There exists a single safe set S subset U_h satisfying both:
  a. S contains the whole actual profile of at least one lift of K_1 (one of its two possible diagonal signs);
  b. for EVERY permitted generator P, there exists a spanning subgraph T_P of P with
         Phi(P,T_P;S,...,S) subset S.                 (213.1)

In (II) masks T_P and the leaf diagonal may be fixed once and for all, independently of the size and depth of every substitution expression. Then EVERY Q in C_G has an H-free genuine literal lift using those block-constant masks and leaf diagonal. Conversely, if no Q in C_G forces H, such a single S and uniform mask choices always exist. Thus one can decide whether to abandon the entire one-lift substitution strategy for the chosen generator menu, rather than keep increasing the number of lex powers.

There is also an explicit finite seed search bound: let N be the type count above. At most 2^N stages of the inflation/join procedure in §5 yield either a forcing Q or an exact obstruction invariant S.

Proof of (II) implies no (I). Choose the indicated leaf diagonal. Given the substitution expression for Q, independently use the previously chosen avoiding lifts on its children, and set actual cross b-mask equal to T_P. This defines a valid lift of Q since T_P subset P. By induction the child profiles are subsets of S; monotonicity and (213.1) give the whole profile subset S. Its safety forbids H both with and without apex. This argument constructs genuine optional signs for each pair of indices. No assertion about a hard optimizer. Exclusivity follows. For the other implication we need the following inflation fact.

## 4. Uniform-mask Ramsey inflation on the same selected copies

For any finite nonempty Q, write R(Q,c) for the c-fold lexicographic power of Q. A vertex-coloring of R(Q,c) with at most c colors contains a monochromatic induced Q: induction on c, with c=1 immediate. If some top-level Q-fiber uses at most c-1 colors, apply induction inside it; otherwise every fiber has all c colors, and choose one vertex of the same color in every fiber. These form Q by the substitution signs.

For a generator P on r' vertices, choose actual abstract fibers F_i=R(Q,c_i) backwards, with
    c_i=2^{i-1+sum_{j>i}|F_j|}.
Let B_P(Q)=P[F_1,...,F_{r'}]. In ANY genuine lift of this graph, with actual optional mask M on all its indices, one can select an induced Q_i isomorphic to Q inside EACH F_i so that M is complete or anticomplete on every pair of selected copies. To prove this, choose copies in order i=1,...,r'. Color each current index by its entire M-neighborhood in all later fibers and its one adjacency bit to each earlier selected copy. That last bit is well-defined because earlier choices had constant neighborhoods on all later indices. There are at most c_i colors; apply the preceding induction lemma. The chosen whole Q_i has constant earlier bits and constant neighborhoods on future fibers. Thus every selected pair of copies has uniform M-sign. Put T_ij equal to that sign, which can be 1 only on P-edges. Diagonals and all within-copy optional edges remain arbitrary and actual.

This is a finite combinatorial use of substitution inflation, as in the path paper. It uses no claim about finding wide such monochromatic copies within a weighted original carrier or maintaining rank through a sequence of trims.

## 5. Explicit finite saturation

Start Q_0=K_1. Recursively let Q_{j+1} be the complete join of Q_j and all B_P(Q_j), P in G, if K_2 is permitted. If only edgeless two-vertex generator is permitted, use disjoint union instead. The repeated binary joins/unions and all inflations lie in C_G. In either case Q_{j+1} contains each listed graph as an induced subgraph. Hence A(Q_{j+1}) subset A(Q_j). Each is a family of subsets of U_h, so at most 2^N possible elements can disappear. They are nonempty (U_h belongs). In at most 2^N stages either a family with no safe member is found (the current Q_j forces H), or an equality A(Q_{j+1})=A(Q_j) occurs.

In the latter case, if a safe member exists, choose an inclusion-minimal safe S in A(Q_j). It is inclusion-minimal among ALL members below it, since all its subsets are safe. In particular S contains an actual leaf profile, by restriction to any one index; this proves (a).

For each P, since B_P(Q_j) is induced in Q_{j+1} and S in A(Q_{j+1}), there is a literal lift of B_P(Q_j) with profile contained in S. Apply §4 to its actual optional mask and select the whole copies Q_i of Q_j in its child fibers. Each selected actual local profile S_i is a subset of S (restriction of that one original lift) and belongs to A(Q_j). Minimality of S implies S_i=S for EVERY i; no assumption that arbitrary local profiles are the same. Their inter-copy mask is the uniform T_P found in §4 on these same copies. Therefore by exact composition in §2,
    Phi(P,T_P;S,...,S)=profile of the selected whole lift without apex subset S.
This proves (b). It even gives equality in (213.1) because selecting only one child produces every type of S. Use these finitely many masks henceforth to obtain the obstruction as in §3. QED.

All computations are finite: enumerate the optional masks and diagonals of each current Q_j to compute A(Q_j); check safe types via the known finite H. Alternatively enumerate S subset U_h and all T_P directly to decide existence of (II). If absent, the inflation procedure gives a verified forcing seed. Parameter dependence is explicit, though enormous: for n_j=|Q_j| and P on r' vertices, let f_{r'}=n_j^{2^{r'-1}}, f_i=n_j^{2^{i-1+sum_{k>i}f_k}} backwards. Then n_{j+1}=n_j+sum_{P in G}sum_i f_i. Run <=2^N stages from n_0=1. There is no hidden host-size parameter, no promised computational practicality.

## 6. Relevance to R212 and two orientations

R212 proves for some fixed robust H even the very generous menu of ALL <=h-vertex graphs excluding H has an ordinary avoiding lift for every substitution seed. Theorem 213.1 says there is accordingly a single finite safe profile invariant for that menu. In R212 one can also see it directly: fix the explicit cograph star/matching mask T_P of each generator, choose leaf diagonals, and take S to be the union of profiles of all resulting lifts. It is safe by the robust-prime proof, contains the leaf profile, and is closed under the exact Phi operation because a finite list of local types from S has witnesses on finitely many actual generated child graphs, which may be assembled with P and its fixed T_P. For any finite-arity type all chosen witnesses are real and their masks agree.

For sign-reversed lifts, apply the entire decision theorem to complement(H) and the complemented generator list; complementing the selected actual lift changes all signs, with the index partition untouched. For R212 both corresponding safe invariants exist. More generally, if either orientation yields a forcing seed, it is obtained by the indicated finite procedure for that orientation; if both yield safe invariants, no further substitution inflation in either menu can help. The resulting obstruction is to one-step seed forcing, not all iterated physical lifts.

If every generator in G is independently EH-certified, every seed Q_j has EH by the Alon–Pach–Solymosi substitution theorem (paper Theorem 2.5; R208). Thus case (I) provides the exact finite seed ingredient of a potential extraction proof for that particular target. It does NOT prove the local alternative, the requisite actual physical blockade or lift, original weighting, or a full EH bound. Case (II) requires a genuinely new generator, a multi-step composition, or a rank argument, even before returning to optimizer extraction.

## 7. Audit / next step

Analytic audit checks the quantifier over all substitution expressions, role-index equivalence, arbitrary diagonal signs, full H detection with and without apex, Ramsey selection on actual whole copies, the inclusion direction of upward families, monotonicity, equality/stabilization step and finite bound. Independent finite JS enumeration: for 40 generated three-child lifts (1–2 indices per child, 0/1 quotient T subset P, real child masks/diagonals), compared actual induced labelled types of arity <=3 to all syntactic Phi types over the three child profiles, zero differences. This is a finite composition-code check, not an optimizer or Lean proof.

No new statement about the weighted old-owner objective is obtained. The FIRST open quantitative implication remains the R188/R204 actual balanced required-sign cut receipt, or Dot1 R106 (106.5) joint root/bias support from the full positive original optimizer with strict score alternative. R213 prevents unbounded searching of the now-characterized finite substitution component, but neither proves arbitrary-H chain extraction nor removes R212's obstruction. Future work needs a larger prime certified seed, a truly iterated paid physical lift chain, or an approach to original rank for the missing cut. All three global barriers and general EH remain OPEN.
