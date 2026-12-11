# Literature update, 11 December 2026: issue #118, the torus case of the Laughlin gap (B14), and the arXiv listing of 11 December

The arXiv listing of Friday 11 December 2026 contains a claimed proof of the multimode sharp Young inequality for the beam splitter on its critical line (C18) and a family of probabilistic models with interference of every finite order in which Purification fails (F15). Neither changes a status. No cited preprint has a new version in the replacements of the day.

The Laughlin bulk-gap entry B14 asks whether the full fermionic $V_1$ interaction in the lowest Landau level keeps a spectral gap above its zero-energy ground space, uniformly in the particle number. The entry already records claimed solutions on the sphere and the plane; the torus at filling 1/3, where the ground space is threefold degenerate, was listed as remaining open. Issue [#118](https://github.com/jpbruneton/open_quantum_problems/issues/118), opened on 10 December by Anton E. P. Aaltio (unrendered427), claims this torus case by transferring a planar gap inequality to every torus with a large shortest period. While checking priority, this review found an earlier and stronger claim of the same torus result that had never been sent to the catalogue: the candidate proof of Hou, public on GitHub since 16 October 2026. Both are recorded as progress on the residual of B14; the status stays Claimed solved.

This is an AI-assisted technical review, not an independent human expert assessment.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| [#118](https://github.com/jpbruneton/open_quantum_problems/issues/118), Aaltio, commit d1f909a | B14 | Progress on the torus residual; status stays Claimed solved | Transfer formalized with the planar inequality as a hypothesis; not rebuilt; no badge |
| Hou, [certainpineapple/Laughlin-torus-gap](https://github.com/certainpineapple/Laughlin-torus-gap/tree/22144aa114af547e6b9e17403346f372244bdfff), commit 22144aa (16 October 2026) | B14 | Earlier torus claim, added | Authors' selected Lean endpoints; not rebuilt, not inspected |
| arXiv:2612.16469v1 | C18 | Progress (related conjecture); status stays Open | No Lean |
| arXiv:2612.17141v1 | F15 | Progress (construction that fails Purification); status stays Open | No Lean |

## B14 · A planar-to-torus transfer (issue #118)

**The claim.** On a magnetic torus with unit magnetic length, arbitrary shear and boundary twists, let $H_T$ be the lowest-Landau-level projection of the periodized interaction $4\pi(\delta_\Lambda+\Delta\delta_\Lambda)$, normalized so that a planar pair of relative angular momentum one has energy one. If the planar Hamiltonian satisfies $H_{\rm pl}^2\ge\gamma H_{\rm pl}$ uniformly in the particle number, with $0<\gamma\le1$, then for every $\delta<1-(1-\gamma)\sqrt{3/2}$ every torus with a large enough shortest period has $\operatorname{spec}(H_T)\subset\{0\}\cup[\delta,\infty)$ in every particle sector. At flux $3N$ and bounded aspect ratio this gives $\langle\psi,H_T\psi\rangle\ge\delta\,\operatorname{dist}(\psi,\ker H_T)^2$ for $N$ large. With $\gamma=1/5$ the bound is $1/50$; with Gao's exact constant $\gamma_*\approx0.2190$ (arXiv:2610.12700v1, Corollary 1.3) it is $1/23$. The threshold is existential.

**The method.** The torus state is contracted into an ensemble of planar states localized by a strip-shaped lowest-Landau-level window of length $2R$ at scale $\sqrt L$, where $L$ is the shortest period. The first moment, the disjoint-pair term and the repeated-pair term of $\|H_T\psi\|^2$ are compared with their planar counterparts with errors relative to the energy $E=\langle\psi,H_T\psi\rangle$; the signed three-particle term is compared through an explicit cofactor kernel. The window moments $m_p=\int|W|^{2p}$ enter through the ratio $m_2/m_3\to\sqrt{3/2}$, which is the only loss in the constant.

**Checks made here.** The manuscript (8 pages), the Lean README, `Transfer.md` and `Verification.txt` were read in full, as was Gao's Corollary 1.3 and its proof. The proofs were read; the cofactor estimate of Section 4.3 was not checked line by line. Independent numerical checks, written for this review and kept with the working files:

- The contact Hamiltonian $H_T=\pi^{-1}\int_T B_r^*B_r\,dr$ of the manuscript, which is also the Lean `torusOperator`, equals the projected periodized $V_1$ interaction computed in real space, to $10^{-15}$, on three tori with different aspect ratios, shears and twists. The orbitals are orthonormal and have the stated boundary multipliers.
- On a torus with 16 flux quanta the two-body spectrum is 32 eigenvalues within $3\times10^{-4}$ of one and zeros, as the unit normalization requires.
- Exact diagonalization at flux $3N$ gives exactly three zero modes for $N=3,\dots,6$ and lowest positive eigenvalues $0.512$, $0.361$, $0.413$, $0.391$ on square tori and $0.554$, $0.394$, $0.408$, $0.396$ on a sheared, twisted torus of aspect ratio 1.4, consistent with Gao's planar values near 0.41 and far above $1/23$.
- The strip moments were computed by quadrature for $R=2,6,20$ and agree with the probabilistic identity of Lemma 5.1 (Monte Carlo) and with the bounds of `Transfer.md`; $m_4\le m_3$ and $m_2/m_3$ decreases toward $\sqrt{3/2}$. The coefficients of the relative projector in Section 2.1 have squared sum exactly one, and the rational comparisons of Corollary 1.2 and of `Transfer.md` hold exactly.

**Lean.** Lean 4.19.0 with pinned Mathlib, 182 files. The sources contain no `sorry`, `admit` or added axiom; the recorded axiom output lists only `propext`, `Classical.choice` and `Quot.sound`. The definitions of the geometry, the theta orbitals, the jets, the torus operator and the hypothesis `FullPlanarGap` (antisymmetric continuous square-integrable Bargmann functions at field one, sum of the relative-angular-momentum-one projections over pairs) were inspected and match the manuscript. `torus_laughlin_gap` and `torus_laughlin_one_fiftieth` are present; `torus_laughlin_one_twenty_third`, named in the issue and the manuscript, is not in the archive. The identification of the contact operator with the periodized $V_1$ interaction is outside the formalization and was checked numerically here. The build was not rerun. No badge: the planar bound is a hypothesis.

**Priority.** Hou's candidate proof (next section) claims the torus gap two months earlier, with a larger constant. The transfer of issue #118 is a different and much shorter argument, and it uses a different input (Gao's planar inequality rather than OpenAI's finite certificate), so it is recorded as a second, independent route. Watched repositories (Omega Institute, Formal Conjectures, sparklesviii23, conjecture-lab, KitaKen1, the AI-laboratory repositories) show no other torus result.

**Provenance.** The issue and the manuscript state that the author relied extensively on ChatGPT to develop the proof, search the literature, draft the manuscript and write the Lean formalization.

## B14 · Hou's torus candidate proof (16 October 2026)

**The source.** "Uniform Laughlin gaps on large flat tori from finite Fock-space certificates", candidate proof for review, 16 October 2026, prepared by Xiang-Jian Hou with advice from Ying-Hai Wu, repository certainpineapple/Laughlin-torus-gap at commit 22144aa. Read in full (English text of the bilingual manuscript, `VERIFICATION.md`, `AI_CONTRIBUTIONS.md`). No withdrawal notice.

**The claim.** In the same normalization, the full fermionic $V_1$ Hamiltonian on a flat torus satisfies $H_F^2\ge\gamma H_F$ on the whole Fock space for every $\gamma<\gamma_F^*=4616733319001/10^{14}\approx0.04617$ once the shortest lattice vector exceeds a threshold, uniform in particle number and twists; at flux $3N$ the kernel is the threefold Laughlin space, so this is a gap above it. The bosonic $V_0$ Hamiltonian satisfies $H_B^2\ge H_B/3$ as soon as the shortest vector is at least 20 in units of $\sqrt2$ magnetic lengths. The method periodizes the seven-row finite certificate of the OpenAI manuscript (and, for bosons, the 138-row certificate of Xin Shen's candidate proof), using a full centre-of-mass jet frame, an exact unfolding of the connected three-body term, Pauli bounds for the fermionic tail and coherent-state occupation bounds for bosons.

**Checks made here.** The scalar budget $1-\eta-61/4096-1222\cdot3\times10^{-6}=\gamma_F^*$, the tail sum $\sum_{m\ge8}(9m^2+12m+3)4^{-m}=61/4096$ and the count 1222 were recomputed exactly. The finite certificates and the Lean development were not rerun.

**Lean.** According to `VERIFICATION.md`, the endpoint `FermionPhysicalUniformGap` states the sector inequality for every $\gamma<\gamma_F^*$ with one systole threshold, and `BosonPhysicalFockThird` the bosonic bound; the kernel dimensions are outside the selected endpoints. Not inspected or rebuilt here.

**Provenance.** AI agents made substantive contributions to the proof, the Lean formalization, the certificates, the verification code and the writing, in OpenAI Codex; only the review roles of gpt-6.1-sol and gpt-6-astra are reliably recorded. The human role is stated as preparation and advice, without a claim of full human verification.

## Other items

The public repository aseidelusa/laughlin-spectator-formalism (created 2 December 2026) announces spectral-gap bounds for bosonic and fermionic Laughlin Hamiltonians on the plane and sphere. It was found during the priority search and not read; it is flagged for the next review of B14 and of proposal PB2.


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
