# A swap formula and a strict width-four failure of common rank alignment

This note extends the finite-strip questions in [batch 81](81-percolation-site-bond-alignment.md). It concerns nearest-neighbour independent site percolation with arbitrary inhomogeneous site probabilities in a finite strip. It makes no claim about the infinite-plane threshold; the current source for the latter is [Seung's v3 repository](https://github.com/dsnsgithub/percolation-lean), reporting [0.5642, 0.6198]. [Szabó and Valesin](https://doi.org/10.1007/s10959-019-00896-y) treat a different inhomogeneous ladder bond model.

## Exact swap criterion at an arbitrary final column

Expose every column before the final one. Let S be the set of rows in the penultimate column reachable from the left in the exposed graph; a path must enter the final column for the first time from one of those rows. This works also for undirected paths. With independent final probabilities b_k, the conditional failure probability is the product over k in S of (1−b_k).

Write P(b) for the crossing probability. If b' swaps rows i,j, direct subtraction gives

    P(b) - P(b') = (b_i - b_j) E[
      (1_{i in S,j not in S} - 1_{j in S,i not in S})
      prod_{k in S other than i,j}(1-b_k)
    ].

A comparison of the marginal reach probabilities is therefore not sufficient, because the other reachable rows downweight the exclusive events. There is also an exact criterion for a comparison to hold **uniformly** over the other final probabilities. Putting the greater probability at i is always weakly preferable to putting it at j iff for every subset H of the other rows,

    P(i in S, j not in S, S minus {i,j} subset H)
      >= P(j in S, i not in S, S minus {i,j} subset H).

Necessity follows by choosing b_k=0 on H and b_k=1 outside it. Sufficiency follows because the coefficient of b_i−b_j is multiaffine in the other b_k and hence is the convex interpolation of its vertex values on their cube. The same weak criterion holds if only interior probabilities are allowed, by continuity.

## A fully enumerated 4-row, 3-column example

Take the three probability multisets, in tenths, (5,6,8,9), (5,9,9,9), and (1,5,6,9). An aligned ordering uses one common permutation of the three sorted columns, allowing repeated values. The maximum over aligned layouts is 0.935302894, attained at the displayed sorted layout. Allowing independent orders increases the exact maximum to 0.935436679, attained by swapping rows 2 and 3 of only the final column. Thus common rank alignment is not a universal maximizing rule even on a 4-by-3 strip. In the aligned layout, row 2 is *less* likely than row 3 to be reachable (the marginal difference is −0.02358), yet assigning the larger final probability to row 2 strictly increases crossing. The weighted comparison reverses.

For exact enumeration on three columns, the penultimate reachable set is the union of open vertical runs of the middle column which meet an open site in the left column. Indeed, any path to the right can be cut at its last departure from the left before first entering the right. Once left and middle masks are fixed this description gives the same set of usable rows. The [replay](82a-percolation-final-column-replay.js) checks every one of the 2,304 distinct independent layouts by integer reachable-set arithmetic. It also checks the two maximizing witnesses by independent full undirected flood fill and compares the two methods on 42 further inhomogeneous controls. Those are coverage checks, not separate hypotheses.

Three scoped assertions: exact pair-swap comparison, its robust criterion, and a strict counterexample to common rank alignment/marginal sorting. No threshold improvement, unrestricted strip optimality, or priority claim.
