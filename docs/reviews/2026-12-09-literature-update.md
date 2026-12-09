# Literature update, 9 December 2026: issues #103 to #110, a new entry A57 and the arXiv listing of 9 December

Eight new submissions were open on 9 December, all from external contributors and none on arXiv. Xavier Butler (PhantasticUniverse) proves the matching upper bound for eight-copy CCZ concentration in A56 (issue [#103](https://github.com/jpbruneton/open_quantum_problems/issues/103)). Clayton Iggulden-Schnell, with the agents Clawd and Wren (Multi-DAC), treats square and diamond cuts in the amoeba problem M17 ([#104](https://github.com/jpbruneton/open_quantum_problems/issues/104)). haonanren (haonanren888) lists every facet of the three-party, three-setting correlation polytope for N15 ([#105](https://github.com/jpbruneton/open_quantum_problems/issues/105)). Bowei Liu (boweiliu0428) builds polynomial-size graphs with perfect state transfer for A35 ([#106](https://github.com/jpbruneton/open_quantum_problems/issues/106)) and graphs with rank-two average mixing matrix ([#107](https://github.com/jpbruneton/open_quantum_problems/issues/107)), which become the new entry A57. Chucheng Xiang (xccElephant) improves the lower bound for permutation-invariant codes in A41 ([#108](https://github.com/jpbruneton/open_quantum_problems/issues/108)), excludes the ((7,26,2)) code in A49 ([#109](https://github.com/jpbruneton/open_quantum_problems/issues/109)) and gives a rigorous two-qutrit magic bound in E28 ([#110](https://github.com/jpbruneton/open_quantum_problems/issues/110)). All eight were accepted by the maintainer.

The arXiv listing of 9 December gives a claimed solution of A55 and progress on A20, E22, E23 and M19. A watched repository (Jaime Nistal's conjecture-lab) holds a claimed counterexample to F12. Three cited preprints have new versions, and Google DeepMind's formal-papers repositories hold formalizations of further cited sources.

This is an AI-assisted technical review, not an independent human expert assessment.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| [#103](https://github.com/jpbruneton/open_quantum_problems/issues/103) | A56 | Claimed solution; status Improved → Claimed solved | Root matrix inequalities and tree induction only; no badge |
| [#104](https://github.com/jpbruneton/open_quantum_problems/issues/104) | M17 | Progress; status Open → Improved | No Lean |
| [#105](https://github.com/jpbruneton/open_quantum_problems/issues/105) | N15 | Progress on part (iii); status stays Improved | No Lean |
| [#106](https://github.com/jpbruneton/open_quantum_problems/issues/106) | A35 | Claimed solution of Open Problem 2.2; status Improved → Claimed solved | Full statement formalized; not rebuilt; **Lean verified** |
| [#107](https://github.com/jpbruneton/open_quantum_problems/issues/107) | A57 (new) | New entry, Improved | Statement formalized; not rebuilt; no badge (progress) |
| [#108](https://github.com/jpbruneton/open_quantum_problems/issues/108) | A41 | Progress; status stays Improved | Lower bounds and 35 ≤ n_min(7) ≤ 37 formalized; not rebuilt; no badge |
| [#109](https://github.com/jpbruneton/open_quantum_problems/issues/109) | A49 | Progress; status Open → Improved | Whole argument formalized; not rebuilt; no badge (progress) |
| [#110](https://github.com/jpbruneton/open_quantum_problems/issues/110) | E28 | Progress on the two-qutrit variant; status stays Improved | No Lean |
| arXiv:2612.13231v1 | A55 | Claimed solution; status Open → Claimed solved | No Lean |
| conjecture-lab, commit eebcfda | F12 | Claimed counterexample; status Improved → Claimed solved | Lean pending (author's statement) |

## A56 · Eight-copy concentration into a CCZ state (issue #103)

**The claim.** Butler's manuscript "Optimal eight-copy universal concentration into a CCZ state" (commit fb02f92) proves that every allowed eight-copy protocol succeeds with probability at most m₃(ψ). Yuxuan Zhang's protocol attains this value, so p₈*(ψ) = m₃(ψ) for every pure ψ. Every successful branch reduces to a tree of logical Pauli measurements ending in a rank-five stabilizer code. An exact enumeration of these codes up to permutations (3,120 classes), followed by pruning in the Loewner order, gives Π_M E Π_M ≤ (6/7) Π_M for every success effect.

**Checks made here.** The manuscript was read in full and the physical reduction was checked step by step. The C++ enumeration was compiled and rerun: every count (426,427,320 tests, 3,120 classes, 1,292 root comparisons) and the root table are identical to the archive, and the contributor's verifier passes. An independent dense implementation agreed with all 965 sampled terminal tests. Averaging Zhang's 256-dimensional success effect over the 40,320 permutations gives largest eigenvalue 6/7. The completeness of the enumeration rests on the program, which was reviewed and replayed but not reimplemented end to end.

**Lean.** The root matrix inequalities and the tree induction are formalized; the physical reduction and the enumeration are not. No badge.

**Edits on merge.** The manuscript's priority note refers to a submission that its author withdrew. The catalogue does not cite withdrawn work, so the entry credits the upper bound to Butler's manuscript alone.

**Provenance.** Butler states that the research was directed by the author, and that OpenAI Codex (GPT-6 family) developed and wrote up the upper bound, implemented the enumeration and verification, formalized the algebraic certificate in Lean and revised the archive after a source audit.

## M17 · Amoeba formula on square and diamond cuts (issue #104)

**The claim.** The 64-page release (commit 1cb959e) studies the symbol f = z₁ + z₂ + t/(z₁z₂). On the diamond {|x|+|y| ≤ R}, the truncation splits exactly into one-dimensional banded Toeplitz blocks. The normalized log-determinant then converges, off a tripod, to a potential strictly below the Ronkin function inside a deltoid, so the amoeba formula fails on a set of positive area. On the square, the release claims the amoeba formula itself, through Fredholm determinants and one interval-arithmetic certificate. It also notes that the upper bound holds along every Følner sequence, as a direct consequence of a determinant theorem of Li and Thom.

**Checks made here.** The diamond part (Sections 2 to 6) and the upper-bound proposition were read and checked. Exact integer determinants were computed independently, for diamonds up to R = 30 and squares up to L = 40. Extrapolations reproduce the diamond limit to three decimals and approach the Ronkin function on squares, clearly away from the diamond limit. The square part (Sections 9 to 15, about forty pages of operator theory) was read for its architecture only, and the interval certificate was not replayed. Jiang and Lee (arXiv:2207.08843v3, PRL 131, 076401), read in full, had observed the shape dependence numerically. The Li–Thom theorem is mentioned without a link because it was not read in full here.

**Status.** Open → Improved: the upper bound holds for every convex shape, and two polygons are resolved. The disk and a general description of the limit remain open.

**Provenance.** The release states that Clawd (built on Claude) and Wren (built on Gemini) proved and wrote the results, and that Clayton Iggulden-Schnell set the direction and decided what was released. Each AI checked the other's parts with the proofs in view, and two refuter passes were run as separate Claude instances.

## N15 · Facets of the three-party, three-setting correlation polytope (issue #105)

**The claim.** The 27-dimensional polytope of full correlators for three parties with three binary settings has 128 deterministic vertices and 166,693,086 facets. These fall into 1,191 classes under permutations of parties and settings and local outcome flips, a group of order 165,888. Completeness is certified by adjacency decomposition over 1,002,796 ridges (repository at commit c3b9038, Zenodo 10.5281/zenodo.24965972).

**Checks made here.** Independent exact-arithmetic code confirmed four things: all 1,191 rows are facets, they are pairwise inequivalent, the orbit sizes are as stated, and they sum to the total. The ridge closure was recomputed with cddlib in rational arithmetic for 1,183 of the 1,191 classes, the trivial facet included. Every ridge count matched, with no missing neighbour and no anomaly. The trivial facet has 53,856 ridges in 46 classes, the same numbers as the facets of the three-party, two-setting local polytope (Pitowsky and Svozil; Śliwa). The remaining eight large classes were still running when this report was written; the entry states the partial count. The quantum violations in the report were not assessed.

**Literature.** Wieśniak, Badziąg and Żukowski (quant-ph/0611083v3, PRA 76, 012110), read in full, call this case the simplest one for which tight three-setting inequalities were unknown. They make no completeness claim. No complete list was found elsewhere.

**Provenance.** haonanren states that they directed the project and made the decisions, and that AI assistants wrote the code, ran the calculations and cross-checks and helped draft the text.

## A35 and A57 · Perfect state transfer and average mixing (issues #106 and #107)

**The claims.** Liu's Zenodo paper (10.5281/zenodo.24995075; Lean repository at commit 1be84bf) makes two claims:

- For every d ≥ 2 there is a connected bipartite simple graph of diameter d, with at most 1600d⁴ vertices and 8000d⁶ edges, with adjacency perfect state transfer between two vertices at distance d. This answers Open Problem 2.2 of Coutinho and Guo.
- For every j ≥ 3, a connected graph on 4^j vertices has simple spectrum and an average mixing matrix of rank exactly two. This answers their Open Problem 4.1 negatively.

**Checks made here.** The paper was read in full.

- Perfect state transfer: the graphs were built for d = 2 to 6 and checked exactly (simple, connected, bipartite, diameter d, size bounds, layer vectors evolving as those of the d-cube), with transfer amplitude (−i)^d to within 3×10⁻¹³. The integrality lemma was checked for every d ≤ 200.
- Average mixing: the simple spectrum was checked exactly for j = 3 to 11, and the rank directly on 64, 256 and 1,024 vertices.

**Lean.** The theorem problem22 states the full A35 claim, and problem41 states the rank-two family. Static inspection found no sorry and no added axiom; the build was not rerun. A35 becomes Claimed solved with the Lean verified badge. A57 receives no badge, since it is partial progress.

**New entry A57.** The question of Open Problems 4.1 and 4.2 of Coutinho and Guo (Special Matrices 12, 2024; journal numbering) had no entry. A57 records it, with Liu's family as progress. Open Problem 2.1, the quantitative edge bound, stays open in A35. Osborne and Houck (arXiv:2611.21567v1, Theorem 4.2), read in full, give its current cubic bound m ≥ d(d+1)(d+2)/24.

**Priority.** Jaime Nistal published a different polynomial-size construction, a rank-two note and a note on distance-regular graphs in conjecture-lab (commit eebcfda) about seven hours after Liu's issues. These are recorded as later, independent results. Nistal's construction was rebuilt here for even d ≤ 40 with exact transfer.

**Provenance.** Liu states that ChatGPT and Claude assisted in deriving the constructions, drafting the proofs, writing the Lean formalization and example checkers, preparing the manuscript and checking references. Nistal states that the notes are AI-assisted research with OpenAI Codex, that they were audited internally by AI and that Lean formalization is pending.

## A41 · Permutation-invariant qubit codes (issue #108, with two antecedents)

**Antecedents found during review.** The entry had missed two sources:

- **Zhang and Chen** (arXiv:2612.00683v1, 1 December 2026, Nankai University; read in full in its LaTeX source). They prove n(q−1) > ((K−1)/K) d(d+q−1) for every permutation-invariant code, degenerate codes included. For one qubit in qubits this is n_min(d) ≥ d(d+1)/2 + 1, a quadratic bound with constant 1/2. The harmonic expansion and the energy identity were checked by hand, with no gap found. The bound is stronger at every d than Wang's 3d²/8 (issue #84, release of 3 December), and it meets the former sub-target c > 0.4. The paper has no AI-use statement.
- **Yuxuan Zhang** (Zenodo 10.5281/zenodo.24191305, v1.0, 10 November 2026; read in full). It excludes distance five on n ≤ 18 qubits with ten exact dual certificates of a third-moment semidefinite relaxation. Together with the ((19,2,5)) code of Aydin, Alekseyev and Barg, this gives n_min(5) = 19.
  - The ten certificates were replayed in exact arithmetic and all pass, and the checker's infeasibility logic was read.
  - Actual codes were tested: the encoded constraints hold for real codes of distance three at n = 9 and 12, and fail when the detection depth exceeds the distance.
  - The author states that AI systems developed the argument and the certificates. The manuscript has no external review.
  - Nothing states that this author is the Yu-Xuan Zhang of the Nankai paper; the two are treated as different authors.

**Issue #108.** Xiang proves 20 n_min(d) > 11 d(d+1) for every d ≥ 2 (constant 0.55). The issue presents this as an improvement on Wang's 0.395; the relevant comparison is Zhang and Chen's 1/2, which the entry now states. For d = 7, Xiang claims n_min = 37:

- Lean formalizes the existence at 37 and the exclusion of n ≤ 34, so 35 ≤ n_min(7) ≤ 37 is formally proved.
- The exclusion of n = 35 and 36 rests on a four-copy relaxation checked only by Python certificates. The validity of that relaxation was not checked here.
- Exact Python existence certificates at n = 61, 91, 127 and 169 make rigorous the numerical codes of Bond et al. and of Giannisis Manes, Subramanian and Jiang (which their authors call non-rigorous), and extend them beyond d = 10.

Both Lean developments were read statically: their definitions are faithful to the entry, with no sorry and no added axiom. The author's CI runs on commits ba0a479 and a749faf report success with standard axioms only.

**Edits.** The definition now states that quadratic growth is proved (Zhang and Chen). Wang's item notes that the earlier Zhang–Chen bound is stronger. The item of Aydin, Alekseyev and Barg mentions their ((19,2,5)) code. The sub-targets "c > 0.4" and "exclude n = 18" were removed, and the residual now asks for the leading constant and for exact values from d = 6.

## A49 · Seven-qubit distance-two codes (issue #109)

Xiang proves that no ((7,26,2)) code exists, so the maximum dimension is 24 or 25. The proof adds the positivity of the complement of the one-qubit partial trace to Rains's constraints and closes 38 parameter boxes with exact rational dual certificates (Zenodo 10.5281/zenodo.25004278; repository at commit b528ada).

**Checks.** The Lean definition is faithful: a Hermitian projector of trace K satisfying the Knill–Laflamme condition for every weight-one Pauli. The theorem `no_general_7_26_2` states the claim, and Rains's bound is itself proved. Static inspection found no sorry, no added axiom and no native_decide. The author's CI run on the pinned commit built every module and printed only the standard axioms. The build was not rerun here.

**Literature.** Angles Munné and Huber (arXiv:2603.19901, Table 1) list 24–26 for this case. No newer bound was found. Status Open → Improved; no badge (progress).

## E28 · Two-qutrit magic (issue #110)

Every pure two-qutrit state has stabilizer purity at least 40613/200000 = 0.203065. Hence M₂ < 1.59423, below the general bound log 5, against the conjectured log(81/17) ≈ 1.5612. This closes about 31% of the gap. The proof is an exact degree-14 sum-of-squares certificate from a seven-copy symmetric relaxation, reduced by the affine group of F₃². The author also shows that degree-8 certificates of this kind cannot beat 2/(p²+1) for p = 2, 3, 5. Both certificates, and the degree-8 obstruction for p = 2 and 3, were re-checked with independent exact code (release commit 904c5f1, Zenodo 10.5281/zenodo.25008375).

The manuscript cites a wrong title for Kalra et al. (arXiv:2607.07197, "Analytical Landscape of Maximal Magic for Two-Qutrit States and Beyond") and the wrong URL for this catalogue; this does not affect the result. No Lean.

**Provenance (issues #108 to #110).** Xiang states that AI-assisted mathematical reasoning, semidefinite-programming and certificate engineering, Lean 4 formalization and manuscript-preparation tools were used under the author's direction and review. No AI system is named.

## A55 · Rounds of quantum weak coin flipping (arXiv:2612.13231v1)

Qiu and Gu (Tongji University), "Optimal Round Complexity of Quantum Weak Coin Flipping with Logarithmic Space", claim exp(c₁ε^{−1/2}) ≤ R(ε) ≤ exp(c₂ε^{−1/2}). Equivalently, the optimal bias with T messages is Θ((ln T)^{−2}), achieved by fair stand-alone protocols with at most (7/2)log₂(1/ε) + O(1) qubits of honest memory. Mochon's ladder profile is replaced by a fourth-power Chebyshev–Jackson profile whose second moment decays as 3/(4n²). This profile is realized as a finite time-independent point game of weight e^{O(n)} and compiled by catalytic scheduling.

**Checks.** The main text and the 32-page supplement were read in full. The checks covered the convention reduction, the encoding identity, the second moment, the recursion, the weight and remainder bounds, and the error budget. Miller's lower bound and the strict-validity criterion of Arora, Roland, Vlachou and Weis are used without reproof. The paper has no AI-use statement.

**Status.** Open → Claimed solved.

## F12 · A claimed counterexample from conjecture-lab

Jaime Nistal's note "Irreducibility does not characterize quantum reversible interactions" (conjecture-lab, commit eebcfda, path `irreducible-hybrid-interaction`) takes as local system the minimal tensor product of the square gbit with a qubit. This system has an irreducible cone and a reversible group that is transitive on pure states. The note exhibits a correlating reversible interaction between two such systems that does not embed in quantum theory. It was read line by line, and the irreducibility, the validity of product effects and the non-embedding argument check out as far as checked. With the maintainer's agreement it is recorded as a claimed counterexample to F12 as restated on 30 November: status Claimed solved. The note was not submitted as an issue, is AI-assisted (OpenAI Codex) and is not peer reviewed.

## arXiv listing of 9 December 2026

The announcement of Wednesday 9 December 2026 was collected in sixteen categories (quant-ph, math-ph, hep-th, gr-qc, hep-lat, cond-mat.str-el, cond-mat.stat-mech, cond-mat.quant-gas, cond-mat.dis-nn, cs.CC, cs.IT, cs.DS, math.OA, math.SP, math.PR, math.FA), new submissions and cross-lists. This gave 535 listing rows and 403 distinct records. All titles were screened, a keyword pass ran over all abstracts, 68 abstracts were read, and five papers were read in full.

- **A55**: Qiu and Gu, above.
- **M19**: Pálsson (arXiv:2612.12980v1) proves C_LO ≤ (9/10)(4π/3)^{1/3} − 4.8×10⁻²³ ≈ 1.45079 for every N and every position law. The interval becomes [1.4442, 1.4508). The proof is analytic, and its exact rational constants were re-derived. A Lean archive (commit c44dd4d) was inspected statically. The author states that GPT-6.2 Codex, Gemini 4 Antigravity and Claude Opus 5.5 developed proofs, Lean code, certificates and the first draft. Separately, Ye Li's bound of 1.5342 was accepted in PRA on 25 November 2026; the context sentence was updated and the paper stays in `manual_todo.md`.
- **E22**: May (arXiv:2612.12420v1) gives f-routing with polynomial entanglement and polynomial communication for every f. The protocol builds on Hexagon preprint 2612.00223v1, which was read in full. May states that the protocol was generated by an AI system and that the text is human-written and AI-checked. Grinko's Hexagon preprint was not cited.
- **E23**: Wang (arXiv:2612.11944v1) decides local-unitary equivalence of stabilizer codes in O(mn² + n⁴ log³ n), hence of graph states in Õ(N⁴). This is a second claim building on the framework of Claudet and Perdrix. The author used OpenAI Codex (gpt-6.2-astra) for code, debugging and verification of the examples.
- **A20 and PA6**: Grier, Morris and Vasconcelos (arXiv:2612.13040v1) give a self-contained proof of the localization theorem; no gap was found. Gretta and Joshi (arXiv:2612.13584v1) add ancilla compression and an explicit size bound for exact parity. A20 stays Claimed solved, and the assessment of the proposal PA6 was rewritten.
- No change, abstract level, not cited: 2612.12311 (R4), 2612.12347 (A36), 2612.12401, 2612.12924 (A34), 2612.12869 (A22), 2612.13442 (F9), 2612.13379 (N19), 2612.13057 (QG3), 2612.13691, 2612.11887. The swampland paper 2612.13124 is out of scope. No new-entry candidate.

## Versions of cited sources

All 1,428 new-style arXiv identifiers in `app/data` were queried; no comment reports a withdrawal or retraction. Three cited preprints have new versions:

- **E31**: 2611.37185v2, 8 December. v2 adds a BB84 converse (Theorem 2, q ≥ 1/5) and a note acknowledging Mishra and Senthilkumar; the contraction was re-checked numerically. Theorem 1 and the AI-use statement are unchanged, and the statement covers Theorem 1 only.
- **A39**: 2611.41046v4, 8 December. Only the introduction, abstract and conclusion were revised; statements and proofs are unchanged.
- **E35**: 2612.11228v2, 8 December. v2 adds an explicit 4×4 PPT state of Schmidt number two, which was checked, and frames the result as the case d = 4 of the conjecture of Christandl, Müller-Hermes and Wolf. The question moves to Section VII.

The links were moved to the new versions.

## AI laboratories and watched repositories

- **No new item bears on an entry.** This covers formal-papers-2026 (five commits up to 96de76a: 38 additions, one of them quant-ph and not cited), formal-papers-2025 and the older shards. openai/math, anthropics/formal-math and alphaproof-nexus-results are unchanged, and the Palomar registry has nothing new on catalogue entries.
- **Full cross-check of cited sources.** Every cited arXiv identifier was compared with every formal-papers shard. Earlier third-party formalizations were found and are now mentioned in the evidence, with no status or badge change:
  - E23 and E24: Claudet, arXiv:2603.25219, LU = LC up to 26 qubits;
  - A17: arXiv:2608.20113;
  - C5: arXiv:2608.17376;
  - E26: arXiv:2610.22190 and arXiv:2304.06407 (2023 shard, commit 09f408b);
  - A11: arXiv:2609.05201 and arXiv:2608.19158;
  - A24: Qassim, Pashayan and Gosset, arXiv:2106.07740 (2021 shard, commit 004978f);
  - A5: arXiv:2607.21477.

  Shard commits are 2026@74af66e unless stated. The builds were not rerun, and the DeepMind READMEs report no refutation of a statement these entries rely on.
- **n1stal/conjecture-lab.** 82 commits on 9 December; the A35, A57 and F12 notes are treated above.

## Contributors

New contributors credited in the README and on the Contributors page: Bowei Liu (boweiliu0428), Chucheng Xiang (xccElephant) and haonanren (haonanren888). Xavier Butler and Clayton Iggulden-Schnell (Multi-DAC) receive further items.
