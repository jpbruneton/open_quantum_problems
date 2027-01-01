# Sharp stability of the cubic Ising pressure from high-field data

Research note, 1 January 2027. Research led by Jean-Philippe Bruneton. AI-assisted proofs and checks, pending independent review. [Manuscript](manuscript/ising-cubic-pressure.pdf) and [LaTeX source](manuscript/ising-cubic-pressure.tex).

For a physical simple cubic ferromagnet and an admissible analytic approximation, how much can their normalized pressures differ at zero field? Admissibility requires a magnetization with nonnegative real part on the unit disk and values in [0, 1] on the positive radius.

Theorem 1 takes the supremum over all finite ferromagnetic couplings and all such approximations. For discrepancy at most δ on a fixed closed fugacity disk of radius 0 < r < 1, the worst endpoint error is asymptotic to log(1/r) log(2) / log(1/δ). With the first m − 1 Taylor coefficients fixed it is asymptotic to log(2)/m. The lower examples allow nonphysical competitors and vary the reference coupling. The proof uses a rescaled analytic limit and explicit matching examples.

Theorem 2 gives the earlier filtered estimator a finite error bound of min(0.963, 1 − tanh(m |h|))/m. Section 6 also bounds the error for disk data at finite precision. These guarantees leave the cost of obtaining the input moments unchanged.

## Attribution and scope

- [Li, Li, Qi and Sun, v1](https://arxiv.org/abs/2612.31314v1) define admissibility in equation (6.15), derive the layer residual bound in Theorem 6.4 and give the finite-box method in Appendix A. Theorem 1 removes the log log factor in the zero-field stability estimate.
- [Shmalo, section 4.2](https://zenodo.org/records/25201154) gives the polynomial filter and the 1/m width.
- [Titov, sections 3 and 5](https://github.com/DTitovAI/physics-commons-research/blob/a7541ad0efada1688746e6901b6338c34056e8db/pc-625-windows/proof.md) gives the field-dependent bound and asymptotic bias. Section 5 establishes the uniform magnetization limit used here. The stability theorem concerns a supremum over admissible approximations. Priority for these results remains unverified.

## Reproduce

Run from the repository root with Python 3.10 or later and assertions enabled. Both programs use the standard library and regenerate their records in `data/`.

```sh
python -B research/entries/ising-cubic-pressure/checks/envelope.py
python -B research/entries/ising-cubic-pressure/checks/cubic.py
```

[The envelope certificate](checks/envelope.py) checks positivity in the Bernstein basis and sums 1,000 lower bounds in rational arithmetic. The [saved output](data/envelope.txt) gives an integrated saving of at least 0.037765787907. The proof uses the weaker 0.037.

[The example](checks/cubic.py) counts subsets of boxes with plus exterior through order seven. It checks the first three Newton polynomials against equation (A.20) of Li et al. and recomputes the first six with a different cutoff. It verifies the admissibility inequalities and a gap above 0.076 at m = 8, y = 1/10000 in the lower construction. For each tabulated input it prints the intersection with the direct upper bound and the all-plus lower bound, then both upper endpoints separately, all after subtracting 3K + |h|. [Printed decimals](data/cubic.txt) are rounded to nearest. The assertions for the manuscript example use outward rational inequalities.

For the integrals of x^(j−1)/(1+x^m)^2 from zero to z, the code expands around z^m and integrates each term using the beta integral. The ratio from term r−1 to term r is (r+1)m z^m / ((j+mr)(1+z^m)), at most (r+1)/(2r). Its decreasing upper bound supplies the geometric remainder. Neither script assumes a critical exponent or a value of the critical temperature.
