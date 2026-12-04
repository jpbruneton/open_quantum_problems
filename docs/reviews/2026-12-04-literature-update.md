# Literature update, 4 December 2026: issue #79 (A38)

One new submission was open on 4 December: [issue #79](https://github.com/jpbruneton/open_quantum_problems/issues/79), in which Jaime Nistal (`n1stal`) claims negative answers to both questions of A38. Issue #60 (PB5) remains on hold under the maintainer's earlier decision. No pull request was open. Contributions withdrawn by their author on 3 December are not reintegrated.

This is an AI-assisted technical review, not an independent human expert assessment. As in the previous reviews, the Lean build was not rerun: the main formal statements and their definitions were inspected, and the author's fresh replay log is identified as the author's evidence.

## Decision

| Issue | Target | Change | Formal scope |
| --- | --- | --- | --- |
| [#79](https://github.com/jpbruneton/open_quantum_problems/issues/79) | A38 | Open → Claimed solved (negative answers to both stated questions) | Both theorems formalized according to the author; badge with the qualification below |

## Sources read

The 12-page paper and the README of the [frozen bundle](https://github.com/n1stal/conjecture-lab/tree/fb47c5b20d27165dfd1f417dcef00d1fc4e347b7/research/a38-qsp-iterations) were read in full, together with the three main Lean files (`original-lean/Solution.lean`, `lean/FPISolution.lean`, `lean/FPIRawStatement.lean`) and the replay hash record. Sections 2–3 of [arXiv:2307.12468v1](https://arxiv.org/abs/2307.12468v1) were reread to confirm that Algorithm 3.1 is the undamped update Φ ← Φ − DF(Φ)⁻¹(F(Φ) − c) from Φ = 0, that DF(0) = 2I, that the reduced phases halve the central phase for even degree, and that the fixed-point iteration (2.11) is Φ ← Φ − ½(F(Φ) − c). The submission's conventions agree with these.

## Newton

The obstruction is a short lemma. If the response of Φ reaches 1 at some x*, then Φ maximizes Φ ↦ g(x*, Φ), so the evaluation functional at x* annihilates the range of DF(Φ). If moreover f(x*) < 1, that functional does not annihilate c − F(Φ), and the Newton system has no solution. The construction makes the first iterate c/2 saturate at x* = 1/√2: at θ = π/4 the signal factors can be pulled to the left, the Z-axes cycle through Z, −Y, −Z, Y, and the sine sidebands rotate every negative carrier into a positive one. Rudin–Shapiro signs keep the carrier part of the target small, and the dyadic sine polynomial h_R (with |h_R| ≤ 12, proof checked) keeps the sidebands small when R is large.

An independent float computation with the full symmetric-QSP matrix product confirms, for (N, R) = (4, 5), (4, 6), (4, 8), (4, 10), that the first iterate saturates exactly (g = 1 to 10⁻¹⁴) and that the gradient of g(1/√2, ·) vanishes at c/2. These instances still have sup norm between 2.6 and 4.1. The sup norm decreases slowly with R, so the strictly admissible targets of the theorem have astronomically large degree. The obstruction is an exactly singular step: what happens under a small perturbation of the target is not addressed.

## Fixed-point iteration

The coefficients of the degree-six path c(α) = F(α, −2α, 2α, 2α) were recomputed from the matrix product and agree with the paper's closed forms. The reduction to coordinates (E, u, w), the triangular Jacobian at the maximal root, and the topological argument (relatively open, pairwise disjoint basins of the period lifts, with α = 0 and α* in different basins) were checked. The forward-invariance step u ≥ 2π ⇒ u' ≥ 2π + b uses |sin u| ≤ u − 2π and is correct. An independent 30-digit run of the full matrix iteration at sin α* = 534000/1071289 gives u = 6.741312425596120… after 554 steps, the paper's certified value. Continuing the run shows the orbit settling on the lift shifted by 2π, that is, on the maximal physical solution. The failing parameter is therefore some α strictly between 0 and α*, which the paper states explicitly. At α* the target's sup norm is about 1 − 7·10⁻⁸, and ‖c‖₁ ≈ 1.846.

## Lean

`A38.newton_failure_arbitrarily_small` states, for every ε > 0, the exact degree, evenness and sup-norm bound of the target, DF(0) = 2I through `HasFDerivAt`, uniqueness of the first Newton step, saturation, and the absence of any second step. `A38FPIRegistry.palomar_fpi_result` restates the fixed-point result with the literal complex matrices, a coefficient map characterized uniquely by the response, the iteration, a positive distance to every π-period representative of the reference phases, and non-convergence of every subsequence of physical matrices. The author reports a fresh replay of 63 modules with only the standard axioms. The build was not rerun here.

## Priority

No issue or pull request in `the-omega-institute/trureturing` or `google-deepmind/formal-conjectures` mentions arXiv:2307.12468, arXiv:2209.10162 or arXiv:2510.00443 in connection with these iterations, and no KitaKen1 repository concerns quantum signal processing. A web search found no earlier counterexample or convergence proof. Numerical non-convergence of the fixed-point iteration in the fully coherent regime was already reported by Dong, Lin, Ni and Wang and by Ni and Ying; the submission credits these observations.

## Contributor record

Jaime Nistal gives his name in the issue and the paper, so the Contributors page and README now use it with the login. His AI-use statement is recorded in A38's provenance and on the Contributors page.
