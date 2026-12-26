# R101 CP01 — actual prescribed orientation splitters with FULL atom-power faces

**PROVED, original R35 LOG.** The free whole-exterior splitter in R100 CP03 is upgraded to a specified orientation on comparable-age pairs (and a one-sided broader age regime). This is an actual pointwise conditional kernel; unlike ordinary maxflow, all nonempty joint face bounds propagate. It does NOT manufacture arbitrary missing profiles to several frozen guards.

Inputs: astra R35 56fa40b5868f6d734115c2f08eca4e3cd4695d16; R100 CP01 e152bb44dc8f8e4d657ea5ec29b93d4d4e5137bb, CP03 087d0e1ef174e3fcab6ee02280ae0fff742a657a, R100 final d6acd70e8386ee80f7e3976ccf2509804cfcbf39; Dot3 R241 8e71761d98bb4603526bc93d43f03a7743644ee5; Dot1 R117 f725f5901e21002ae12144a973f7a4c47188ca69; Astra CP42 5fc24a5cfca968db4c0cf05554d88ad79b26578a; Grok R3 02608ab3b22116892de8d1c510f055d47477b3f9.

## 1. Conditional oriented sampler

Use old R35 normalized prices and atoms: uv>=K m^s, K=e^-xi p^-xi, s/xi->0, t=s+xi, M<=p^{-(1-o(1))/s}. Let an actual history include distinct named endpoints a,q and frozen guards h. A prescribed actual target domain S(h) may depend on the frozen guards, and excludes the named endpoints when sampled. Want actual y with ay+ and qy-. For a red aq, call q the checked endpoint b and a the other endpoint c; for a blue aq, call a the checked endpoint b and q the other c. The allowed stock S(h) must contain b BEFORE endpoint exclusion. It can consist of an arbitrary true cofiber matching prescribed signs to h, or the whole exterior; retain the old aq sign, not an edited one. The two orientations are obtained by swapping a,q.

For grade j=floor(s log(1/m_b)), restrict the candidate y to S(h) at this SAME grade if desired, or allow the entire S(h). Take fixed B,D>0, and let T(a,q,h) be the actual eligible y different from both endpoints and all frozen guards, with prescribed signs ay+, qy-. Define
  A(a,q,h)=sum_{y in T(a,q,h)} m_y^(1-Bs).
Call the row cold if A<=p^-D. For each fixed c,h and grade of b, the actual set C_j of cold labels b at that grade and within S(h), satisfying the specified aq sign, has internal open row in one sign <=p^-D exp(-Bj). In the red case every blue neighbor b' of b in C_j is an eligible real splitter: ab'+ and bb'-. In the blue case every red neighbor b' is a splitter: qb'- and bb'+. Frozen guards are excluded from C_j and no endpoint collision. If same-grade restriction is imposed, these internal witnesses are still in the allowed grade.

Largest atom on grade j <=exp(-j/s), smaller than p^-D exp(-Bj) uniformly for j>=j0=floor(s log(1/M)) sufficiently late. Therefore use actual old proper score on C_j exactly as R100.1:
 m(C_j)<=e^{xi/t} p^{-xi(D-1)/t} exp(-B xi j/t).
The all-graph case is impossible by degree bound. For any fixed A0, B>A0+2, summed over grades:
 sum_{b cold} m_b^(1-A0 s)
 <= e^{A0+1} p^{-xi(D-1)/t} sum_{j>=j0} exp(-(B xi/t-A0)j).           (101.1)
Uniform in c and h, conditional cofiber may be arbitrarily tiny. No mass loss from changing the actual history.

Suppose Gamma is an actual sublaw on (a,q,h), all entities physical, with every nonempty face bounded by p^C times product of m_i^(1-As), and restrict to the sector where checked endpoint b has m_z>=m_b^J exp(-E/s) for every other coordinate z, fixed J>=1,E>=0. Then the FULL old cap is bounded by
 p^C exp(E A(k-1)) m_b^(1-A(1+J(k-1))s) prod_{z≠b} m_z
on this sector (k old labels); summing (101.1) against the ORDINARY product of the other actual labels loses <=p^-L for any desired fixed L, by choosing B,D depending only on A,C,J,E,k,L. No summation of a possibly infinite AP power measure. More generally the same works when a leave-one-out envelope m_b^(1-A0s) times ANY finite actual probability of c,h is supplied independently.

On each retained row sample y with probability m_y^(1-Bs)/A(a,q,h) on the literal eligible set. This pointwise kernel is <=p^D m_y^(1-Bs), UNIFORM in all old labels. Consequently for every nonempty set of coordinates including y, sum the full old Gamma with this bound over the omitted old coordinates. Every new face is bounded by p^(C+D) product m_i^(1-max(A,B)s); all prior faces are unchanged/subdominated. Same-grade optional ensures y also at that grade. This is a genuine all-face result even when log ages are unbounded relative to log p.

If all old history atoms are on one common fixed log-age ratio (or same age bin), both orientations satisfy the age hypothesis. Apply twice on the SAME retained original pair/history, taking first donor as additional frozen/excluded label. For the second application the candidate domain need not prescribe a bit to the first donor: it is excluded automatically because opposite oriented words to a,q cannot coincide. The second cold test can depend only on original a,q,h; same uniform conditional bound gives all faces for both donors, with their mutual chord FREE. Thus both prescribed opposite splitters simultaneously exist with all AP faces on this real pair/history. At arbitrary ages the orientation with the checked endpoint oldest is always available, provided other guard bits permit the checked endpoint in the stock. This proves an explicit age-directed alternative but not arbitrary directed cycles.

## 2. Scope: full profile is still not supplied by an orientation alone

If S contains the checked endpoint, the proof can be viewed as an exact noncoarse extension within a coherent role of the old history. If the required new word differs from EVERY supplied endpoint on other fixed guards, neither (101.1) nor old proper comparison gives internal witnesses: the set C_j of failing labels is no longer in the candidate bank. Likewise a mandatory donor-donor chord cannot be inferred. No transfer from R64 LOGCARD. A maximum ordinary unary flow or a bound on the individual marginals alone is not used as a conditional cap.

Independent lanes glue, rank, descent agree on the homogeneous incoming fiber mechanism; glue gave the exact uniform kernel and coordinator checked every original-set membership, atom and exponent. For arbitrary ages, the opposite failed orientation imposes a strict age direction under the same AP cap (choose J up to a constant/s if coefficients checked), but no arbitrary full H has yet been shown to force an incompatible cycle of such actual age directions. Next attack: global actual module/whole-stock splitter invoice and noncoherent multi-guard coverage. General EH OPEN.