# Rota's basis conjecture: completion around a common reference basis

## Literature gate — 2026-12-12, 15:00 UTC

In rank n, given n pairwise disjoint bases of a finite matroid (or n bases of a vector space, keeping labeled parallel copies), can their elements be partitioned into n bases each meeting every given basis once? This is the exact matroid version of Rota's basis conjecture; general exact completion remains open in the primary literature checked. This run does not presume representability.

- [Bucić, Kwan, Pokrovskiy, Sudakov, “Halfway to Rota's Basis Conjecture”](https://people.math.ethz.ch/~sudakovb/rota-conjecture.pdf): historical formulation and transversal-base packing approach.
- [Montgomery and Sauermann, arXiv:2508.05601](https://arxiv.org/abs/2508.05601): asymptotically tight packing and covering, not exact decomposition in general.
- [Ercan, arXiv:2612.11136, December 7](https://arxiv.org/abs/2612.11136): a proposed exact proof in dimension p and characteristic p, plus common-flag online and independent-normal completion theorems under their stated hypotheses. This does not claim general exact completion.
- [Ercan, linear saturation, arXiv:2612.11180, December 7](https://arxiv.org/abs/2612.11180): saturation and conditional statements are distinct from arbitrary one-copy exact completion; the main all-rank claim uses multiplicity at least ceil(n/2).
- [Gerard J. Chang, Complete Diagonals of Latin Squares, Canadian Mathematical Bulletin 22 (1979)](https://www.cambridge.org/core/journals/canadian-mathematical-bulletin/article/complete-diagonals-of-latin-squares/D451C2989FFA7FF4DB2A87128A3C6B45): all prescribed diagonals extend except a symbol prescribed exactly n−1 times. This is a known scheduling ingredient, not new.
- [McGuinness, Rota's basis conjecture for matroids with density close to one](https://doi.org/10.1016/j.aam.2023.102593) provides n−k³ rainbow bases on a ground set of size n+k. No equivalence to the rowwise neighborhood condition is presumed.

## Bounded target

Test named parallel copies of a common reference basis with a few changed entries in each row. When scheduling departures by a Latin square, distinguish the exact schedule obstruction from an actual matroid-decomposition obstruction. Explore contraction, local exchanges, and sharp limits of any proposed stronger routing rule. No historical priority claim is assumed.

## Results

- **One replacement per row:** exact Rota completion for all matroids, all ranks. Schedule by Latin diagonals, except the single obstructing multiplicity pattern; one explicit rank-two swap repairs that pattern and can be necessary in the rigid scheduling model.
- **An arbitrary last row:** preplace the other n−1 one-edit rows when their mark-type count is k≥3 and n≥4k−4, via acyclic routing and matching. Two types work for every n≥4 by direct construction; three types work for every n≥4 after checking the remaining small profiles. The preplacement accepts any last basis in any rank-preserving matroid extension. Acyclic routing itself fails for distinct marks in rank 3; that is not a Rota counterexample.
- **Shared common basis part:** contraction and coloop padding give an exact transfer from a semigroup of available local ranks. In particular with residual rank 3 the common-core case is covered for n=3,4 and every n≥6 by ranks 3 and 4.

[Proof](proofs/completion.md) · [12 tested statements / five rounds / 38 untested](hypotheses.md) · [exact replay](verification/replay.js).

Replay: 9,470 reduced Latin squares through n=6 and a five-square rank-seven witness prefix; 24 successful small profiles tested on 384 binary last bases. The general construction was tested for 1,368 profiles in ranks 8–22 using 5,472 additional binary last bases. 2,204 rank-two determinant controls across four fields agree, including 289 degenerate initial colliding pairs for which the swap is valid. These are control counts, not new conjecture verification at any unrestricted rank. No priority claim.
