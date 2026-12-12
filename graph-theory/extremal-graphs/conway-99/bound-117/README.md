# A uniform mixed-grid obstruction for Conway 99: at most 117 rook grids

12 December 2026 · InfinitySpeed · Unrefereed computer-assisted proof

**Theorem.** A strongly regular graph with parameters (99,14,1,2), if it exists, has at most **117 induced 3-by-3 rook grids**. The proof uses a geometric rule for any grid count, and a parametric certificate for every total at or above 118. It improves our [earlier upper bound of 118](../bound-118/README.md), but does not show that 117 is attainable or decide the existence problem.

## A general rule for mixed grids

A *red line* is a triangle in six grids. A grid is called mixed if it has red lines in both directions. Its type is the unordered pair of numbers of red lines in those directions. A *core* is a mixed grid with at least two red lines in each direction, so of type 22, 23 or 33.

We use the [grid-intersection and saturation facts of Davis](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md), the [two-red-axis bound](../K4-AXES.md) and the [crossing restrictions](../RED-FILTER.md). In particular, a grid without a disjoint grid at its red/red axis pair is at a standard point. By the crossing argument, a position with an off-position red line in both directions forbids any disjoint grid at the position. Thus a core has 4, 6 or 9 forced standard red/red positions. At a red/nonred position with off-position red lines in both directions, there is exactly one red axis; at a nonred/nonred position with both off-position red lines, there are none.

### 1. Exclusive red lines and disjointness

In a mixed grid with at least two parallel red lines, any one of those lines can occur in no other mixed grid. At each point on it, either the perpendicular line is red, exhausting that point's two red axes, or the perpendicular line is nonred and the crossing restriction gives exactly one red axis. All intersecting red axes are therefore already accounted for by the given grid. A second mixed grid containing the line would use one of the same red axis pairs and coincide with it. A marked one-red position on such a line is similarly exclusive among mixed grids.

Consequently any two distinct cores have no red line in common. If they shared a red position, they would share a red line: at a red/red position both red axes occur in that core, and at a red/nonred position the unique red axis occurs in it. The only possible common point is a zero-red position in both cores, which needs type 22 on both sides. Since this position is unique in a type-22 grid, the grids would meet exactly there. The far square of either grid consists of four red edges, but two grids meeting only at a point force at least two crossing squares outside grids, using edges of both far squares. Contradiction. Thus cores are pairwise disjoint.

A type-13 grid has all red lines exclusive: this follows from the first argument for the three parallel lines, and the sole transverse red line has all three of its possible red intersections inside that grid. Each of its positions either uses both available red axes or uses the only red axis present. A point of another mixed grid either lies on a red line of that grid, or is a zero-red position by the crossing restriction. Hence a type-13 grid is disjoint from every other mixed grid. The same disjointness holds for a type-33 grid.

### 2. At most three transported prisms across a disjoint grid pair

A disjoint grid pair is joined by a perfect matching. If a red line has an adjacent pair in its image, their matched square uses a red edge and lies in a grid, so its opposite triangle tips are adjacent and the third point maps to the third point. Thus the image of a red line is a line or an independent triple. A transported line gives a triangular prism; if either line is red, the prism extends to a grid by applying this square argument to a side square.

We show at most three such extending lines are possible. There are six source lines. If two parallel lines are transported, their complement is the third parallel line. Thus the only possible totals of transported lines at or above four are four and six. With six the matching is a rook isomorphism. With four it transports one full parallel class and one line in the other class. After relabeling, the matching preserves all locations except for a swap in one row between the two nonpreserved columns. Indeed, normalize the row permutation and the preserved column. The remaining column labels may be swapped independently in the rows; a global swap and row relabeling leave exactly one exceptional row.

In the isomorphism case, take any crossing of two extending lines, at index z. In the four-transport case with all four extending, take z at the intersection of the exceptional row and preserved column. Denote by t_z the triangle tip of the matching edge at z. The nine matching-edge tips are distinct and outside the two grids by domination. At the chosen z the two completed lines force t_z adjacent to the tips at all four rook-neighbor indices of z. An exterior neighbor v of t_z outside both grids and the tip set has labels (x,y), its unique neighbors in the two grids. Neither label can be z (the corresponding edge at t_z already has its triangle). Neither can be a rook neighbor of z in its grid (that pair with t_z already has two common neighbors, the corresponding tip and the point at z). The possible labels therefore lie in the same remaining 2-by-2 array in the two grids, where the matching coordinates agree. They cannot coincide, which is already reserved for the corresponding tip. They cannot be adjacent in the array, because the two original grids would already supply both common neighbors of that cross pair. There are only four ordered pairs of opposite array positions; at most one exterior neighbor v of t_z can use each pair, since two would share both labels and t_z. Thus t_z needs at least eight neighbors among the eight other tips and is universal on them. A third completed line contains a point w far from z and a point u adjacent to z, with both on that line. In the four-transport case choose an intact row for that line. The edge t_z t_u then has two different common neighbors: the third tip on its completed line through z and t_w. This is impossible. In the isomorphism case this argument also excludes three extending lines that include a crossing.

### 3. The finite compatibility rule

For any two disjoint mixed grids, enumerate the 9! intergrid bijections. Require the red line transport rule, at most three expanding transported prisms, and no three expanding lines with a crossing when the matching is a rook isomorphism. Finally, if x is a standard red/red position in the first grid matched to y in the second, the matching-edge triangle is in exactly two grids. At x these are obtained by using its two red lines. Hence every red line through y in the second grid must transport to one of the red lines through x. Impose the symmetric requirement for standard red/red positions of the other grid.

The exhaustive ordinary-integer replay `transport_templates.js` reports the maximum possible numbers of standard red/red positions for all six-by-six template pairs. In particular:
- No two cores can coexist: they are disjoint, and the table rules out their forced standard counts.
- No type-13 and core can coexist, and no type-33 grid can coexist with any other mixed grid.
- A type-13 grid with all three of its red/red positions standard cannot coexist with any other mixed grid.

These restrictions hold regardless of the total grid count. Therefore one of three branches applies: at most one mixed grid; multiple mixed grids with no core and at most two standard red/red positions in each type-13 grid; or one core of type 22 or 23 and no type-13 grid. The proof uses those branches as necessary conditions, not as graph constructions.

A core gives a further count. At each of its standard positions there are ten exterior neighbors. Each falls on a degree-two triangle through that standard point, because it is not on either red line of the grid. These exterior sets are disjoint by perfect domination. A core with a·c standard positions therefore forces at least 11a·c points incident to degree-two triangles, including the standard positions themselves.

## A uniform parity rule for the grid-incidence deficit

Write g for the total, e(v) for the number of grids through a point, and δ(v)=11−e(v). Each grid indicator u satisfies Au=3u+1 by perfect domination. Summing gives
$$
A\delta=3\delta+(121-g)\mathbf1,\qquad \sum_v\delta(v)=9(121-g).
$$
For even g, let O be the set where δ is odd, of size t. Every exterior point has an odd number of neighbors in O, and every interior point an even number. Since t is odd and all exterior points are covered, t≥7. In fact t cannot equal seven. With h equal to twice the number of edges inside O, the exterior degree sum into O is 98−h. Each of the 92 exterior degrees d is odd and at most seven, so d²≤1+8(d−1); each interior degree satisfies d²≤6d. The squared degree sum is therefore at most 140−2h. But the adjacency identity A²=12I−A+2J gives the exact squared sum 182−h. Contradiction. Thus t≥9, a cut used without prescribing g separately within the even branch.

## The interval certificate

The [point and grid count model](../bound-118/README.md) is augmented by the structural and parity inequalities above. At a fixed parity, write g=g₀+2x with x≥0: use g₀=118 for even totals and g₀=119 for odd totals. The row coefficients are constant; the right hand sides are affine in x. The constraints on total slack S≤6534−54g and the number of nonstandard points 2b≤1089−9g+S let us bound b by its value at g₀ throughout the half-line. The maximum rare-subgraph degree is even and at most min(14,b−1). The all-standard case forces g=121, which is impossible by [Davis's original argument](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md).

Each nonnegative rational combination in the certificate has all left-hand coefficients nonnegative, a strictly negative constant on the right, and a nonpositive coefficient of x on the right. It therefore excludes the **entire half-line**, not only the endpoint used to generate the dual combination. On the even half-line the mixed-grid proof gives 696 cases in each of three branches. On the odd half-line the 448 existing certificates from the [118 bound](../bound-118/README.md) already have the required slope sign. The result is a single parity-split proof excluding every possible total at or above 118 without a proof per grid count.

Run `bash replay.sh` (C++17, Node.js, Python 3; no numerical optimizer needed for verification).
