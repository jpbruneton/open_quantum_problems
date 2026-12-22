# Literature update, 22 December 2026 (second part): the arXiv submissions of 18 to 21 December, cited replacements and the watched repositories

This report completes the 22 December update (`2026-12-22-literature-update.md`: the issues, the listing of 21 December, Palomar and Hexagon). It covers the 552 new submissions in quant-ph, math-ph, hep-th, gr-qc, cond-mat.str-el, cond-mat.stat-mech, hep-lat, cs.IT and math.OA submitted between Friday 18 December 19:00 UTC and Monday 21 December 20:00 UTC, the 343 replacements of the Tuesday 22 December listing, of which eight are cited in the catalogue, and the watched GitHub and AI-laboratory repositories since 21 December 12:00 UTC. Twenty-five entries and two proposals are updated. No status change and one badge, M2's Lean verified (maintainer's decision of 22 December); A23, already Claimed solved, receives a second claimed solution (maintainer's decision of 22 December). The totals of the first part are unchanged.

The `/list/<category>/new` pages of 22 December showed only replacements when this sweep was made (about 10:00 UTC); the new submissions were taken from the arXiv API by submission date, so the set is the one the listing should contain. Palomar Registry and Hexagon became reachable later in the day; they were swept from 21 December 12:00 UTC (section below).

This is an AI-assisted technical review, not an independent human expert assessment. Each third of the new submissions, the cited replacements and the repository sweep were audited in separate AI agent sessions, with written notes, the authors' scripts read and, where possible, rerun, and independent replay scripts, all kept in the private research workspace; four further sessions made the catalogue changes by file, and this session checked them against the notes and the diff. No Lean build was rerun.

## Decision

| Source | Target | Change |
| --- | --- | --- |
| Zhen Wu, arXiv:2612.32229v1 | C1, C5 | Progress: a tensor-stable semidefinite criterion for zero quantum capacity strictly beyond PPT, with an exponential strong converse; $Q=0$ for the four-dimensional NPT family of Das, Bäuml and Horodecki, whose private capacity is positive |
| Ahmed, Bhalerao, Lee, Leditzky, Leung, Schaeffer and Smith, arXiv:2612.35474v1 | C16, C11, C10 | Progress: every qubit channel on symmetric inputs has a one-mode Gaussian limit; $Q>0$ for every non-antidegradable qubit channel with $S_{\max}>1/2$; generalized amplitude damping closed at $\gamma=1/2$; Yu's depolarizing value $0.2196699$ proved (below Goel's claimed $0.22139222$); explicit-input proof of the one-mode Gaussian criterion (C10) |
| Pirandola, arXiv:2611.29650v3 | C13 | Citation moved to v3: $Q_2$ equals the best finite-LOCC-circuit rate on one excitation sector; a block protocol gives about $0.307$ at $p=1/2$ against the converse $0.3219$, from protocol data not in the source; residual rewritten |
| Pirandola, arXiv:2612.25094v2 | C2 | Citation moved to v2, which now cites Mele et al. and Zhuang; appendix extending Zhuang's golden-ratio test to amplifiers and additive noise; v2's AI statement in provenance |
| Zhen and Wang, arXiv:2612.35180v1 | C20, E9 | C20 (Lean verified): strong additivity extended to every qubit-input channel and every channel of output rank at most two, recorded as a generalization; E9: $E_C=E_F$ on rank-two states, evidence item |
| Blakaj et al., arXiv:2611.37775v2 | E16, E1 | Citation moved to v2: sharp $1/d$ private-test bound credited to Gao, factor two removed from the relative-entropy converse, relative entropy of secrecy, Werner separation after regularization at $d=8$; E16's Publication and Our-reading rows updated |
| Johnston and Lovitz, arXiv:2612.34897v1 | E1, E16, E19 | Progress: absolutely undistillable NPT states, conditional on Faisal's claim; E19 context |
| Cornelissen, Gilani, Le Gall, Patro and Zhou, arXiv:2612.35061v1 | A23 | **Second claimed solution** (maintainer, 22 December): triangle finding in $\tilde O(n^{5/4-1/7328})$ queries meets the statement's upper-bound target; claim text and claim standing rewritten; residual window $[13/12,\,5/4-1/7328]$; status unchanged (Claimed solved) |
| Dantong Li, arXiv:2612.32995v1 | A25 | Progress: shadow tomography in polynomial time with polylogarithmic copy complexity; author's Lean (not rebuilt) |
| Thabet, Teng, Puig, Holmes and Angrisani, arXiv:2612.34759v1 | A42 | Progress: relative-error 2-designs from brickwork circuits on qudits of every dimension by a new argument; no badge |
| Song, Zhang, Cao, Yi and Wang, arXiv:2612.34260v1 | A45 | Progress: computer-assisted claim of the cubic fixed-angle conjecture at $p=3$; certificate data not public; status unchanged |
| Jeronimo, arXiv:2612.35356v1 | PA6 (proposal) | Assessment: first target claimed met, $\exp(\Omega_d(n^{1/q_{d-1}}))$ gates for parity even with entangled advice; $\exp(n^{\Omega(1/d)})$ open |
| Gulati, Nechita and Park, arXiv:2612.34631v1 | PE1 (proposal) | Assessment: three PPT maps compose to an entanglement-breaking map inside diagonal orthogonal covariant maps, with factor width two |
| Mishra and Senthilkumar, arXiv:2612.23527v3; Fauseweh, arXiv:2612.34872v1 | B10 | Citation moved to v3 (Néel order at small positive temperature for $d\ge4$); Fauseweh: no off-diagonal long-range order at half filling, Lean on Zenodo, not rebuilt |
| Douglas and Mghirbi, arXiv:2612.34269v1 | B16 | Progress: $\log T\le CL^{D-2}\,\mathrm{polylog}\,L$ for passive storage under every local Hamiltonian in $D\ge3$, so Yuan's lifetime scale is optimal up to logarithms |
| Shiraishi, arXiv:2612.33816v1 | B5 | Progress: thermalization from every computational-basis state on subsystems of size $o(L^{2/3})$, tight, in a perturbed XX chain |
| D. Li, arXiv:2611.16229v2 | F9 | Bullet rewritten: approximate cost $\Theta(d^2/\varepsilon^{1/3})$, separate-budget error, noise test; Lean at 6b5bcb7 covers all numbered results (not rebuilt); new AI statement |
| Liehr, Omer, Pineau and Taylor, arXiv:2612.01251v2 | F21 | Citation moved to v2: three settings give stability and are minimal; residual rewritten; badge unchanged |
| Craig, arXiv:2612.33953v1 | QF5 | Progress: gauge-invariant Hamiltonian lattice formulation of three-generation chiral SU(5); the AI-written supplement was not checked |
| Rodina, arXiv:2612.25053v2 | QG3 | Citation moved to v2; the check script is now in the arXiv source (not run here) |

## Palomar Registry and Hexagon

Palomar entries published since 21 December 12:00 UTC and Hexagon works published since 21 December were screened as in the previous sweep; every Hexagon work cited in the catalogue (29) still has `withdrawnAt` null. Two changes are made.

- **C6.** Felix Kamieth's $\Theta(C_7)>3.25885212667413311$ is formalized in Lean 4 end to end, the matching argument and the capacity step inside the formal statement (PALOMAR-2026-12-22-000022, `brainsandmolecules/shannon-c7-9a-lean` at bec527a). `Challenge.lean` was read; the build was not rerun. It becomes the highest bound with a complete formal proof; higher leaderboard values stay asterisked.
- **M2.** The claim text said the main theorem was not formalized. Yao Xu formalized it in October 2026 (`cadamcat/anderson-ac-lean4` at 2724759, on OpenAI's Lean library), found through the bibliography of a Hexagon paper. `Challenge.lean` was read and matches OpenAI's Theorem 1.1 for uniform potentials; the build was not rerun. The caveat, the Lean row, an evidence item, provenance and a reference are updated. The maintainer granted the Lean verified badge on 22 December, as for A24 and A30: the statement is faithful and the author's record reports a complete build, the standard axioms only and Comparator acceptance. The build could not be rerun here, because the Mathlib cache was not reachable from this session; M2 is now closed to further proofs.

Leads recorded in the private notes and not cited, pending full readings: Lee, Parekh and Sud's 0.757 approximation for Quantum Max-Cut (Hexagon 2612.05844v1, A26, whose residual also omits Apte et al.); Petkov's two-sided POVM locality up to 0.631964 (Hexagon 2612.05955v1, N11); possible earlier claims on N11, A39 and A40 in the unwatched repository `OpenRSI-Foundation/physics-commons`, proposed for the watched list; Lu and Ding's Hexagon 2612.01599v2 (A24 cites v1); Su (E4), Ercan (N5), Kocupyr (E19), Hokanson (M2, Bernoulli disorder) and Goel (B10).

No Palomar entry or Hexagon work found predates issues #179 to #182 on the same results.

## Watched repositories

No watched repository holds an antecedent of any result above, and nothing pushed since 21 December bears on an entry. `Saturnboots/quantum-research-notes` added on 22 December (commit f2b8949) a licence that reserves rights against Anthropic and its systems, including reading and evaluating the work, and a statement (65cad8d) that no Anthropic model was used in its research. The commits cited in M14, A50, E27, A48 and A43 predate it. Whether AI sessions of this project keep watching and reading that repository is the maintainer's decision; nothing was changed.

## Open points for the maintainer

Maintainer's decisions of 22 December: A23 lists arXiv:2612.35061v1 as a second claimed solution; A45 stays Improved while the verification data of the $p=3$ claim are not public; PA6 stays open with $\exp(n^{\Omega(1/d)})$ as residual; A20 (Lean verified) receives no bullet for Jeronimo's strengthening. The Lean commits of A25 (short SHA 89a3941fb2) and A42 (repository `teng10/brickwork2design`) could not be pinned in full from this session. M2 is Lean verified (see above). Leads not read and not cited: Tiwari's Zenodo note on A45 (read in full, not added), OpenAI's chiral SU(5) Lean submission (QF5), Hexagon 2612.04934 and two Kias Henry Zenodo records (PE1, C12), Fang and Hou arXiv:2612.01046 (F21), Bagci and Oikonomou arXiv:2612.21109 (F3).
