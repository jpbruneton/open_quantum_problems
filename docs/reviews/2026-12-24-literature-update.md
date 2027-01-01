# Literature update, 24 December 2026: issues #202 to #209, the arXiv listing of 24 December, Palomar, Hexagon and the watched repositories

This report covers the eight issues opened between 23 and 24 December 2026 (#202 to #209), the arXiv listing of Thursday 24 December (357 new and cross-listed abstracts screened) with the replacements of six cited papers (181 replacements scanned by title), and the Palomar Registry, Hexagon, the AI laboratories and the watched repositories since the sweep of 23 December. Seven issues are integrated and one is declined. Twenty-eight entries are updated without any status change, and the proposal PO1 becomes Claimed solved.

- PO1 (rapid mixing of the CKG sampler for the 2D transverse-field Ising model) is Claimed solved on Chen, Ding and Lu's arXiv:2612.38475v1, for every transverse field $h>0$. The case $h=0$ is not covered by the theorem as stated. There is no Lean badge: the authors' Lean project covers $d=2$ under four hypotheses taken from the literature.
- N18 records one bit of communication for every $0.5035\le p\le1$ (Kuprel, #202), N12 the exact threshold of the Tiles state with white noise (#203), and B28 a uniform gap on all of $[500/1031,1/2]$ (#204).
- QF5 records Park's claimed fixed-resolution continuum limit for a chiral $SU(3)\times SU(2)\times U(1)$ lattice theory on the four-torus (#207), as claimed progress only.
- F18 records that spin coherent states do not minimize the Wigner negative volume at 71 of the 100 spins up to 50 (Blore, #209). Its main claim, closed to further proofs, is unchanged.
- A36 records Balani's quantitative theorem on even cycles (#208), and the theorem of Aw, Cao and Ku that excludes prime-power cycles without Schanuel's conjecture; the first cycle still open without that conjecture is $C_{33}$.

This is an AI-assisted technical review, not an independent human expert assessment. The issues, the listing, the replacements and the repository sweep were audited in separate AI agent sessions on 24 December, with written notes, reruns of the authors' scripts where possible and independent replay scripts, all kept in the private research workspace. The catalogue changes were made by file in five integration sessions. No Lean build was rerun for any entry. At the maintainer's request, `npm run build` was not run before this commit; `npm test` was.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| Chen, Ding and Lu, arXiv:2612.38475v1; Pei, Hexagon 2612.05148v1 (context) | PO1 | Open → **Claimed solved** for $h>0$; claim panel | Lean at 5f18ac1 for $d=2$ under four literature hypotheses; not rebuilt; no badge |
| Kuprel, oqm-n18-computational at 6d3c320 (issue #202) | N18 | Progress: $0.5035\le p\le1$; residual $1/2<p<0.5035$ | Standard axioms for $p\ge0.59$; 16,331 `native_decide` computations below; not rebuilt |
| Kuprel, oqm-n12 at ee77490 (issue #203); Lu et al., arXiv:1705.01523v3; Johnston, lecture notes (2014) | N12 | Progress: noisy Tiles state, $e_0\approx0.135188$; Johnston and Lu et al. credited for the approximate threshold | Proposition 9.15 in Lean, kernel arithmetic only; not rebuilt |
| Kuprel, oqm-b28 v1.6.0 at 4f404b7 (issue #204) | B28 | Progress: one gap on $[500/1031,1/2]$ | Theorems 5, 8 and C; statements read; not rebuilt |
| Aharodni, mathematical-proofs at 88b6496 (issue #205); Goel, repository at 1806a43 | C11 | Progress: $q_5<0.22149396$; exact threshold for Pauli degree at most two; Goel's criterion formalized | No Lean for Aharodni; Goel's statements read, not rebuilt |
| Park, Zenodo 25587301 v1.1.1 (issue #207) | QF5 | Claimed progress; residual rewritten | No Lean |
| Balani, arXiv:2612.33602v2 (issue #208); Aw, Cao and Ku, arXiv:2612.36095v2; Monterde, arXiv:2603.20977v1; Perassi at 1ea9347 | A36 | Progress; caveats and residual rewritten; badge note updated | Balani's statements read; Perassi's joined build reported, not rerun |
| Blore, spin-wigner-stability at a5dcdc2 (issue #209) | F18 | Progress on the residual question; residual rewritten | No Lean |
| Wildberger, numerical SIC vectors (issue #206) | N1 | Declined, no change | None |
| Chen, Ding and Lu, arXiv:2612.38475v1; Artymowicz, Ragone and Scalet, arXiv:2612.39095v1; arXiv:2610.03683v2 | O10 | Progress; citation moved to v2 | As for PO1 |
| Zong and Song, arXiv:2612.38247v1 | E6 | Progress | No Lean |
| Ortolano and Pirandola, arXiv:2612.38743v1 | C3 | Progress | No Lean |
| Cho, Go, Jeong, Lim and Oh, arXiv:2612.39505v1 | A42 | Progress | No Lean |
| Massar, arXiv:2612.38829v1 | F3 | Progress | No Lean |
| Hsu, arXiv:2612.39132v1 | F14 | Progress | No Lean |
| Li, Han, Li, Li and Liu, arXiv:2612.39543v1 | H3 | Progress | No Lean |
| Amin, ks-crystals at 316f1fe | M20 | Progress: ideal crystals; the finite-system question is unchanged | Statements read; not rebuilt; no badge |
| Goel, Hexagon 2612.03662v2; Bassett, Hexagon 2612.05921v1 | M2 | Progress; outdated Lean sentences corrected | Not rebuilt; badge unchanged |
| Yong Li, Hexagon 2612.02335v1; Kolli, Hexagon 2612.05146v1 | M19 | Progress: a larger gap below the ion-sphere value | Kolli's Lean statements read; not rebuilt |
| Chen and Liu, arXiv:2610.06724v2; Bakshi, Basu, Kothari and Li, arXiv:2605.14994v2; Gharibian et al., Hexagon 2612.06539v1; Grinko, Hexagon 2612.06351v1 | A26 | Progress and context; residual rewritten | No Lean recorded |
| Peng, Hexagon 2612.02058v1; Berta, Fanizza and Fraser, Hexagon 2612.02554v1; Barez, Hexagon 2612.06922v1 | E13 | Progress; the first two were missed by earlier sweeps | See entry |
| Correia, solved-problems at 1f43f2f; Physics Commons #1012 | C6 | Progress: exponential separation; the 109-vertex graph credited to #1012 | None recorded |
| Barez, Hexagon 2612.06892v1 | C5 | Context | None |
| Kuwahara, arXiv:2610.15199v2; Tanaka, Hexagon 2612.06572v1 | B1 | Citation moved to v2; context | Tanaka's Lean not inspected |
| Hsieh, oqp35-ame at 8c1d8c8 | E14 | Lean proof that an $\mathrm{AME}(13,26)$ state exists | Statement read; not rebuilt |
| Goel, repository at 66e45a7 | U1 | Lean scope updated | Four named hypotheses; not rebuilt |
| Jaswal, Zenodo 23533384 v2; maximusrufus at ad961ac | N2 | Two independent reruns of OpenAI's search recorded | Not rerun here |
| arXiv:2610.10248v3 | N4 | Citation moved to v3; earlier existence results credited | None |
| arXiv:2612.37740v2 | A53 | Citation moved to v2 | Unchanged |
| Kalra and Prakash, arXiv:2501.10163v4 | A40 | Citation moved to v4, accepted in *Quantum* | None |

## Issues

**#202, N18 (Kuprel).** The paper was read in full, and the Lean statement `one_bit_from_5035` and its definitions match the entry on $0.5035\le p\le1$. The author's static check of the public files passes. An independent floating-point test of the cut inequality on a coarse grid at $p=0.5035$, $0.515$ and $0.53$ found no violation; it does not resolve the small sets that fix the endpoint. The entry separates two levels of trust: for $p\ge0.59$ the author's audit reports only the standard axioms, and below that value the proof also trusts Lean's compiler and GCC. The author states that no single rebuild from scratch was done. The 1.7 GB of generated files were not examined.

**#203, N12 (Kuprel).** The author's checker passes. Independent code finds $e_0=0.13518800904731$ from below by optimizing one-copy filters and reproduces the state at $e_0$ by a separable decomposition with residual $3\times10^{-14}$. The passage from the 29 equations to the three matrix identities was redone by hand and checked to 59 digits. The approximate value was known: Johnston's 2014 lecture notes detect entanglement up to about $0.1351$, and Lu et al. (2017) place the threshold at $1-e\approx0.8649$; both are cited.

**#204, B28 (Kuprel).** Section 5 and Appendices C and D were read in full and followed by hand. Both checkers without Lean pass (2,208 and 5,195 matrix inequalities). Independent exact diagonalization on rings of 3 to 20 sites at five couplings gives a doubly degenerate ground level and an open gap, 0.140 at $\alpha=1/2$ and 0.114 at $\alpha=500/1031$ for 20 sites. The target $\alpha_*<0.47$ and the single-transition statement remain open.

**#205, C11 (Aharodni).** The degree-two proof was read in full, and its threshold is confirmed by independent code. One program, `rigidity.py`, omits the Gram matrix $\mathrm{diag}(1,1,2)$ in a norm term. The published constant $1/240000$ is therefore not established by it, and the entry does not state it as a result; with the term restored, the same method gives $1/250000$ in exact arithmetic. The threshold and the equality cases are not affected. The five-use certificate passes with the author's Python contraction. The C++ angular cover was not run, and the interval check of 144 six-qubit inputs was stopped before it finished.

**#206, N1 (Wildberger).** Declined. The seven vectors are valid numerical SIC fiducials to double precision, but they match orbits published by Scott in arXiv:1703.03993 (2017) to higher precision, and the 102-digit refinement announced in the issue is not in the pinned commit.

**#207, QF5 (Park).** The complete source of the 644-page manuscript was read, divided among seven AI readers, most sections by only one of them. No error and no circular dependency was found. This is a reading and not a verification. Three groups of steps were read but not reconstructed and feed the one-step theorem, on which every conclusion at unbounded depth depends: the budget of reserves in the joint estimate, the switch to the whole grid, and the simultaneous equivariance of the measurable choices. The entry states the limits of the claim: uniqueness of the tuning only inside a prescribed window, an unquantified weak-coupling interval, a limiting hypercharge coupling equal to zero, and no reflection positivity, infinite volume or point fields. The status stays Improved.

**#208, A36 (Balani).** The proof was checked by hand and the sign lemma exhaustively for even $n\le36$. The entry is closed to further proofs of the cycle conjecture, but the $\varepsilon$-uniform statement is a different one, so it is recorded as progress. The paper is on arXiv, so the result is credited in the README and in the commit but not on the Contributors page, which lists results sent outside arXiv.

**#209, F18 (Blore).** The second-order criterion was checked by hand. Independent interval code reproduces all 100 verdicts (71 failures and 29 strict local minima) and both explicit states. The result answers a question named in the entry's residual and is not another proof of the closed main statement.

## Other decisions

- PO1: all 191 pages of arXiv:2612.38475v1 were read. The disordered-phase argument was followed step by step, the rest for its arguments; no gap was found, and imported theorems were not checked.
- M20: Amin's 102 pages were read in full. The theorem concerns infinite ideal crystals, while the entry defines finite systems, so it is progress.
- arXiv:2612.39274 is set aside: no entry asks its question, and its supplement was not read in full.

## Limitations and follow-up

- #183 (F19) is still held. Issue #210 (E18) arrived after this sweep and has not been audited.
- QF5: OpenAI's chiral $SU(5)$ construction, cited by Park, is under a separate review and is not yet recorded.
- `manual_todo.md` lists Haycraft, SSRN 7607180 (M20), and updates the reference of Ye Li's article, Phys. Rev. A 114, 062811 (M19); neither text was read.
- Not recorded, as optional: arXiv:2612.39653 (B10), arXiv:2612.39397 (C10) and arXiv:2612.38598 (A36).
- Replies to the issue authors are drafted in the research workspace and are posted only once approved.
