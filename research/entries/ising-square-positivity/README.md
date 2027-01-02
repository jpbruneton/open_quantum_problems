# A low-temperature sign bound for the high-field coefficients of the square-lattice Ising model

Research note, 1 January 2027. Research led by Jean-Philippe Bruneton. AI-assisted proof and computation, pending independent review.

For the square-lattice ferromagnet write u = exp(−4K) and expand the pressure at positive reduced field H in powers of exp(−2H). If n u ≤ 2⁻¹⁶, the nth coefficient differs from the sum of the connected n-site weights by less than one tenth of that sum. The same radius excludes nonzero complex roots with |arg u| ≤ 2π/(21 ⌈2√n⌉). The proof in the [manuscript](manuscript/ising-square-positivity.pdf) counts all ways of joining two clusters across their boundary. Its range shrinks with n and does not settle the all-order sign at fixed temperature.

At order 9 the theorem covers u ≤ 1/589824, about 0.0000016954. The first 10% relative error at that order occurs between 0.03989720 and 0.03989721, over 23,500 times farther from zero. This single-order check illustrates how conservative the uniform estimate can be.

## Public files

- [LaTeX source](manuscript/ising-square-positivity.tex) and [compiled note](manuscript/ising-square-positivity.pdf).
- [Table of integer coefficients](data/coefficients.json) used by both programs.
- [Contact and root checker](checks/verify.py) and [verification record](data/verify.txt).
- [Rectangle transfer calculation](checks/rectangles.py) and [transfer record](data/rectangles.txt).

## Reproduce

Run from the repository root with Python 3.10 or later and assertions enabled. Both programs use the standard library and regenerate their records in `data/`.

```sh
python -B research/entries/ising-square-positivity/checks/verify.py
python -B research/entries/ising-square-positivity/checks/rectangles.py
```

Compare with [the saved run](data/verify.txt). The checker verifies the numerical constants and enumerates all connected clusters and ordered contact splits to area eight. The proof for unbounded order is analytic. See the [LaTeX source](manuscript/ising-square-positivity.tex).

The order-nine check enumerates 9,910 connected sets up to translation. Grouping by half-perimeter gives A₉(u) = u⁶(1 + 72u + 656u² + 2708u³ + 6473u⁴). After removing u⁶, the polynomials 10b₉ − 9A₉ and 11A₉ − 10b₉ have strictly positive Bernstein coefficients on [0, 0.03989720]. At 0.03989721 the first polynomial is negative. The checker uses rational arithmetic and row 9, which the rectangle calculation independently reproduces.

[The independent calculation](checks/rectangles.py) rebuilds orders 1–20 at two cutoffs, 12 and 20, and compares them with the table. See the [transfer record](data/rectangles.txt). For width a and height b, a flipped site adds one power of z and 2 minus the number of already flipped upper and left neighbours to the power of u. The state stores the last spin in each column. Integer packing uses ab or more bits plus one per coefficient since there are at most 2^(ab) subsets. The logarithmic derivative is computed after unpacking. The two-dimensional version of the finite differences in Appendix A of Li et al. uses weight (−1)^d binom(3,d) per ordered rectangle with d = N + 1 − a − b between 0 and 3. A connected support of size at most N fits in a minimal rectangle with a + b ≤ N + 1. Two second differences and cumulative summation give the weight polynomial (1 − x)^3.

## What the table establishes

[The November 2026 table](data/coefficients.json) contains the project’s 36 integer polynomials. Row n of `n_b_n` lists the coefficients of n bₙ(u) in ascending powers, including initial zeros. Row zero is a placeholder. Fable and Astra's project calculations used rectangle transfers, modular interpolation and integer reconstruction. The [checker](checks/verify.py) takes those rows as input. It verifies the 630 simple roots, their interlacing and the disk count for all remaining roots. It does not regenerate the large transfers or require their correctness for the all-order theorem.

All 840 entries in rows 1–28 agree with [Zhang’s square-lattice table](https://github.com/Ailun-Zhang/3d-ising-hard-spheres/blob/4f431249aee588ab05a960cecfdca9485db8f649/data/bethe_lattice/square_lattice_polynomials.json). The recorded digest is SHA-256 of compact ASCII JSON for the list of rows after multiplying each rational row by its index n and converting to integers. The check is offline. Rows 29–36 retain the original reconstruction. The [Bethe-lattice paper](https://zenodo.org/records/25534819) gives the all-order result on the tree and finite checks on the square in section 5.4.

[Butera and Pernici](https://arxiv.org/abs/1510.06172v1) give the derivative identity at u = 1 and the range of temperature powers. The field-variable conventions are compared to [Meissner et al.](https://doi.org/10.1007/s10955-023-03161-z) and [Li et al., Appendix E](https://arxiv.org/abs/2612.31314v1). Numerical studies of these roots predate this project. We make no priority claim for the root pattern. Priority for the sign and sector estimates remains unverified.
