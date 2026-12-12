# Four-dimensional Borsuk: restricted critical diameter graphs

## Primary literature gate — 2026-12-12, 15:30 UTC

Let b(4) be the least number of sets of smaller diameter needed to partition every bounded positive-diameter subset of Euclidean four-space. The regular four-simplex gives b(4)≥5. The question b(4)=5 versus 6 remains open in the sources checked.

- [Logan R. Chalmers, arXiv:2611.17375](https://arxiv.org/abs/2611.17375), November 10: six parts suffice everywhere, with [Lean artifact](https://doi.org/10.5281/zenodo.23966881). The larger-circumradius subcase already has five covers; compare applicable radii before asserting any numerical frontier.
- [Alexander Tolmachev, arXiv:2611.16775](https://arxiv.org/abs/2611.16775), November: independent six-part upper bound via contact points and spherical partitions. Earlier May and October 2026 comparators 8 and 7 are superseded.
- For a **finite** set, partition into smaller diameters is equivalent to proper coloring of its diameter graph. This is not a license to infer a strict diameter gap for arbitrary bounded infinite sets from a purely graph-coloring argument.
- [Gallai's critical-graph decomposition theorem as stated by Kostochka, Theorem 3.30](https://kostochk.web.illinois.edu/math581/581Lec22-F23.pdf) and [this primary research treatment](https://archive.intlpress.com/site/pub/files/_fulltext/journals/joc/2016/0007/0002/JOC-2016-0007-0002-a011.pdf): a k-critical graph of order at most 2k−2 has disconnected complement and is a join of smaller critical graphs.
- The [vertex Folkman literature](https://cs.rit.edu/~spr/PUBL/paper63.pdf) credits Nenov with F_v(2,2,2,2;4)=11, i.e. a 5-chromatic K4-free graph has at least 11 vertices. This is a graph input, not a geometric result.

## Test target

Analyze which 6-critical diameter-graph joins can appear in four dimensions. Links of a diameter edge lie on a particular sphere in an affine hyperplane; a universal vertex puts the rest on a unit sphere. Test whether a small simplex anchor in such a link forces a sharper exact coloring using distances or Gram constraints. These are restricted finite-geometry questions, not a proposed proof of the general b(4)=5 statement. Earlier rotation subjects were screened; this is independent of the finite-field unit-distance problem. No priority claim is assumed.

## Verified findings

- **Four-anchor partition.** On S³, four mutual-product-t anchors force an explicit four-part partition with chord-diameter ratio at most sqrt(399/400) whenever t>−1/4. It also covers the entire solid cap cut out of the unit ball by the four corresponding halfspaces for t≥0. The regular four-simplex forbids including the spherical endpoint t=−1/4. An exact example in dimension 19 shows that the same maximum-coordinate rule cannot be transferred blindly to all dimensions.
- **Critical joins.** The only possible disconnected-complement form of a hypothetical 6-critical four-dimensional diameter graph is a universal vertex joined to a K4-free 5-critical graph on at least 11 vertices. Gallai's theorem then excludes all diameter sets of order ≤10. An 11-point counterexample would require connected complement and maximum degree ≤8. No general Borsuk bound is improved.
- **Replay.** Across ten rational t values the exact script checks 31,196 rational Gram points, 3,946,144 same-label spherical comparisons, 68,250 solid norm/distance controls, direct Gram inversion checks and the explicit dimension-19 counterexample. These are control cases, not independent hypotheses.

[Proof](proofs/anchors-and-joins.md) · [13 tests in five rounds, 37 not tested](hypotheses.md) · [exact integer replay](verification/gram-replay.js). The spherical S² sector lemma is geometric auxiliary work with no historical priority claim. Results are not a determination of b(4), and no priority claim is made for the restricted four-anchor or finite-order statements either.
