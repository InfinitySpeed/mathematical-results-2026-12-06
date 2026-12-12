# Hypothesis ledger: Rota completion around a common basis

The run tested 12 distinct mathematical or finite classification statements in five adaptive rounds. The other 38 target slots contain explicitly untested questions. Latin squares, matched cells, rank checks, sample seeds and determinant controls are not separate hypotheses.

| ID | Round | Test / dependency | Verdict |
|---:|---|---|---|
| 01 | 1 | Separate all single-edit marks using a rigid Latin square, before using any matroid property. | False for an (n−1,1) profile; all other diagonal profiles complete by Chang. |
| 02 | 1 | Could rigid scheduling nevertheless succeed for every matroid in the exceptional profile? | False: make both altered types parallel to e_i+e_j. |
| 03 | 2 | After 01–02, repair the exceptional collision by just one swap within the exceptional row. | Proved by a rank-two contraction and parallelism. |
| 04 | 2 | All n rows at distance one from a common basis admit a complete arrangement in any matroid. | Proved by 01/03. |
| 05 | 3 | Can a placement work for any final rank-preserving extension basis when the mark arrows are acyclic? | Proved by flat intersection rank and Hall. |
| 06 | 3 | Acyclic placement for two mark types in rank 3. | Refuted constructively and on the complete reduced-square catalogue. |
| 07 | 3 | Produce an acyclic placement for every one- or two-type profile in ranks n≥4. | Proved by coupled symbol permutations. |
| 08 | 4 | Complete any prescribed rooted routing tree when every residual order ≥2(k−1). | Proved by a sequence of balanced dense matching problems. |
| 09 | 4 | Remove the requirement on the largest multiplicity and cover n≥4k−4. | Proved: its first residual instance forbids just a partial matching, then use 08. |
| 10 | 4 | Complete the three-type family in ranks 4 through 7 (the only ranks not reached by 09). | Certified positive witnesses in every multiplicity pattern. Independent rank-based completions agree. |
| 11 | 5 | If rows share a common rank-(n−r) basis part, lift any admissible set of local rank sizes whose sum is n. | Proved by coloop padding and regular bipartite factorization; rank-three core yields n=3,4 and all n≥6. |
| 12 | 5 | Eliminate rank-two local row loops by pairing changes independently of Latin scheduling. | Proved by parallel-class half-pairing and one cross-pair swap per same-row pair; known common-flag regime. |

## Iteration decisions
1. The literature diagonal obstruction located the only failing pivot multiplicity, but shifting elements in the matroid had not yet been used.
2. Contracting away untouched coordinates isolated exactly the rank-two swap; this finished the all-one-edit case and suggested an online final row.
3. Flat intersections reduced online final completion to a directed routing condition; rank three showed an unavoidable limitation of that sufficient condition. Two-type schedules were designed to leave the only potential directed cycle broken at a designated sink.
4. Dense matching generalized the scheduling beyond two types; the first large multiplicity has fewer forbidden neighbors, yielding a better threshold. Small normalized Latin-square searches removed the finite threshold for three types.
5. Contraction of a shared core and coloop padding found a separate multi-edit sufficient condition. Rank five with residual rank three is isolated rather than filled by extrapolation.

## Untested slots
13–20: general four-type profiles below the threshold (the complete finite n≤6 result need not extend), optimal n/k constant, partially specified route sinks, number of allowable sinks, fixed Latin squares beyond cyclic examples, every tree shape when dense matching fails, rank-preserving extensions with unavailable final elements, approximate completion from one directed cycle.

21–30: common residual rank three at n=5; arbitrary rectangular rank-three bases; general residual rank four with n not divisible by four; sparse support smaller than semigroup; further direct-sum models; shared modular flats instead of copies; two arbitrary rows; two edits per row with different supports; simultaneous online and two-edit layout; bounds on number of repairs for two edits.

31–40: early online row commitments; recourse complexity beyond one swap; efficient Chang-diagonal algorithms under constrained labels; arbitrary basis-choice intersections with cyclic routes; flat-rank reconstruction from a routing graph; extension-dependent sharpness; matroid union variants; cographic specialization; rank-six nonrepresentable obstruction to a stronger routing method; adversarial last row restrictions.

41–50: multiple local core sizes simultaneously; characterization of semigroup necessity; irregular rainbow matchings; signed permutation parity of routes; full spectrum of acyclic profiles for n≥7; random partial arcs; maximal packing with one missing augment; multistage common pivots; robustness to parallel copies with deleted labels; arbitrary Rota completion.

See [proof](proofs/completion.md) and [standalone replay](verification/replay.js). The run makes no new unrestricted Rota claim.
