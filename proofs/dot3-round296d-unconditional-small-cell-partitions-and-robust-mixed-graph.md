# R296d — Unconditional small-cell partition and robust high-chromatic mixed-interface graph

**PROVED, PARTIAL.** Forces the internal-radius/small-cell hypotheses of R296c from original sparse rows and hard tiny atoms, without a structural decomposition theorem. Strengthens its cover conclusion to an asymptotically full ordinary-mass obstruction. This is an actual global two-sign abundance consequence, not arbitrary preassigned-bank placement.

## 1. Random partition of the ORIGINAL physical labels

Original R35 sparse red degree <=1/p, max atom M<=p^-omega(1), hard p→infinity. Let k=ceil(2p) (or k=ceil(p^C) for any fixed C>=1 with k>=2p). Independently assign each original physical vertex to a uniform index i∈[k]. Cell masses have expectation 1/k and variance <=M/k; standard Bernstein for independent bounded weights gives probability that a given cell mass deviates by >1/(10k) at most 2 exp(-c/(k M)). A finite union over this polynomial k shows with probability 1−p^-omega all actual masses b_i∈[.9/k,1.1/k].

For each actual vertex x, condition on its chosen cell. Its original red neighbors assigned to the same cell have independent label assignments, expected total mass <=1/(kp), variance <=M/(kp), summand bound M. Thus probability its internal actual open red row exceeds 2/(kp) is <=exp(-c/(kp M))=p^-omega. Let D0 be the set of actual bad labels. Weighted expectation of both m(D0) and ORIGINAL active pi(D0) at most this bound (no union over |V|). By Markov choose one actual partition with good cell masses and these two deleted masses p^-omega. Remove actual D0 labels first, record their old active bill. Every remaining true cell U_i has mass b_i∈[.8/k,1.1/k] late (whole deletion mass negligible versus 1/k). Its conditional actual sparse red degree <=2/(kp b_i)<=3/p and max atom M/b_i<<1/p. Thus

    **all cells internally y_i<=3/p, max b_i<=(1+o(1))/p,
       and r_i=m|U_i/b_i<=2k m.**                         (296.8)

Partition includes actual omitted D0, whose contribution will always be charged as a deletion in the original comparison; no artificial graph on a changed owner. This construction needs neither H-free structure nor polynomial Rodl: uses original sparse degree cap and supertiny physical atom scale. Cells necessarily have many actual labels (mass ~1/k, max atom superpoly tiny), so quotient count is smaller than |V|.

## 2. Robust independence bound for the actual mixed-interface graph

Fix any sufficiently deep polynomial threshold tau=p^-E, E depending on C. For ANY particular actual partition satisfying (296.8), not only the random one, define ambiguity graph M on cell indices with ij edge iff normalized old-native cut values in BOTH signs exceed tau. Its nonedges have an actual chosen WRONG sign mincut <=tau. For any independent set S of this ambiguity graph, retain those cells and omit ALL others plus D0. Deterministic quotient signs and radius verified by R296b/c: actual H realization of any h-cell quotient pattern by finite product counting, row error <=tau, max b_i<=1/p for k>=2p (indeed <=.55/p at k=2p), choose alpha=p tau. Total interface mincut invoice <=k² tau. Take L=(k²tau)^-1/3, so error O((k²tau)^1/3) (choose E fixed deep enough that error/xi=o(1) at hard xi>=p^-O(1)). The retained conditional radius receipt >=z ln(p/3), z=sum_{i in S}b_i. R296c (296.6) yields
    z eta + xi z ln(p/3)
       <= s(1-z)+xi pi(V minus union_S U_i)
                     +xi z ln(1+p tau)+ z error.
Since pi(...)<=1, put lambda=s/xi and divide:
    **z <= (1+lambda)/(ln(p/3)-ln(1+p tau)-error/xi+eta/xi+lambda).** (296.9)
In particular z=O(1/ln p). This holds for EVERY independent index set of the actual mixed-interface graph, hence its fractional chromatic number >=(1-o(1))/zmax=Omega(ln p) (weighted independent-set bound, total retained mass 1-o(1)). Since cells nearly equal mass, ordinary independence cardinal <=O(k/ln p). This is a stronger ordinary-mass cover bound than only a positive active bill in R296c. No assumption that cross signs are already pure globally.

Note: high chromatic of M does not ensure a large mixed clique or a specific target mixed edge; e.g. a triangle-free graph can have large chromatic. Nor is M itself H-free: its edges signify availability of both signs, not a physical edge. Do not apply minimal bad H to the auxiliary ambiguity graph.

## 3. Near-stationary actual tagged both-sign law with old ordinary marginal caps

Greedily choose a fractional matching allocation lambda_ij on actual edges of M with capacities b_i at each cell (saturate at least one endpoint at each step). Unsaturated indices form an independent set; by (296.9) their ORIGINAL aggregate capacity mass <=O(1/ln p). Therefore
    sum edge allocations >=(1-m(D0)-O(1/ln p))/2.
For each allocated cell pair choose actual normalized old-native flow of mass exactly tau in EACH sign (exists by definition of M), multiply by lambda_ij and mix with fixed orientation or symmetric endpoints. Both sign laws have same tag distribution, total >=tau(1-o(1))/2, actual endpoint unaries <=m (before any normalizing). Since r_i<=2k m and old price floor, FULL pair caps <=4k² K^-1 (m_x m_y)^(1-s) (lambda_ij<=1). Hence polynomial mass and true full AP for the actual original unions of allocated cells. At cell-tag level the stationarity covers all but O(1/ln p) original ordinary mass in capacities; after selecting only tau mass per edge the actual physical label marginals are not claimed equal to m. Shared tagged pairs neither equal actual endpoint laws nor common three-wing apices.

This unconditional globally covering two-sign supply is a concrete input for a synchronization/finite-target mechanism. It is not simply pair minima on one arbitrary exterior: the weighted independence bound (296.9) holds for every physical partition with small cells and internal red radius. Still no claim it includes a specified narrow-bank pair.

## 4. Gap

A global high-chromatic ambiguity graph and tagged both-sign flow do not guarantee one induced H: all needed pair laws may be correlated incompatibly. Nor does an arbitrary independently prescribed tiny X,Y typically coincide with cells of comparable ~1/p width. If target cut can be placed in a physical small-cell partition, (296.9) only requires ambiguity ELSEWHERE. Need force a same-history mixed interface at the desired pair or a new original rank comparison excluding the remaining configurations. NRW OPEN; no new agents or Lean.
