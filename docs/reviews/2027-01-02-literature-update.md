# Literature update, 2 January 2027

This update covers the arXiv listing of 1 January (new submissions, cross-listings and replaced versions), the sweep of public repositories and preprint servers made the same day, issues #259 to #262, and discussion #226. There is no arXiv listing on 2 January, a Saturday.

One entry is new, two entries and one proposal change status. The catalogue has 286 active entries, 103 of them Claimed solved.

- **E40 is new and Claimed solved, with a negative answer.** The revised Peres conjecture says that bound entangled states give no device-independent key. Vértesi, then Lin and coauthors, claim counterexamples.
- **E4 (membership in the closure of LOCC) becomes Claimed solved.** DFR, Cifuentes and ChatGPT, and Peng and Wu claim certified tests and undecidability results.
- **B6 (diffusion in spin chains) becomes Improved**, through the ballistic Euler subtarget only. Its main target, a finite positive diffusion constant in a nonintegrable model, stays open.
- **Proposal PM1 (delocalization throughout the band of the 3D Anderson model) becomes Claimed solved**, without a Lean badge.
- **A32 and M15 receive the Lean verified badge.** For M15 the formalization covers the atomic counterexample, which settles the question; the molecular constructions are not formalized. The builds were not rerun.

This is an AI-assisted technical review, not an independent human expert assessment. Every cited paper was read in full, except where the tables say otherwise. No Lean build was rerun.

## Issues #259 to #262

| Issue | Entry | Decision | What was checked | What was not |
| --- | --- | --- | --- | --- |
| [#259](https://github.com/jpbruneton/open_quantum_problems/issues/259), Max Trivedi (dirac-run) | A28 | New result on a Claimed solved entry; status unchanged, no badge | Proof followed step by step, main identities tested on two to four qubits, no gap found | Explicit constants and bit-complexity budget |
| [#260](https://github.com/jpbruneton/open_quantum_problems/issues/260), Max Trivedi | B6 | Progress; the entry becomes Improved | Proof followed line by line, no gap found | The imported clustering and locality theorems |
| [#261](https://github.com/jpbruneton/open_quantum_problems/issues/261), Max Trivedi | F3 | Progress; status unchanged (Improved) | Proof followed line by line, small numerical tests agree | Two neighbouring Hexagon preprints, read in part only |
| [#262](https://github.com/jpbruneton/open_quantum_problems/issues/262), Amos Jay Maley (somamaley-ux) | A45 | New result on a Claimed solved entry; status unchanged, no badge | Independent recomputation and maximization (below); the author's portable check passes | The author's global grid sweeps |

**A28 (#259).** Trivedi proves an optimal number of copies for learning the couplings of an unknown bounded-degree Hamiltonian from its thermal states. Denis Titov posted the same copy bound on 19 December 2026 by a different argument ([Physics Commons #3420](https://github.com/OpenRSI-Foundation/physics-commons/issues/3420)). The entry lists Titov first, then Trivedi, whose finite-volume identifiability bound and full-range lower bound are recorded as additions. The QIQCOP Zoo now marks the problem Solved; the cross-reference says so.

**B6 (#260).** The theorem gives Euler-scale propagation and a law for the measured charge transfer in thermal chains. Three earlier Physics Commons results on the tilted-field Ising chain are credited: Yu and Qian (#3644), Kuang (#5506) and Ma (#13381).

**F3 (#261).** A conditional reconstruction of complex state spaces. It assumes pair tomography and concerns the state spaces of one and two copies.

**A45 (#262).** Maley claims that the weaker large-loop conjecture also fails at depth four, on the 88-vertex graph of #255. With all eight angles optimized on the graph, the ratio is $0.816850222\ldots$, below the tree value $0.816876564\ldots$ by about $2.63\times10^{-5}$.

- The graph has girth 8, while the conjecture speaks of graphs without cycles shorter than $2p+2=10$. That length describes the supposed worst cases (Wurtz and Love, Section VII; Wurtz and Lykov, Section I) and is not a condition on the graph tested, so the counterexample is admissible.
- An independent program reproduces the values. A maximization here from 1,024 random starts reaches the claimed optimum 87 times and finds nothing higher. This is evidence, not proof.
- The second function needed for the general theorem peaks at $0.8168567604$ over 512 random starts, also below the tree value.
- The proof that no angles do better rests on the author's grid sweeps (about $10^{10}$ points each, written for AVX-512 machines), which were not rerun.
- No earlier disproof was found in the sources searched.

## Listing of 1 January and sweep

| Entry | Source | Change |
| --- | --- | --- |
| A32 | Kuprel, Lean formalization (commit 869b68d) | Lean verified badge; definitions and main statements read |
| M15 | Lean archive, Zenodo 25845730 | Lean verified badge for the atomic counterexample. Version 2 of the preprint could not be compared with version 1 |
| B27 | Lutz, `global-markov-gibbs-lean` | Partial formalization recorded, no badge |
| E4 | DFR (Zenodo), Cifuentes and ChatGPT (GitHub), Peng and Wu (Hexagon) | Claimed solved. The proof of DFR's round bound and that of Cifuentes and ChatGPT were not verified |
| E9 | Goel, Hexagon 2701.00279v1; Nie, Hexagon 2701.00438v1 | Progress. Goel's result depends on lemmas of Wang, not verified here |
| E14 | Rather, repository of 9 October 2026; new version of Bruzda's preprint | Rather's real AME(4,6) matrices credited as the first public example |
| E31 | arXiv:2611.37185v3 | New version |
| A36 | Quantum4242; Cao and Ku | Progress |
| A42 | arXiv:2609.40164v3 | Link set to the version cited |
| A49 | Omland; Tiwari | Progress |
| B8 | arXiv:2610.40235v3 | Progress. Sections 7 and 8 read in full; the reworded Sections 2 to 6 not fully reread |
| B9, M17 | New preprint for each; Stone for M17 | Progress |
| PN3 | Zhao, Wang and Huang, arXiv:2612.50019v1 | Entangled three-player XOR games added |
| SE1 | Vértesi, arXiv:2612.50674v1 | Context, with a link to E40 |

## Further readings and second sweep

A second sweep and five dedicated readings led to these changes. No status changes.

- **M12 (two-dimensional Anderson localization), correction.** The entry said that exponential localization remains open even if the pure-point claim is granted. An anonymous preprint of 20 October 2026 derives it, for disorder at most one, from the fixed-energy estimate in the OpenAI manuscript. The sentence is corrected. Barez (4 December, Gaussian-smoothed laws) and Sodin (31 December, Cauchy laws) are added; neither covers the uniform law of the entry.
- **M19 (Lieb–Oxford constant).** Five bounds of 25 December to 1 January, listed on the page `teorth/optimizationproblems`, had been missed. The best, by Guo, is $1.450787519641$. One of its two integer checkers was rerun to the end and passes; the second was stopped before its main stage ended. Two preprints by Kat are added.
- **E20 (locking of distillable entanglement and key).** Two unsigned manuscripts in Devin O'Keefe's repository, with commits dated 15 December 2026, precede Liu, Yu and Qiao by one day and claim that one bit can lock about half of either rate. They are listed first. GitHub's log of pushes confirms the date (20:11 and 20:47 UTC). According to our reading notes, a corollary of the first manuscript conflicts with an inequality attributed to the Horodeckis (quant-ph/0003040, Eq. (25)). That source was not opened, so the point is unresolved and the entry does not use the corollary.
- **E13 (quantum entropy cone).** The same repository claims nonpolyhedrality from eight parties, where the entry had twenty. Bo Chen's independent proof from nine parties is added.
- **B16 (three-dimensional quantum memory).** Douglas and Mghirbi's obstruction for periodic commuting Pauli checks, Wen's later version, and Zhou's two-dimensional constructions for special baths. None contradicts the claimed solution.
- **PE3 (proposal).** Positive key for two families of $2\otimes4$ states, from the same repository. Whether every entangled $2\otimes4$ state has positive key stays open.

Not integrated: A42 (Hexagon 2612.12553, 147 pages, read in part) and M2 (Wen's main papers, not obtained then; the main one was integrated later the same day, see below). Zenodo refused the session's network during these readings, so several records are listed in `manual_todo.md`.

## End of the second sweep

These results were integrated later the same day, with the maintainer's agreement. No status changes among the entries of this table. None of the works is peer reviewed.

| Entry | Source | Change | Not checked |
| --- | --- | --- | --- |
| E2, E1 | Tomar, Hexagon 2611.00464v2 | Three-copy threshold $-1/2$ for Werner states in every dimension; the first version dates from 15 November and had been missed | Certificates not rerun |
| E2, E1 | Kielhorn, Zenodo 25589111 | Larger all-copy undistillable range for $d\ge28$, conditional on Faisal's certificate theorem. The $d=28$ certificate was rebuilt and passes the author's two checkers | Other certificates |
| F22 | ZchengH20 (GitHub, 13 December) | At least 27 complex rays in dimension three. The 25,114 final certificates were checked with separate code | Completeness of the search |
| F22 | Kirchweger, Peitl and Szeider, Zenodo 25840342, version 2 | At least 29 real rays. No badge: real rays only, and the large runs are outside the Lean kernel | Lean build and runs; README and main statement read, not the proofs |
| A41 | Xiaotian Li, Physics Commons #18021 | Leading constant of the upper bound lowered from 1 to 0.98 for distance $2t+1$. Proof followed, exact programs rerun | |
| C6 | Ganz, Hexagon 2612.13569v1; Yifeng Li, Hexagon 2701.00964v1 | Greatest element of the entanglement-assisted spectrum, and new points in it; no capacity is determined | Li's Lean files |
| N15 | Bastek, Hexagon 2701.00965v1 | Context: quantum realizability has no finite setting cutoff | Checking program run in part |
| E19 | Su, Physics Commons #18048; Su, Peng and Chen, Zenodo 25825657 | Equality for further families of spectra; dimension reductions | Long operator estimates read, not rederived |
| M7 | Demin, Zenodo 25552444 (23 December) | Uniform gap for AKLT models on every finite simple graph of maximum degree three, hexagonal tori included, with an explicit but extremely small constant. Main proofs rederived, exact scripts rerun | Infinite-volume, deformation and stability theorems; Lean file |
| M7 | Anonymous kagome deposit, Zenodo 23070704 (30 September) | Gap above 0.0051 on kagome tori; analytic reduction followed, block and angle tests replayed | Separate C++ stage |
| M7 | Noonan, Zenodo 25890632 and 25890770; Shmalo, Zenodo 25884899 (2 January) | Clique-decorated graphs up to degree seven, a second method for degree-three lattices, and decorated graphs. Demin is credited first wherever these overlap | Chart reductions of 25890770 |

## Delocalization in the 3D Anderson model (PM1)

Goel ([v1](https://github.com/david44hello/paper_anderson-gaussian-random-waves-fractal-disorder/tree/b34ced0d27a1c7569786e6e72186f3407bb01ab7), 20 December 2026, Zenodo 25442596) claims purely absolutely continuous spectrum on every compact interval inside the free band at weak fixed disorder, for site laws that include the uniform law of PM1. With the uniform law, dimension three and the interval $[-6+\delta,6-\delta]$, Theorem 1.1(i) is the statement of PM1.

- **Checked.** The paper was read in full. Two lemmas (1.2 and 2.3), the contraction that reaches the band centre and the last step to absolute continuity were rederived by hand.
- **Not checked.** The other steps were read, with no gap found, but not reconstructed. They import estimates from OpenAI's near-edge paper and from an unrefereed draft of Yang and Yin of 16 December, whose authors say that their verification is not finished. That version was read in part; the draft of 25 December, now at the same address, was read in full and still contains the imported statements.
- **Lean.** Goel's partial formalization does not cover the theorem; it was not rebuilt. No badge.
- **Priority.** For Gaussian potentials, Barez and Long (https://hexagonmath.org/abs/2612.00538v1) claimed the corresponding result on 6 December. For the uniform law in the interior of the band, Goel's is the first claim found.
- **Later works.** Hokanson (Hexagon 2612.05938v1, 22 December) claims the same conclusion on $\mathbb Z^3$ for independent random signs, a different law. The TeX source was read in full, with no gap found in the steps checked; the statement in the Lean file matches the theorem, and the build was not rerun. M2 already cited it. Wen (Hexagon 2701.01377) claims a larger interval for the uniform law; version 3.8.0 of the paper and its 266-page supplement were read in full later the same day, with no error found in the parts that bear on PM1 and M2. Two side statements are incomplete: the pointwise theorem of section SP25 has no proof, and section SP16 refers to sections that do not exist. It is now cited in PM1, as a later proof that adapts the OpenAI estimates and credits Goel for the interior of the band, and in M2, as progress on diffusion and on the position of the mobility edges. M2 keeps open the unfiltered start from one site and the uniqueness of the transition.

## Internal review of the recent changes

A second reading of the changes since 1 January (by Astra) asked for corrections to wording and display. Each point was checked before the change; no status was changed.

- **LS4, missed result.** Wang ([Hexagon 2612.07776v1](https://hexagonmath.org/abs/2612.07776v1), 25 December) proves continuity of the first edge for the simple cubic lattice, including at the critical temperature, and notes that the finite identities hold for the square lattice. The 27 pages were read in full and the edge argument was redone by hand. It is recorded as progress; density, regularity and other gaps remain open, and so does the entry.
- **Statements made precise.** G2 (massless field, static star in its ground state, limit taken after the large-radius renormalization), G13 (regions that share part of an edge), G15 (globally hyperbolic Kerr regions), G17 and G18 (compactly supported smearing functions), LS5 (for $0<q<1$ the claim covers smooth domains only), PLS1 and PLS2 (wording of the targets).
- **Home page.** The E4 link now says that distances to LOCC are approximated, since exact questions are claimed undecidable. PM3 is shown as conditional on M5 in the list of proposals.
- **What "read" means.** The home, About and Contributors pages no longer say that everything cited was read in full and checked; they refer to the dated reviews for the extent of each check. PU2 says that only the record of Ye's version 3 was consulted.
- **Display and exports.** Links and bold passages that contain formulas are rendered; the old addresses of G11 and G12 redirect properly; `llms-full.txt` includes the state of each claim and the Lean notes; proposal dates in the sitemap and the counts in the README are up to date.

## Device-independent key from bound entanglement (E40)

Arnon-Friedman and Leditzky conjectured that bound entangled states cannot give a key in any device-independent protocol. Vértesi (Hexagon, 28 December; arXiv, 31 December) claims a positive rate from a two-qutrit state with positive partial transpose, and Lin and coauthors (Hexagon, 30 December) claim a second example. Yu improves the first construction. All three were read in full. The states, the probabilities and the one-round margins were recomputed; the security proofs were followed without finding a gap but were not checked in detail. No formalization covers either theorem, so there is no badge.

## Semiclassical gravity and holography

No status changes.

- **G3.** Generic data for Kerr–de Sitter (Canli; Qiyuan Gu), vacuum mass inflation (Qiyuan Gu) and the charged case (D'Ambrosio), as context.
- **G6.** Canli's averaged quantum focusing.
- **G10.** Hafemann and Kontou, and Hafemann, Kontou and Procter, as context.
- **H2.** Canli's instability of five-dimensional anti-de Sitter space in high norms. The author's two checkers were rerun and pass.

## Site

- Every entry and proposal page now opens with the problem itself, under the heading "Statement". The status note, the closure note and the claim panel come after it.
- The "Last update" box on the home page separates new entries from new results.
- `manual_todo.md` is now in English.

## Discussion #226: Zixuan He's preprints (A43 and N22)

[Discussion #226](https://github.com/jpbruneton/open_quantum_problems/discussions/226) (eli3360593302-hue, 26 December 2026) gives working links for the seven records of Zixuan He that Zenodo deleted on 18 December (see the report of 21 December). The PDFs are on World Research State, a site that He runs, so they are the author's own copies; their identity with the deleted files could not be checked. The deletion was made by Zenodo and is not a withdrawal by the author. The maintainer agreed on 2 January to cite these copies.

| Record | Entry | Read | Decision |
| --- | --- | --- | --- |
| 24666545, *All-dimensional upper bounds for projective simulability* (WRS-P000302 v1, 8 pages) | N22 | In full | Progress, evidence, provenance and reference; status unchanged (Open) |
| 24670318, *Rare shallow-circuit events limit Scrooge confidence bounds* (WRS-P000661 v1, 7 pages) | A43 | In full | Progress, evidence, provenance and reference; status unchanged (Improved) |
| 23630636, *Distinct stability laws for Wigner entropy and non-Gaussian structure*, v1.7 (136 pages) | F16 | Pages 1–6 and Appendix U | Not cited: not read in full. Theorem U.1 (a strict gap at each fixed mode number, with a non-explicit constant) was followed, granting Jaming's uncertainty theorem, which was not read; explicit bounds already in F16 supersede it |
| 22922464, 22896006, 22908266, 22897842 | none | First page only | Not used |

- **N22.** He proves the upper bound on $v_d$ that Cobucci et al. conjecture for every dimension (their Eq. (48), checked in arXiv:2508.03652v2), with smaller bounds from $d=10$ and $\limsup v_d\le5/8$. The proof was followed by hand; the 288 Hesse supports, the 246 Paley supports and the three endpoint tests were recomputed in exact arithmetic with an independent program. Wang's later bound $1/4$ is stronger in large dimension. The cases $d=3,4$ asked by the entry are not decided. DataCite registers the DOI on 30 November 2026.
- **A43.** He's obstruction to clause (ii), through gates close to the identity on the boundary of $A$, is the mechanism of Saturnboots's note of 17 December. The entry now names both. The date of 30 November is the one on the author's site; the record existed by 18 December, when Kuprel's manuscript cited it. Clause (i) and the strip geometry are unaffected.

Neither paper contains an AI-use statement.
