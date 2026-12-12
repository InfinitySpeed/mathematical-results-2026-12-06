# Erdős–Turán: additive representations in automatic sets

## Literature gate — 2026-12-12, 16:00 UTC

The exact problem is [Erdős Problem #28](https://www.erdosproblems.com/28): if A is a set of nonnegative integers and every sufficiently large integer is a sum of two elements of A, must the number of unordered such representations be unbounded? This is still open in the sources checked. Here representation order is distinguished explicitly, and equal summands are allowed.

- [Erdős and Turán, original 1941 paper](https://doi.org/10.1112/jlms/s1-16.4.212).
- [Borwein, Choi, and Chu, An old conjecture of Erdős–Turán on additive bases](https://www.sfu.ca/~schoia/paper/erdos.pdf): finite computational obstruction to a small constant in the complete-basis convention. That result does not settle asymptotic bases with unrestricted constants.
- [Sándor, A note on a conjecture of Erdős–Turán](https://math.bme.hu/~csandor/Publications/ErdosTuran.pdf) distinguishes complete from asymptotic bases and discusses deductions between the conventions.
- [Bell, Hare, and Shallit, *When is an automatic set an additive basis?*, arXiv:1710.08353](https://arxiv.org/abs/1710.08353), Theorems 1.1 and 4.1 and §5, already characterize automatic (asymptotic) additive bases and decide the minimum order. In particular sparse automatic sets cannot be bases of any finite order. Our comparison is to representation **multiplicity**, not recognition of bases or the prior growth dichotomy.
- Gawrychowski–Krieger–Rampersad–Shallit, *Finding the growth rate of a regular or context-free language in polynomial time*: the regular-language polynomial/exponential growth distinction is established prior automata theory.
- [Ginsburg and Spanier, *Bounded ALGOL-like languages*, Trans. AMS 113 (1964), 333–368, Theorem 5.1](https://doi.org/10.2307/1994067): in a reduced context-free grammar, boundedness is characterized by commutation of left and right self-context languages. This is a prior structural criterion; the numeral multiplicity application is the target.
- [Rajasekaran–Shallit–Smith, arXiv:1706.10206](https://arxiv.org/abs/1706.10206) show binary palindromes form a basis of order at most four, giving a concrete nonregular context-free example. That basis result is prior.
- [Allauzen–Mohri–Rastogi, arXiv:0802.3254](https://arxiv.org/abs/0802.3254): decision procedures for finite, polynomial, and exponential ambiguity of automata. We will not claim novelty for those algorithms.

## Bounded target

For integers recognized by finite automata in a fixed base, investigate whether a productive branching component gives compulsory multiplicities by exchanging whole digit blocks. Distinguish sufficient input-language growth from the exact output-multiplicity decision problem. Also test logarithmically growing examples and sharp state dependence of any route length. This is separate from signed integers and from mixed complements A+B; no general result for nonautomatic sets or priority claim is assumed.
