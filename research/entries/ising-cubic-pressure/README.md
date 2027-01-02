# Sharp stability of the cubic Ising pressure from high-field data

Research note, 1 January 2027, revised 2 January 2027. Research led by Jean-Philippe Bruneton. AI-assisted proofs and checks, pending independent review. [Manuscript](manuscript/ising-cubic-pressure.pdf) and [LaTeX source](manuscript/ising-cubic-pressure.tex).

For a physical simple cubic ferromagnet and an admissible analytic approximation, how much can their normalized pressures differ at zero field? Admissibility requires a magnetization with nonnegative real part on the unit disk and values in [0, 1] on the positive radius.

Theorem 1 takes the supremum over all finite ferromagnetic couplings and all such approximations. For discrepancy at most δ on a fixed closed fugacity disk of radius 0 < r < 1, the worst endpoint error is asymptotic to log(1/r) log(2) / log(1/δ). With the first m − 1 Taylor coefficients fixed it is asymptotic to log(2)/m. The lower examples allow nonphysical competitors and vary the reference coupling. The proof uses a rescaled analytic limit and explicit matching examples.

The sharp constant log 2 requires couplings tending to infinity. At fixed finite coupling the scaled upper bound in Section 3 is strictly smaller. It vanishes at and above the critical temperature. Strictly above the critical temperature, Section 9 proves exponential decay in the number of exact coefficients and a power bound in δ. Only the physical reference needs a gap around zero field in the Lee–Yang zeros. A Chebyshev polynomial controls how much mass the competing measure can put inside that gap. The fixed-temperature estimates need not be optimal.

Theorem 2 gives the earlier filtered estimator a finite error bound of min(0.963, 1 − tanh(m |h|))/m. The field-dependent term is Hou's bound of 19 December 2026. The improvement is the constant 0.963. Section 6 also bounds the error for disk data at finite precision. These guarantees leave the cost of obtaining the input moments unchanged.

## Public files

- [LaTeX source](manuscript/ising-cubic-pressure.tex) and [compiled note](manuscript/ising-cubic-pressure.pdf).
- [Rational envelope checker](checks/envelope.py) and [certificate](data/envelope.txt).
- [Finite-box enumeration](checks/cubic.py) and [example results](data/cubic.txt).

## Attribution and scope

- [Lee and Yang, Theorem 3](https://doi.org/10.1103/PhysRev.87.410) put the finite-volume fugacity zeros on the unit circle.
- [Moussa, equations (26)–(32) and (38)](https://www.numdam.org/item/AIHPA_1983__38_4_309_0/) gives the pressure and the transformation to positive moments in 1983. His measure on the half-circle has mass 1/2. Our physical moments are twice his.
- [Aizenman, Duminil-Copin and Sidoravicius, Corollary 1.5](https://arxiv.org/abs/1311.1937v3) establish continuity of spontaneous magnetization for the simple cubic model, including at the critical point.
- [Jiang and Newman, Theorem 1 and Corollary 1](https://arxiv.org/abs/2210.03602v2) give the uniform zero-free disk for finite free boxes above the critical temperature used in Section 9.
- [Li, Li, Qi and Sun, v1](https://arxiv.org/abs/2612.31314v1) define admissibility in equation (6.15), derive the layer residual bound in Theorem 6.4 and give the finite-box method in Appendix A. Their positive moments also enter Section 9.
- [Shmalo, section 4.2](https://zenodo.org/records/25201154) (14 December 2026) gives the polynomial filter and the 1/m width at zero field.
- [Hou, ‘Local expansions and positive-temperature order for the Ising model on lattices and carpets’, section 2](https://github.com/certainpineapple/Ising-in-a-field/blob/c03c196590d1fe884257690859237d558f2b5201/paper/carpets/moments.tex) (candidate proof dated 19 December 2026, prepared by Xiang-Jian Hou with advice from Ying-Hai Wu) proves the field-dependent bound (1 − tanh(m |h|))/m for the same estimator, on finite ferromagnetic graphs and their local limits. Theorem 2 is this bound with the constant 1 lowered to 0.963.
- [Hou, ‘How many terms recover a critical Ising correlation?’, section ‘Pressure at the same coefficient budget’](https://github.com/certainpineapple/Ising-in-a-field/blob/6505e811114cedecfc654cb9fefcfc3911cbeb72/papers/recovery/pressure.tex) (candidate proof dated 21 December 2026) gives the leading error of that estimator for a magnetization that varies regularly at zero field. At zero field with positive spontaneous magnetization M(0+) it is M(0+) log(2)/m.
- [Titov, sections 3 and 5](https://github.com/DTitovAI/physics-commons-research/blob/a7541ad0efada1688746e6901b6338c34056e8db/pc-625-windows/proof.md) (28 December 2026) gives the same field-dependent bound on the cubic lattice and the asymptotic bias uniformly in the coupling. Section 5 establishes the uniform magnetization limit used here.
- [Hübner, proof of Theorem 6](https://hexagonmath.org/2612.05622v1) identifies the upper endpoint of the physical moment support above the critical temperature. Section 9 uses this fact to bound the pressure error of every admissible approximation, even with noisy data.
- [Ma, Theorem 1.1](https://zenodo.org/records/25677312) studies the cost of computing the physical pressure and magnetization on compact intervals in the ordered phase.
- [Ma and Wu, equations (89)–(90)](https://zenodo.org/records/25797279) give a corrected lower bound for the physical pressure with error O(N^(−3/2)) below the critical temperature at fixed coupling. The full interval has width of order N^(−1/2). Section 2 gives an admissible example that violates the monotonicity of normalized moments used in their correction.

Titov's equation (11) already gives a bracket of width O(m⁻²) above the critical temperature using monotonicity of the physical magnetization. The admissibility conditions allow nonmonotone competitors. The earlier 1/m filter estimate and Cauchy's inequality already remove the extra log log factor in the disk bound. Theorem 1 identifies the sharp constant over the entire admissible class. The integral behind Hou's and Titov's asymptotic bias for one estimator also enters this comparison. Priority remains unverified.

## Reproduce

Run from the repository root with Python 3.10 or later and assertions enabled. Both programs use the standard library and regenerate their records in `data/`.

```sh
python -B research/entries/ising-cubic-pressure/checks/envelope.py
python -B research/entries/ising-cubic-pressure/checks/cubic.py
```

[The envelope certificate](checks/envelope.py) checks positivity in the Bernstein basis and sums 1,000 lower bounds in rational arithmetic. The [saved output](data/envelope.txt) gives an integrated saving of at least 0.037765787907. The proof uses the weaker 0.037.

[The example](checks/cubic.py) counts subsets of boxes with plus exterior through order seven. It checks the first three Newton polynomials against equation (A.20) of Li et al. and recomputes the first six with a different cutoff. It verifies the admissibility inequalities and a gap above 0.076 at m = 8, y = 1/10000 in the lower construction. For each tabulated input it prints the intersection with the direct upper bound and the all-plus lower bound, then both upper endpoints separately, all after subtracting 3K + |h|. [Printed decimals](data/cubic.txt) are rounded to nearest. The assertions for the manuscript example use outward rational inequalities.

For the integrals of x^(j−1)/(1+x^m)^2 from zero to z, the code expands around z^m and integrates each term using the beta integral. The ratio from term r−1 to term r is (r+1)m z^m / ((j+mr)(1+z^m)), at most (r+1)/(2r). Its decreasing upper bound supplies the geometric remainder. Neither script assumes a critical exponent or a value of the critical temperature.
