# Exact cyclic multiplicity catalogue at 43 vertices

All 2,097,152 labelled distance assignments on Z/43 were evaluated. Defects below are translation orbits, so multiply by 43 for the number of 5-cliques.

| Defect orbits | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Labelled assignments | 0 | 42 | 0 | 0 | 126 | 0 | 42 |
| Affine/complement orbits | 0 | 1 | 0 | 0 | 3 | 0 | 1 |

The unique first-level class is Exoo's. At the second level, the three types have monochromatic counts split as 3+1, 0+4, and 4+0 in their chosen representatives; the two one-colour types are genuinely distinct under the stated equivalence. The third level has split 4+2. The exact minimum by number k=0,...,10 of distance classes in the smaller colour is 22386, 13209, 7192, 3510, 1464, 481, 114, 42, 14, 9, 1. The nearest nonbalanced category (18 against 24 degree) needs at least 387 monochromatic 5-cliques.

**Method.** A translation orbit contains one five-set with sum zero modulo 43 (translation adds five times its shift) and five rooted sets containing 0. The independent enumeration of the two collections agrees on every distance-mask coefficient after dividing the rooted counts by five. There are 22386 translation orbits on five-sets; 10437 distinct masks occur. Subset zeta transform counts all contained distance masks, and the two-colour count is the sum for an assignment and its complement. Exhaustive affine/complement canonicalization was applied to the first three levels; all five representatives were independently checked by enumerating the actual labelled five-sets and comparing all ten edge colours. The computation does not assume degree regularity outside circulants.

**Multiplier obstruction.** The group acting faithfully on unsigned lengths is cyclic of order 21. For a multiplier of order 3 or 7, choose its representative of that same odd order on the vertices. A centred 5-set cannot be invariant: away from 0, the vertex orbits have sizes 3 or 7, and five is neither 0 nor 1 modulo either. The monochromatic centred-set count is therefore divisible by the multiplier order. The exact scanned minima are 27 for order 3 (128 invariant assignments, 14 attain the minimum) and 322 for order 7 (eight assignments, six attain the minimum).

Four adaptive stages: coefficient and degree audit; orbit classification prompted by the gap at two and three; symmetry test prompted by the free multiplier orbits near the minimum; literal verification of the representatives. The [ledger](hypotheses.md) counts 11 scoped tests, not 50 or millions. Replay: `node replay.js`. [Exact results](results.json) include representative length sets. This does not exclude any noncirculant colouring or change 43<=R(5,5)<=46. The exclusion of zero-defect circulants and the value of the cyclic minimum itself are known.
