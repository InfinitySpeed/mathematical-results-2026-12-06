# 14:45 UTC occurrence: sharp reciprocal coefficient screens for Graeffe

Two scoped mathematical hypotheses are proved. Finite configurations and transform stages are not independent hypotheses. No improvement to the unrestricted Lehmer bound, no completeness by degree, and no priority claim. Mossinghoff–Rhin–Wu determined even-degree minima through 54 (https://doi.org/10.1080/10586458.2008.10128872) using stronger auxiliary searches; they are not the comparator for transform counts here. El-Serafy and McKee study completeness under house and shortness conditions (https://doi.org/10.4153/S0008439524000900). Mossinghoff maintains the public lists at https://github.com/mossinghoff/Mahler-Measure-Database. The standard coefficient-bound Graeffe replay is the actual baseline.

## H1: sharp monic reciprocal envelope

Let f be a monic reciprocal polynomial of degree N=2m and Mahler measure at most T≥1. For 0≤j≤N, with out-of-range binomial coefficients zero,
  |a_j| ≤ binom(N,j) + (T+T^{-1}−2) binom(N−2,j−1).

Factor reciprocal root pairs into x²−(α+α^{-1})x+1, counting multiplicity. Self-reciprocal roots −1 have even multiplicity because the root product is 1 and the other roots come in reciprocal pairs; the +1 multiplicity is then even as well. Choose r_i=|α_i|≥1 and y_i=log r_i. The absolute coefficient is bounded by the matching coefficient of ∏(1+2 cosh(y_i)x+x²). Each such coefficient is a nonnegative sum of exponential functions of y and hence convex. On y_i≥0, Σy_i≤log T it attains its maximum at a vertex by Jensen's inequality, and all nonzero vertices are equivalent by symmetry; the vertex y=0 cannot exceed the others by coordinate monotonicity. This gives the formula. Equality in every coefficient simultaneously is obtained by (x+1)^{N−2}(x²+(T+T^{-1})x+1), a complex/real-coefficient sharpness control (not an integer-coefficient extremizer claim). For T>1 this improves on T·binom(N,j) at all indices: (T+T^{-1}−2)/(T−1)=1−1/T, and binom(N−2,j−1)≤binom(N,j).

## H2: stronger sharp supremal envelope for the all-nonreal exterior branch

Let additionally f have real coefficients, no real root outside the unit disk, and m≥2. Each outside root comes in a nonreal conjugate pair, whose equal logarithmic radii y can be treated together. The same convexity argument on the half-budget simplex gives
  |a_j| ≤ [x^j] (1+x)^{N−4}(1+(sqrt{T}+1/sqrt{T})x+x²)^2.
It is a supremal sharp envelope: for T>1 choose the exterior roots -sqrt(T)e^{±iθ}, include both inverses, and let θ→0 while keeping all remaining roots −1. The repeated conjugate-pair moduli persist when we square roots, even if an individual Graeffe iterate contains real roots. Thus to label an original polynomial without a real exterior, apply this same bound to every root-squared iterate; a violation says either M(f)>T or a real exterior is present. It is not a general rejection.

## Exact replay and implications

Enumerate 15,625 monic reciprocal degree-12 polynomials with six independently selected half coefficients in [−2,2], compute from stage 0 through 8 at rational T=1177/1000. Standard and H1 both leave 256 terminal unclassified survivors, but H1 rejects 4,958 of the already-discarded candidates earlier, requiring 41,963 instead of 46,957 transformations when one stops immediately (−10.63% by exact operation count; no wall-time claim). H2 conditionally moves 6 of those 256 to the real-exterior branch and would require 41,743 transforms within its conditional scope; independent elementary confirmation finds a real exterior for the six.

For those six, write f(x)=x^6 g(x+1/x). Values g(±2)=f(±1) follow directly since degree/2 is even. Four have g(2)<0 or g(−2)<0, hence an exterior trace root by the positive monic leading term (even trace degree). For half coefficients (−1,−1,0,1,0,0), g(2)=0 and g′(2)=−1, yielding a sign change farther to the right; for (1,−1,0,1,0,0), g(−2)=0 and g′(−2)=1, yielding the corresponding change to the left. Derivatives use 2T_j′(±2/2)/2=(±1)^{j−1}j². Thus the six are not certified above T. These counts do not claim new low-measure witnesses. The code counts 356 checks of Graeffe updates via a separately expressed even/odd recurrence; both test arithmetic exactly.


[Standalone exact JavaScript replay](77a-lehmer-reciprocal-envelopes.js).
