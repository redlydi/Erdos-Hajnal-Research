# Round 37 · Independent check of the signed-apex argument

**Verdict.** General strict overlap is open. This is a separate adversarial pass by the same researcher with exact finite checks. No external referee, separate agent or Lean proof was used. [Proof](../proofs/astra-round37-strict-overlap-closure.md) · [Handoff](astra-round37-handoff.md)

## 1. Input audit

| Input | Check made and scope retained |
|---|---|
| Astra R35 §1, §4 and R36 | For the proper comparison the old active drift is $\xi(1-pE_\pi\theta)$, with $-\eta$ only on a proper support. The signed preparation has two product restrictions at a fixed plant. Their cost must be restored. In R36 the two-band scan reduces the next cutoff, keeping the previous band. The three-role partition uses the actual atom bound. The sampled lists incur their full counting costs. A transported path in §3 there uses an ordinary last cap, unlike §7 there. |
| Dot-1 R53 | The ordinary internal leaf is integrated before conditioning on a rare spoke. On mixed visibility, the foreign-color exclusion is justified by the unique-hit positions. A true first receipt or an actual visible marker is needed. A nominal available target does not qualify. |
| Dot-1 R54 | The boost uses a stabilized predecessor before the owner and integrates the unboosted small tail. The entropy sum belongs to one physical partition. Its three cold colors need not be duplicated. There is a harmless one-sided refinement in §1 there. From an upper bound on $M$ one gets an upper bound on $\log(AW_*)$, not an asymptotic equality if $M$ is much smaller. That upper bound suffices for the stated negligible denominator error. |
| Dot-1 R55 | The geometric clipping bound follows by thinning a locally saturated witness, with the original charges restored. The trial applies to the actual posterior. For the one-arm expression $m_i(x)$ alone, the resulting inverse-donor bound need not certify the separate symmetric own-marker pair if the marker is more expensive. Here that projection always comes from a genuine first receipt. |
| Dot-1 R56 | In (56.1) the deletion is paid once, with the remaining assignment on the surviving labels. In (56.2) Jensen applies before linear minimax. In (56.4) the full old sparse-row bound pays the double-cold centers, but neither a small internal singleton contribution nor a small double-cold stock follows. The leaf extension fixes the root. The wrong-tag conversion uses the larger of the two endpoint prices. Its reversed sign case cannot be inferred by forgetting the tagged endpoint. |
| Dot-1 R57 | Its tagged decomposition works after a legal support filter since the sublaw still has the old upper envelope. Applying it on each of four mask types preserves their actual identities. The two rectangle shores carry private words. The five-label two-row pattern in §4 there does not give the prescribed two markers. |
| Dot-2 R39 | The placement after assigning new banks is excluded here. The first-reach and endpoint-compression bounds are statements about paid paths. No marginal bound proves a common apex. |
| Dot-3 R51 | The flag estimate concerns a true maximum flow at its multiplier. The radius and old-score slack in (51.7) cannot be moved to another cut. The mask bound uses a genuine maximum on the same restricted arcs. |
| Dot-3 R52 | The pointwise exchange pays one tested sign. Its conditional-history and pruning results require a supplied positive successful law. They are not used to obtain that law. The externally pinned obstruction is relevant to the quantifier only. |

## 2. Adversarial checks on the new steps

* **Root conditioning.** Good-root subsets on two sides could be disjoint along the crossing law. The first completion in §2 conditions the whole pair experiment. Fresh second-shore samples have precisely the retained root marginal. Reusing the initial second marginal in this step would leave an unjustified mixed-prior copy claim. The case $|J_i|=1$ incurs no copying cost. Arbitrary arcs can be expensive since (37.3) bounds even infinite arc capacities.
* **Posterior copies.** The extra center is drawn given the $k$ positive positions, not the whole signed copy. For every $x'$ with positive posterior probability these $k$ edges are present. Its meeting the other slots follows from absence only if the entire induced predecessor is present. The iid last slots are exchangeable before that filter. The coverage test after the filter uses an unchanged kernel and log-sum against a stated reference. For (37.8a) it is essential to generate a second completion at the second center before ordering the prices. Ordering without this second experiment need not retain half of the first success. The excluded diagonal is bounded using $1-ks>0$.
* **Density and atoms.** In the band argument an arbitrarily high conditional likelihood implies a correspondingly tiny old atom. Using a single global maximum atom times an unbounded likelihood would not justify the panel. The cutoff $n^{-1}$ leaves $nb_0=o(n^{-1})$ for the original comparison. The panel proof uses the actual conditional prior, with the supporting graph induced on its positive labels. No upper estimate on the total number of labels is used.
* **Prices and information.** The unused allowance in (37.14) is $\log(\rho_z P_A(a)/(u_zP_{AZ}(a,z)))$. Substituting $\tau_A$ for $P_A$ here double-counts the marginal drift. A rational test caught that substitution during drafting. Both directions were rerun with the corrected formula. The identity involving $I(X;Z\mid A,B)$ needs the original unfiltered Markov law. No entropy estimate is transferred across the selection of a passing direction.
* **Actual signs.** For A direction discard the B tag used in the test, since it is positive to $x$. The final B is a genuine originally funded tag at a new ordinary leaf in $X$. Its marker is in the assigned B bank. All three donors remain adjacent to the same $x$ and all six marker-to-donor bits are tested. With $f=4D_2+2R_2+8$, the largest sign cost exponent before subtracting $H$ or $E$ is at most $R_2+4D_2$. The choice in §4 dominates this plus $R_2+f$. The new $q$ is always drawn at the output center. A nonedge erased by a cut is never used as a positive, and a deleted positive never serves as a nonedge.
* **Simultaneous masks.** The sum in $V_*$ reuses the same trial flow twice as a diagnostic, then selects one direction. The third dual multipliers majorize the remaining unselected fraction pointwise. An optimized subflow on the expensive complement of the mincut can have almost all the mass. That circumstance is exactly why (37.17) alone cannot finish the argument.
* **Affine test.** These graphs have ordinary independence of both forward marker projections and a real common first kernel. The arm obstruction remains even with all incidences and all admissible positive subflows. A direct count of the four words gives $c^3/(n(q-1))$ before substitution. On a component the old stable charge is at most $(q-1)/(nq)$, so the proper comparison fails there. Neither the finite table nor its expanded version is offered as a full owner.

## 3. Reproducible calculations

Python checked 5,408 panel cases with 1,344 forced-hit instances, 65,536 pointwise Markov identities, 65,536 two-direction price identities, and 16,875 clipped fibers. In 4,410 fibers the exact order of truncation strictly improved the simultaneous pointwise thinning. Seven field sizes checked the incidence counts on one component. The component count cancels from the displayed arm budget. A separate Wolfram evaluation verified 400 finite price tables after simplifying the conditional likelihood ratios. These are algebra and finite-support checks only.


```python
from itertools import product, combinations
from fractions import Fraction as Q
from math import log
# Verify panel recovery for every ordered F, all splits of its three vertices,
# on every 2 by 3 bipartite graph with an arbitrary graph on the three labels.
rows = list(product((0,1), repeat=3))
npan = nforced = 0
for r1,r2 in product(rows, repeat=2):
    if not any(r1) or not any(r2): continue
    for inner in product((0,1), repeat=3):
        ed = dict(zip(combinations(range(3),2),inner))
        for k in (1,2):
            for shape in product((0,1), repeat=3):
                perms=[perm for perm in product(range(3),repeat=3) if len(set(perm))==3 and
                       tuple(ed[tuple(sorted(pair))] for pair in combinations(perm,2))==shape]
                if any(all(r[z]==(i<k) for i,z in enumerate(perm)) for r in (r1,r2) for perm in perms): continue
                npan+=1
                for r in (r1,r2):
                    for perm in perms:
                        if not all(r[z] for z in perm): continue
                        for rr in (r1,r2):
                            if all(rr[z] for z in perm[:k]):
                                assert any(rr[z] for z in perm[k:])
                                nforced+=1
print('panels',npan,nforced)
# Exact independent check of both orientation clipping identities and of
# the (exponentiated) pointwise information chain.
N=range(2)
mats=list(product((1,2),repeat=4))
nc=ne=0
for mat,aa,bb in product(mats,repeat=3):
    P={(a,z,x,b):Q(mat[2*x+z]*aa[2*z+a]*bb[2*x+b],sum(mat)*sum(aa[2*z:2*z+2])*sum(bb[2*x:2*x+2])) for a,z,x,b in product(N,repeat=4)}
    def proj(i):
        d={}
        for key,p in P.items():
            t=tuple(key[j] for j in i)
            d[t]=d.get(t,0)+p
        return d
    a1,z1,x1,b1=[proj([i]) for i in range(4)]
    ax,bz,ab,xz,az,bx,axz,bzx=[proj(i) for i in ((0,2),(3,1),(0,3),(2,1),(0,1),(3,2),(0,2,1),(3,1,2))]
    for (a,z,x,b),p in P.items():
        lhs=ax[a,x]*bz[b,z]/(a1[a,]*x1[x,]*b1[b,]*z1[z,])
        cond=p*ab[a,b]/(sum(P[a,j,x,b] for j in N)*sum(P[a,z,j,b] for j in N))
        rhs=xz[x,z]*ab[a,b]/(x1[x,]*z1[z,]*a1[a,]*b1[b,]*cond)
        assert lhs==rhs
        nc+=1
    for trip,hi,first,mar in ((axz,ax,az,a1),(bzx,bz,bx,b1)):
        for (i,j,k),p in trip.items():
            u=Q(3,4)
            assert max(1,4*hi[i,j],8*u*p)==max(1,4*hi[i,j]*max(1,p*mar[i,]/(hi[i,j]*first[i,k])*(2*u*first[i,k])/mar[i,]))
            ne+=1
print('information identities',nc,ne)
# integral dual of a single clipped fiber, enumerate all extreme cuts
count=strict=0
for xs in product(range(5),repeat=3):
    for cs in product(range(1,4),repeat=3):
        for cap in range(1,6):
            optimum=min(cap,sum(min(x,c) for x,c in zip(xs,cs)))
            dual=min([cap]+[sum(c if d else x for d,x,c in zip(bits,xs,cs)) for bits in product((0,1),repeat=3)])
            assert optimum==dual
            clip=sum(min(Q(x),Q(x*cap,max(1,sum(xs))),Q(c)) for x,c in zip(xs,cs))
            assert clip<=optimum
            strict+=clip<optimum
            count+=1
print('clip',count,strict)
# Exact affine incidence counts
for q in (2,3,5,7,11,17,31):
    pairs=list(product(range(q),repeat=2))
    E=[((i,j),(k,(i*k-j)%q)) for i,j in pairs for k in range(q)]
    assert len(set(E))==q**3
    assert len({(x,z[0]) for x,z in E})==len({(z,x[0]) for x,z in E})==q**3
    u=Q(q-1,q*q)
    assert Q(1,q**3) <= Q(1,q**4)/u
    assert Q(1,q**5)/u*q**3==Q(1,q-1)
    assert q*u+Q(1,q)==1
    assert Q(1,q**5)/u<=Q(1,q**3)
    print(q,len(E),Q(2,q-1))
```

```wolfram
Module[{mats,a,b,c,p,vals,pr,sx,sz,sa,sb,xa,zb,az,bx,rat,ok},mats=Partition[#,2]&/@Tuples[{1,2},4];vals=Table[p=Table[c[[i,j]] a[[j,k]] b[[i,l]]/(Total[Flatten[c]] Total[a[[j]]] Total[b[[i]]]),{i,2},{j,2},{k,2},{l,2}];sx=Table[Total[Flatten[p[[i]]]],{i,2}];sz=Table[Total[Flatten[p[[All,j]]]],{j,2}];xa=Table[Total[Flatten[p[[i,All,k,All]]]],{i,2},{k,2}];zb=Table[Total[Flatten[p[[All,j,All,l]]]],{j,2},{l,2}];az=Table[Total[Flatten[p[[All,j,k,All]]]],{j,2},{k,2}];bx=Table[Total[Flatten[p[[i,All,All,l]]]],{i,2},{l,2}];And@@Flatten[Table[Max[1,4 xa[[i,k]],2 Total[p[[i,j,k,All]]]]==Max[1,4 xa[[i,k]] Max[1, Total[p[[i,j,k,All]]]/(xa[[i,k]] az[[j,k]]) az[[j,k]]/2]],{i,2},{j,2},{k,2}]],{c,mats},{a,Take[mats,5]},{b,Take[mats,5]}];{Length[Flatten[vals]],And@@Flatten[vals]}]
```

