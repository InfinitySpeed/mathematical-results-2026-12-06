# Hypothesis ledger — Borsuk critical diameter graphs

Thirteen distinct statements were investigated in five rounds. The other 37 target slots below were not tested. Rational controls, Gram matrix comparisons and evaluated critical partitions are not independent hypotheses.

| ID | Round | Test | Decision |
|---:|---:|---|---|
| 01 | 1 | Circle above radius 1/sqrt(3): unit-diameter set always lies in one short arc. | Proved by an extreme-pair argument; its diameter graph is bipartite. |
| 02 | 1 | Sphere S² below the tetrahedron angle: strict three-part covering using tangent sectors. | Proved including the limiting active-cap case; tetrahedron endpoint sharp. Geometric auxiliary result, no originality claim. |
| 03 | 2 | Four-anchor Gram coordinates can replace all angle computations on S³. | Proved exact identity and converse. |
| 04 | 2 | Same-max label gives a strict uniform margin throughout 0≤t<1. | Proved with small-total/large-total split. |
| 05 | 2 | Extend to negative products with t>−1/4 and the endpoint. | Proved in the open interval; endpoint false via regular four-simplex. |
| 06 | 3 | Can the rule cover the entire solid positive-t cap intersection even without pairwise feasibility? | Proved by the scaled distance identity; one small total does not cause a gap failure. |
| 07 | 3 | Can the max-anchor rule be extrapolated to arbitrary dimension? | Refuted for d=19 by a valid Gram construction with a same-label diameter edge. Does not refute arbitrary partitions. |
| 08 | 4 | Four-color a universal link with an anchored K4, or with at most ten vertices even without K4. | Proved by the anchor theorem and the known Folkman number. |
| 09 | 4 | Can a 6-critical diameter graph have two universal vertices? | Excluded by the spherical link in the perpendicular bisector, radius sqrt(3)/2. |
| 10 | 4 | Can two 3-critical parts be completely joined? | Excluded by orthogonal affine planes and r_1²+r_2²=1. |
| 11 | 5 | Is every decomposable 6-critical diameter graph reduced to a universal vertex plus K4-free 5-critical remainder? | Proved, and remainder size ≥11. Existence not asserted. |
| 12 | 5 | Can a four-dimensional diameter set on at most ten points be 6-chromatic? | Excluded by Gallai and 11. |
| 13 | 5 | At eleven points can a counterexample have disconnected complement or any vertex of degree ≥9? | Both excluded. Cases with connected complement and maximum degree ≤8 not tested. |

## Adaptation by round

1. A fixed cross clique puts its common neighborhood on a sphere or circle. The circle and tangent-sector reductions handle two-dimensional links, but the natural regular-tetrahedron sector analogue in one higher dimension does not follow from the same estimate.
2. Instead of arbitrary sectors use four actual mutually diametral anchors, with exact usable nonnegative coordinates. A positive/negative threshold split proves a uniform diameter margin including points arbitrarily close to cell boundaries.
3. Test robustness of this explicit coloring and its dimensional limitations. The solid-cap inequality succeeds; the arbitrary-dimensional extrapolation fails with an exact $d=19$ witness.
4. Insert the geometric results into critical-graph decompositions. Two nontrivial 3-critical joined pieces consume all four affine direction dimensions, forcing their radius contradiction. A lone universal vertex can still have an unanchored K4-free link.
5. The known critical-graph join theorem then rules out all orders at most ten, without making claims for larger complement-connected cases.

## Untested slots

14–20: least dimension where the maximum-anchor rule fails; sharp diameter constant in d=4; optimum positive-radius rule without anchors; analogous sharp solid cap for negative t; deleting one anchor; irregular anchors; a second exact counterexample to max labeling at d<19.

21–30: K4-free 5-critical links on S³; order-11 complement-connected diameter graphs; exact order-11 critical enumeration; order-12 decomposable candidate realization; alternative 5-color proofs in general; replacing one universal edge by a near edge; joins with mixed affine dimensions in R5; angle constraints on induced odd-cycle links; all almost-universal local links; near-anchor stability.

31–40: three-dimensional cap partition with four arbitrary sectors; two or fewer contact points in minimal enclosing balls; exact S³ small-angle lower classes; unit-distance graphs on other spheres; common neighborhoods of nonedges; higher-rank Gram separation; Graph Ramsey refinements; hypergraph-critical variants; sharpness of the order-ten finite threshold; stronger order-11 degree constraints.

41–50: 5-critical induced catalog extraction; deterministic coloring algorithm with a geometric oracle; face/vertex structure of the solid cap; threshold beyond −1/4; arbitrary-dimensional positive results for d>4; reverse implication from small diameter to a certified anchor block; exact extremal cap shapes; four-dimensional finite approximation with uniform margin; compact b(4)=5; unrestricted b(4)=5.

[Proof](proofs/anchors-and-joins.md) · [replay](verification/gram-replay.js).
