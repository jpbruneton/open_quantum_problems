# Literature update, 11 December 2026: the arXiv listing of 11 December

The arXiv listing of Friday 11 December 2026 contains a claimed proof of the multimode sharp Young inequality for the beam splitter on its critical line (C18) and a family of probabilistic models with interference of every finite order in which Purification fails (F15). Neither changes a status. No cited preprint has a new version in the replacements of the day.

No open issue or pull request is part of this report.

This is an AI-assisted technical review, not an independent human expert assessment.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| arXiv:2612.16469v1 | C18 | Progress (related conjecture); status stays Open | No Lean |
| arXiv:2612.17141v1 | F15 | Progress (construction that fails Purification); status stays Open | No Lean |

## C18 · Quantum sharp Young inequality (arXiv:2612.16469v1)

**The claim.** Hongsen Qiu and Xiao Xiong (Harbin Institute of Technology), "Quantum sharp Young inequality", submitted 10 December 2026. For the beam splitter B_η of transmissivity η acting on two m-mode inputs, and for 1 < p, q < ∞, 1 < r ≤ ∞ with 1/p + 1/q = 1 + 1/r, they prove ‖B_η(X, Y)‖_r ≤ [η^{−1/p′}(1 − η)^{−1/q′} C_pC_q/C_r]^m ‖X‖_p ‖Y‖_q, with Beckner's constant C_p = p^{1/p}/p′^{1/p′}. The constant is approached by thermal inputs at diverging temperature, so it is sharp. This is Conjecture V.16 of De Palma, Trevisan, Giovannetti and Ambrosio (arXiv:1803.02360v2) on its critical line. The conjecture also covers 1/p + 1/q > 1 + 1/r, where the review expects optimizers at finite temperature, and the endpoint exponents p = 1 or q = 1; the paper does not treat these cases. The abstract's phrase "solves a longstanding conjecture" should be read with this restriction.

**Method.** The supremum is first reduced to positive inputs. A non-sharp Young inequality, proved by complex interpolation, makes every supremum finite. The problem is then regularized by a heat semigroup H_t on the output and by thermal weights e^{−β_iN/2} on inputs and output, with temperatures tied to a parameter s. The regularized supremum M_{t,s} has a maximizer, which satisfies Euler equations and has Gaussian decay. Following Lieb's argument for Gaussian kernels, a maximizer is tensored with the explicit thermal candidate and the pair is rotated by a beam splitter. The rotated pair is again a maximizer, and its second variation yields a quadratic form Δ that vanishes on the direction F = (â A_i − e^{−γ_i} A_i â). Positivity of Δ for small s comes from the Kadison–Schwarz inequality for the normalized channel, combined through a family of symmetric Kubo–Ando means (Appendix B). Hence F = 0, every maximizer is thermal, and the limits s → 0 and then t → 0 give the constant.

**Checks made here.** The paper (2,481 lines of source, with both appendices) was read in full. The following were rederived: the positive-input reduction, the interpolation proof of the non-sharp inequality, the Euler equations and the choice of thermal parameters, the thermal identities of Appendix A, the first- and second-order rotation identities leading to Δ(F) = 0, the scalar identity M_λ(φ⁺, φ⁻) = λ behind the Kubo–Ando step, and the final limit of the thermal value. Numerical checks on one mode (`check_2612_16469.py`) found that thermal pairs approach the constant from below, to a ratio of at least 0.99994, for five exponent triples including r = ∞. The exact beam splitter on finite Fock supports was also maximized: random inputs and local optimization reached at most 1.1809 against the constant 1.1906 (η = 1/2, p = q = 3/2, r = 3). Two points are stated briefly in the paper and were not reconstructed in full. The passage from one mode to m modes says only "repeat the arguments to each mode". The uniformity in the maximizer of the margin used in Lemma 4.4 rests on the functions φ_i depending only on the exponents, which the construction of Appendix B supports.

**Effect on C18.** Taking the vacuum as the second input gives ‖E_λ^{⊗n}‖_{p→s} ≤ K^n for the quantum-limited attenuator, a multiplicative upper bound, as the review anticipated. The bound is not sharp. For λ = 1/2 and p = 1.5 → 2 it gives about 1.110, while the one-mode norm, attained at a finite-temperature thermal state, is about 1.063. The tensor-power identities of C18 therefore remain open. The C18 progress, residual, evidence, provenance and references were updated.

**Priority.** The paper cites the authors' earlier sharp Hausdorff–Young inequality for the Weyl transform (arXiv:2609.10424v2), which gives the case 1 ≤ p, q ≤ 2 ≤ r; that paper was not read and is not cited. It also cites OpenAI's manuscript on the entropy photon-number inequality, already cited by C17. No antecedent in the-omega-institute/trureturing (issues and pull requests for 2612.16469, 1803.02360 and "sharp Young"; the matches concern other Young inequalities and the entropy photon-number inequality), sparklesviii23/solved-conjectures, anthropics/formal-math or this repository's issues.

**Provenance.** The authors state that the proof strategy predates the manuscript, that they returned to the computation of the positivity section after analysing OpenAI's proof of the entropy photon-number inequality with GPT-6-Astra, that GPT-6-Astra was used for TeX editing and gave useful advice in that computation, and that they checked all results.

## F15 · Interference of every finite order (arXiv:2612.17141v1)

**The claim.** João V. R. Alencar, Allan R. P. Moreira and João B. R. Silva (Federal University of Ceará), "Multipath Interference of Every Finite Order with Commuting Arm Controls", submitted 10 December 2026. For every finite path set X they define a cone of pairs (ρ, w): a positive matrix ρ, the quantum shadow, together with planar coordinates w_{I,a} for |I| ≥ 3, bounded by the geometric mean of the populations of the paths in I. Slit filters keep the block of ρ on the open paths and the planes supported there. These filters are positive, Boolean, neutral and complemented, and they agree under closing paths. One- and two-path faces are exactly complex quantum theory. Arm phases act on the planes through non-root characters of U(1)^N/U(1); they are branch-local and commute. A fixed state and effect give Sorkin interference I_m = ½ cos(q·θ) for every m ≥ 3. Composites are built on the tensor product of the single-system spaces, summing over partitions minimal tensor products of single systems and quantum blocks; they contain entangled quantum states and keep marginal no-signalling for the declared operations. A reversible channel realizes a unitary on the quantum shadow, for three or more paths, exactly when the unitary is monomial.

**Effect on F15.** F15 asks for higher-order interference together with Causality, Purification and tomographically local composites. The authors prove that Purification fails in their composite: a mixed local state with a nonzero higher-order coordinate has no purification. The construction therefore does not answer F15. It shows that quantum two-path faces and commuting arm controls alone do not bound the interference order. It is added as progress, and the status stays Open.

**Checks made here.** The paper and its appendices were read in full. Checked: the Möbius identities, convexity of the cone (concavity of the geometric mean), the dual criterion and filter complementarity, the proof of the monomial-unitary proposition and the failure of Purification. Numerically (`check_2612_17141.py`): dim V_X = N2^N − N² for N = 3, 4, 5; the witness gives I_m = ½ cos(q·θ) for every m ≤ N at random phases; the witness effects stay in [0, u] on random cone points. The cited companion manuscript ("Relativistic Causal Composition Allows Single-Carrier Third-Order Interference", unpublished) was not read and is not cited.

**Provenance.** Version 1 contains no statement on the use of AI tools; the entry records this absence, which is not evidence of no AI use.

## arXiv listing of 11 December 2026

The announcement of Friday 11 December 2026 was collected in the same sixteen categories as on 10 December. This gave 499 listing rows, of which 391 distinct new submissions and cross-lists, and 221 replacements. All titles were screened, a keyword pass ran over all abstracts against the 246 active entries, about 30 abstracts were read and two papers were read in full (above).

- No change, abstract level, not cited:
  - 2612.17074 (Morelli and Huber, the linear-entropy region of three parties; E13 concerns von Neumann entropies of four or more parties);
  - 2612.16258 (Lee, an Ω(N^{19/18}) quantum query lower bound for four-cycle detection, formalized in Lean; A23 concerns triangles);
  - 2612.17064 and 2612.17294 (stability of thermal topological order for the four-dimensional toric code and sound codes; the second paper states that it does not cover the three-dimensional memories of B16);
  - 2612.17107 (the one-sided Bell polytope; three noisy Pauli measurements give no Bell nonlocality up to visibility 1/√2);
  - 2612.16341 and 2612.16818 (transversal gates of quantum codes);
  - 2612.16497 (magic cost of controlled-Clifford gates);
  - 2612.17196 (genuine multipartite steering thresholds);
  - 2612.17208 (a depth hierarchy for QAOA with fixed angles, not the A45 conjecture);
  - 2612.16967 (quantum unique ergodicity for circulant graphs, not M8);
  - 2612.15921 (proof of the Bibak–Del Santo–Dakić classical bound for a network coherence witness; no entry);
  - 2612.16856 (Popa's ultrapower bicommutant problem answered negatively; no entry);
  - 2612.17299, 2612.17325, 2612.17255, 2612.15680, 2612.12406, 2612.16951, 2612.16013 and 2612.16862.
- No new-entry candidate.

## Versions of cited sources

The 1,444 arXiv identifiers cited in `app/data` were compared with the replacements announced on 11 December in 54 categories (the sixteen screened ones plus 38 others, 696 distinct replacements): none is cited. A cited preprint replaced only in another category would have been missed. The arXiv API, used on 10 December for a full version and withdrawal check, refused this session's requests (HTTP 429), so withdrawal comments were not re-read today.

## Watched repositories and AI laboratories

- **No antecedent found** in the-omega-institute/trureturing, sparklesviii23/solved-conjectures or anthropics/formal-math (issues and pull requests for 2612.16469, 2612.17141, 1803.02360, "sharp Young", "higher-order interference", "Young inequality", "interference").
- **Not checked from this session.** As on 10 December, KitaKen1, google-deepmind/formal-conjectures, the formal-papers shards, openai/math, alphaproof-nexus-results, n1stal/conjecture-lab and the Palomar registry are outside this session's GitHub scope or network policy.

## Contributors

None: no issue or pull request is integrated by this update.
