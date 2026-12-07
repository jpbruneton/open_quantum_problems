# Literature update, 7 December 2026: issues #97 and #99, the PN4 research note and the arXiv listing of 7 December

Two new submissions were open on 7 December. Issue [#97](https://github.com/jpbruneton/open_quantum_problems/issues/97) from JacobRuddiman is a claimed full solution of the isotropic half of N21, accepted as a claimed solution. Issue [#99](https://github.com/jpbruneton/open_quantum_problems/issues/99) from Heming Xiao claims E27 at Schmidt rank seven on every qubit bipartition, accepted as progress; the maintainer delegated this decision to the review. With the Werner claim of Zhang and Chen already in the entry, both thresholds asked for in N21 are now claimed, and the entry moves from Improved to Claimed solved. No pull request was open. The same day, a site research note settles the proposal PN4. The arXiv listing of 7 December brings progress on E31 and QG4, and new versions of the sources cited in E32 and A38; it is described at the end.

This is an AI-assisted technical review, not an independent human expert assessment.

## Decision

| Issue | Target | Change | Formal scope |
| --- | --- | --- | --- |
| [#97](https://github.com/jpbruneton/open_quantum_problems/issues/97) | N21 | Claimed solution of the isotropic half; status Improved → Claimed solved | No Lean formalization |
| [#99](https://github.com/jpbruneton/open_quantum_problems/issues/99) | E27 | Progress (status stays Improved); residual and priority wording revised | Full rank-seven statement formalized by the author; not rebuilt; no badge (progress only) |

## N21 · Isotropic qutrit steering (issue #97)

**The claim.** For every η ≤ 5/12, the two-qutrit isotropic state admits a local-hidden-state model for all POVMs, including POVMs with continuous outcomes. Since Wiseman, Jones and Doherty proved that the state is steerable with projective measurements above 5/12, the POVM threshold equals the projective one. The source is the manuscript *Exact POVM Steering Bound for Two-Qutrit Isotropic States*, read at [commit 4333415](https://github.com/JacobRuddiman/qutrit-iso-steering/tree/4333415b78f376b8a1aca5e74d3bb0162cc62c84) with the Zenodo record [10.5281/zenodo.24931203](https://doi.org/10.5281/zenodo.24931203).

**The construction.** With Haar-distributed hidden states, it suffices to construct, for every rank-one POVM {3p_a P_a}, a label A and a standard complex Gaussian vector Z on C³ with E[ZZ†1{A=a}] = p_a(7/12 I + 5/4 P_a). The pair (A, Z) is the output of a jump process. Births choose a pair of frame vectors with weight 3p_j p_k(1 − c_jk), where c_jk is their squared overlap. The process contracts as z′ = −z/8 and gives tangential kicks along the normal of each pair plane, at rate proportional to 1/4 + 3/8(X_j + X_k). The label is soft, with bias √(1 − c_jk). The output is exactly Gaussian at every step size h, the labelled moments converge to the target as h → 0, and weak-* compactness of the response functions gives an exact model.

**Checks made here.** The manuscript and its supplement (S1–S8) were read in full. The following steps were rederived by hand:

- the Gaussian reduction (Lemma 1), including 0 ≤ q ≤ 1 and the identification with Bob's assemblage at η = 5/12;
- the pair identities, Σ_k p_k C_jk = (I − P_j)/3 and Σ π_jk u u† = I/3;
- the closed moment equation, with generator L(M) = −M/4 + (1/4 + 3/8 tr M) I/3 − (3/8) D(M), which the target satisfies term by term against the birth moments p_a(11/32 I + 25/16 P_a + 15/32 F_a);
- the adjoint identity γ(f − L_h f) = σ_h(f) behind exact Gaussianity. This includes the Jacobian of the jump map, the factor e^h/(e^h − 1) and the cancellation 1 − 3/4 − 1/4 = 0. Since the total jump rate grows only linearly in |z|², the jump times do not accumulate.

The birth moments were checked numerically, independently of the author's code. The per-plane formula agrees with a Monte Carlo of 5×10⁷ samples to 2×10⁻⁴, while a variant with the wrong label bias is off by 1.6×10⁻³. The sum over partners agrees exactly, to 10⁻¹⁶, on five random tight frames, and the full birth moments agree on the Hesse SIC and on random frames with 4, 5 and 7 outcomes. The minimal-solution comparison of Supplement S4 and the continuous-outcome closure of S6 follow standard patterns; they were read but not rederived line by line. They are the points the author also asks a human referee to check first.

**Consistency.** The result is consistent with Wang's model up to 0.3547 (issue #86). Like that model, it contradicts the threshold near 0.3 that Jia et al. conjectured from learned models; their method certifies only unsteerability. The manuscript says it appears to settle at d = 3 the geometric inequality that Zhang (arXiv:2607.27757) left open for d > 2, but adds that this was not checked against his exact formulation. The catalogue does not record that statement.

**Priority.** No antecedent was found:

- `the-omega-institute/trureturing`, issues and pull requests: only an unrelated hit (#20336);
- `sparklesviii23/solved-conjectures`: no hits;
- `google-deepmind/formal-conjectures`, pull requests: no hits;
- `KitaKen1` repositories: no hits.

The searches used the keywords "isotropic steering POVM", "5/12 steering", "quant-ph/0612147" and "isotropic qutrit local hidden state".

**Provenance.** The author states that the construction, the proof, two AI referee reports and all numerical checks were produced by AI agents (Claude Opus 5.5 and Fable 5.2, in the Claude app with local file-system access) under the author's direction. The author also states that no human expert has reviewed the proof. This statement is recorded in the entry's provenance.

## E27 · Rank seven on every bipartition (issue #99)

**The claim.** For every state of Schmidt rank seven, on any pair of qubit registers, equal or unequal, the sorted computational-basis representative minimizes the stabilizer 2-Rényi entropy over all complex local unitaries. The minimum has a closed form: the optimal stabilizer purity is 7(Σt²)² − 6Σt⁴ + 168 Σ_F Π_{i∈F} t_i, where the t_i are the Schmidt probabilities and F runs over the seven four-element subsets of {0,…,6} whose binary labels have XOR zero. The source is the preprint *Exact nonlocal stabilizer Rényi entropy at Schmidt rank seven*, read at [commit 04896ee](https://github.com/heming-xiao/rank-seven-stabilizer-entropy/tree/04896eee2c449fdaa7e0fa98652afdd1f47dfd18) (tag v3.1, 22 November 2026), with the Lean archive [10.5281/zenodo.24421820](https://doi.org/10.5281/zenodo.24421820). The 6 December report had listed this preprint in `manual_todo.md` without reading it in full. It has now been read in full, and the item is closed.

**The argument.** There is no reduction to two three-qubit registers. Sierant's paired reduction and sector decomposition, together with his rank-seven compression bound, turn the problem into an inequality 168E ≤ 𝒟 + 96𝒟_F, between an exterior overlap gain E and two nonnegative defects. Its coefficients do not depend on the register size. A computer-assisted interval cover establishes the inequality. The five-page manuscript is an outline: the detailed argument is spread over about 75 AI-written notes, which were read but not checked line by line.

**Checks made here.**

- **Lean statements.** The formal statements and every definition behind them were read. They state the result for every register pair that supports rank seven, over all of U(2^{n_A}) × U(2^{n_B}), and with the standard normalization. Their "seven-term Schmidt form" input allows arbitrary complex frames, so it is no restriction. The interval cover is proved inside Lean, and Sierant's results do not enter as hypotheses. Static inspection of the 5,683 source files found no `sorry`, `admit`, `native_decide` or added axiom. The archive is identical to the Zenodo record. The build (about 9.5 hours) was not rerun; the only reported rebuild was made by an AI agent at the author's request.
- **By hand.** The padding for unequal registers, the paired Cauchy–Schwarz reduction and the independence of the coefficients 168 and 96 from the register size were checked.
- **Numerically, with independent code.** The closed form agrees with direct summation to 2×10⁻¹⁵. Gradient ascent over both local unitaries, with six starts per spectrum, never exceeded the computational-basis value: 24 spectra on 3+3 qubits, 11 on 3+4, 2 on 4+4 and 2 on 3+5. The larger samples are small because of the machine's resource limits.

**Relation to the other contributions.** Kang's formula for at most 3+3 qubits (issue #91) reduces to this one when the eighth Schmidt coefficient vanishes. Kang's rank-eight result is not covered here, so the two contributions are complementary.

**Priority.** The first public draft of this preprint (a GitHub prerelease of 19 November 2026) already claimed the theorem, and the complete Lean archive was published on 21 November. It therefore precedes the research note directed by Aryan Singh (26 November 2026) and Kang's issue #91 (6 December). The E27 sentence that credited the Singh note with first obtaining rank seven on 3+3 has been reworded, and Kang's card on the Contributors page now mentions the earlier preprint.

No other antecedent was found:

- `the-omega-institute/trureturing`: only the α = 1/2 counterexample already credited;
- `google-deepmind/formal-conjectures`: no hits;
- `sparklesviii23/solved-conjectures`: no hits;
- `KitaKen1` repositories: no hits;
- a GitHub-wide repository search: only later or conditional work;
- arXiv: no hits.

**Provenance.** Heming Xiao gives his name. He states that he initiated and directed the project, and that OpenAI Codex agents using GPT-6.2 Sol and GPT-6.2 Astra developed the arguments, the Lean proof, the verification code and the manuscript. A separate Astra agent reproduced the Lean build. He states that he has not personally verified the complete proof, and that independent human expert review is pending. The statement is recorded in the entry's provenance. The archive's licence restricts redistribution of adapted versions, so the catalogue links to it and does not mirror it.

**Residual.** The first open cases are now Schmidt rank eight in registers larger than three qubits, and rank nine.

## PN4 · Site research note

The research note [`six-mub-entropy-ququint`](https://github.com/jpbruneton/open_quantum_problems/tree/main/research/entries/six-mub-entropy-ququint) proves the following. For every state of C⁵ and every complete set of six mutually unbiased bases, the six Shannon entropies sum to at least 6 + 5 h((5+√5)/10) ≈ 10.2524 bits. Exactly 300 pure states attain this value.

The proof is computer-assisted:

- symmetries reduce every pure state to one chart;
- an analytic local inequality covers a neighbourhood of the minimizer;
- an exhaustive integer branch-and-bound proves strict inequality on the rest of the chart. It visits 915,358,860 boxes and was replayed in full in a separate session, with a byte-identical transcript.

**Internal review.** An internal review rederived the analytic steps and replayed 23 tiles. With an instrumented copy of the checker, it also tested the integer bounds at 18.2 million random points, and found no error.

**Priority.** A priority search found no earlier proof. Fiorentino and Weigert (J. Phys. A 55, 495305, 2022) had shown that the same 300 states minimize the total support over the six bases; the note cites them.

**Superseded partial results.** The dimension-five material of the ququart note `complete-mub-entropy-ququart` is superseded. That material was the non-tight bound 10.2205 bits of 23 November and the two-component minimum and local minimality of 27 November. It was removed from that note and its checkers, which now cover dimension four only. The two-component theorem and its proof are now in the new note, which no longer depends on the old one. Earlier versions remain in the repository history.

**Status.** The proposal PN4 is marked Claimed solved. The proof strategy and the checker were produced by the AI system Astra; Opus 5.5 replayed the certificate and wrote the manuscript.

## arXiv listing of 7 December 2026

The arXiv announcement of Monday 7 December 2026 was collected in quant-ph, math-ph, hep-th, gr-qc, hep-lat, cond-mat.str-el, cond-mat.stat-mech, cond-mat.quant-gas, cond-mat.dis-nn, cs.CC, cs.IT, cs.DS, math.OA, math.SP, math.PR and math.FA, new submissions and cross-lists. After cross-list duplicates were removed, 372 distinct records remained. They were screened by title and abstract against every active entry and proposal. Four papers were selected and read in full from their LaTeX sources, appendices and bibliographies included. The abstracts were also searched for newly stated conjectures and open questions that could become new entries; none qualified. The checks described are AI-assisted and were done for this review; they are not independent expert assessments.

### Status changes

None from the arXiv listing. E31 and QG4 gain progress; E32 and A38 are updated to new versions of their cited sources.

### Fully read sources

**E31 · Bound secrecy (progress).** Mishra and Senthilkumar, *Resolution of the BB84 bound-secrecy problem and exact limits of classical key distillation*, [arXiv:2612.06566v1](https://arxiv.org/abs/2612.06566v1) (3 December 2026; v1 only, not withdrawn), was read in full, supplementary material included. It extends the auxiliary-variable converse of Sun, Bhatti and Elkouss, which it credits, to every Bell-diagonal qubit source:

- **Qubit sources.** Classical two-way postprocessing gives zero key exactly when (λ1−λ2)² ≤ (λ1+λ2)(λ3+λ4), the complement of the advantage-distillation criterion.
- **BB84.** The classical threshold is 1/5, while the state is entangled up to 1/4. BB84 therefore has bound secrecy for 1/5 ≤ q < 1/4.
- **Qudits.** Isotropic qudit sources have the threshold (d−1)/(d+φ), and one qutrit noise family is also settled. For qutrit noise with unequal smaller phase weights, and for two-basis qudit protocols, the paper proves that the method cannot reach the threshold.

Checks made here:

- The lemma was rederived step by step and the qubit theorem by hand.
- From an explicit purification, 1,446 random Bell-diagonal sources gave no mismatch between the paper's criterion and its certificate.
- The BB84 attack was checked in both bases for q between 0.20 and 0.2499.
- The qudit certificate was checked in the full Hilbert space for d = 3 to 7, and its key identity to 50 digits for d = 3 to 16.

On the depolarizing line the construction coincides with the original one, so the six-state claim gains a second written verification, not an independent proof. The status stays Claimed solved, and the BB84 result answers part of the residual. BB84 achievability against all attacks rests on cited earlier work. The paper has no AI-use statement and links no code. E18 is unchanged: it concerns a classical eavesdropper.

**QG4 · Non-supersymmetric AdS instability (progress).** Menet, *Backreacted domain-walls in scale-separated AdS vacua*, [arXiv:2612.07967v1](https://arxiv.org/abs/2612.07967v1) (4 December 2026; v1 only), was read in full. It couples the calibrated D6-brane wall of skew-whiffed DGKT to gravity and the eight scalars of the four-dimensional effective theory.

- **Standard boundary condition for the axionic tachyon.** The wall stays planar and, at leading large-volume order, admits no finite-radius instanton.
- **Alternative boundary condition.** The wall becomes super-extremal. The resulting finite-radius wall is a saddle only within a two-parameter off-shell ansatz, with no negative-mode analysis and no decay rate.

The threshold (4/3)^{1/4}, the wall radius 4.72 and both Hessian determinants were rederived. Instability is not established. The paper reports that an AI solver agent assisted some calculations; this is recorded in the provenance. The paper's two descriptions of the scope of the Engelhardt–Nally theorem disagree, so QG4's sentence on that theorem is unchanged.

### Screened and not integrated

**Das and Sinha, arXiv:2612.06779 (QG2).** In D = 10, one of three truncations of their graviton S-matrix bootstrap gives α = 0.1385, below the type IIB value 0.138949. The authors themselves state that this is not a rigorous bound, and QG2 already records the extrapolated 0.124 ± 0.003.

**Yang and Gour, arXiv:2612.06433 (C1).** They find a one-half threshold for local additivity of the minimum output Rényi entropy. The α < 1/2 counterexample was reproduced, but no stated question or residual concerns local additivity.

**Abstract-level exclusions.** These are not cited in the catalogue, and none answers the statement of an active entry or proposal:

- interior eigenvalues of a many-body-localized chain (arXiv:2612.07200);
- perturbed scars in the anyon-Hubbard model (arXiv:2612.07243);
- a piecewise-linear quantum map (arXiv:2612.07485);
- the kagome thermal Hall effect (arXiv:2612.06856);
- a neural sampler for the doped Hubbard model (arXiv:2612.07215);
- verification of quantum sampling by nonlocal games (arXiv:2612.07873);
- operator-algebra inclusions and gapped phases (arXiv:2612.06409);
- classical algorithms against QAOA on cycles (arXiv:2612.06404);
- non-polyhedrality of the linear rank cone (arXiv:2612.07556);
- argument Legendre fiducials for SICs, which settles Khatirinejad's conjecture for one fiducial class (arXiv:2612.07706);
- a concurrence lower bound (arXiv:2612.06679);
- magic in the interacting Kitaev chain (arXiv:2612.07390);
- anyonic non-Clifford gates (arXiv:2612.07095);
- a strong converse for state redistribution (arXiv:2612.07895);
- the race-of-fuses model (arXiv:2612.07917);
- the graph Grothendieck constant (arXiv:2612.07715);
- multiparameter sensing (arXiv:2612.07464);
- agent-based code-distance certification (arXiv:2612.06857);
- an efficient pretty good measurement (arXiv:2612.07952);
- a conference-key protocol (arXiv:2612.07326);
- Regge-trajectory bounds (arXiv:2612.07430);
- four-dimensional photon and graviton bounds (arXiv:2612.07900);
- CHSH on Ising half-chains (arXiv:2612.06468);
- a proof of Chollet's permanent conjecture (arXiv:2612.07595), which does not bear on average-case permanent hardness;
- time-dependent Kohn–Sham well-posedness (arXiv:2612.07267);
- leakage of observables between algebras (arXiv:2612.07803);
- Krylov dynamics of horizon shear (arXiv:2612.07567);
- gravity algebras and classical dynamical black-hole entropy (arXiv:2612.07888, arXiv:2612.07079);
- confinement in 1+1 dimensions (arXiv:2612.06855);
- Gaussian channels during inflation (arXiv:2612.06534).

### Versions of cited sources

All 1,408 distinct new-style arXiv identifiers linked from `app/data/*.js` were queried. None is missing from the answer, and no metadata comment reports a withdrawal or retraction. Two were updated on 4 December, and both v1 and v2 of each were read in full:

**Lyu, arXiv:2611.40361v2 (E32).** The theorem, the row-dominance proof and the mixed-state extension are unchanged. Version 2 adds:

- sharpness of the constant and of the exponent;
- a characterization of the equality cases, whose proof was checked by hand;
- a corollary on the negativity three-tangle.

Random pure states up to 4⊗4⊗4 and adversarial searches up to 3⊗3⊗4 found no violation. The AI-use statement of v2 omits the v1 sentence on code validation and responsibility, and the provenance now says so. The family of three-qubit states that shows sharpness of the exponent is given as Lyu states it. The original source he attributes it to was not read in full, so it is not cited.

**Ni, Sarkar, Ying and Lin, arXiv:2505.12615v2 (A38).** The title now begins with "Stable", and the paper is announced to appear in Foundations of Computational Mathematics. The theorems are unchanged, and the stability proof of the fast algorithm is rewritten. A38's description remains accurate; the link, title and O(n log² n) cost were updated.

### Checks of antecedents

Searches in the issues and pull requests of `the-omega-institute/trureturing`, the pull requests of `google-deepmind/formal-conjectures`, the issues and `research/` tree of `sparklesviii23/solved-conjectures`, and the `KitaKen1` repositories found no antecedent. The searches covered arXiv:2612.06566, arXiv:2611.37185, arXiv:2612.07967 and the keywords bound secrecy, BB84, advantage distillation, DGKT and Ooguri. The keyword hits were unrelated.

### Validation

`npm test` (17 tests) and `npm run build` pass after the changes. The arXiv part changes no status.
