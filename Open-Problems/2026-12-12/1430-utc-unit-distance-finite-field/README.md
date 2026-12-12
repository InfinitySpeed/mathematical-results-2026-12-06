# Integer second moments for finite-field unit-distance graphs

## Result and scope

For U_p on F_p², with adjacency at squared distance 1, **76 ≤ alpha(U_19) ≤ 98**, improving Hughes's displayed upper bound 99 in [the December edition](https://mathdiscoveries.org/results/hadwiger-nelson-fractional). Thus the fractional chromatic lower bound improves from 361/99 to 361/98, since U_19 is vertex transitive. This is a finite-field auxiliary result, not a result about six- versus seven-colorability of the Euclidean plane. No priority claim beyond the cited comparison. The lower bound 76 is the known striped construction: take x+y in {0,3,8,11} in F_19. A second result proved below is that any independent set larger than 76 has **at most one affine line containing at least 17 of its points**.

The same method gives the following rigorous improvements over the unrounded spectral method followed by an integer floor using the **same certified spectral endpoints**. This internal comparator is not a claim about a literature record for every prime. Indeed p=23 shows strict improvement need not occur.

| p | Same-enclosure Hoffman ceiling | Integer second moment ceiling |
|---:|---:|---:|
| 19 | 99 | 98 |
| 23 | 131 | 131 |
| 31 | 240 | 239 |
| 47 | 466 | 465 |
| 59 | 693 | 692 |
| 71 | 829 | 827 |
| 79 | 1099 | 1098 |

## 1. Integer second moment

Let A be the adjacency matrix of a d-regular graph on N vertices, and let all its eigenvalues on the constant-orthogonal subspace lie in [a,b], with a<0. An independent set of size n has indicator x; let y=x−(n/N)1. Then
`||y||²=n−n²/N` and `yᵀAy=−dn²/N`. Since each eigenvalue t in [a,b] satisfies t²≤(a+b)t−ab, it follows that

`||Ax||² ≤ d²n²/N − (a+b)d n²/N − ab(n−n²/N).`

But Ax is zero on the independent set, and its remaining N−n entries are nonnegative integers of sum dn. If m=floor(dn/(N−n)) and r=dn−(N−n)m, the squared norm is at least (N−n−r)m²+r(m+1)², by equalizing pairs of entries differing by two or more. At p=19, take a=−761/100 and b=751/100. The Hoffman bound gives n≤99. For n=99, the integer lower second moment is 15,028, while its rational upper is 54,223,872,318 / 3,610,000, strictly smaller. This excludes 99.

## 2. Exact spectral endpoints

The Cayley eigenvalues are the Fourier transforms of the sphere D={(u,v):u²+v²=1}. For p≡3 mod 4 the norm is anisotropic, and multiplication by norm-one elements of F_p(i) permutes D and acts transitively on each nonzero norm shell. Therefore eigenvalues depend only on the norm of the character index. Scalar multiples of two directions, of square and nonsquare norm, cover both norm classes. For each representative w, project D along w and form the p×p circulant C_w whose cyclic kernel at j counts the unit vectors with dot product j against w. Its eigenvalues on the zero-sum subspace are exactly the p−1 associated values.

The exact checker verifies the lower and upper spectral inequalities by taking all integer leading principal minors, in the basis e_i−e_(p−1), of the scaled symmetric matrices C_w−aI and bI−C_w. Sylvester's criterion applies; the fraction-free Bareiss implementation checks positive pivots and exact intermediate divisibility. This certifies 1,288 pivots across seven primes. An independent BigInt interval route instead encloses π by Machin's formula and cosines by alternating series with outward rounding, checking all 360 and 960 nontrivial characters individually at p=19 and p=31. No floating approximations are needed for the reported bounds.

## 3. Two lines with at least seventeen points

If a line contains at least 17 points from an independent set, its direction cannot contain a unit vector, since that line would induce the 19-cycle with independence number 9. Two nonparallel such lines cannot occur: each of the 20 unit displacements gives one distinct ordered cross-line pair, while removing at most two points from each line can destroy at most eight cross-line edges, since a line meets a circle in at most two points. For a common direction with no unit vector, the normal has nonsquare norm; rotations and scaling of the normal identify it with x+y. A translation sets the first occupied fiber to zero.

Projecting D along x+y gives exactly two vectors per forbidden difference j∈{1,2,4,6,9,10,13,15,17,18}; the other differences are allowed. Each pair of forbidden-separated fibers is joined by at least one perfect matching via a unit displacement, so two lines with seventeen selected points must lie at an allowed separation k. When one selected fiber is missing only one point, it can be filled safely: each point in any forbidden adjacent fiber already has a neighbor among the retained points of the selected fiber, and allowed-separation fibers have no conflict. It therefore suffices to study zero or two omitted sites per selected fiber. A shift along the fiber normal's kernel fixes a two-hole pair in one damaged fiber to {0,g} with 1≤g≤9; enumerate all 171 pairs of holes on the other fiber when both are damaged.

After fixing the two large fibers, separate all remaining candidate points into the ordinary fibers allowed by both, and exceptional points. A fiber forbidden by either of the two large fibers can contain at most one surviving point, because that point requires both neighbors on the selected fiber to coincide with its two holes; a given 2-subset has trivial translation stabilizer in the cyclic group of order 19. The checker enumerates all independent subsets of the exceptions. The ordinary fibers induce a bipartite graph, verified by explicit two-coloring of the finite projected fiber graph for each k. Given an exceptional subset, delete its neighbors from the bipartite graph; maximum independent set size in the remainder is its vertex count minus its maximum-matching size, by König's theorem. The matching routine uses exact augmenting paths. Maximum total over 12,464 normalized two-line configurations and 27,958 compatible exceptional subsets is 76. This proves the claimed line obstruction, not global optimality of the stripe.

## Five adaptive iterations

1. Verify the 76 stripe, anisotropic degree, and two-class spectral reduction (3 scoped statements).
2. Derive the integer second moment and check whether it strictly tightens the spectral ceiling at p=19, at p=31, and in the remaining tested prime panel (4 scoped statements).
3. Prove the nonparallel large-line obstruction, the one-hole fill / exception rules, and the complete two-line matching optimization (3 scoped statements).
4. Try to beat the 76 construction by local one-for-two improvements and random perturbations. No 77-point construction obtained in the bounded pass; this is not an exclusion (1 investigated question).
5. Probe whether an integer line-population Fourier minimum by itself excludes size 98. A numerical relaxation did not exclude it and is not used as evidence in the theorem (1 investigated question).

Total: 12 scoped hypotheses/statements investigated, 38 of the requested 50 not tested. Character and finite configuration counts are not inflated into hypothesis counts. Replay with Node.js:

    node spectral.js
    node trig-check.js
    node two-lines.js
