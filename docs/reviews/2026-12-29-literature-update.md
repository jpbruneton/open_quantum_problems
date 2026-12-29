# Literature update, 29 December 2026: issues #227 to #231, the arXiv listing of 29 December, Palomar, Hexagon, Physics Commons and the watched repositories

This report covers the five issues opened on 27 and 28 December 2026 (#227 to #231) and a sweep of the Palomar Registry, Hexagon, Physics Commons, Zenodo, OpenContexts, the AI laboratories and the watched repositories since the sweep of 26 December. It also covers the arXiv listing of Tuesday 29 December (630 new and cross-listed abstracts screened, the first since Friday 25 December) and ten new versions of cited papers. Four issues are integrated as progress and one is declined. Two entries become Claimed solved, one of them with the Lean verified badge, one entry becomes Improved, and thirty-two others are updated without a status change.

- E22 (entanglement lower bounds for f-routing) becomes Claimed solved and Lean verified: Bogner's Hexagon preprint 2612.02818v1 proves that routing the inner-product function needs entanglement of formation $\Omega(\sqrt n)$, and its Lean project formalizes the full claim, including the step taken from OpenAI's arithmetic tensor geometry.
- M15 (convexity of the ground-state energy in the number of electrons) becomes Claimed solved, as a negative answer, from an anonymous, fully AI-generated Hexagon deposit (2612.08788v1); no badge.
- B4 (eigenstate thermalization) becomes Improved: Cao, Yu and Li (Hexagon 2612.10421v1) prove weak ETH and refute strong ETH for almost every coupling near classical Ising-type chains.
- C11 records Osman's computer-assisted lower bound $q_*>0.221448132226962043$ (#231); E14 records Ge's AME(15,24) state (#229) and every fifteen-party dimension from 71 on except 210; F16 records Teker's certified few-photon bounds (#228) and five further works it had missed; N15 records Yang's earlier argument (#227) and corrects its chronology in favour of Yuxuan Zhang's proof of 19 November.

This is an AI-assisted technical review, not an independent human expert assessment. Every item was audited in a separate AI agent session on 29 December, with written notes, reruns of the authors' checkers where possible and independent scripts, all kept in the private research workspace. No Lean build was rerun.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| Bogner, Hexagon 2612.02818v1; kevinbogner/sqrt-CDS at 37edfac | E22 | Improved → Claimed solved, Lean verified | `RoutingLowerBound`, the full claim, with 292 files vendored unchanged from openai/math 0a7d702; standard axioms only; not rebuilt |
| hmyuuu, Physics Commons #10924 | E22 | Progress: the bound for every mean error below the cloning threshold | None |
| Anonymous, Hexagon 2612.08788v1 | M15 | Open → Claimed solved (negative) | Part of Theorem 4 only; no badge |
| Cao, Yu and Li, Hexagon 2612.10421v1 | B4 | Open → Improved | None |
| Osman, depolarizing-capacity-threshold at 1f215b5, Zenodo 25725724 (issue #231) | C11, C16 | Progress: $q_*>0.221448132226962043$ | Partial (seed integers, scalar steps); theorem not formalized |
| Ge, Zenodo 25692246 (issue #229); Ge, Zang and Tian, Zenodo 25469045 and Hexagon 2612.10175v1; Yu, Physics Commons #10826 | E14 | Progress: AME(15,24); every $d\ge71$ except 210, and 60, 66 | None |
| Teker, wigner-entropy-few-photons at 6ca3aa1 (issue #228); Plenio, OpenContexts 2.1 and 2.2; Nie, sharp-wigner-entropy at ef0c27f; Liang, Zenodo 25194613; Maley, Zenodo 25404870; Physics Commons #1983, #2464, #12670 | F16 | Progress; residual corrected | None |
| Yang, bell-quantum-suprema at 131796d (issue #227); Yuxuan Zhang, manuscript v1.1; Yang and Qian, arXiv:2612.25647v1; Titov, Physics Commons #9171 | N15 | Progress; chronology corrected | None |
| Nistal, conjecture-lab at f32a4dd | N17 | Antecedent of Yang–Qian; residual narrowed | Lean, statically inspected, not rebuilt |
| Zhang and Cui, Physics Commons #2431 notes at bc4d9fa | B26 | Progress: (6,14,24) and (8,16,24) | None |
| Quantum4242, cartesian-uniform-mixing at 7187eeb; trureturing PRs #43153 and #43209; Kang, arXiv:2610.10017v1 | A60 | Progress (new graph families; A60 is Lean verified and closed only to further proofs of Viren's conjecture) | Lean in the first two, not rebuilt |
| Yongxian Zhang, mxym/math at 08937c5; Yu, Physics Commons #10876; Qian, #10993; Zhang and Cui, #9373; Chen, #7505 revision 2 | E19 | Progress; priority to Yongxian Zhang | None |
| Henry, Zenodo 21866485 and 24917014 | C12 | Antecedent of Liu–Qiao for a qubit middle system; $N(d)\le2d-3$ claimed | None |
| Wu and Peng, Hexagon 2612.11049v1 | E35 | Progress: $M_{\rm PPT}(3,n)=3$ for $n\ge1524$ | Lean archive, not rebuilt |
| Cao, Yu and Li, Hexagon 2612.09198v2 | C23 | Progress; the undecidability results are conditional on MIP* = RE | None |
| Chen, Physics Commons #9804 | M5 | Progress beyond the statement (large integer spin) | None |
| Ganz, Hexagon 2612.08986v1 | M19 | Progress on the constant | None |
| Abdul-Hadi, Hexagon 2612.08239v1 | A48 | Progress | None |
| Yan and Gan, Hexagon 2612.10259v1 | C5 | Progress | None |
| Qian, Physics Commons #11015 | E1 | Progress | None |
| Kuang, Physics Commons #9111 | B27 | Residual: counterexample to the global trace-norm converse | None |
| Physics Commons #5841 | N24 | Wording corrected; qubit version of Li–Scholin–Zhang's Theorem 2 | None |
| Ercan, Hexagon 2612.10182v1 and 2612.10183v1 | PU2 (proposal) | Claimed negative answer to the second target | None |
| Hexagon new versions 2612.02446v3, 2612.03656v2, 2612.05196v3 | B14, B1, O10 | Links and wording updated | Unchanged |
| Bai, Physics Commons #5512 (files at 262271c) | C23 | Progress: an explicit 6→12 channel whose capacity is not reached by finitely many copies | None |
| Correia, Zenodo 25113569; Henry, Zenodo 24964138; Kuprel, PALOMAR-2026-12-25-000080 | C12, PE2 (proposal) | Least trace-preserving dimension at most 10; an end of dimension six does not force entanglement breaking; badge unchanged | Correia's Lean on Palomar, not rebuilt |
| Titov, Physics Commons #12146; Bo Chen, #1873 | B4 | Progress: strong ETH in an engineered sector; a model-independent narrow-band obstruction | None |
| Shuo Zhang, SRestia/o3-lattice-mass at 39520fb | M5 | Context: the classical O(3) mass constant used by Chen's large-spin result | None |
| Konstantin, Zenodo 25297431; Runze Zhang, a22886/PPT-Schmidt-bound at 268af6f; Neko2333OWO, Zenodo 24092014 | E35 | Progress: a second 4⊗4 construction with Lean; claimed $M_{\rm PPT}(3,4)=2$; no badge (maintainer) | Konstantin's Lean, statically inspected, not rebuilt |
| Regular, Dutka and Johnston, arXiv:2612.42279v1; Tran, arXiv:2612.45321v1 | E19 | Progress: absolutely PPT states have Schmidt number at most 2 | Lean at 9762305, not rebuilt; no badge |
| Borgnia et al., arXiv:2612.43760v1 | M4 | Progress: Imbrie's proof corrected under a limited level-attraction assumption | Lean on Zenodo 25610129, not rebuilt |
| Yuan Gao, arXiv:2612.44282v1 | M2 | Progress: quantum diffusion | None |
| Sadhu, Zenodo 25579252; Chen, arXiv:2612.41465v1 | N6 | Progress: quantum perfect matchings undecidable on regular graphs; planar case | None |
| Li, arXiv:2612.42474v1 | N1 | Context: one SIC in dimension four up to unitary equivalence | Lean, not rebuilt |
| Ćwikliński, arXiv:2612.44031v1 | O6 | Progress: coherent transfer with finite baths | None |
| Huang, arXiv:2612.44298v1; Anthropic crypto-notes 000022 at a9d52cd | A29 | Progress only (maintainer): public-key quantum money from LPN would follow from both, composition sketched | Anthropic's Lean statements read, not rebuilt |
| New versions: Falconi 2612.40716v2 (N5), 2603.18193v4 (E14), 2612.06566v2 (E31), 2612.26590v2 (E20), 2605.02840v5 (E22), 2612.39793v2 (G6) | N5, E14, E31, E20, E22, G6 | Links, titles and, for N5, the result updated | Unchanged |

## Issues

**#227 (Yang-Guang Yang, N15).** The issue asks us to record that the author's release of 7 November 2026 (FACETS.md at commit 131796d, an immutable release) contains the earliest public proof of the five-setting cutoff for $(N,3,2,2)$. The release date was confirmed and the file was read in full. It verifies the $(6,3,2,2)$ list of Jesus and Zambrini Cruzeiro exactly and contains an argument that bounds every facet by five settings: each row splits into extreme rays of its sign chamber, and valid inequalities become nonnegative dependences in a four-dimensional quotient, whose extreme members have at most five terms. The file states only the case of six settings; on our reading no step uses that number. The author's exact search was rerun (2,431 tables, 98 orbits, seven facets). The first general statement and proof, however, is Yuxuan Zhang's manuscript v1.1 of 19 November 2026 (read in full), which Yang and Qian's own paper credits. N15 had attributed the first proof to Zambrini Cruzeiro and Gisin (27 November); it now credits Zhang first, records Yang's file as the earliest text found containing the argument, and calls Zambrini Cruzeiro–Gisin a second proof. Yang and Qian's arXiv:2612.25647v1 was read in full; its classification opposite one binary and one $v$-outcome measurement (Theorems 7.1 and 8.1, 16,513 classes for $v\le7$) is recorded, with a check of Table 2 by independent code for $v\le6$.

**#228 (Kenan Mete Teker, F16).** Certified two-sided bounds on the largest Wigner entropy deficit of Wigner-positive states, mixed states included, on at most $N$ photons: $2.213482\times10^{-4}\le\Delta_2\le2.216\times10^{-4}$, $8.37584\times10^{-4}\le\Delta_3\le8.5\times10^{-4}$, $1.49123\times10^{-3}\le\Delta_4\le0.05$. The note and checkers were read and the method checked by hand (a cellwise quadratic majorant of $q\ln q$ that needs only $q\ge0$, exact rational semidefinite certificates on a covering tree). All lower-bound checkers and the $N=2$ and $N=4$ upper-bound certificates were rerun in full; for $N=3$ a separately written Arb checker accepted a random 10% of the 53,964 regions and the full tree coverage was confirmed. The numerical values were first published by Plenio (OpenContexts contribution 2.2, read in full, equations included); the certified upper bounds are new. The audit also found that F16 had missed five works (next section).

**#229 (Xi Ge, E14).** An explicit AME(15,24) state from ternary graph-state branches paired with a graph state over $\mathbb F_8$. The proof was followed and the rank conditions recomputed on all 6,435 seven-party cuts with independent exact code (no failure, the author's counts). The cell is new: AME(15,3) does not exist, so 24 is not reached by products, and Pandya's coupling would need AME(16,8). The author's wider preprint with Zang and Tian (Hexagon 2612.10175v1, read in full) and Ge's archive v1.0.4 of 21 December give every $71\le d\le209$ and $d=60$, $66$; all their fifteen-party ingredients were recomputed, and Yu's independent AME(15,90), (15,114) and (15,138) (Physics Commons #10826, six days later) were rechecked. The claims at seventeen and more parties were not checked and are not recorded.

**#230 (Magicalliuning, E28), declined.** A rank obstruction for one case of the author's own analysis of hypothetical flat two-ququint states. The proof (read in full, in Chinese) was checked step by step and numerically, without finding a gap, but it is an intermediate lemma: it excludes no state and does not move the bound E28 records. The author was thanked and the issue closed.

**#231 (Luqman Osman, C11).** A computer-assisted proof that the quantum capacity of the qubit depolarizing channel is positive at total Pauli error $0.221448132226962043$, above Goel's $0.22139222$. Zero capacity would force, for every tensor power, a power inequality on the adjoint with exponent $s=0.00885275$, which a three-qubit seed violates in its Gaussian limit. The paper and its proof files were read in full. The binary-entropy inequality of Section 4, the bound $E\le q^2B$ of Section 6.1 and the three-line bookkeeping were checked by hand; the seed and its root were recomputed independently at 50 digits; the exact and interval verifier was rerun and passes (margin $4.2\times10^{-8}$). The large-deviation and contour enclosures of Sections 7 to 9 were read, not re-derived. The test is different from Goel's, so the result does not conflict with the five-use bound $q_5<0.221493956$ recorded on 27 December.

## Other decisions

**E22.** Bogner's preprint (Hexagon, 16 December, "Primarily AI-generated", OpenAI Codex Astra 6.3) was read in full and its routing reduction checked line by line; Sections 3 to 5 were followed at the level of the argument. The Lean statement matches E22 word for word and is slightly stronger (mean unhalved diamond error at most $1/10$). The audit allows only the three standard axioms; no `sorry`, `admit`, `axiom` declaration or `native_decide` was found in the 517 files. The one OpenAI result used, the no-saving bound for wires of "Arithmetic tensor geometry" (openai/math family 382, not withdrawn), is vendored as proved files; OpenAI's own reviewed statements do not cover it. Under the rule of 8 December the statements, hypotheses and stated limitations of that manuscript were read, not the whole text. The build was not rerun. E22 is now closed to further proofs; hmyuuu's extension to every error below the cloning threshold (Physics Commons #10924, Sections 1 to 4 checked) is a new result and is recorded.

**M15.** The anonymous deposit was read in full; the final arithmetic of Theorem 5 was checked by hand and Sections 1 to 4 were followed for structure. Hexagon records no human check. Theorem 4 relies on an OpenAI manuscript on generalized ionization energies (not withdrawn). The status follows the rule that an announced full resolution not independently assessed is Claimed solved; the entry states these limits in its claim standing.

**F16.** Besides #228, the entry records Plenio's lower bound $c_*\ge\ln(2\pi)+0.1304302935$ (OpenContexts 2.1, interval verifier rerun), Nie's computability result with $\ln(2\pi)+1/250\le c_*$, and Liang's and Maley's bounds, whose certificates or supplements are not public. The residual no longer says that $1/960$ is the only explicit margin or that known violations stay below $10^{-3}$.

**N17.** Jaime Nistal's unsubmitted note of 3 December (Lean, statically inspected) proves two-qubit violations of every proper facet when one party has two measurements with any outcome numbers, or three binary ones. This contains the existence part of Yang and Qian's result, twelve days earlier.

**B26.** Zhang and Cui's notes of 17 December settle the two even cases the residual listed as open, $(8,16,24)$ (a short analytic proof, checked) and $(6,14,24)$ (checkers rerun; some input notes not read). Their larger claims through 32 orbitals and the 26 December series are not recorded.

**C12.** Kias Henry's Zenodo note of 10 August 2026 proves the composition result through a qubit; Liu and Qiao credit it. This corrects the 6 December report, which said the note could not be read. Henry's note of 7 December claims $N(d)\le2d-3$ (verification suite not run).

**E19.** Yongxian Zhang's repository (22 December) has the two-deficit criterion $4p+q^2\le4$ for all $m,n\ge2$ five days before Physics Commons #10993 (Qian), which cites neither Zhang nor #10876 (Yu). Ye's Zenodo record, credited by #10876, was deleted as retracted on 27 December and is not cited.

**Fourth reading series.** The Palomar record PALOMAR-2026-12-25-000080 ("PPT-squared conjecture is false"), by Kuprel, does not contradict C12: it is a further counterexample to the same conjecture, with the same Lean statement as formal-conjectures. The audit found that C12's residual was behind two Zenodo records read in full: Correia's single trace-preserving channel on $M_{10}$ whose square is not entanglement breaking (12 December; verifier rerun, including the dense mode) and Henry's pair through an end of dimension six (8 December), sixteen days before Kuprel's. The bound of the proposal PE2 moves from 21 to 10. For C23, Bai's channel (Physics Commons #5512, read in full, verifier rerun, independent numerical checks) answers the finite-dimensional question left open by Iyer et al.; C23 stays claimed solved on their result. For M5, Shuo Zhang's repository gives the classical O(3) mass constant; combined with Chen's large-spin result it would give $\lim_{S\to\infty}e^{\pi S}\Delta(S)/S^2=(64\pi/e)e^{-\pi/2}\approx15.376$. That value is our inference, stated by neither work, and is not written in the entry. For E35, Konstantin's rank-seven $4\otimes4$ state was rechecked in exact arithmetic (the smallest eigenvalue of its normalized partial transpose is only about $3.5\times10^{-8}$); the maintainer decided not to grant the badge, since the claimed solution is Singh's state.

**arXiv listing of 29 December.** Besides the items in the table, the screening flagged papers without a catalogue entry (2612.43310, 2612.44117, 2612.41894, 2612.42933, 2612.44513) and optional items not integrated (F9, B8, A24, A28, E28). For N6 and F9 the earlier non-arXiv sources (Sadhu's Zenodo record of 23 December; Qian's Physics Commons #6913 of 24 December) are not cited by the arXiv papers.

**Watched sources.** Yuxuan Zhang's agentic-research site, OpenContexts, GhoulRabbit/sharp-wigner-entropy, Zenodo keyword searches and FatManLean/Two-Ququint-Purity-Research were added to the watched sources in `CLAUDE.md`, with notes on n1stal/conjecture-lab (N17) and mxym/math (E19).

## Limitations

- No Lean build was rerun.
- E22 rests on OpenAI's tensor-geometry node, which also underlies OpenAI's claims on Schanuel's and Leopoldt's conjectures; that manuscript was not read in full.
- For C11, Sections 7 to 9 of Osman's paper were not re-derived. For F16, the full $N=3$ upper-bound run was not repeated.
- For E14, the claims at seventeen and more parties of Ge, Zang and Tian were not checked.
- Not cited, because not read in full or not yet read: Kominers and Thaler, Hexagon 2612.01917; Grinko, Hexagon 2612.00364; Tomar, Hexagon 2611.00387v2; Winda (J. Linear Topol. Algebra, 2025; page blocked, added to `manual_todo.md`); Xu, arXiv:2612.42534 (QG6); Physics Commons #3412 (A28), #13550 and #13727 (N5), #5474 (C23); Ippoliti and Long; Tsuji; the PC-266 notes cited in 2612.26590v2.
- For C5, QG4, N12 and B24, only the changed parts of their new versions were read, so their links were not moved.
