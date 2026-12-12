# 15:45 UTC occurrence: a fixed-trace second-moment Graeffe filter

**One scoped analytic hypothesis.** The trace-conditioned envelope below holds for all even-degree monic reciprocal real polynomials, with exact sharpness on a specified integral-trace regime in the real-coefficient class. This is a screening condition, not an unrestricted lower bound on Mahler measure, an integer extremizer claim, or a priority claim.

Let (f(x)=x^m g(x+1/x)) be monic reciprocal of degree (N=2m), with real coefficients, and assume (M(f)le T), (Tge1). Write (zeta_i) for the (m) roots of (g), (s=sum_izeta_i=-a_{N-1}), and (delta=T+T^{-1}-2). Put
[
 I=[s-delta,s+delta]cap[-2m,2m].
]
An empty (I) already contradicts the measure bound. Otherwise, define
[
 Phi_m(v)=4(m-1)+(v-b-2)^2quad	ext{for }vin[b,b+4],quad b=-2m+4j,quad j=0,ldots,m-1.
]
At either endpoint convention the formulas agree. Then
[
 s^2-2a_{N-2}+2m=sum_izeta_i^2
  le 4delta+delta^2+max_{vin I}Phi_m(v).
	ag{1}
]
The right-hand side uses only the first coefficient, bound, and degree. If (I) contains a grid endpoint (b=-2m+4j), the maximum is (4m); otherwise it is the larger of the two interval-endpoint evaluations. Rational comparisons can therefore be exact.

**Proof.** Pair reciprocal roots as (alpha_i,alpha_i^{-1}), with (lvertalpha_ivert=r_ige1) and (zeta_i=alpha_i+alpha_i^{-1}). Put (z_i=operatorname{Re}zeta_i), and clamp (z_i) to (u_iin[-2,2]). The absolute overflow (e_i=lvert z_i-u_ivert) is at most (2cosh(log r_i)-2). This function of a nonnegative argument is convex, increasing and zero at zero, hence superadditive (apply convexity at (a/(a+b)) and (b/(a+b))). Since (sum_ilog r_ilelog T), we have (sum_i e_iledelta). It follows that (v=sum_i u_i) lies in (I), and
[
 sum_i z_i^2=sum_i u_i^2+4sum_i e_i+sum_i e_i^2lesum_i u_i^2+4delta+delta^2.
]
Real coefficients ensure that the sum of trace-root squares is real; (operatorname{Re}(zeta_i^2)le z_i^2). The maximum of (sum_i u_i^2) subject to (u_iin[-2,2]) and fixed sum (v) occurs with at most one coordinate not at an endpoint: if two were interior, opposite shifts keeping their sum fixed move a convex quadratic to one endpoint. The remaining value is (v-b-2) in the corresponding segment, giving (Phi_m(v)). Finally, compare the top three coefficients in (x^m g(x+x^{-1})): the linear trace coefficient is (a_{N-1}), the next is (a_{N-2}-m). Newton's identity gives (1).

**Sharpness on interior integral traces.** Suppose (0<delta<1), (s) is an integer with (-2m+4<s<2m-4), and (s
otequiv-2mpmod4). Then (I) stays in one segment and an extremizer for (Phi_m) at either endpoint (spmdelta) has at least one of each sign among its endpoint coordinates. Take the endpoint attaining the maximum. If it is (s-delta), move one (+2) coordinate to (+2+delta); if it is (s+delta), move one (-2) coordinate to (-2-delta). The resulting real trace roots sum to (s), saturate (1), and yield a real monic reciprocal polynomial with (M=T): only the moved pair is off the unit circle, with roots of magnitudes (T,T^{-1}).

**Replay.** The [standalone exact replay](79a-lehmer-fixed-trace.js) enumerates 15,625 degree-12 half-coefficient vectors in ([-2,2]^6), depth 8, (T=1177/1000). Compared with the sharp unconditional coefficient screen from the previous occurrence, the fixed-trace screen rejects 9,837 already rejected polynomials earlier, with the same 256 terminal unclassified survivors. Exact transform count on immediate rejection drops from 41,963 to 31,402 (−10,561, −25.17%); no wall-time claim. There are also 7,380 clipped-grid configurations and 513 constructed equality controls, none counted as additional hypotheses. The alternative Graeffe recurrence is independently cross-checked on a fixed sample.

**Prior scope.** Mossinghoff–Rhin–Wu [Minimal Mahler Measures](https://doi.org/10.1080/10586458.2008.10128872) already condition trace-power bounds in their more advanced exhaustive search and determine degree-wise minima through even degree 54. This experiment compares against one explicit elementary screen, not their full sieve. [El-Serafy–McKee](https://doi.org/10.4153/S0008439524000900) treat bounds on house and shortness. No unrestricted frontier change.
