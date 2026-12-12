# Tests below the 119-grid frontier
12 December 2026 · InfinitySpeed · Unrefereed

The [global upper bound remains 119](../BOUND-119.md). The improvement here is structural: a hypothetical graph has [at most three fully saturated grids](ZERO-TRANSPORT.md), improving the previous packing limit of six. We also obtain necessary conditions when the total number of grids is 117, 118 or 119:

| Total grids | Minimum induced hexagons | Maximum induced triangular prisms outside grids | Baseline maximum outside grids |
|---:|---:|---:|---:|
| 117 | 211,155 | 61 | 72 |
| 118 | 211,215 | 35 | 54 |
| 119 | 211,275 | 9 | 36 |

The baseline column uses [Cinna Davis's grid and two-crossing-pair inequalities](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md), with the [induced subgraph counting identities of Reimbayev](https://arxiv.org/abs/2409.10620). These are not unconditional improvements to the hexagon bound. Neither 119 nor 111 is excluded by this system. The replay checks a feasible integer count profile at each of these two values; these profiles are **not graphs**.

## Exact model

Use the notation of [BOUND-119.md](../BOUND-119.md). Let b count the nonstandard points and S be the sum of local slacks. Every nonstandard point requires at least two units of the combined incidence deficit and slack, so 2b ≤ 1089 − 9g + S. There is at least one nonstandard point in each of the three tested grid totals. Every line incidence degree is at most 6 and cannot be 5 (a missing axis of complement degree one would violate the support-rank test).

The table generator enumerates each seven-axis graph with at most 15 edges and the public support-rank test. It removes graphs with more than two red axes by [K4-AXES.md](../K4-AXES.md). It groups the remaining graphs by degree histogram, number of disjoint edge pairs, and by the following edge counts: for each pair of line degrees it stores the number of grid edges of that type, and separately the number with no disjoint grid edge. A grid is typed by the degree multisets of its three rows and three columns. Each of its nine intersections realizes one incidence of the corresponding edge type. If there are red lines off that intersection in both directions, a disjoint grid at the intersection would force a nongrid square through a red edge. Such slots consume edges with no disjoint grid edge, separately for every degree pair.

A grid outside the fully saturated blocks can contain at most one red line from those blocks. If it contains such a line, it has no red line in the perpendicular direction: at their intersection the two red axes of that point already determine its all-red block. Thus the 30f other grids required by the f fully saturated grids consume 30f slots among grid types with red lines in exactly one direction.

The red triangles also give a simple auxiliary graph: its vertices are red triangles, with edges for intersections. Its maximum degree is three and it has no triangles (three distinct pairwise intersection points would make a second triangle on a red edge). A four-cycle gives a square of red edges in the original graph and hence lies in a unique grid. Within the auxiliary graph its red core is K(a,c), where a,c are the numbers of red lines in each direction and both are at least two. Two four-cycles sharing an edge give the same grid, by uniqueness at the corresponding red/red point; two such cycles sharing a vertex must share an edge because the degree is at most three. Consequently these cores are vertex-disjoint. Each grid with both counts at least two therefore consumes a+c distinct red triangles from the total.

## Deficit commutator

On the b nonstandard points, let B denote the adjacency matrix of the union of triangles whose grid degrees are neither 2 nor 6, and d_i its (even) degrees. Let D be their maximum. Write Δ for the diagonal of B's degree sequence, and J for the all-ones matrix. The matrix F = Δ − 2I + 2J − B − B² is nonnegative, with zero diagonal, by the strongly regular common-neighbor caps. Its total sum is 2b(b−1) − sum_i(d_i²). The commutator satisfies
\[
  (BF-FB)_{ij}=(d_i-d_j)(2-B_{ij}).
\]
Choose i with degree D. Writing z_j for the row sum of F gives z_j ≥ (D−d_j)(2−B_ij): the second product FB is nonnegative and the first product BF is at most z_j. Hence the total sum of F is at least the sum of D−d_j, and at least twice that sum minus the sum of D−d_j over the D neighbors of i. For every integer t from 0 to D this last neighbor sum is at most Dt + sum_j max(0,D−d_j−t). These inequalities are linear in the point signature counts once b,D are fixed. The degree-square moment from the earlier proof is retained too.

The exact stored rational multipliers exclude S≤30 at 117, S≤55 at 118, and S≤80 at 119 (208, 272 and 336 cases respectively). As in the original bound, nonnegative combinations of the model inequalities yield nonnegative left coefficients and a negative right side. The verifier uses Python fractions and does not require SciPy; numerical optimization is used only by the optional generator. A zero value of b would mean every point is standard, giving 1089 grid incidences and not any of these totals. The resulting slack floors imply the table using n≥36g−2376+S, 3 dividing n, induced hexagons = 209286+n, and total prisms = (4158−n)/3, of which 6g lie in grids.

Run the exact replay with `bash replay.sh` (C++17, Node.js and Python 3).
