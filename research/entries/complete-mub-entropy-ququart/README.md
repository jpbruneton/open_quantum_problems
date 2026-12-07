# The five mutually unbiased bases of a ququart: the sum of their Shannon entropies is at least seven bits

For every state of C^4 and every complete set of five mutually unbiased bases, the sum of the five Shannon entropies of the measurement outcomes is at least 7 bits. Equality holds for exactly forty pure states. In the two-qubit Pauli realization they are the stabilizer states whose stabilizer group contains one operator from each of three different classes of commuting Pauli operators; each gives the distribution (1/2, 1/2, 0, 0) in three bases and the uniform distribution in the other two. The value 7 had been found by numerical minimization (Riccardi, Macchiavello and Maccone, Phys. Rev. A 95, 032109, 2017); the best bound proved before was 2 + 3 log2 3 ≈ 6.755 (Sánchez-Ruiz). The six mutually unbiased bases of C^5 are treated in the separate research note [`six-mub-entropy-ququint`](../six-mub-entropy-ququint) (7 December 2026), which proves the exact minimum 10.2524 bits and its 300 minimizers.

Earlier versions of this note (23 and 27 November 2026) also contained a non-tight bound of 10.2205 bits in dimension five and the exact minimum over two-component states in dimension five. Both are superseded by the new note and were removed on 7 December 2026, together with their checkers; they remain in the repository history.

The proof is computer-assisted. It compares the Shannon entropy H with an explicit quartic symmetric polynomial F and certifies (A) H(p) ≥ F(p) on the probability simplex and (B) Σ_j F(p_j) ≥ 7 on pure states.

## Public files

- [`manuscript/complete-mub-entropy-ququart.tex`](manuscript/complete-mub-entropy-ququart.tex) — canonical LaTeX source.
- [`manuscript/complete-mub-entropy-ququart.pdf`](manuscript/complete-mub-entropy-ququart.pdf) — compiled manuscript (built by the repository workflow).

- [`checks/common.py`](checks/common.py) — exact projectors of the Pauli realization, coefficients of F, construction of the degree-8 polynomial g of inequality (B).
- [`checks/ia.py`](checks/ia.py) — vectorized interval arithmetic with outward rounding.
- [`checks/minimizers.py`](checks/minimizers.py) — the forty states of sum 7 and the twenty basis states of sum 8, in exact arithmetic; writes `data/minimizers.json`.
- [`checks/symmetries.py`](checks/symmetries.py) — exact check that the permutations, diagonal phases and complex conjugation preserve the set of twenty projectors; writes `data/symmetries.json`.
- [`checks/prove_A.py`](checks/prove_A.py) — inequality (A): local lemmas at the equality points and branch-and-bound on simplices, with every proved simplex re-checked in ball arithmetic; writes `data/A_certificate.json`.
- [`checks/prove_B.py`](checks/prove_B.py) — inequality (B): exact local lemmas at the 28 chart points of the minimizers and branch-and-bound on boxes; writes `data/B_certificate.json` and the leaves `data/B_leaves.npz`.
- [`checks/replay_B_exact.py`](checks/replay_B_exact.py) — independent exact re-verification of every leaf in rational arithmetic; writes `data/B_replay.json`.
- [`checks/coverage_B_exact.py`](checks/coverage_B_exact.py) — independent exact reconstruction of the bisection tree, checking that the leaves, the boxes outside the domain and the local balls cover the domain; writes `data/B_coverage.json`.

## Reproduce

Run from the repository root, in this order (prove_B.py reads `minimizers.json`; the replay and coverage checks read the leaves written by prove_B.py):

```text
python research/entries/complete-mub-entropy-ququart/checks/minimizers.py
python research/entries/complete-mub-entropy-ququart/checks/symmetries.py
python research/entries/complete-mub-entropy-ququart/checks/prove_A.py
python research/entries/complete-mub-entropy-ququart/checks/prove_B.py
python research/entries/complete-mub-entropy-ququart/checks/coverage_B_exact.py
python research/entries/complete-mub-entropy-ququart/checks/replay_B_exact.py

```

Dependencies: Python 3, `numpy`, `scipy`, `sympy` and `python-flint` (tested with numpy 2.5.3 and python-flint 0.9.0). Indicative times on four cores: prove_A 7 s, prove_B 1 min, coverage 40 s, exact replay 15–30 min.

## Scope

**Analytic proof.** Concavity reduces the problem to pure states and shows that the minimizers are pure; the classification of Brierley, Weigert and Bengtsson (all complete sets of mutually unbiased bases of C^4 are equivalent) extends the result from one complete set to all of them; the two-step comparison H ≥ F, Σ_j F ≥ 7; the reduction of (B) to a fundamental domain by symmetries; the local lemmas (structure and inequalities); the simplex bound for (A).

**Computational verification.** Exact rational arithmetic: values at the minimizers, symmetries, local lemmas at the 28 chart points (exact LDLᵀ factorizations), every leaf of the branch-and-bound for (B) and the coverage of its tree. Ball arithmetic (arb, 128 bits): vertex values of every proved simplex for (A). Outward-rounded interval arithmetic: Hessian enclosures in the simplex searches. The coefficients of the comparison function were found by semidefinite programming and cutting planes in the private workspace; the proof uses only the stored rational values.

**Scope.** Dimension four only. Dimension five is settled in the research note [`six-mub-entropy-ququint`](../six-mub-entropy-ququint) of 7 December 2026.

**Bibliographic priority.** The value 7 and its minimizing states for d = 4 were obtained numerically by Riccardi, Macchiavello and Maccone (2017) and tested experimentally by Serino et al. (arXiv:2507.05025); the review of Chesi and Maccone (arXiv:2604.09384, 2026) still lists both the d = 4 and d = 5 values as numerical. The best earlier proved bounds are those of Ivanović and Sánchez-Ruiz, as stated in the reviews of Wehner–Winter and Coles–Berta–Tomamichel–Wehner. The common eigenstates attached to triples of Pauli classes, which are the minimizers here, were studied by Mandayam, Bandyopadhyay, Grassl and Wootters for collision entropy and three bases. A search made on 22 and 23 November 2026 of the literature (twenty-seven papers read in full, seventeen of them cited in the manuscript), of arXiv and of the public repository `the-omega-institute/trureturing` found no earlier proof. Citation indexes could not be reached from the session, so the papers citing Riccardi et al. were not all examined. The result has not been independently refereed.
