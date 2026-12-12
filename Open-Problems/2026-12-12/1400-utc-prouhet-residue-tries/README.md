# A residue-trie test for the ideal Prouhet–Tarry–Escott constant

An ideal solution of size n consists of distinct multisets A and B of n integers with equal power sums through degree n−1. By Newton's identities their monic root polynomials f and g differ by a nonzero constant C. In particular A and B have no common root. This note proves necessary divisibility conditions for every such solution, with no symmetry assumption. It gives neither an ideal solution at a new size nor a proof that a size is impossible.

## Comparison

Compare the general integer column of [Coppersmith–Mossinghoff–Scheinerman–VanderKam, Math. Comp. 93 (2024), Table 1](https://arxiv.org/pdf/2304.11254). Exponents are lower bounds on v_p(C), not claims of equality for actual solutions.

| Prime | Sizes n | Required exponent in that table | Required exponent here |
|---|---|---|---|
| 2 | 13, 14 | 10 | 12 |
| 2 | 15 | 11 | 14 |
| 2 | 16 | 11 | 12 |
| 2 | 17, 18 | 15 | 16 |
| 3 | 10, 11, 12 | 4 | 6 |
| 3 | 13, 14, 15 | 5 | 6 |
| 3 | 17 | 6 | 8 |
| 3 | 19, 20 | 8 | 9 |
| 5 | 19 | 4 | 5 |

This is 16 strict exponent improvements relative to the named comparator, not a claim that no intervening manuscript contains any of them. At p=2, n=16 we use the prior bound to exclude low valuations the relaxation would otherwise allow. The November preprints [2-adic sizes 13/15](https://hexagonmath.org/2611.00571v1) and [other 2-adic bounds](https://hexagonmath.org/pdf/2611.00058v1) assume symmetry; they can be stronger under that extra assumption. Our general integer statements are not improvements on those stronger same-size symmetric statements as symmetric statements.

## 1. Balanced residue classes

Let v=v_p(C). Evaluating f−g=C at every root in either multiset shows that the valuation-weighted row and column sums of the cross-difference matrix are all v: for each a∈A, the sum over b∈B of v_p(a−b) is v, and conversely. This is the general product identity behind the symmetric row law in the above literature.

In a shared residue class, count remaining equal low base-p digits after the common prefix. Inductively each such class has the same positive multiplicity m on both sides and has the same remaining score s for every row and column, initially (m,s)=(n,v). Splitting by the next digit, let a_d and b_d be its two side counts. If s>0, no digit occupied on one side can be empty on the other: every cross-valuation inside the parent for a root with no equal next digit would be zero. In a shared digit class, each remaining row sum becomes s−b_d, and each remaining column sum becomes s−a_d. Summing that submatrix two ways gives
`a_d(s−b_d)=b_d(s−a_d)`.
Thus a_d=b_d=m_d, and the child has remaining score s−m_d. All children have nonnegative remaining score. If s=0, opposite-side digits are necessarily disjoint, since one further shared digit would contribute at least one. This proves balanced branching until disjoint terminal digit supports.

## 2. Terminal coefficients and the unit recursion

For a shared prefix of length k with representative r, put x=r+p^k T in f and g. Both are divisible as polynomials by p^S, where S is the sum of the shared child masses along that prefix, and S+s=v. Divide by p^S and reduce modulo p. Each root inside the prefix gives a linear factor in T. Roots outside contribute a nonzero constant U, the same for f and g: at the first differing digit their normalized factor reduces to the digit difference, with equal multiplicity by Step 1. A terminal (s=0) therefore requires the two monic split degree-m polynomials in the next digits to differ by the nonzero constant u=(C/p^v)/U modulo p.

Write T_p(m) for the set of allowable nonzero constants for monic split degree-m polynomials over F_p. If such a pair has nonzero constant, its root supports are disjoint. If the common derivative is nonzero, its degree is at most m−1, yet the multiplicities of its zeros are at least the two sums of root multiplicity minus one per occupied residue, hence at least 2m−p. Therefore m≤p−1. If the derivative is zero, both polynomials are p-th powers (Frobenius acts trivially on F_p coefficients), and taking their p-th roots preserves the difference constant. Stripping powers repeatedly, T_p(m)=T_p(d) for the p-free part d of m if d<p, and is empty otherwise. This also establishes the finite terminal enumeration cutoff.

For digit masses m_0,...,m_{p−1}, going from the parent to digit d multiplies the outer unit U by
`V_d=∏_{e≠d}(d−e)^{m_e} mod p`.
Thus the exact recurrence for the residue-trie relaxation is:

* At s=0 accept (m,0,u) exactly when u∈T_p(m).
* At s>0 accept when there exists a labelled p-tuple of nonnegative masses summing to m, with every positive m_d≤s and every child state (m_d,s−m_d,u/V_d) accepted.

Both directions of this recurrence are exact for the relaxed residue tree: child terminal factorizations can be chosen independently once the parent digits, remaining scores and units are known. Acceptance does not imply a genuine p-adic or integer ideal solution: the test does not check all polynomial coefficients to all powers of p. Rejection, however, proves a divisibility obstruction for an integer solution.

## 3. Short analytic certificates at primes 3 and 5

Over F_3, T_3(1) and T_3(2) both contain every unit (for degree two use T² and T²−1, and swap the order). The only possible terminal masses are therefore 3^k and 2·3^k. For sizes 10–16 valuation zero is impossible, and scores v≤3 have overall capacity at most 9. At v=4 mass four cannot be an immediate terminal, so each child has mass at most three. At v=5 mass five cannot be terminal and mass four would have remaining score one, which can accommodate at most three roots. So v≥6. At n=17 the score-six split can only be (6,6,5), but the mass-five child has remaining score one; score seven again has children of mass at most five. Thus v≥8. At n=19 and n=20 the cited table already gives v≥8. At score eight a child of mass eight cannot be terminal and a child of mass seven would have score one. All children have mass at most six, so both sizes require v≥9.

Over F_5 the split difference constants in degree four are exactly +1 and −1. The derivative support bound forces the two disjoint supports to cover all five residues. If one support is a singleton, its polynomial is (T−a)^4 and takes value 1 at every other residue, forcing ±1. The remaining support sizes could only be two and three. Normalize the two roots to 0 and 1 by an affine map, which leaves the constant unchanged since every nonzero scale has fourth power one. The two-root polynomial is T^k(T−1)^(4−k), k=1,2,3. At 2,3,4 the resulting value triples are (2,4,3), (4,1,4), and (3,4,2); none is constant. The allowed constants are realized by T⁴ and T⁴−1.

At size 19 a hypothetical v=4 forces residue masses (4,4,4,4,3). Let e be the lone digit of mass three. For every other digit d, the child is terminal with mass four, so u/V_d∈{1,−1}. But V_d=(d−e)^3 because fourth powers of units are one; as d varies these four cubes run over all F_5*. Their cosets V_d·{1,−1} have empty intersection. Valuation zero is impossible by the Frobenius cutoff, and v≤3 has capacity at most 15. Therefore v_5(C)≥5. Ignoring the terminal unit values would miss this obstruction.

## 4. Replay and scope of work

Five iterations, 12 distinct investigated statements, 38 of the requested 50 not tested:

1. Each row and column of the cross-valuation matrix sums to v; equal-mass recursive branching and zero-score terminal separation follow (three separately proved structural statements).
2. The reduction of normalized factors gives a terminal split constant; stripping Frobenius leaves degree at most p−1 (two statements).
3. Labelled child units are inherited by the displayed recursion; forgetting the units leaves an equivalent feasibility test (first proved, second refuted by p=5,n=19).
4. The stronger lower bounds in the three prime columns (one tested constraint family each; p=3 and p=5 certificates are also analytic).
5. Reproduce the terminal oracle by a different exact implementation, and check its recursion against actual known integer solutions (two controls).

JS builds coefficients one root at a time and enumerates 354,566 primitive terminal multisets for p=2,3,5,7,11, then compares unit-aware and unit-free models through size 20 and score 20. The independent Python audit evaluates small-degree polynomials at every field element, uses binomial factors at larger degrees, and enumerates 55,129 multisets through degree 20 for p=2,3,5, validating the entire Frobenius cutoff there. Its state recursion uses all ordered compositions, checks all reported exponent changes, and accepts independently checked true size-four and size-six integer solutions at their actual valuations. Enumeration counts are not counts of hypotheses.

    node replay.js
    python3 replay.py
