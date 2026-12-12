# A Conway 99-graph has at most 118 rook grids

12 December 2026 · InfinitySpeed · Unrefereed computer-assisted proof

**Theorem.** A strongly regular graph with parameters (99,14,1,2), if it exists, has at most **118 induced 3-by-3 rook grids**. The earlier global bound of [119 grids](../BOUND-119.md) reduced the problem to a single endpoint. Here we exclude 119 using an analytic refinement and exact linear certificates. This does not show that 118 is attainable or decide the existence problem.

## The new structural step: at most one all-red grid

A red triangle is one contained in six grids, and hence is a universal axis at each of its vertices. A fully saturated (all-red) grid has six red lines. The two-red-axis bound and the grid-crossing argument in [K4-AXES.md](../K4-AXES.md) and [SATURATED-TRANSPORT.md](../SATURATED-TRANSPORT.md) have two consequences: all-red grids are pairwise disjoint, and each point of an all-red grid is standard. A standard point has two red axes of incidence degree six and five other axes of degree two.

Suppose two all-red grids A and B existed. They are disjoint, and the edges joining them form a perfect matching by mutual domination. Choose one matched edge xy, with x in A and y in B, and let T be its unique triangle. At each of x and y, T is an axis of incidence degree exactly two: it is not one of that point's two lines in its all-red grid. But at x the two red axes each form a grid with T, and the same is true at y. These give four distinct grids: a grid counted on both sides would contain a red line of A and a red line of B, and hence transport one to the other, forbidden by the [zero-transport lemma](../frontier-110/ZERO-TRANSPORT.md). This contradicts the incidence degree of T. Thus there is at most one all-red grid.

Alternatively, the weaker [at-most-three transport lemma](../BOUND-119.md) already suffices. Since T belongs to only two grids, both grids formed at x must also be the two formed at y. This transports the two intersecting red axes at x along the block matching. Transporting one line in each parallel family transports all six, contradicting the weaker lemma. Thus the new result can also be replayed without the zero-transport argument.

## Geometry of standard and nonstandard points

We retain the [typed incidence model and exact moment inequalities](../frontier-110/README.md) with variables for each local point signature and each grid's two degree multisets. Let b be the number of nonstandard points. For each triangle of incidence degree d, also track how many of its three points, k, are nonstandard. These triangle counts agree with the total number of d-axes and the number of d-axes at nonstandard points. A degree other than two or six forces k=3.

For each grid type one can mark some positions as forced standard or forced nonstandard. A standard point can only have a grid edge of type (6,6) or (2,6) at that position. If the grid has a red line off the position in each direction, a disjoint grid at the position is forbidden by the crossing argument. In this case a (6,6) position must be standard (otherwise a disjoint grid exists on two nonred axes); a (2,6) position cannot be standard (its other red axis gives a disjoint grid).

Use these marks to count forced nonadjacent pairs of each category: nonstandard/nonstandard, standard/standard and mixed. A given nonadjacent pair belongs to at most one grid, so each category is bounded by the total pairs in the category minus its actual adjacent pairs. The latter counts follow from k, because each edge lies in exactly one triangle: a triangle contributes k choose 2, (3−k) choose 2, and k(3−k), respectively. Two other families of inequalities strengthen this:
- For a line of degree d, a marked adjacent pair on that line can be counted in at most d grids.
- The six off-line positions of the grids through a fixed line are mutually disjoint. Thus a line with k nonstandard points has at most b−k marked nonstandard off-line positions in all grids through it.

Finally the actual number E of edges induced by the nonstandard points obeys the spectral inequalities
$$
-4b+\frac{2b^2}{11}\ \le\ 2E\ \le\ 3b+\frac{b^2}{9}.
$$
Indeed, the adjacency matrix has eigenvalue 14 on the constants and all its other eigenvalues in {-4,3}; apply this to the indicator of the nonstandard points after subtracting its constant projection. The integer floors on E and −E are included in the model.

## Exact certificate and scope

At 119 grids the usual crossing inequalities give total slack S≤108, so 2b≤1089−9·119+108 gives b≤63. The all-standard case is impossible (its incidence sum would be 1089); the maximum rare-subgraph degree D is even and is at most min(14,b−1). The certificate gives a nonnegative rational combination of the model inequalities at each (b,D): all resulting coefficients on the nonnegative count variables are nonnegative, but the right-hand side is strictly negative. These are **448 exact contradictions** and they rule out the endpoint without an integer relaxation assumption. With the earlier global bound of 119 this proves the theorem.

The package also checks that at exactly 118 grids the slack is at least 84. In the notation of [Davis](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md), this forces the count of triangle pairs with two cross edges to be at least 1956. The [counting identities of Reimbayev](https://arxiv.org/abs/2409.10620) give at least **211,242 induced hexagons** and at most **26 triangular prisms outside grids** under this endpoint assumption. No increase to the unconditional hexagon bound is claimed.

Run **bash replay.sh**. The Python verification does not require SciPy; the optional generator uses numerical linear optimization only to find candidates. A separate JavaScript checker reconstructs the coefficient matrix independently and clears denominators using only exact integers.
