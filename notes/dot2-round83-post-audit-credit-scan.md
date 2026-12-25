# R83 post-audit — exact receiver credit in one sorted scan

Original R35, CP10 (3397234b), CP12, CP13, R83 final 5c3511d6. No new optimizer, and this result does not infer a direct fixed-bank placement. Independent research shortcut, mathematical proof checked.

For any actual target stock Y, original positive m_y, pi_y, parameters t>=0, xi>0, D0>0, CP10 credit(Y)=max_{W subset Y} F(W), where
F(W)=(1-xi/D0)m(W)+(t/D0)m(W) log m(W)+(xi/D0)pi(W),
with F(empty)=0. Sort all actual y in descending pi_y/m_y and evaluate F over all prefixes, including the empty prefix. Their maximum equals credit(Y). Complexity O(|Y| log |Y|) in exact arithmetic.

Proof: let h(a)=(1-xi/D0)a+(t/D0)a log a, h(0)=0. It is convex on [0,1]. If an optimal W is empty, the claim follows. Otherwise let a=m(W)>0. The tangent at a gives F(U)-F(W)>=sum_{y in U} c_y -sum_{y in W} c_y, where c_y=m_y h'(a)+(xi/D0)pi_y. Optimality of W implies W maximizes that linear objective (a strictly higher objective would force strictly higher F). Hence W contains all vertices of positive coefficient and none of negative coefficient. Select all positive and either all or none of zero-coefficient ties. Such a set U can be chosen as a descending-ratio prefix. It attains the same tangent objective, so F(U)>=F(W), proving equality. Running sums after sorting give the time bound. At numerical near-zero credit, use exact symbolic inequality or rigorously bounded arithmetic.

Independent elementary sanity checks on 3500 generated finite examples agreed with exhaustive subset optimization; these are tests of the finite convex subset maximization, not verified hypothetical R35 owners. The proof does not rely on numerical tests.

## How to apply next round
Report credit(Y), actual flow deficit, original activity deletion cost C(Y), and uncovered exact-code source mass separately. Positive credit above deficit forces receiver mass, not identity of source tags or cross-donor chords. If m(Y)<=exp(-D0/t), the old R83 final limitation credit(Y)<=C(Y) still applies; zero credit is an obstruction to THIS certificate, not to cyclic consistency. Search for cut-dependent rebate, higher original rank debt, or actual high-activity marker supply rather than treating a small positive credit as universal.

## Final independent audit addendum
The independent audit lane completed CP22 (40c55cc8) after the R83 final note: PASS for per-profile local-vector dual and Lovasz threshold integration, use of a common lambda with both conditional raw donor caps, and linear preservation under the measured CP05/06 averaging. No stronger old-native product cap or arbitrary distinct target stock follows. CP21 fixed negative guard theorem also independently passed. General Cyclic Consistency and EH remain OPEN.
