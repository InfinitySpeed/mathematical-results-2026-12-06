# A sharp moment certificate and affine optimization for Kelvin foams

**Scope.** These three assertions concern the shared volume-preserving affine orbit of a fixed periodic unit-volume partition with finite interface area; the arguments extend to an arbitrary finite spanning sphere measure. They do not compare distinct orbits, permit rearrangement or curved-film relaxation, prove global Weaire–Phelan optimality, or improve a general surface-density lower bound. No priority claim is made. The affine isotropy criterion is classical for convex bodies (Petty; Giannopoulos–Papadimitrakis [1]) and has a BV extension [2]. Its sufficiency for periodic foams was previously recorded in this project (batch 04). The recent Weaire–Phelan preprint [3] addresses selected Laguerre local variations and explicitly does not close global optimality.

Fix dimension d≥2. Let a foam have interface density A₀ in a fundamental domain, interfaces counted once, and let μ be its area-weighted probability measure of unit normals, with orientation immaterial. Assume M=∫nnᵀdμ is positive definite (equivalently, the support spans). This holds for periodic partitions with bounded positive-volume cells and finite perimeter: if a direction were orthogonal to almost every interface normal, each cell's distributional derivative in that direction would vanish. The indicator would then be constant on almost every parallel line, incompatible with positive finite volume. Under x↦B⁻ᵀx, B∈SL(d), the relative area is I(B)=∫‖Bn‖dμ by the codimension-one area formula; the lattice fundamental-domain volume is unchanged. Set I*=min_{B∈SL(d)} I(B).

## H1, true: sharp determinant certificate for the exact affine infimum

With q=d(det M)^(1/d), the two-sided certificate is

    q ≤ I* ≤ I(W) ≤ √q ≤ 1,
    W=(det M)^(1/(2d)) M^(-1/2).

Proof: Polar decomposition reduces I(B) to a positive definite symmetric matrix S of determinant one. Cauchy–Schwarz gives ‖Sn‖≥nᵀSn, hence I(S)≥tr(SM)≥d(det M)^(1/d) by AM–GM on the positive eigenvalues of M^(1/2) S M^(1/2). The bound is attained as a minimum, since I(S)≥λ_max(S) λ_min(M): take a top unit eigenvector v, use ‖Sn‖≥λ_max(S)|v·n|, and integrate |v·n|≥(v·n)². With det S=1 its bounded sublevels are compact. The positive definite representative is unique: for two distinct minimizers S,T, log determinant strict concavity gives det((S+T)/2)>1; convexity of I and division by the determinant's d-th root yield a strict improvement, contradiction. For the upper bound det W=1, and Jensen gives I(W)²≤∫‖Wn‖²dμ=tr(W²M)=q. Finally tr M=1 gives q≤1. This strictly improves the starting area when M is anisotropic.

Both determinant-only endpoints are sharp for spanning sphere measures at every allowed spectrum p₁,…,p_d>0 with Σp_i=1. The axis law with mass p_i/2 on ±e_i attains q at the determinant-one scalar multiple of diag(p_i⁻¹); such laws also occur as interface normals of suitable unit-volume box tilings. The equal-weight sign law on n=(±√p₁,…,±√p_d) attains √q at W. Indeed, both sign-symmetric measures can restrict B to positive diagonal: first take the polar symmetric factor, then average its sign conjugates using convexity and invariance. The diagonal so obtained has determinant ≥1 by Hadamard, so determinant-normalization cannot increase the objective. For diagonal B with entries b_i, the sign-law objective is (Σp_i b_i²)^(1/2), minimized by all p_i b_i² equal. No claim is made that every sign-law example arises as a periodic unit-cell partition.

## H2, true: iterative affine whitening halves the logarithmic area gap

In each iteration recompute the normalized area-weighted covariance M_k of the **current** transformed normals, and apply W_k=(det M_k)^(1/(2d)) M_k^(-1/2) as the normal transform, equivalently x↦W_k⁻ᵀx for physical coordinates. Let A_k be the actual interface density, and A*=A₀ I*. The available affine orbit is unchanged at every iteration. By H1,
A_{k+1} ≤ A_k√q_k and q_k A_k ≤ A*, so
A_{k+1} ≤ √(A_k A*) and

    log(A_k/A*) ≤ 2^(-k) log(A₀/A*).

Every step also supplies the certified a posteriori bound [q_k A_k,A_k] and, after computing the next area, the tighter upper endpoint A_{k+1}. Compact sublevels and uniqueness imply convergence of the cumulative positive polar representatives, i.e. convergence modulo rotations. For finitely supported normal measures this determinant-normalized reweighting is closely related to, and equal on the quadratic-shape variable up to scalar to, the ℓ₁ Lewis-weight iteration [4]: if a_i is an initial area times its unit normal, current areas are w_i=‖B a_i‖, and the transformed quadratic shape BᵀB updates to the determinant-one scalar multiple of (Σ_i a_i a_iᵀ/w_i)⁻¹. We claim the elementary objective-gap certificate and scope, not priority for the iteration.

## H3, true: the sharp affine Hessian interval at isotropy

If M=I_d/d and H is any symmetric traceless matrix, take the determinant-one normal transform B(t)=exp(tH). Then

    ‖H‖_F²/d ≤ I''(0) ≤ 2‖H‖_F²/d.

Indeed I'(0)=∫nᵀHn dμ=0, and differentiation under the finite measure on the sphere gives I''(0)=2 tr(H²)/d−∫(nᵀHn)²dμ. The subtracted term is between zero and ∫nᵀH²n dμ=tr(H²)/d. Both endpoints already occur for equal-weight coordinate-axis normals (e.g. the periodic unit-cube tiling): choose H diagonal and nonzero for the lower endpoint, or with all diagonal entries zero and a nonzero symmetric off-diagonal entry for the upper endpoint. The Hessian concerns frozen affine transport of all interfaces, not the relaxed strain response; it does not contradict curvature softening reported in [3].

## Controls

Three theorem-level hypotheses; parameter evaluations are not additional hypotheses. Run [the standalone replay](76a-foam-affine-moment-replay.js). Exact BigInt replay: 158,922 diagonal determinant controls, including 729 equality witnesses of each endpoint; 2,916 axis-whitening steps and 59,049 cube Hessian controls. These are arithmetic cross-checks, not the proofs above.

[1] Giannopoulos and Papadimitrakis, Isotropic surface area measures, Mathematika 46 (1999), https://doi.org/10.1112/S0025579300007518 .
[2] The minimal affine total variation on BV(R^n), https://www.sciencedirect.com/science/article/abs/pii/S0196885823000222 .
[3] Jeong, Certified Multi-Cell Laguerre Local Optimality, Kernel-Checked Universal-Cover Rigidity, and Point-Defect Spectroscopy of the Weaire–Phelan Foam, December 2026 preprint, https://hexagonmath.org/2612.00384v1 .
[4] Cohen and Peng, ℓ_p Row Sampling by Lewis Weights, https://arxiv.org/abs/1412.0588 .

