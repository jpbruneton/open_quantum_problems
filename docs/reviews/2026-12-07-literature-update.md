# Literature update, 7 December 2026: issue #97 and the PN4 research note

One new submission was open on 7 December: issue [#97](https://github.com/jpbruneton/open_quantum_problems/issues/97) from JacobRuddiman, a claimed full solution of the isotropic half of N21. It is accepted as a claimed solution. With the Werner claim of Zhang and Chen already in the entry, both thresholds asked for in N21 are now claimed, and the entry moves from Improved to Claimed solved. No pull request was open. The same day, a site research note settles the proposal PN4; it is described at the end.

This is an AI-assisted technical review, not an independent human expert assessment.

## Decision

| Issue | Target | Change | Formal scope |
| --- | --- | --- | --- |
| [#97](https://github.com/jpbruneton/open_quantum_problems/issues/97) | N21 | Claimed solution of the isotropic half; status Improved → Claimed solved | No Lean formalization |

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
