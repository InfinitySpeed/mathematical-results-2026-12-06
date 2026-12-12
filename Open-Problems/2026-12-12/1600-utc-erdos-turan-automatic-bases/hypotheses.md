# Hypothesis ledger — automatic and context-free additive representations

Sixteen structural or explicitly scoped mathematical questions were investigated in five rounds. The other 34 target slots below were not tested. Input tables, individual endpoints, operand choices and replay tuples are controls, not additional hypotheses.

| ID | Round | Test | Decision |
|---:|---:|---|---|
| 01 | 1 | Is a productive branching component enough to create two equal-length distinguishable loops, with length ≤2s−1? | Proved by canonical shortest return paths and opposite orders. |
| 02 | 1 | Is that state-dependent loop length already improvable in the worst case? | Refuted for s≥3 by the exact adjacent-cycle family. This is a certificate-length obstruction, not an optimal additive exponent. |
| 03 | 1 | Do swapped blocks remain additive despite arbitrary carries, and can this control every r≥2? | Proved: balanced binomial choices per position all give one integer sum. |
| 04 | 2 | For polynomial-growth regular languages, can one drop a factor of log by insisting one summand be large? | Proved, upper exponent d(r−1)−1 for a language whose longest useful chain meets d cycles. |
| 05 | 2 | Can sparse numeral languages be asymptotic bases at a larger finite order? | No by the direct tuple count, consistent with the known automatic-basis classification. |
| 06 | 2 | Does growth also force multiplicity for mixed A+B? | Refuted by the exact even/odd digit split. |
| 07 | 3 | Can the two-sum logarithmic exponent be saturated at every integer power, with an exact finite maximum? | Proved for bounded digit changes. The injection at the leading position confirms the maximum at 2^k−1. |
| 08 | 3 | At the power N^(1/h), does arithmetic of the numeral base force a period divisor on all dominant components? | Proved by field norms and Perron–Frobenius. |
| 09 | 3 | Is the period law attained by actual optimally thin bases of every order? | Proved by base-root digit lanes and phase shifts. |
| 10 | 4 | Can padded MSF membership and carries compute exact ordered, not merely Boolean, representations? | Proved; product replay agrees with direct integer convolution. |
| 11 | 4 | Can the boundedness problem be handed to the existing finite-ambiguity decision machinery? | Yes by separator coding of parallel edges; this is a transfer of an existing algorithm. |
| 12 | 4 | Does unbounded CFL growth supply equal-side-length alternatives even when no regular looping sublanguage is assumed? | Yes via Ginsburg–Spanier noncommuting projected contexts and opposite composition. |
| 13 | 5 | Does nesting those alternatives preserve multiplicities, despite reversal of the right-hand block order? | Proved by mirrored balanced positions; yields the finite-order-basis theorem for all context-free languages. |
| 14 | 5 | Can the CFL witness length be bounded effectively in normalized grammar size? | Proved via marked projections, word commutation and two DFA-product grammars; doubly exponential upper bound, not sharp. |
| 15 | 5 | Does the context-free-only case give actual examples with a sharp power exponent? | Binary palindromes form a prior nonregular four-basis; their two-sum maximum is Θ(sqrt(N)) by exact interior complementation. |
| 16 | 5 | Can maximal power growth be strengthened to pointwise growth in every sufficiently large sum for such a higher-order basis? | False: odd sums of binary palindromes have at most one unordered representation. |

## Adaptation by round

1. Turn the branching part of the known automata growth dichotomy into digit-swap integer identities. Short return paths and the two-cycle example give a size-sensitive certificate.
2. On the nonbranching side, large-summand counting requires an exact-length rather than cumulative digit count. The mixed-digit split demonstrates why the same-set restriction matters.
3. At logarithmic scales, the all-ones output suggests the right exact answer; prepend a repeated leading 1 to inject shorter large summands. At power-thin scales, normal-field norms extract a period divisor and the digit-lane model attains it.
4. Carries permit exact decision in the automatic case. A separate literature pass on CFL growth locates the noncommuting-context mechanism, not reducible to assuming a useful regular sublanguage.
5. Opposite context composition and mirrored digit positions complete the CFL extension. Marked grammars bound the witness size; binary palindromes check nonregular range and separate maximal from pointwise growth.

## Untested slots

17–24: optimal DFA-state exponent in the multiplicity problem itself; sharp CFL witness length; faster CFG algorithms; palindromic exact maxima for every N; output automaton ambiguity class of every bounded CFL position language; exact r-fold maxima for bounded digit changes; growth degree bounds for fixed base and k-automatic description size; non-integer positional bases.

25–33: arithmetic progression constraints on families of maximizing sums; effective constants in the largest-count power bound; existence of slow-power automatic **two**-bases; simultaneous constraints in multiplicatively independent bases; additive basis property for indexed languages; explicit signed-digit analogues; ambiguity automata compression; finite-union decomposition of grammar mechanisms; pointwise multiplicity for context-free order-two bases.

34–42: logarithmic asymptotics beyond big-Theta; equality in r-fold bounds; normalized distribution of multiplicities; mean square versus maximum; thin CFL bases with Perron-type periods; unambiguous grammar special cases; bounded-copy language classes; canonical witness minimization; robustness under deletion of subsets.

43–50: b-regular integer sequences with undecidable rank conditions; products of numeration systems; noncommutative additive analogues; Waring analogues; stronger mixed-set separation assumptions; nonfinite-order thin sets; arbitrary restricted-language intermediate rates; the full unrestricted Erdős–Turán conjecture.

[Proof](proofs/digit-blocks-and-periods.md) · [independent exact replay](verification/automatic-replay.js).
