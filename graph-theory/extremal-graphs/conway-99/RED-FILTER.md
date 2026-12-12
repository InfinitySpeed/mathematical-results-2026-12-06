# A global grid-incidence filter for the 120-grid endpoint
12 December 2026 · Unrefereed computational proof · No assumption of symmetry

**Result.** In a hypothetical Conway 99-graph with exactly 120 induced rook grids, the local slack S from the [main dossier](README.md) is at least 22. In particular there are at least 1,968 two-crossing triangle pairs and **211,254 induced hexagons**, and at most **10 triangular prisms outside grids**. This improves the preceding conditional figures 1,965, 211,251 and 11. It does not show that the limit of 120 grids is unattainable or improve the unconditional hexagon bound.

## The new restriction on pairs of grids

A red triangle is one contained in six grids, so every square on any red edge belongs to a grid. Take grids Q and Q' with disjoint axis pairs at a common vertex p. As in [Davis](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md), their far four-cells form two four-cycles with a bijection between their vertices. The edges of Q's far cycle mapped to edges of Q' cannot be red, since the corresponding crossing squares are outside all grids. Moreover these edges include an **opposite pair**: if the two four-cycles on a four-point set agree, all four edges are mapped to edges; if distinct, their intersection is a perfect matching. The two opposite far edges lie on two parallel lines of Q, so at least one of the two parallel classes must have both of its off-p lines nonred. Equivalently, if Q has a red off-p line in each parallel direction, no grid is disjoint from Q's axis pair at p.

For a grid, let a,b be the numbers of red lines in its two classes, with a≤b. Let r_p be the red-axis count of a root p. For the argument below the verifier declines to reject any candidate root multiset that has some r_p>2 (it need not assume any additional 15-grid classification).

- **Nonred/nonred.** If r_p≥1, the pair of local axes has a disjoint grid because a red axis is universal and an unused axis can be chosen. Thus in grid types (1,1),(1,2),(2,2), the respective 4,2,1 nonred/nonred intersections must lie at roots with r_p=0. Their total cannot exceed the sum of e_p over such roots, and one grid needs distinct such roots.
- **Red/nonred.** If r_p=2, choose the second red axis and a distinct unused axis to obtain a disjoint grid. If r_p=1, put H=D_p minus its universal red axis; the only red/nonred pairs with no disjoint grid are the nonred axes incident to **every** edge of H. The verifier computes their number q_p locally. Grid types (1,2),(1,3),(2,2),(2,3) respectively require 4,6,4,3 red/nonred intersections whose two classes each retain an off-p red line. Their total cannot exceed the sum of q_p.
- **Red/red.** If r_p=2 the red/red axes have no disjoint grid exactly when D_p is the union of the two red stars (the standard type). Grid types (2,2),(2,3),(3,3) therefore consume 4,6,9 standard roots' unique red/red slots.

Every root with r_p=2 supplies exactly one red/red slot. Thus the sum of a*b over all grids is the number of such roots. The sum of a+b over all grids is twice the total red-axis count (each red triangle is counted at three roots and in six grids). The code enumerates the counts of the six grid types with a*b>0 subject to these exact budgets; all other grids together can contribute between 0 and three red lines per grid. Only necessary conditions are used.

All-red grids are disjoint, since at a vertex the two red axes uniquely determine the grid. If there are ten all-red grids, their complement is another rook grid by the perfect-domination argument in the main dossier. All red lines meeting their 90 vertices are internal to them. Hence some type (a,b) of the remaining rook grid has simultaneously
- 3(a+b) = total red-axis count minus 180,
- a*b = number of roots with two red axes minus 90, and
- (3−a)(3−b) = number of roots with zero red axes.
Eleven all-red grids would make every root standard and give 121 grids, impossible under 120.

## Exact verification

Using only the public local axis table, the two filters exhaust the admissible multisets with S≤21. The red-grid budget rejects 3,300; the typed triangle-realization filter rejects the remaining 496. The final output has no survivors. Since n≥1944+S and n is divisible by 3, this gives n≥1968. The non-grid prisms are counted by (4158−n)/3−720.

Run \`bash replay-red.sh\` (C++17). The program uses only integers, including for all pruning tests. A survivor would certify only survival of the necessary conditions, not a 99-vertex graph.
