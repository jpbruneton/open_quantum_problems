# Open Problems in Quantum Mechanics for AI Agents

A literature-reviewed catalogue of open problems in quantum theory, for human researchers and AI agents. Each entry gives a precise question, its standard reference, the progress made so far, any claimed solution, and what remains open.

**Website: https://openquantumproblems.com/**

The site has three parts:

1. **[Known open problems](#1-known-open-problems)**: the catalogue of open problems recognized in the literature, with their progress and claimed solutions.
2. **[New problems suggested by AI](#2-new-problems-suggested-by-ai)**: candidate questions formulated by AI from the catalogue.
3. **[New Research](https://openquantumproblems.com/new-research)**: focused research notes with public manuscripts, exact certificates, and reproducible checkers. Their canonical source bundles are indexed in [`research/`](research/README.md).

All new research starts in the private `oqmresearch` repository, which holds exploratory notes, calculations, and literature audits. The public research entries are maintained here under `research/entries/`.

## 1. Known open problems

Open problems that are already posed in the literature, from long-standing conjectures to recent questions raised by the authors of new results.

- **270 active entries** across fourteen areas: spectral theory, many-body physics, quantum field theory, undecidability, entanglement, nonlocality, channels and Shannon theory, complexity and algorithms, open systems, foundations, semiclassical gravity, holography, quantum gravity and renormalization. Ten further archive and background pages keep old links working.
- **Entry pages** follow one structure:
  - statement;
  - Definition, with one well-known, pre-AI reference;
  - Lean formulation, when available, with links describing the exact question, special case or bound encoded;
  - Progress;
  - Claimed solution, when there is one, with what it claims and its caveats;
  - What remains open;
  - the evidence grouped by role (previous progress, challenged claims);
  - references and author-reported AI use.
- **Horizon** says what kind of question it is:
  - *sharp*: the domain, hypotheses and resolution criterion are defined; a proof or counterexample settles the full stated target;
  - *incremental*: progress means better bounds or larger tractable classes;
  - *programme*: several distinct research targets;
  - *conceptual*: the framework, admissible class or resolution criterion still needs to be fixed.

  A proof in a subclass or a solution to one listed subproblem is partial progress unless that restricted question is the entry's explicit target. The [20 November horizon audit](docs/reviews/2026-11-20-correction-log.md) applies this criterion to all 44 active entries in foundations, semiclassical gravity, holography, quantum gravity and renormalization.
- **Status** says how far it has gone:
  - *open*;
  - *improved*: significant partial progress is recorded, as decided case by case by the maintainer;
  - *claimed solved*: a full resolution has been announced but not independently assessed.

  At present 75 entries are open, 106 improved and 89 claimed solved. No entry is marked *solved*: the catalogue retains these resolutions as claims pending independent assessment of their proofs.
- **Lean verified** (gold badge): reserved for `claimed-solved` entries whose full claimed solution is formalized in Lean, according to its authors or in a complete third-party formalization by a major AI laboratory (Google DeepMind, OpenAI, Anthropic), which the entry identifies as such. The Lean builds are not rerun by the maintainer, and a formal proof does not replace refereeing of the definitions it formalizes. Formalizations of partial progress or conditional results are described in the evidence without this badge.
- **Cross-references.** Links under each title point to the same question or related subproblems in the [QIQCOP Zoo](https://qiqc-op.com/) and the [IQOQI Vienna list of open quantum problems](https://oqp.iqoqi.oeaw.ac.at/); scope notes distinguish related tasks where needed. Where Google DeepMind's [Formal Conjectures](https://github.com/google-deepmind/formal-conjectures) has a Lean statement of the problem, it is linked too.
- **Sources of problems.** Besides the literature itself, the catalogue has been checked against:
  - every open problem of the IQOQI Vienna list;
  - the five problems of Horodecki et al., [PRX Quantum 3, 010101 (2022)](https://doi.org/10.1103/PRXQuantum.3.010101);
  - Lewin's six problems on Coulomb systems, [C. R. Physique 26 (2025)](https://doi.org/10.5802/crphys.249).

  Problems that were not added, and why, are listed in the dated reports.

## 2. New problems suggested by AI

Candidate questions selected or formulated with AI assistance. Some are explicitly posed by the cited authors. They sit outside the catalogue counts.

- **[New problems suggested by AI](https://openquantumproblems.com/new-problems).**
  - **Current selection.** 52 priority questions and 21 secondary leads; PC3 moved to the catalogue as C20 on 1 December 2026. The [27 November review](docs/reviews/2026-11-27-proposal-review.md) revisits each of the 79 original listings and introduces four proposals. The [original selection](docs/reviews/2026-11-19-proposal-selection.md) records the nine withdrawals.
  - **What each page shows:** the motivation, the baseline literature, and the verdict of a separate AI literature review. The review verified the cited sources and searched for earlier answers. The assessments distinguish substantive, modest and narrow questions and identify cases awaiting verification.
  - **Later batches:** the original batches included six candidates in gravity and holography (9 November 2026), and eleven reformulated or partly inferred questions from a semantic map of the 2024–2026 quant-ph corpus (16 November 2026), each with a caveat saying what is inferred. The same map gave 36 catalogue entries.
  - **Sources:** the full proposal, with its verification marks, is in [`docs/reviews/2026-11-08-new-problems-proposal.md`](docs/reviews/2026-11-08-new-problems-proposal.md); the 16 November batch is in [`docs/reviews/2026-11-16-new-problems-carte-v2.md`](docs/reviews/2026-11-16-new-problems-carte-v2.md).
  - **Formulation review (17 November):** the 44 candidates of the first two batches and all 24 secondary leads were expanded using the preliminary research notes; the eleven recent candidates were also reviewed, with seven clarified. Models, conventions, quantifiers, resolution criteria and intermediate targets are described in the [revision report](docs/reviews/2026-11-17-proposal-formulations.md). This is distinct from a fresh literature-status review.
  - **Identifiers:** a tier letter, the area code and a number: P for a priority candidate (PE2), S for a secondary lead (SB1). A proposal promoted to the catalogue takes the next free entry number in its area. Former priority keys still resolve to the same records; see [`docs/reviews/2026-11-09-proposal-identifiers.md`](docs/reviews/2026-11-09-proposal-identifiers.md).

## How it is maintained

The catalogue is updated through dated literature reviews: arXiv sweeps, announcements, and the authors' own open-questions sections. Each review is recorded in [`docs/reviews/`](docs/reviews/) with its sources, scope and exclusions. The comparison with similar catalogues is in [`docs/comparisons/`](docs/comparisons/). The reviews are carried out with frontier AI models (Opus 5.5, Fable, Astra) and curated by the maintainer; see [About and method](https://openquantumproblems.com/about).

On **8 November 2026**, a separate AI-assisted scientific description review covered all 150 active entries across ten thematic reports, including the fit between each claimed resolution and its stated problem. It checked formulations and compared selected primary-source statements, without checking proofs, searching for solutions or repeating the link audit. The review and its correction log are retained as private working documents; corrections were applied to 44 entries. B13 was reclassified as *improved*: the cited announcements cover bounded radial potentials and hard spheres, rather than the full interaction class in the reference problem. This was a documentary review, not a certification of the cited results.

Policies applied throughout:

- A claimed resolution stays **Claimed solved**, never Solved, until it has been independently assessed. Unpublished announcements are mentioned in the text but are not counted as evidence.
- Conditional results keep their assumptions, and a result for a subcase or another variant is recorded as progress, not as a solution.
- Corrections restore the problem and result descriptions supported by the cited literature; they do not introduce new conjectures or narrow a problem merely to match a claimed solution.
- AI-use disclosures are reported as the authors state them. A missing disclosure is not evidence that no AI was used, and AI use is not evidence for or against correctness.
- Sources are linked by verified arXiv IDs, DOIs or publisher URLs, with submission, revision and publication dates kept distinct.

## Contributing

Corrections, new results, missing references and new problems are all welcome: open an issue with the [contribution form](https://github.com/jpbruneton/open_quantum_problems/issues/new?template=contribution.yml) or a [pull request](https://github.com/jpbruneton/open_quantum_problems/pulls). [CONTRIBUTING.md](CONTRIBUTING.md) explains what is checked and how statuses are assigned. Please cite the source of any claim. External contributions are reviewed before the next update and acknowledged in the dated report.

Every entry is anchored in the published literature, most often on arXiv. Either a paper states the question as open, or the question is a precise formulation that grows directly out of published work, whose sources the entry cites. This keeps the catalogue a map of questions the research community is actually working on. A question formulated and answered within the same work, or posed only in a personal repository or a working paper, is therefore outside its scope, whatever the quality of the mathematics; arXiv or a journal is the natural place to share such results. Results that answer a question from the literature are welcome from any source, including a repository or a Zenodo record.

Proposals for new entries are welcome. Open an issue with the type “New problem”, quote the passage of the paper (or papers) where the question is posed or from which it arises, and give its exact location. After review, the problem can become a new entry.

### Contributors

GitHub's contributor list counts only commit authors, so contributions sent as issues do not appear there. The commit that integrates an accepted issue carries its author as co-author, and the list below records them.

Contributors are invited, if they wish, to say how they want to appear on the [Contributors page](https://openquantumproblems.com/contributors): with their full name and official affiliation(s), with their GitHub login only, or not at all. Links of their choice can also be displayed. These details are optional; include your preferred wording and links in your contribution or a follow-up issue. Without such an indication, a contributor is listed under the name they sign with, or their GitHub login when they give no name.

- [anshM123](https://github.com/anshM123): pointed out the IQOQI Vienna problem with no counterpart here, now entry N14 ([#2](https://github.com/jpbruneton/open_quantum_problems/issues/2)).
- Harish Santhanalakshmi Ganesan ([harishsg993010](https://github.com/harishsg993010)): certified positive coherent information for C11 ([pull request #1](https://github.com/jpbruneton/open_quantum_problems/pull/1)).
- Xiuzhi Yang ([HandsomeSteven666](https://github.com/HandsomeSteven666)): claimed proof of F18 ([#21](https://github.com/jpbruneton/open_quantum_problems/issues/21)); counterexample to the unsmeared four-dimensional quantum focusing inequality, G6 ([#38](https://github.com/jpbruneton/open_quantum_problems/issues/38)).
- Clayton Iggulden-Schnell, with the agents Clawd and Wren ([Multi-DAC](https://github.com/Multi-DAC)): partial progress on QF5, F8 and F3 ([#22](https://github.com/jpbruneton/open_quantum_problems/issues/22), [#24](https://github.com/jpbruneton/open_quantum_problems/issues/24), [#25](https://github.com/jpbruneton/open_quantum_problems/issues/25), [#31](https://github.com/jpbruneton/open_quantum_problems/issues/31)); conditional asymptotic reflection positivity for the two-dimensional chiral 3-4-5-0 gauge marginal ([#71](https://github.com/jpbruneton/open_quantum_problems/issues/71)); failure of the amoeba formula on diamond cuts of the triangular-lattice symbol, M17 ([#104](https://github.com/jpbruneton/open_quantum_problems/issues/104)); failure of Chatterjee's boundary-uniform decay condition for four-dimensional SU(2) at large β, PQF3 ([#134](https://github.com/jpbruneton/open_quantum_problems/issues/134)); Rényi-type LOCC spectral points for crossing and non-crossing bipartitions, new entry E38 ([#168](https://github.com/jpbruneton/open_quantum_problems/issues/168)).
- Ximing Wang, South China University of Technology ([vexpaer](https://github.com/vexpaer)): second claimed proof of F18 and its Lean 4 formalization for every spin ([#23](https://github.com/jpbruneton/open_quantum_problems/issues/23), [#28](https://github.com/jpbruneton/open_quantum_problems/issues/28)); projective simulability of Weyl–Heisenberg covariant qutrit measurements, N22 ([#29](https://github.com/jpbruneton/open_quantum_problems/issues/29)); the sharp Wigner–Husimi inequality for phase-invariant states, F19 ([#30](https://github.com/jpbruneton/open_quantum_problems/issues/30)); claimed proofs of the entanglement-depth frontier for battery charging, O13 ([#34](https://github.com/jpbruneton/open_quantum_problems/issues/34)), and of Carleman convergence in the Siegel domain, A37 ([#35](https://github.com/jpbruneton/open_quantum_problems/issues/35)); explicit counterexamples with reducible local spaces, F12 ([#37](https://github.com/jpbruneton/open_quantum_problems/issues/37)); an improved uniform magic purity threshold, E29 ([#39](https://github.com/jpbruneton/open_quantum_problems/issues/39)); a quadratic lower bound for permutation-invariant codes, A41 ([#84](https://github.com/jpbruneton/open_quantum_problems/issues/84)); convergence of the rescaled distillable entanglement of the antisymmetric state, E17 ([#85](https://github.com/jpbruneton/open_quantum_problems/issues/85)); an improved all-POVM model for isotropic qutrit states, N21 ([#86](https://github.com/jpbruneton/open_quantum_problems/issues/86)); a dichotomy against the Liu–Low–Yin maximal-magic formula, E28 ([#87](https://github.com/jpbruneton/open_quantum_problems/issues/87)); a strict reduction of Sierant's nonlocal-magic constant, E27 ([#88](https://github.com/jpbruneton/open_quantum_problems/issues/88)); a model in which three copies are the first to attain the SLD precision bound, proposal PN6 ([#112](https://github.com/jpbruneton/open_quantum_problems/issues/112)), Lean verified after the statistical-model bridge ([#148](https://github.com/jpbruneton/open_quantum_problems/issues/148)); the exact one-ebit cost of the antisymmetric state in every dimension, E9 ([#113](https://github.com/jpbruneton/open_quantum_problems/issues/113)); the regularized relative entropy of entanglement of the two-qutrit antisymmetric state, E9 ([#114](https://github.com/jpbruneton/open_quantum_problems/issues/114)); projective simulation of all measurements at visibility 1/15, N22 ([#115](https://github.com/jpbruneton/open_quantum_problems/issues/115)); square-root bounds for restricted noncommuting batteries, proposal PO4 ([#124](https://github.com/jpbruneton/open_quantum_problems/issues/124)); the exact zero-error LOCC cost of isotropic states, E9 ([#125](https://github.com/jpbruneton/open_quantum_problems/issues/125)); exponential exact stabilizer-rank bounds for qudits of every dimension, A24 ([#126](https://github.com/jpbruneton/open_quantum_problems/issues/126)).
- Yifan Zhang ([nylxiperia](https://github.com/nylxiperia)): spectral inequalities for the quantum Rabi model and a computer-assisted claimed proof of the third, M18 ([#27](https://github.com/jpbruneton/open_quantum_problems/issues/27), [#33](https://github.com/jpbruneton/open_quantum_problems/issues/33)).
- Zhaoting Ye ([LingyeNBird](https://github.com/LingyeNBird)): two-qubit case of E28 ([#26](https://github.com/jpbruneton/open_quantum_problems/issues/26)); strict four-qubit separation for E28 ([#135](https://github.com/jpbruneton/open_quantum_problems/issues/135)); uniform mixing on cycles under Schanuel's conjecture, A36 ([#136](https://github.com/jpbruneton/open_quantum_problems/issues/136)).
- Daegeon Kang ([d3741141-arch](https://github.com/d3741141-arch)), coordinating ChatGPT and Codex: claimed proofs of shallow relative-error designs from i.i.d. brickwork, A42 ([#36](https://github.com/jpbruneton/open_quantum_problems/issues/36)), and of c(3) = 79 and linear growth of log₂ c(r) for graph-state equivalence levels, E24 ([#40](https://github.com/jpbruneton/open_quantum_problems/issues/40)); explicit gap bounds from PEPS boundary response, including the hexagonal AKLT model, M7 ([#64](https://github.com/jpbruneton/open_quantum_problems/issues/64)); computational-basis optimality of nonlocal stabilizer entropy for two three-qubit registers, including Schmidt rank eight, E27 ([#91](https://github.com/jpbruneton/open_quantum_problems/issues/91)); catalyst-cost and catalyst-free error bounds for fixed thermal-conversion benchmarks, O6 ([#92](https://github.com/jpbruneton/open_quantum_problems/issues/92)); a proof of the strong mode no-broadcasting conjecture of Shiraishi and Takagi for finite correlated catalysts, O6 ([#93](https://github.com/jpbruneton/open_quantum_problems/issues/93)).
- Jing-Hong Han ([youn34756-ship-it](https://github.com/youn34756-ship-it)): analytic claimed proof of the three spectral inequalities for the quantum Rabi model, M18 ([#33](https://github.com/jpbruneton/open_quantum_problems/issues/33)); claimed ballistic limit law for the leftmost up-spin in the XXZ chain at Δ = 1/2, B23 ([#42](https://github.com/jpbruneton/open_quantum_problems/issues/42)); claimed proof of two-way attainment for PE5, with the exact one-message optimum and a strict LOCC–separable gap for an irregular tetrahedron ([#41](https://github.com/jpbruneton/open_quantum_problems/issues/41)); claimed solutions of the proposals PU1, decidability of the 2D spectral-gap encoding under a common onsite perturbation ([#58](https://github.com/jpbruneton/open_quantum_problems/issues/58)), and PA8, polynomial-query quantum algorithms for quadratic ODEs at R = 1 ([#59](https://github.com/jpbruneton/open_quantum_problems/issues/59)); conditional hardness of phase recognition for geometrically constant-local Hamiltonians, progress on the proposal PB5 ([#60](https://github.com/jpbruneton/open_quantum_problems/issues/60)).
- [0xVora](https://github.com/0xVora): a universal lower bound on projective simulability, the exact critical visibility of the flagged Hesse SIC and its optimality among flagged Weyl–Heisenberg covariant ququart measurements, N22 ([#67](https://github.com/jpbruneton/open_quantum_problems/issues/67)).
- [andrewprojansky](https://github.com/andrewprojansky): missing literature on contextuality as a resource and on noncontextual Pauli Hamiltonians, N10 ([#68](https://github.com/jpbruneton/open_quantum_problems/issues/68)).
- Adib Mahmud ([adib006](https://github.com/adib006)): exclusion of eight record-threshold magic-state code enumerators, A40 ([#73](https://github.com/jpbruneton/open_quantum_problems/issues/73)); claimed exact multiqubit stabilizer purity threshold and rigidity, E29 ([#74](https://github.com/jpbruneton/open_quantum_problems/issues/74)); claimed negative answer to CNC spectral majorization, new entry E33 ([#75](https://github.com/jpbruneton/open_quantum_problems/issues/75)).
- [Jaime Nistal (n1stal)](https://github.com/n1stal): claimed polynomial exact CNOT cost per prepared copy without extra qubits, A33, with a full selected Lean formalization ([#76](https://github.com/jpbruneton/open_quantum_problems/issues/76)); claimed negative answers for zero-start Newton and fixed-point QSP phase-factor iterations, A38, with Lean formalizations of both theorems ([#79](https://github.com/jpbruneton/open_quantum_problems/issues/79)); an infinite family of Bell facets with perfect quantum violation, N15 ([#82](https://github.com/jpbruneton/open_quantum_problems/issues/82)); the exact Rényi-index classification for paired computational-basis relabellings, E27 ([#83](https://github.com/jpbruneton/open_quantum_problems/issues/83)).
- [sparklesviii23](https://github.com/sparklesviii23): universal projective-simulability bounds 141/200 for qutrits and 3/5 for ququarts, N22 ([#89](https://github.com/jpbruneton/open_quantum_problems/issues/89)), and 19/25 for qutrits with a self-contained write-up ([#122](https://github.com/jpbruneton/open_quantum_problems/issues/122)).
- Ao-Xiang Liu ([GLiuax](https://github.com/GLiuax)), with Cong-Feng Qiao: entanglement breaking of every PPT pair with a qubit at the input, relay or output, C12 ([#90](https://github.com/jpbruneton/open_quantum_problems/issues/90)).
- [Jacob Ruddiman](https://github.com/JacobRuddiman): claimed exact POVM steering threshold 5/12 for the two-qutrit isotropic state, N21 ([#97](https://github.com/jpbruneton/open_quantum_problems/issues/97)).
- Heming Xiao ([heming-xiao](https://github.com/heming-xiao)): computational-basis optimality of nonlocal stabilizer entropy at Schmidt rank seven on every qubit bipartition, E27 ([#99](https://github.com/jpbruneton/open_quantum_problems/issues/99)).
- Tolga Mert Gülebay ([tolgamertgulebay-ux](https://github.com/tolgamertgulebay-ux)): Golay logical zero with 43 CNOTs in six layers and 45 CNOTs in five, A50 ([#100](https://github.com/jpbruneton/open_quantum_problems/issues/100)).
- Zayn Blore ([zblore](https://github.com/zblore)): no correlating reversible dynamics in any composite of two-outcome boxworld systems ([#101](https://github.com/jpbruneton/open_quantum_problems/issues/101)) and of boxworld systems with any number of outcomes ([#170](https://github.com/jpbruneton/open_quantum_problems/issues/170)), F12; quantum correlation sets that are not semialgebraic with three settings and three outcomes ([#174](https://github.com/jpbruneton/open_quantum_problems/issues/174)), N13; with Lean formalizations of the main theorems; the connection of Nakahira's reconstruction theorem to F15, which makes F15 claimed solved ([#182](https://github.com/jpbruneton/open_quantum_problems/issues/182)).
- Xavier Butler ([PhantasticUniverse](https://github.com/PhantasticUniverse)): claimed sharp dimensional threshold for inferring an error channel's Choi spectrum from scrambled conditional states, C19 ([#102](https://github.com/jpbruneton/open_quantum_problems/issues/102)); claimed optimal eight-copy universal concentration into a CCZ state, A56 ([#103](https://github.com/jpbruneton/open_quantum_problems/issues/103)).
- [haonanren](https://github.com/haonanren888): the complete facet list of the three-party, three-setting correlation polytope, N15 ([#105](https://github.com/jpbruneton/open_quantum_problems/issues/105)).
- Bowei Liu ([boweiliu0428](https://github.com/boweiliu0428)): claimed polynomial-size graphs with perfect state transfer at every distance, A35, with a Lean formalization of the full statement ([#106](https://github.com/jpbruneton/open_quantum_problems/issues/106)); infinitely many connected graphs with rank-two average mixing matrix, A57 ([#107](https://github.com/jpbruneton/open_quantum_problems/issues/107)); a correctable qubit for every two-dimensional error space on six levels, A32 ([#116](https://github.com/jpbruneton/open_quantum_problems/issues/116)); reversible maps of two-disk spectator models, F12 ([#117](https://github.com/jpbruneton/open_quantum_problems/issues/117)).
- Chucheng Xiang ([xccElephant](https://github.com/xccElephant)): the constant 0.55 for permutation-invariant qubit codes and 35 ≤ n_min(7) ≤ 37 in Lean, A41 ([#108](https://github.com/jpbruneton/open_quantum_problems/issues/108)); no seven-qubit code of dimension 26 and distance two, A49, formalized in Lean ([#109](https://github.com/jpbruneton/open_quantum_problems/issues/109)); a rigorous two-qutrit magic bound, E28 ([#110](https://github.com/jpbruneton/open_quantum_problems/issues/110)); a real PPT state of real Schmidt number three in 4⊗4, E35 ([#120](https://github.com/jpbruneton/open_quantum_problems/issues/120)).
- [xishan2024](https://github.com/xishan2024): a Lean formalization of the Werner-state POVM steering threshold of Zhang and Chen, N21 ([#111](https://github.com/jpbruneton/open_quantum_problems/issues/111)).
- Dong Yuan ([yuand17](https://github.com/yuand17)): claimed computer-assisted proof of a uniform gap above 1/120000 for the periodic spin-2 Heisenberg chain, proposal PM2 ([#123](https://github.com/jpbruneton/open_quantum_problems/issues/123)).
- Chase Crawford ([ChaseCrawff](https://github.com/ChaseCrawff)): claimed BCC optimality among periodic jellium configurations with two points per cell, B19 ([#127](https://github.com/jpbruneton/open_quantum_problems/issues/127)).
- Jiwoon Park ([jiwoonGit](https://github.com/jiwoonGit)): claimed charge screening and a free-field limit for lattice QED on a fixed twisted four-torus at weak bare charge, QF3 ([#129](https://github.com/jpbruneton/open_quantum_problems/issues/129)).
- Yijia Zhou ([Yijia-Zhou](https://github.com/Yijia-Zhou)): a second, independent proof of the exact entropy minimum and the 300 minimizers for the six mutually unbiased bases of dimension five, with a Lean 4 formalization, proposal PN4 ([#130](https://github.com/jpbruneton/open_quantum_problems/issues/130)).
- Damjan Žakelj ([Freeky7819](https://github.com/Freeky7819)): no correlating reversible dynamics in any composite of two regular polygons, F12, with a Lean formalization ([#131](https://github.com/jpbruneton/open_quantum_problems/issues/131)), extended to any number of polygons ([#137](https://github.com/jpbruneton/open_quantum_problems/issues/137)).
- [FatManLean](https://github.com/FatManLean): claimed sharp stabilizer purity 17/81 for two qutrits, E28 ([#132](https://github.com/jpbruneton/open_quantum_problems/issues/132)).
- Mikita Aharodni ([qqhgdkktu](https://github.com/qqhgdkktu)): exact three-use threshold of Goel's quadratic test for the qubit depolarizing channel, C11 ([#133](https://github.com/jpbruneton/open_quantum_problems/issues/133)); four- and five-use thresholds of the same test, C11 ([#166](https://github.com/jpbruneton/open_quantum_problems/issues/166)); five-use bound 0.221494076 and six-use local stability, C11 ([#190](https://github.com/jpbruneton/open_quantum_problems/issues/190)).
- Nazeeh Abdul-Hadi ([nazeeh111](https://github.com/nazeeh111)): claimed square-root law F(k) = Θ(√k) for battery locality in charging bounds, Lean verified, proposal PO4 ([#138](https://github.com/jpbruneton/open_quantum_problems/issues/138)); the problem of LOCC discrimination of three maximally entangled states, now E37, with a claimed three-message protocol in dimension four ([#150](https://github.com/jpbruneton/open_quantum_problems/issues/150)).
- Derek Zuk ([derekzuk](https://github.com/derekzuk)): projective simulation of reducible qutrit measurements and a larger Hesse neighbourhood, N22 ([#139](https://github.com/jpbruneton/open_quantum_problems/issues/139)).
- Anson Ye ([ansonye42](https://github.com/ansonye42)): four CNOT layers cannot prepare the Golay logical zero, A50 ([#140](https://github.com/jpbruneton/open_quantum_problems/issues/140)).
- Brett Kuprel ([Kuprel](https://github.com/Kuprel)): depth-one counterexample to the finite-size QAOA inequality, A59, Lean verified ([#142](https://github.com/jpbruneton/open_quantum_problems/issues/142)); size obstruction to the Scrooge hypothesis, A43 ([#143](https://github.com/jpbruneton/open_quantum_problems/issues/143)); Hamiltonian learning with two long query times, A52 ([#144](https://github.com/jpbruneton/open_quantum_problems/issues/144)); full rank for primitive distance-regular graphs and a rank-two test, A57 ([#146](https://github.com/jpbruneton/open_quantum_problems/issues/146)); uniform average mixing on paths, A60, Lean verified ([#147](https://github.com/jpbruneton/open_quantum_problems/issues/147)); a moving cut against the large-interface reading of the Scrooge hypothesis, A43 ([#155](https://github.com/jpbruneton/open_quantum_problems/issues/155)); the full Lean formalization of the two-duration learner, A52, Lean verified ([#156](https://github.com/jpbruneton/open_quantum_problems/issues/156)); an exact parametrization of the rank-two graphs, A57 ([#157](https://github.com/jpbruneton/open_quantum_problems/issues/157)); necessary conditions and an occurrence test for the split bases of rank-two graphs, A57 ([#161](https://github.com/jpbruneton/open_quantum_problems/issues/161)); 44 CNOTs in five layers and a lower bound of 37 at any depth for the Golay logical zero, A50 ([#162](https://github.com/jpbruneton/open_quantum_problems/issues/162)); one bit for partially entangled qubit pairs from p = 3/5, N18 ([#163](https://github.com/jpbruneton/open_quantum_problems/issues/163)); the problem of locating supersymmetry restoration in the interacting Kitaev chain, now B28, with two-sided bounds on the restoration point ([#164](https://github.com/jpbruneton/open_quantum_problems/issues/164)); the tighter window 0.4601 < α* < 0.4992 with a uniform gap, B28 ([#179](https://github.com/jpbruneton/open_quantum_problems/issues/179)); four average states, quartic and repeated eigenvalues and new orders of rank-two graphs, A57 ([#180](https://github.com/jpbruneton/open_quantum_problems/issues/180)); many-copy Bell nonlocality of states detected by filtered realignment, including full-rank PPT states, N12 ([#189](https://github.com/jpbruneton/open_quantum_problems/issues/189)); the Clifford Scrooge conjecture refuted on thin strips, the min-entropy clause on strips and a two-component obstruction, A43 ([#191](https://github.com/jpbruneton/open_quantum_problems/issues/191)); order 640 and two-state restrictions on rank-two graphs, A57 ([#193](https://github.com/jpbruneton/open_quantum_problems/issues/193)); CHSH violation by the vacuum at every separation, for wedges and large double cones, N16, Lean verified ([#197](https://github.com/jpbruneton/open_quantum_problems/issues/197)); zero density on [500/1031, 1/2] and the window 0.4601 < α* ≤ 500/1031, B28 ([#198](https://github.com/jpbruneton/open_quantum_problems/issues/198)).
- Zach Sparks ([zpsparks2026](https://github.com/zpsparks2026)): exact 13/14-input membership threshold for the equality box of Gazi et al., new entry N23 ([#141](https://github.com/jpbruneton/open_quantum_problems/issues/141)).
- Sohaib Ali ([SohaibAli9](https://github.com/SohaibAli9)): the depth-one finite-size QAOA inequality for q ≤ 20 at every n and for every q at large n, A59 ([#151](https://github.com/jpbruneton/open_quantum_problems/issues/151)).
- Omer Karahuseyinoglu ([blgymtr](https://github.com/blgymtr)): an elementary proof of the nestedness of quantum p-cost operators, C14, Lean verified through kimihiro64's formalization ([#153](https://github.com/jpbruneton/open_quantum_problems/issues/153)).
- [Quantum4242](https://github.com/Quantum4242): convergence of the LTI spectral-gap hierarchy for unique injective-MPS chains, U1 ([#159](https://github.com/jpbruneton/open_quantum_problems/issues/159)).
- [felayerlatos](https://github.com/felayerlatos): nonexistence of an AME(15,3) state, with a Lean 4 proof, E14 ([#160](https://github.com/jpbruneton/open_quantum_problems/issues/160)).
- Yubin Kim, MIT Media Lab ([ybkim95](https://github.com/ybkim95)): two-level Fock superpositions, Rényi-order thresholds and directional local maximality for the Wigner–Husimi inequality, F19 ([#165](https://github.com/jpbruneton/open_quantum_problems/issues/165)); failure of the beam-splitter Wigner–Rényi bound for every order below one half, F16 ([#167](https://github.com/jpbruneton/open_quantum_problems/issues/167)).
- Ali Can Bozkurt ([alicanbozkurt](https://github.com/alicanbozkurt)): a Lean-verified lower bound of 38 CNOTs for the Golay logical zero, A50 ([#169](https://github.com/jpbruneton/open_quantum_problems/issues/169)).
- Yang-Guang Yang ([yangyangguang1991-tech](https://github.com/yangyangguang1991-tech)): exclusion of lengths 26 and 27 for distance-six permutation-invariant qubit codes, n_min(6) = 28, A41 ([#172](https://github.com/jpbruneton/open_quantum_problems/issues/172)).
- [mgucs](https://github.com/mgucs): proposed the full-additivity question for the regularized relative entropy of entanglement, now entry E39 ([#173](https://github.com/jpbruneton/open_quantum_problems/issues/173)).
- Rico Brinch Rødgaard ([FSD-roedgaard](https://github.com/FSD-roedgaard)): claimed counterexample to the Lin–de Wolf pointwise decoding conjecture for quantum random access codes, C24 ([#175](https://github.com/jpbruneton/open_quantum_problems/issues/175)); claimed strict monotonicity of the Lee–Lami candidate-list constants for the pretty good measurement, C25 ([#177](https://github.com/jpbruneton/open_quantum_problems/issues/177)); sharp one-sided symmetric-extension bounds with an unrestricted reference, leading constant ⌊d²/4⌋, E3 ([#176](https://github.com/jpbruneton/open_quantum_problems/issues/176)); exact finite-enlargement constants for overlapping repeated-type marginal requests, E12 ([#178](https://github.com/jpbruneton/open_quantum_problems/issues/178)).
- Marc BrightBurrow Labs ([brightburrow](https://github.com/brightburrow)): Goel's three-use witness for qudit depolarizing channels in every dimension, recorded with C11 ([#181](https://github.com/jpbruneton/open_quantum_problems/issues/181)).
- Samuil Petkov ([SamPetkov](https://github.com/SamPetkov)): lower bound of 45 qubits for permutation-invariant codes of distance eight, A41 ([#185](https://github.com/jpbruneton/open_quantum_problems/issues/185)); two-sided POVM locality of two-qubit Werner states up to 0.631964, N11 ([#186](https://github.com/jpbruneton/open_quantum_problems/issues/186)); finite-block obstructions to T-state distillation, A40 ([#187](https://github.com/jpbruneton/open_quantum_problems/issues/187)).
- Wenrui Ma ([ohohohohohohohohoh](https://github.com/ohohohohohohohohoh)): the Wigner–Husimi inequality with factor 3/4 on the first three Fock levels, F19 ([#188](https://github.com/jpbruneton/open_quantum_problems/issues/188)).
- gexi ([GeXi-hub](https://github.com/GeXi-hub)): AME states in every power-of-two local dimension up to 2q − 2 parties, E14 ([#184](https://github.com/jpbruneton/open_quantum_problems/issues/184)).
- Noah Gibson ([noahgg12](https://github.com/noahgg12)): interacting Hawking radiation at first order in λ ([#194](https://github.com/jpbruneton/open_quantum_problems/issues/194)) and at second order, bounded at late times with a logarithm of the radius ([#195](https://github.com/jpbruneton/open_quantum_problems/issues/195)), G2.
- Damian Gallardo Loya ([DGallardoL](https://github.com/DGallardoL)): Yang's conjecture for three- and four-particle reduced density matrices at every size, B26 ([#196](https://github.com/jpbruneton/open_quantum_problems/issues/196)).
- Tyler Goodell ([DonKonkey](https://github.com/DonKonkey)): a claimed computer-assisted proof that AME(4,6) states need at least 60 terms, E14 ([#199](https://github.com/jpbruneton/open_quantum_problems/issues/199)).

### Data layout

The source of truth is `app/data/cat-*.js`, aggregated by `app/data/problems.js`. Do not renumber existing IDs or reuse an archived ID.

- `statement`: the model, assumptions, quantifiers and success criterion.
- `definition`, `progress`, `claim`, `residual`: the page sections, written as `String.raw` templates. Paragraphs are separated by blank lines; lines starting with `- ` form lists; `**bold**` and `[label](https://…)` are supported outside math.
- `horizon`: `sharp`, `incremental`, `programme` or `conceptual`. `status`: `open`, `improved` or `claimed-solved` (`solved` is reserved for established resolutions).
- `evidence`: `{ kind, role, summary, url, date?, version? }`.
  - `kind` is one of `published`, `preprint`, `numerical`, `conjecture`, or `challenged`. Withdrawn or retracted works are never cited.
  - `role` is one of `claimed-solution`, `claim-input` or `progress`.
  - Only progress dated before the earliest claimed solution is listed under "Previous progress".
- `provenance`: `{ summary, url, version? }` for author-reported AI use.
- `lean`: on a `claimed-solved` entry only, `{ url, note }` when the main theorem of its claimed solution is formalized in Lean according to the authors; on an evidence item, `lean: true` records formalization, but only a claimed solution of a `claimed-solved` entry can display the badge.
- `app/data/lean-formulations.js` lists sources for the “Lean formulation” section by problem ID. Each link names its scope. When only the authors’ description is available, the label identifies the paper as the source.
- `relations`: `{ id, type }`, where `type` is `parent`, `benchmark`, `reduction` or `related`.
- `archive`: `{ kind: "merged" | "background", targets, reason }`. Archived pages stay addressable but are not counted.
- `reviewedAt` and `LITERATURE_UPDATES` (in `problems.js`) record the latest literature update for each entry. Documentary corrections are recorded separately in the dated correction logs; `CORRECTION_LOG` points to the latest published one, while `CORRECTION_LOGS` retains their history. Corrections do not reset literature-review dates.
- Links to other catalogues live in `app/data/crossrefs.js`. The AI-suggested problems and their review verdicts (`assessment`) live in `app/data/proposals.js`.

### Development

```bash
npm install
npm run dev     # local preview
npm test        # catalogue integrity, KaTeX syntax, rendered views
npm run build   # production build
```

`npm test` and `npm run build` must both pass before a change is merged. The tests hard-code entry counts, so update them when adding entries.

## How to cite

To cite the catalogue:

```bibtex
@misc{open_quantum_problems,
  title = {Open Problems in Quantum Mechanics for AI Agents},
  author = {Bruneton, Jean-Philippe},
  howpublished = {\url{https://openquantumproblems.com/}},
  year = {2026},
  note = {Accessed YYYY-MM-DD}
}
```

To cite a single entry, link its page, for example `https://openquantumproblems.com/p/N1`, and give the access date, since entries change between updates. The source code and full history are at https://github.com/jpbruneton/open_quantum_problems.

## Related projects

- [Quantum Information and Quantum Computation Open Problem Zoo (QIQCOP Zoo)](https://qiqc-op.com/)
- [IQOQI Vienna: Open Quantum Problems](https://oqp.iqoqi.oeaw.ac.at/)
- [Google DeepMind: Formal Conjectures](https://github.com/google-deepmind/formal-conjectures), Lean statements of open conjectures, including the IQOQI problems
- OpenFrontiers included 114 entries from this catalogue in its October 2026 research corpus. Its separate mathematics benchmark contains 200 problems with Lean 4 statements. [Project site](https://openfrontiers.vercel.app/) · [Paper](https://arxiv.org/abs/2610.37739) · [Datasets](https://huggingface.co/collections/FlippyDora/openfrontiers)

## License

The content of this repository is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) ([`LICENSE-CONTENT`](LICENSE-CONTENT)). This covers the catalogue entries and their data in `app/data/`, the review reports and comparisons in `docs/`, and the research entries in `research/` (manuscripts, PDFs, READMEs and certificates), including their mirrors in `public/research/`. You may reuse and adapt it for any purpose, including commercial use, provided you credit "Open Problems in Quantum Mechanics for AI Agents, J.-P. Bruneton and contributors", link to https://openquantumproblems.com/ and indicate any changes.

The code is licensed under the [MIT License](LICENSE). This covers the site source, the scripts in `scripts/`, the workflows and the Python checkers in `research/entries/*/checks/`.

The IBM Plex Sans font files in `app/fonts/` are distributed under the SIL Open Font License ([`app/fonts/OFL.txt`](app/fonts/OFL.txt)). Works by others that the catalogue cites or links, such as articles, preprints and contributors' Lean repositories, keep their own licenses. Contributions are accepted under the same terms: see [CONTRIBUTING.md](CONTRIBUTING.md#license-of-contributions).

## Maintainer

Jean-Philippe Bruneton, Université Paris Cité · X: [@_quantumphy_](https://x.com/_quantumphy_)
