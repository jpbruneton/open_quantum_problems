# Literature update, 10 December 2026: issues #111 to #117 and the arXiv listing of 10 December

The arXiv listing of Thursday 10 December 2026 gives a negative answer to the question whether the entanglement-assisted Shannon capacity of every graph equals its Lovász number (C6), a third written proof of the classical key-distillation thresholds behind bound secrecy (E31), a claimed answer to the tough-error-models problem, read in a draft outside arXiv that the maintainer supplied, with the sharp rank-two threshold of a new preprint (A32), a claimed subexponential classical algorithm for ground energies at constant energy density (A6) and a sufficiency result for contextuality in an enlarged stabilizer model (N10). Two status changes: A32 moves from Open to Claimed solved, and the proposal PN6 is marked Claimed solved. Two cited preprints have new versions (C12, F9), and a third (M6) only editorial changes.

Seven new issues were open on 10 December, all from external contributors. xishan2024 formalizes in Lean the Werner half of the claimed solution of N21 ([#111](https://github.com/jpbruneton/open_quantum_problems/issues/111)). Ximing Wang (vexpaer) gives a model in which three copies first attain the SLD precision bound, a claimed solution of the proposal PN6 ([#112](https://github.com/jpbruneton/open_quantum_problems/issues/112)); the exact one-ebit cost of the antisymmetric state in every dimension ([#113](https://github.com/jpbruneton/open_quantum_problems/issues/113)) and the regularized relative entropy of entanglement of the two-qutrit antisymmetric state ([#114](https://github.com/jpbruneton/open_quantum_problems/issues/114)), both under E9; and large-dimension bounds on projective simulability, N22 ([#115](https://github.com/jpbruneton/open_quantum_problems/issues/115)). Bowei Liu (boweiliu0428) derives c(2,6) = 2 in A32 ([#116](https://github.com/jpbruneton/open_quantum_problems/issues/116)) and classifies the reversible maps of the two-disk spectator models of F12 ([#117](https://github.com/jpbruneton/open_quantum_problems/issues/117)). A version of Lami's preprint cited by C15, posted on 3 December, had not been reviewed and is now, and two Formal Conjectures statements are linked from E19 and M14.

This is an AI-assisted technical review, not an independent human expert assessment.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| [#111](https://github.com/jpbruneton/open_quantum_problems/issues/111) | N21 | Lean formalization of the Werner half; status stays Claimed solved | Whole Zhang–Chen paper formalized; not rebuilt; no badge (isotropic half not formalized) |
| [#112](https://github.com/jpbruneton/open_quantum_problems/issues/112) | PN6 (proposal) | Claimed solution; marked Claimed solved | Algebraic certificates only; no badge |
| [#113](https://github.com/jpbruneton/open_quantum_problems/issues/113) | E9, E17 | Progress (one-ebit cost of the antisymmetric state); status stays Improved | Final arithmetic only; no badge |
| [#114](https://github.com/jpbruneton/open_quantum_problems/issues/114) | E9 | Progress (regularized relative entropy at d = 3); status stays Improved | Finite algebra only; no badge |
| [#115](https://github.com/jpbruneton/open_quantum_problems/issues/115) | N22 | Related progress in large dimension; status stays Open | Arithmetic only; no badge |
| [#116](https://github.com/jpbruneton/open_quantum_problems/issues/116) | A32 | Progress, c(2,6) = 2; status Claimed solved from Zhang's draft | Compression theorem formalized; not rebuilt; no badge |
| [#117](https://github.com/jpbruneton/open_quantum_problems/issues/117) | F12 | Progress (classification of reversible maps); status stays Claimed solved | No Lean for #117; Nistal's two-disk version of 4 December formalized, **Lean verified** (build to be reproduced) |
| arXiv:2612.15316v1 | C6 | Progress; status stays Improved | No Lean |
| arXiv:2612.15380v1 | E31 | Progress (third written proof, two new results); status stays Claimed solved | No Lean |
| Zhang, review draft v1.1 (13 November 2026) | A32 | Claimed solution; status Open → Claimed solved | No Lean |
| arXiv:2612.14414v1 | A32 | Progress (sharp rank-two threshold) | Lean inspected statically with issue #116; not rebuilt |
| arXiv:2612.15446v1 | A6 | Progress (constraint on reductions); status stays Open | No Lean |
| arXiv:2612.13818v1 | N10 | Progress; status stays Open | No Lean |
| arXiv:2607.15947v2 | C12 | Item and reference rewritten for v2 | — |
| arXiv:2611.10615v3 | F9 | Reference notes the v3 title | — |
| arXiv:2610.12454v2 | C15 | Item rewritten for v2 (3 December) | — |
| Formal Conjectures (OQP 15, 40) | E19, M14 | Lean statements linked | Statements only |

## N21 · Lean formalization of the Werner steering threshold (issue #111)

**The claim.** xishan2024 submits a Lean 4 formalization (commit 6e4f7a5, Lean 4.19.0, pinned Mathlib) of Zhang and Chen, arXiv:2612.03902v1, already on the entry as the Werner half of its claimed solution. The main theorem states that, for every d ≥ 2 and 0 ≤ η ≤ 1, the Werner state has one local hidden-state model for all POVMs on standard Borel outcome spaces exactly when η ≤ 1 − 1/d. A second theorem proves that two critical copies are steerable by projective measurements, including the two-qubit case that the paper takes from earlier work. The results of the paper's discussion are formalized too.

**Checks made here.** The paper (v1, its only version) was reread in full. The Lean definitions of the Werner state, the conditional states, Borel POVMs and the common hidden-state model were checked against Eqs. (1) and (2) of the paper; because the threshold is proved as an equivalence, both directions constrain the definition. The sources contain no sorry, admit or added axiom. The critical conditional states, the matching score, the two-copy witness d⁴⟨ψ⁻|σ_P^{T₂}|ψ⁻⟩ = (d+1)/d² − 1/2 and the finite-step Gaussian moments were recomputed independently. The Lean build was not rerun, and the repository has no continuous integration. No watched repository holds an earlier formalization of this paper.

**Lean.** Partial with respect to N21: the isotropic half (issue #97) is not formalized, so the entry gets no Lean verified badge. The evidence item records the formalization.

**Provenance.** Neither the issue nor the repository contains an AI-use statement.

## PN6 · Three copies first attain the SLD bound (issue #112, Ximing Wang)

Ximing Wang (`vexpaer`) constructs a smooth three-parameter model, maximally mixed on a four-dimensional support in $\mathbb C^{16}$, with SLD Fisher matrix $J=\tfrac{19}{20}I_3$, and claims that the bound $\operatorname{tr}V_n\ge\operatorname{tr}(J^{-1})/n$ is first attained at three copies. The source is the repository folder `papers/pn6-three-copy-sld` at commit f6ae91e (7 December), read in full together with its README corrections: the sign of the generator and the rescaling step of the measurement, without which the manuscript's construction fails. For this class of models, attainability with $n$ copies is equivalent to separability of the Gram operator $H^{(n)}$ of the support–kernel SLD blocks (arXiv:2208.07386v4, Appendix E.5; arXiv:2609.35975v1, Theorem 3, read in full; both still current and not withdrawn). We rederived this criterion and its extension to $n$ copies. In exact arithmetic we recomputed $J$, the Choi-witness values $-6/5$ and $-3/10$ on local compressions of $H^{(1)}$ and $H^{(2)}$, and the identity between the full $192\times192$ operator $H^{(3)}$ and 10,164 weighted real product terms assembled from the two certificates. We then built the three-copy measurement numerically and obtained covariance $\tfrac{20}{57}I_3=J^{-1}/3$. No gap was found. The Lean file (Lean 4.36.0, not rebuilt) checks the algebraic certificates only, so no badge is given. Searches of arXiv, trureturing, formal-conjectures, the KitaKen1 repositories, sparklesviii23, n1stal, formal-papers, openai/math and anthropics/formal-math found no earlier three-copy example; the Palomar registry could not be reached. **Decision:** PN6 is marked Claimed solved. AI use: Gemini (manuscript, Lean) and ChatGPT (review, submission), as stated in the issue.

## E9 · Entanglement cost of the antisymmetric state (issue #113)

Ximing Wang claims that the normalized antisymmetric state α_d costs exactly one ebit for every d ≥ 2, the value Christandl, Schuch and Winter left open (they proved E_C ≥ log₂(4/3); only d = 3 was known, by Yura). The core theorem bounds the reduced purity of every unit vector in a product of n antisymmetric subspaces by 2^{-n}, with arbitrary local dimensions. Rényi-2 entropy then gives E_F = n on every product of antisymmetric states, and regularization (Hayden–Horodecki–Terhal) gives the cost (release antisymmetric-ququart-exact-cost-v1.10.0, commit 0ece78b).

**Checks.** The proof spans three notes of the release: a dimension-four Gram theorem, its transport to all dimensions by averaging over four-planes, and new bounds on the exterior-fourth swap term. All three were read line by line and every step was rederived, with no gap found. Independent scripts confirmed the Gram and sector identities exactly and tested each intermediate inequality on random and optimized inputs. An adversarial maximization over 20 lists of local dimensions, with two to four factors, never exceeded 2^{-n}. The restriction to d ≤ 17 for arbitrary companions was confirmed in exact arithmetic; the cost result does not use it.

**Literature.** No earlier proof was found on arXiv or in the watched repositories.

**Edits.** New progress item and evidence on E9; one line on E17. The status stays Improved, with no Lean badge: the Lean files cover only the final arithmetic. The author states that the work is AI-assisted and that ChatGPT helped prepare the submission.

## E9 · Regularized relative entropy of the two-qutrit antisymmetric state (issue #114)

Ximing Wang proves that the regularized relative entropy of entanglement of the two-qutrit antisymmetric state α₃, against separable states, equals its two-copy value per copy, ½log₂3 ≈ 0.792. Equivalently, n uses of the qutrit Werner–Holevo channel have maximal output operator norm 3^{-m} for n = 2m and 3^{-m}/2 for n = 2m+1 (release qutrit-werner-holevo-all-tensor-powers-v1.0.0, commit fc58968). Zhu, Chen and Hayashi had derived the one- and two-copy values and asked for the regularized one; the PPT version, log₂(5/3), was known from Audenaert et al., so the two regularizations now differ already at d = 3.

**Checks.** The five-page proof was read line by line, with no gap found: an exact third-moment bound on SU(3), a de Finetti argument that finds a nearly separable site, and a supermultiplicativity step that gives exact values at every finite number of copies. Independent scripts recomputed the injective norms up to five copies (lower bounds only), tested the moment bound adversarially (maximum ratio 2, as claimed), checked the calibration identities on an actual maximizer, and checked the relative-entropy identity, which is already in Christandl–Schuch–Winter and Zhu–Chen–Hayashi, for one and two copies. The Lean files (added at commit 3639183) cover only the finite algebra and take the analytic steps as hypotheses; no badge.

**Priority.** No antecedent found on arXiv or in the watched repositories. Status unchanged (Improved).

## N22 · Projective simulation in large dimension (issue #115)

**The claim.** Ximing Wang (`vexpaer`; release v1.2.0, commit 0d75a46) presents three manuscripts as progress related to N22 that leaves the qutrit and ququart questions open. The first proves that every finite POVM in every dimension is projectively simulable at visibility 1/15, and at 17500/259863 ≈ 0.0673 asymptotically. It reuses the dimension-deficient dilation of Kotowski and Oszmaniec, but each group measurement receives only the noise missing outside its span, and the unused outcomes pool into one scalar failure effect. The second shows that highly flagged measurements have worst visibility exactly 1/4 in the limit, so the unrestricted worst visibility has limsup at most 1/4. The third computes the limiting visibility of flagged Gaussian measurements at each flag-to-core ratio.

**Checks made here.** The 1/15 argument was rederived line by line, with the partition theorem of Marcus, Spielman and Srivastava as its only outside input. Its 2,977-case certificate and tail bounds were recomputed exactly, with direct enumeration up to d = 1500. The pooled repair was assembled from explicit projective measurements on 60 random POVMs and reproduced the depolarized target to 4×10⁻¹⁶. The flagged lower construction was checked exactly on small cores, and the Gaussian curve was recomputed numerically. The random-matrix estimates behind the 1/4 upper bound were read but not rederived. Kotowski and Oszmaniec (arXiv:2501.09339v1) were read in full. The bound of 0xVora remains stronger for d ≤ 25. The Lean files cover the arithmetic only; they were inspected but not built.

**Status.** Open, unchanged; recorded as related progress. Zixuan He's Zenodo note, credited by the author for the 5/8 bound, could not be opened and is not cited.

**Provenance.** The issue states that the manuscripts are AI-assisted research by the author and that ChatGPT helped prepare the report.

## A32 · A correctable qubit on six levels (issue #116)

**The claim.** Bowei Liu submits a consequence of his preprint arXiv:2612.14414v1, reviewed above with the arXiv listing: the products of a two-dimensional error space, with the identity, span at most five dimensions, so the sharp rank-two compression theorem gives every such space on six levels a correcting qubit, and c(2,6) ≥ 2. The issue takes the matching upper bound from Zhang's draft.

**Checks made here.** The paper was read in full and the second-order argument checked line by line, including the quaternionic dimension count. A rank-two code was found numerically for 100 random and 60 adversarial error spaces on six levels. The upper bound was also proved directly: Weaver's Proposition 2.1 (arXiv:1802.07394v1, read in full), applied to the three-block error space A = P₁ + P₃, B = P₂ + P₃, gives c(2,6) ≤ 2. The same construction gives Zhang's bound c(e,n) ≤ ⌈n/(e²+1)⌉ and c(e,e²+1) = 1, so the qubit threshold n ≥ e² + 2 is exact.

**Lean.** The Lean sources at commit d24cc46 state the compression theorem and its operator-system corollary; static inspection found no sorry or added axiom, and the build was not rerun. The Knill–Laflamme step and the value c(2,6) are outside the formal statements. No badge.

**Edits.** The Liu item of A32 credits the issue and records the upper-bound check; Weaver is added to the references. The status stays Claimed solved, from Zhang's draft. The result is on arXiv, so it is credited in the README rather than on the Contributors page.

**Provenance.** Liu states that Claude assisted with the proof and Lean formalization, and Codex with checking, literature review, exposition, identifying the six-level case and preparing the report.

## F12 · Reversible maps of the two-disk spectator models (issue #117)

Bowei Liu's report "A reversible entangling gate and a spectator that cannot interact" (commit bc712a4) gives a counterexample to F12 in which Alice holds a qubit tensored with a spectator whose states are pairs of points in two unit disks, and Bob holds a qubit. A two-qubit gate creates a Bell pair, and four spectator preparations with Wang's square relation exclude a quantum representation. This construction was published by Jaime Nistal on 4 December 2026 (conjecture-lab, commit 402cc79, with a Lean formalization) and recalled in his note of 9 December; Liu reports that he found it independently, and it is recorded as a rederivation.

The new result is a classification. For any number of two-disk spectators and one d-level quantum system, d ≥ 2, in the minimal tensor product, every affine automorphism permutes identical spectators and acts on each factor separately. The smallest face containing two pure states is a Bloch ball, a disk or a product of disks, or a segment, according to which factors differ, so automorphisms preserve the factors. Hence no reversible map couples a spectator to the quantum system. The report was read in full and the proof reconstructed step by step. Independent code checked the test functional of the segment faces and found automorphism Lie algebras of dimensions 9, 19, 11 and 33 in four cases, as the theorem predicts. No Lean. The result is recorded as progress; the status stays Claimed solved.

While checking priority we found that Nistal's earlier version of 4 December predates the note of 9 December cited by the entry and is formalized in Lean; the claim and the Lean line are updated accordingly. At the maintainer's request F12 receives the Lean verified badge on the basis of this formalization; the build was not rerun here and is to be reproduced locally.

**Provenance.** Liu states that OpenAI ChatGPT assisted in developing the construction, the proof about faces and the draft, and OpenAI Codex with reference checks, manuscript preparation and the submission.

## C6 · Entanglement-assisted Shannon capacity below the Lovász number (arXiv:2612.15316v1)

**The claim.** Yinan Li (Wuhan University), "Entanglement-assisted Shannon capacity can be smaller than the Lovász theta function". Starting from a trace-norm form of the Rényi parameter ϑ₂ of Mghirbi and Douglas, Li relaxes the positive semidefinite matrix to a Hermitian one and obtains a graph parameter O(G). It is multiplicative under the strong product, additive under disjoint union, equal to m on the edgeless graph on m vertices, and monotone under entanglement-assisted cohomomorphisms; hence Θ\*(G) ≤ O(G). Hermitian fitting matrices give O(M) ≤ (133 + 4√33)/5 ≈ 31.20 < 55 = ϑ(M) for the McLaughlin graph and O(G_q) < q³ + 1 = ϑ(G_q) for the point graphs of the generalized quadrangles Q⁻(5, q), q ≥ 3 a prime power. Consequences: Θ\*(M ⊠ M̄) = 275 > Θ\*(M) Θ\*(M̄), O and ϑ are incomparable, the rank version of O is the complex fractional Haemers bound, and Schatten-p versions O_p give uncountably many distinct upper bounds.

**Checks made here.** The paper was read in full. The trace lemma (Gram–Schmidt and Ky Fan), monotonicity, multiplicativity, additivity and the fitting-matrix bound were checked line by line, with no gap found. The McLaughlin value and the Q⁻(5, q) bounds were recomputed for q = 3, 4, 5, 7, 8, 9, including the diagonal of the positive spectral projection. The strongly regular parameters used are standard and were not recomputed from a construction of the graphs.

**Priority.** The paper notes that Erald Cala independently derived O(G) and the separation in a release outside arXiv (Information Composition, Release 001). That page is blocked from this session; it is listed in `manual_todo.md` and not cited.

**Provenance.** Li states that the main results were obtained in conversations with ChatGPT 6.2 Astra and Sol, that he verified all AI-assisted content, and that he wrote most of the paper.

## E31 · Classical key-distillation thresholds (arXiv:2612.15380v1)

**The claim.** Shi, Ling, Gu, Du and Ma, "Tight error tolerance thresholds for quantum key distribution", prove the Bell-diagonal criterion (q₀ − q_z)² > (q_x + q_y)(q₀ + q_z) for a positive key rate under general classical postprocessing of the prescribed outcomes (Theorem 1). This gives 1/5 for BB84 with equal error rates (Theorem 2) and (5 − √5)/10 for the six-state protocol. The criterion is the one of Mishra and Senthilkumar. Two results are new for E31:

- Quantum processing at one end, with the other party measuring in the prescribed basis, leaves both thresholds unchanged (Corollary 1, by a one-page dephasing argument).
- Bilateral parity checks on two qubits per party, followed by classical advantage distillation, reach the full LOCC key region max q_μ > 1/2 (Theorem 3). This concerns key, not distilled entanglement.

**Method and priority.** The converse compares Eve with an erasure observer through a channel-order lemma: H(U|QC) ≤ H(U|LC) for every input and reference exactly when the erasure probability is at least the squared overlap. Preshared randomness is charged to the net rate through H(W|t). The erasure observer plays the role of the auxiliary variable J of the earlier preprints. The note added calls Sun–Bhatti–Elkouss (v2) and Mishra–Senthilkumar independent work and states that their arguments do not cover protocols with preshared randomness. That remark was not checked against those papers. By date, priority stays with Sun, Bhatti and Elkouss for the six-state protocol (27 November), and with Mishra–Senthilkumar and Sun–Bhatti–Elkouss v2 for BB84.

**Checks made here.** The main text and the supplement were read in full. The following were checked numerically: the vanishing of the threshold gaps at 1/5 and q\*, the order lemma at ε = s² on 3,000 random instances (with the failure for ε < s²), the dephasing identity of Corollary 1, and the formulas of the parity-check recursion.

**Provenance.** The authors state that generative AI tools, including DeepSeek, assisted with the derivation of Theorem 1 and the revision.

## A32 · Tough error models (Zhang, review draft v1.1; arXiv:2612.14414v1)

**The claim.** Bowei Liu (Princeton), "Rank-two scalar compressions and the dimension threshold for a correctable qubit". Any m Hermitian n × n matrices have a common rank-two projection P with PA_jP = λ_jP whenever n ≥ m + 2, and the diagonal algebra shows that n = m + 1 can fail. So every operator system of dimension at most n − 1 has a correctable qubit; for A32, c(e, n) ≥ 2 once n ≥ e² + 2, because span{I, A†B} has dimension at most e² + 1 (n ≥ e² + 1 suffices for the Kraus operators of a channel, whose products span I). A first draft of this report wrote n ≥ e² + 1 for arbitrary error spaces; Zhang's model at n = e² + 1 shows that this is false, and the entry was corrected. This also gives Weaver's lower quantum Turán number T↓(n, 1) = n. The proof minimizes the squared traceless parts of the compressions. At a stationary frame with positive loss, the quaternionic structure of i × (traceless 2 × 2 Hermitian) gives four directions whose second variations sum to −4 f₀.

**Checks made here.** The paper was read in full and the proof checked: the second-order expansion, the dimension count dim U ≤ 4(m − 1) < 4(n − 2), and the averaging identity Σ_u uKu† = 2 tr(K) I. A numerical search found common scalar compressions for random families at n = m + 2 (m = 3, 4, 6) and a failure at n = 4 for m = 3. The Lean repository is outside this session's GitHub scope and was not inspected.

**Zhang's draft.** Liu cites Yuxuan Zhang, "Scalar compressions and asymptotically optimal tough error models" (version 2.0, 16 November 2026), on the author's website, whose host is blocked from this session. The maintainer supplied version 1.1 (13 November 2026, 7 pages, marked "Review draft: independent proof and prior-work review pending"), which was read in full; version 2.0 was not read and stays in `manual_todo.md`. Theorem 1.1 states max(1, ⌊(n+1)/(e²+1)⌋) ≤ c(e, n) ≤ ⌈n/(e²+1)⌉ for 1 ≤ e ≤ n², a gap of at most one, so c(e, n) = n/(e²+1) + O(1). This answers the question of A32 at the exponent 2 on both sides: the lower bound beats the Knill–Laflamme–Viola order n/e⁴, and the explicit models have largest code o(n/e). The definition matches the entry's (arbitrary e-dimensional space, no normalization). A32 therefore becomes Claimed solved.

The lower bound (Theorem 2.1) says that an operator system of dimension D has a rank-k scalar compression when 2 ≤ k ≤ n and n ≥ Dk − 1. Checked step by step: the horizontal-gradient condition Σ H_j X T_j = X S with S = Σ G_j T_j Hermitian; the kernel argument rank M ≤ Dk − 2 from a traceless Hermitian block of rank at least two; the exact identity (2.9) for the column rotation toward a vector y orthogonal to X and every H_j X; the second derivative F_a''(0) = 4 Σ_j [h_j (T_j)_aa − (G_j T_j)_aa]; and the sum over a, which gives −4F. Corollary 2.3 follows with D ≤ e² + 1. The upper bound (Section 3) uses e² + 1 balanced coordinate blocks labelled by 0 and the rank-one spanning vectors u_i, u_i + u_j, u_i + iu_j; identities (3.3) to (3.5) put every block projection in span{I, A_i†A_j}, and the block-rank argument (Proposition 3.1, proved in the draft) bounds every code by the largest block. The gap count of Section 4 was redone.

Numerical checks (`check_zhang.py`, output kept with the reading notes): the loss F reaches 10⁻¹⁶ at n = Dk − 1 for random systems with (D, k) = (3, 2), (3, 3), (4, 2), (4, 3), (5, 2); for (e, n) = (1, 4), (2, 5), (2, 6), (2, 10), (2, 13), (3, 10), (3, 23) and example (3.8), span{I, A_i†A_j} has dimension t, the number of blocks, so it is the block-diagonal algebra and the largest code is ⌈n/(e²+1)⌉; the gap is at most one for e ≤ 6, n ≤ 400.

**Liu and Zhang together.** At rank two, Liu's threshold n ≥ D + 1 improves Zhang's n ≥ 2D − 1. It closes every pair with e² + 2 ≤ n ≤ 2e² + 1, where Zhang's bounds are 1 and 2: there c(e, n) = 2, including c(2, 6) = 2, which Zhang leaves open. The first undetermined two-error value is c(2, 11) ∈ {2, 3}. Issue #116, by Liu, concerns c(2, 6) and is reviewed separately.

**Priority.** No antecedent in the-omega-institute/trureturing, sparklesviii23/solved-conjectures, anthropics/formal-math or this repository's issues (searches for "tough error", "scalar compression", "A32"). The other watched sources remain out of reach, as above.

**Provenance.** Version 1.1 of Zhang's draft states nothing about the use of AI tools; it is hosted under an "agentic-research" section of the author's website. The entry records the absence of a statement, which is not evidence of no AI use. Zhang names Weaver, Li–Tam, Allen–Kornell and Reimpell; the entry does not cite them, since they were not read here.

**Provenance.** Liu states that Claude (Anthropic) was used to develop the proof and its Lean formalization, and Codex (OpenAI) to check the source, review the literature and revise the exposition.

## A6 · A subexponential ground-energy algorithm (arXiv:2612.15446v1)

**The claim.** Guo, Cheng, Rebentrost and Pan, "Classical algorithms for quantum many-body systems in equilibrium". For any k-local Hamiltonian on n qubits, or on fermions with parity-preserving terms, a deterministic algorithm estimates the ground energy to additive error εM, with Σ‖h_j‖ ≤ M < 3Σ‖h_j‖. It runs in time 2^{O(n/√log n)} and polynomial space at fixed k and ε, with no assumption on degree or geometry. With the normalization 0 ≤ h_i ≤ I of the entry, this is constant energy-density accuracy. The partition function is estimated to relative error ε when βM = O(n). The result refutes the quantum gap exponential-time hypothesis of Buhrman et al. The authors do not claim to refute quantum PCP. They deduce that, under a 2^{Ω(n₀)} hardness assumption, no quantum PCP reduction can output o(n₀√log n₀) spins.

**Checks made here.** The paper (3,514 lines) and its bibliography were read in full. The signed crossing identity was checked on all sixteen assignments. The second moment e^{(βM)²/4L}Z, the error and regret bounds, the balancing of exponents and the singlet example were rederived. The subexponential factor comes only from a tensor-contraction theorem imported without proof from three sources:

- OpenAI's manuscript refuting the Exponential Time Hypothesis (openai/math, Theorem D.1);
- Wu and Wang (arXiv:2611.02560);
- a Hexagon preprint authored by Claude.

Its recursion branches only once ⌈log s⌉ ≥ 131,072, so the gain is purely asymptotic. That theorem was not checked. The status of the OpenAI manuscript (history.md) could not be checked from this session; on 8 November it was neither withdrawn nor revised. The A6 item states this dependence, and `manual_todo.md` asks for the status check before the item is kept.

**Provenance.** The authors state that they originated the approach and that Gemini Carbon and OpenAI Astra assisted only with the theorem proofs.

## N10 · Contextuality suffices with noncontextual ancillas (arXiv:2612.13818v1)

**The claim.** Shiroman Prakash, "Contextuality suffices for quantum computation with noncontextual ancillas". For qudits of odd prime dimension, the free operations are stabilizer operations plus the preparation of Wigner-positive states of at most two qudits. These remain efficiently simulable, yet copies of any contextual (Wigner-negative) state give universal quantum computation. Teleportation through the ancillas isolates, amplifies and converts the violation of the Howard et al. noncontextuality inequality into a magic state. In the usual model this activates bound magic: the undistillable set is neither convex nor closed under tensor products. Sufficiency holds in this enlarged model only, and qubits are not treated, so A39 is unchanged.

**Checks made here.** The main text, Methods, supplement and bibliography were read in full. Checks for d = 3, 5, 7 covered the Wigner kernels, the complete positivity of the four maps, the teleportation identity and the qutrit amplification rounds (Λ(3/4) = 455/512 exactly). The text mentions ancillary files, but v1 contains none. The paper cites de Silva–Zurel (arXiv:2612.01428) and Kitzinger–Eisert–Kunjwal (arXiv:2611.34872, qubit examples); neither was read, and neither is cited.

**Provenance.** Prakash states that he used Claude Opus 5.5 (Anthropic) and checked all statements.

## arXiv listing of 10 December 2026

The announcement of Thursday 10 December 2026 was collected in sixteen categories (quant-ph, math-ph, hep-th, gr-qc, hep-lat, cond-mat.str-el, cond-mat.stat-mech, cond-mat.quant-gas, cond-mat.dis-nn, cs.CC, cs.IT, cs.DS, math.OA, math.SP, math.PR, math.FA). This gave 682 listing rows, of which 322 distinct new submissions and cross-lists and 216 replacements. All titles were screened, a keyword pass ran over all abstracts, 22 abstracts were read and five papers were read in full (above).

- No change, abstract level, not cited:
  - 2612.15452 (QNC⁰ against AC⁰[p], not the QAC⁰ question of A20);
  - 2612.13849 (entanglement depth of noisy GHZ states);
  - 2612.15078 (private-capacity superactivation with separable inputs, C5);
  - 2612.14056 (quantum Tanner codes, not locally testable);
  - 2612.15229 (fermionic Hardy inequalities, no entry);
  - 2612.15306 (complex Hadamard matrices of order 17);
  - 2612.13839 (catalysed Clifford+T synthesis);
  - 2612.14324 and 2612.13997 (monitored circuits);
  - 2612.15001 (entropy contraction for bimodule quantum Markov semigroups);
  - 2612.14552, 2612.15335, 2612.14154 and 2612.15123.
- Not an entry: 2612.13799 (Wagner et al.) describes the OpenContexts database of open problems in generalized contextuality. It is a possible cross-reference catalogue for `crossrefs.js`, not added here.
- No new-entry candidate.

## Versions of cited sources

The arXiv identifiers cited in `app/data` were compared with the replacements of the day. Three cited preprints have new versions, a fourth had an unreviewed version of 3 December, and none is withdrawn (all 1,437 new-style identifiers were queried):

- **C12**: An and Lee, 2607.15947v2 (9 December), read in full and compared with v1. The subtitle "The Qutrit Case" is dropped. v2 keeps the v1 result that one-copy-undistillable maps are the largest qutrit partner of the Schmidt-number-two cone. It extends this result to the cone σ + τ^Γ, which contains Choi matrices of Schmidt number three, and gives counterexamples for d ≥ 4. It adds analogues under symplectic, orthogonal, exceptional SO(4) and conjugate diagonal unitary covariance. v2 adds an AI-use statement (ChatGPT, GPT-5.6 Sol and GPT-6); v1 had none. The C12 item, reference and provenance were updated. v2 also cites an OpenAI manuscript on a PPT² counterexample in dimension ten, which was not read here.
- **F9**: Cheng, 2611.10615v3 (9 December). The title becomes "Simulating the quantum switch and Stinespring dilation with quantum circuits is too inefficient to be possible", and the paper adds a section applying the no-go results to protocols with Stinespring dilations. The exact no-go theorem file is unchanged, and the arXiv comment states that the results were already in v2. The link stays on v2 and the reference notes the v3 title.
- **C15**: Lami, 2610.12454v2 of 3 December, missed by earlier reports. Version 2 proves, with the Hadamard three-line theorem, that squashed entanglement bounds PPT distillable entanglement as an exponential strong converse. At antisymmetric weight 25/27 the separation from the regularized Rains bound needs no numerical certificate, and a quadratic converse extends it to every entangled qutrit Werner state. The certified bounds of v1 at weight 25/26 are kept. Half the mutual information at 25/27 was recomputed here. The entry's "Theorem 3" referred to v1 and is reworded; the provenance is updated (same statement). A note added in v2 mentions an independent proof by Wilde, which was not read and is not cited.
- **PE2**: the proposal's links to An and Lee move to v2, with a sentence noting that their obstruction for d ≥ 4 composes a PPT channel with a Schmidt-number-two channel, not two PPT maps.
- **M6**: Xu, 2612.10362v2 (9 December). Editorial clarifications and new citations only; statements unchanged. No edit.

## Watched repositories and AI laboratories

- **No antecedent** of the results above was found in the-omega-institute/trureturing, google-deepmind/formal-conjectures, sparklesviii23/solved-conjectures, n1stal/conjecture-lab (apart from Nistal's F12 notes, discussed under F12), openai/math, anthropics/formal-math or the formal-papers shards. The searches covered every arXiv identifier and keywords of each issue and listing paper. KitaKen1's repository list and the newest repositories of the three laboratories could only be searched by keyword, and the Palomar registry could not be reached from these sessions.
- **formal-papers.** Since commit 96de76a, formal-papers-2026 received four commits (3027a24, b2d9128, 90c306c, c246d1e), and every shard had removals on 9 December. All formalizations linked from the catalogue are still found by code search, and none reports a refutation beyond the known N19 case. openai/math (last commit 4 December), anthropics/formal-math (2 December) and alphaproof-nexus-results are unchanged.
- **Formal Conjectures.** Lean statements of IQOQI problems 15 (E19) and 40 (M14) were merged on 10 December (commits b1d6105 and b1c0814) and are now linked from the Lean formulations of both entries. Problem 40 records the upper refined Bessis–Moussa–Villani bound as false, in agreement with M14. Pull request #7600 now links release v1.1 of the Hertaspace SIC formalization (N1); the link was not updated, because the repository could not be read. Other quantum pull requests (AME(4,d) for odd d, Krenn–Gu over nonnegative reals) restate known results.
- **trureturing.** Of the issues and pull requests opened on 9 and 10 December, only #42032 and #42047 cite a catalogue source, Fedida and Kent (F14); they bound an averaged null-energy integral in a first-order model, which leaves F14 unchanged.
- **Other watched accounts.** conjecture-lab has no commit after the 82 of 9 December, KitaKen1 no relevant new repository, and solved-conjectures no new quantum item bearing on these issues.

## Contributors

New contributor credited in the README and on the Contributors page: xishan2024 (N21). Ximing Wang receives three Contributors items (E9 twice, N22) and a README credit for the proposal PN6. Bowei Liu receives a Contributors item for F12 and a README credit for A32, whose result is on arXiv.
