# Literature update, 2 December 2026: issues #64, #67 and #68

**Subsequent author withdrawal, 3 December 2026.** One contributor withdrew all of his submissions pending formal publication. The sections that discussed them are removed, and the affected entries were restored to their state before those contributions.

Before starting, `origin/main` was fetched (at the 1 December update) and the open issues and pull requests were listed. There was no open pull request. The open issues were #60 (proposal PB5), which remains paused at the maintainer's request, and new issues posted between 1 December and 2 December, among them #64 and #67; the others were later withdrawn by their author. A first triage from the issue texts and the catalogue entries was discussed with the maintainer, who asked for full audits and accepted their recommendations on 2 December. Issues #68 and #69, opened later on 2 December, are not treated here.

Each manuscript was read in full from its frozen commit on GitHub, its key steps rederived by hand, its scripts replayed where possible and its main numerical or exact claims checked by independent code. Following the maintainer's decision of 30 November, Lean builds were not rerun; Lean projects were inspected statically (statements against the claim; no `sorry`, added axiom or `native_decide`). The audits are AI-assisted technical reviews, not independent expert assessments. Priority searches covered the issues and pull requests of the-omega-institute/trureturing and google-deepmind/formal-conjectures and the `KitaKen1` repositories, for the arXiv identifiers of the sources of each entry and for topic keywords; none found an antecedent. Zenodo and the APS site were not reachable from the session; the two sources concerned are listed in `manual_todo.md` and are not cited.

## Status changes

**M7** stays Improved and **N22** stays Open, each with a new progress item (issues #64 and #67).

The catalogue now has 242 active entries: 90 open, 99 improved and 53 claimed solved, 13 of them Lean verified.

## Withdrawn contributions

*Removed on 3 December 2026: these contributions were withdrawn by their author pending formal publication.*

## M7 · issue #64 (Daegeon Kang): partial progress

Kang's manuscript ([commit 76ce65d](https://github.com/d3741141-arch/m7-peps-gap-bounds/blob/76ce65d692310e4f84e369baed511174b8ff6e61/paper/manuscript.pdf)) answers the target named in the residual of M7, an explicit gap bound for the hexagonal AKLT model from Kastoryano's boundary-response criterion ([arXiv:2609.27993v1](https://arxiv.org/abs/2609.27993v1), read in full). On Kastoryano's radius-200 open regions it gives `Δ > 2^(−(29+36·4^N))` with `N = 1,972,548,050`: explicit, but numerically uninformative, and conditional on Kastoryano's unrefereed preprint. For square-lattice PEPS with `q`-state edge registers (`2 ≤ q ≤ 6`), maximally entangled bonds and pair couplings `|J| ≤ 1/12`, including three-state Potts and six-state clock interactions, it gives a gap of at least `243/102400` on open rectangles by boundary response, and `3/4` by a direct heat-bath comparison.

The two steps the authors asked to be examined, the comparison of boundary metrics and the passage from the common response to the physical projectors, are correct and reproduce Kastoryano's Lemma A.2. Kang's own additions (the cut count, the explicit recursion and the characteristic-polynomial seed) were recomputed independently, and small exact diagonalizations confirmed the `3/4` bound under the coupling hypothesis, which is needed. The check script was replayed and reproduced its JSON output byte for byte, and the spin-3 projector (rank 7) was rebuilt independently. The cut count `h + 405` assumes an even overlap width; this holds for the regions used but is not stated. The Lean archive (535 files) contains no `sorry`, added axiom or `native_decide`, but was not rebuilt; the badge does not apply to partial progress. The conditional periodic appendix is not included.

## Withdrawn contributions

*Removed on 3 December 2026: these contributions were withdrawn by their author pending formal publication.*

## N22 · issue #67 (0xVora): partial progress, stays Open

The manuscript ([commit 1cc66a5](https://github.com/0xVora/nonprojective-povm-d4/blob/1cc66a5da656191053c1256cd521adf6f415e640/paper/manuscript.pdf), also deposited on Zenodo as v1.1.0, not read there) proves the universal bound `v_d ≥ 2/d − (2−√2)/(2(d−1))`, which improves the elementary bound `1/d` and gives `v₃ ≥ 0.5202` and `v₄ ≥ 0.4024`. The proof was rederived by hand; it contains typos that do not affect the result. The same work computes the critical visibility of the flagged Hesse SIC exactly, `v₄* = 0.78233002283…`, a root of an irreducible degree-6 polynomial; the polynomial was confirmed, so `v₄ ≤ v₄*` holds rigorously, and the phase typo it reports in Appendix E of Cobucci et al. ([arXiv:2508.03652v2](https://arxiv.org/abs/2508.03652v2), read in both versions) is real.

An interval-arithmetic certificate over 31,585 boxes shows that among flagged Weyl–Heisenberg covariant qutrit POVMs in `d = 4` the 81 Hesse fiducials alone attain `v₄*`; this is the `d = 4` counterpart of Wang's covariant qutrit result already in the entry. A second certificate gives strict local optimality of the flagged Hesse SIC among all 10-outcome POVMs within distance `2 × 10⁻⁸`. The global, local and Hesse certificates were replayed, four deliberately corrupted certificates were rejected, and an independent dual check agreed with `v₄*` to `7 × 10⁻⁹`. The results that need the commercial MOSEK solver (the semidefinite-programming blind spots and the three- and four-outcome qutrit classification) were not replayed and are not recorded. Minor points were reported to the author: the reduction to the covariant cone is stated as an equivalence but only the direction used is proved, the upper bound in the equality case comes from the dual of another theorem, some exact identities in the local scripts are checked only as "0 ∈ interval", Cobucci et al. asserted their closed forms only for small dimensions, and Wang's work is not cited. Neither `v₃` nor `v₄` is determined, so N22 stays Open.

## N10 · issue #68 (andrewprojansky): literature added, stays a programme

The issue points out that N10 cited too little of the literature and links six arXiv papers, two of them the contributor's own, plus a seventh in its discussion. All seven were read in full (Amaral 1904.04182v1; Kirby–Love 1904.02260v6 and 2002.05693v2; Ralli–Weaving–Love 2506.19778v1; Patel–Izmaylov 2402.09376v1; Projansky–Wang–Reiss–Whitfield 2611.26315v1; Projansky–Necaise–Whitfield 2410.10068v3). None is withdrawn.

Added to N10: Amaral's review of the resource theory of contextuality (noncontextual wirings, relative-entropy and ℓ1 monotones, contextual fraction computable by linear programming) and the model-specific results it reviews, cited through the review only; the Kirby–Love criterion and NP-completeness for noncontextual Pauli Hamiltonians; the structure results of Ralli, Weaving and Love; and the inclusion of noncontextual Hamiltonians in larger exactly solvable classes (Patel–Izmaylov; Projansky et al., whose two theorems are formalized in Lean). The entry now says explicitly that this Hamiltonian line answers a different question, and the residual names the open questions Amaral lists (distillation, catalysis, conversion rates). The AI-use statement of 2611.26315 is recorded in provenance; the contributor states that no AI was used for the issue.

Not added: 2410.10068 (simulability of Clifford–matchgate hybrid circuits; stabilizer states as Gaussian states for some Pauli encoding). It does not mention contextuality, and connecting it to N10 would be our synthesis, not a published result. N10 stays a programme: none of the papers relates a contextuality measure of a resource to simulation cost or distillation rates in the sense of the statement, and Amaral's conclusion describes that link as "still in its infancy". The issue's view that qubit contextuality as a resource is well understood is therefore not adopted as the entry's status.

## Issues not integrated


**#60 (PB5, Han)** remains paused at the maintainer's request.

## Contributors

Daegeon Kang (M7), the new contributor 0xVora (N22, credited by login, since no name is given) and andrewprojansky (N10, credited by login) are credited in the README Contributors list and on the [Contributors page](https://openquantumproblems.com/contributors); each AI-use statement is recorded, as the contributor gives it, in the entry's provenance. The home-page "Last update" box, the README counts and the tests are updated.
