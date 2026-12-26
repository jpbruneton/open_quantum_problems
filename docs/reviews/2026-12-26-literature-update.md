# Literature update, 26 December 2026: issues #211 to #224, the arXiv listing of 25 December, Palomar, Hexagon, Physics Commons and the watched repositories

This report covers the fourteen issues opened on 25 and 26 December 2026 (#211 to #224), the revisions of issues #200, #201 and #203, the arXiv listing of Friday 25 December (322 new and cross-listed abstracts screened) with the replacements of cited papers (159 replacements scanned, six cited papers checked), and the Palomar Registry, Hexagon, Physics Commons, the AI laboratories and the watched repositories since the sweep of 24 December. All fourteen issues are integrated. Two entries and one proposal become Claimed solved, eight entries receive the Lean verified badge, one entry and one proposal become Improved, two entries are added, and about thirty-five others are updated without a status change.

- N18 (one bit of communication for partially entangled qubit pairs) is Claimed solved, with a positive answer: Escrig (#222) claims one bit for every $1/2\le p\le1$, and Kuprel (#202) independently for $p\ge0.5035$. There is no Lean badge. Pirinen's earlier result for $p\ge0.63$ (Physics Commons, 2 to 5 December) is now credited.
- N14 (the power of CGLMP inequalities) is Claimed solved on Huang's proof for all POVMs (#217), with Zhang's independent proof and, at local dimension $d$, Liu's. There is no Lean badge: part A, settled in 2010, is outside the Lean project.
- The proposal PN5 (complementary quantum correlations) is Claimed solved for all qubit–qutrit states (#215), without a badge.
- Lean verified: M14, E32, E36, N23, C24, F17 and O12 (Kuprel, #211 to #214 and #219 to #221), and E18 (Kuprel's public formalization of Pauwels, Gisin and Renner, Palomar PALOMAR-2026-12-25-000219). Kuprel had withdrawn issue #210 on E18 and did not resubmit it; the withdrawn issue is not cited.
- G6 becomes Improved, and so does the proposal PA3 (Song and Yue's exponents).
- New entries: A61, ground energies of homogeneous qubit chains (Improved), and A62, classical simulation of quantum query algorithms with few rounds (Open).
- N11 records a one-copy Bell violation by the two-qubit Werner state at visibility $173/250$ (Abdul-Hadi, #223), so $K_G(3)>10^6/691999$, and the same author's preprint of 20 December gives $K_G(3)<1.445117453523$: the projective threshold lies in a window of width about $1.4\times10^{-5}$. N15 records that the Bell setting cutoff is quantum-sharp (Nistal first, then Yang and Qian, #224, and Petkov) and that the $(2,2,4,4)$ facet list of 2023 is complete (Omar first, then Hernandez).
- N22 records the restricted visibility 21/25 (#218) and the newer universal bounds of sparklesviii23 and of Zhang and Cui; E14 records Jaewoo Lee's Lean proof that AME(4,6) has minimum support 60 (#216).

This is an AI-assisted technical review, not an independent human expert assessment. The issues, the listing, the replacements and the repository sweep were audited in separate AI agent sessions on 26 December, with written notes, reruns of the authors' scripts where possible and independent replay scripts, all kept in the private research workspace. The catalogue changes were made by file in four integration sessions. No Lean build was rerun for any entry.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| Escrig, OneBit_Entanglement at c26e1b0 (issue #222); Kuprel, oqm-n18-computational at 6d3c320 (issue #202); Pirinen, Physics Commons #242 | N18 | Improved → **Claimed solved**, positive; claim panel | Escrig: none. Kuprel: $p\ge0.5035$, `native_decide` below 0.59, not rebuilt; no badge |
| Huang, Zenodo 25562778 v3 and 25504273 v2 (issue #217); Zhang, Zenodo 25184997; Liu, Physics Commons PC-277 | N14 | Improved → **Claimed solved** | Part B in Lean (BKP.thm_main_matrix), not rebuilt; part A outside; no badge |
| nazeeh111, preprint at bbce512 (issue #215) | PN5 (proposal) | Open → **Claimed solved** | Lean conditional on four regional estimates; no badge |
| Kuprel, oqm-m14 at ebb9968 (issue #211) | M14 | **Lean verified** | Lower bound only; equality cases and commutator bounds outside; not rebuilt |
| Kuprel, oqm-e32 at 42f9915 (issue #212) | E32 | **Lean verified** | Full theorem and the v2 statements; not rebuilt |
| Kuprel, oqm-n23 at 8afda7a (issue #213) | N23 | **Lean verified** | Threshold $N\le13$ for all five sets; not rebuilt |
| Kuprel, oqm-e36 at 21715e9 (issue #214) | E36 | **Lean verified** | Full theorem and v2 statements; not rebuilt |
| Kuprel, oqm-c24 at d1830ac (issue #219) | C24 | **Lean verified** | Theorems 2.1 and 3.1 of Rødgaard; not rebuilt |
| Kuprel, oqm-f17 at 907e12d (issue #220) | F17 | **Lean verified**, The Omega Institute credited for the counterexample and the first Lean proof | Not rebuilt |
| Kuprel, oqm-o12 at 159ef72 (issue #221); The Omega Institute, trureturing PR #17892; Petkov, Hexagon 2611.00660v1 | O12 | **Lean verified**; Petkov's independent counterexample added | Not rebuilt |
| Kuprel, oqm-e18 at 614b0ab (Palomar PALOMAR-2026-12-25-000219) | E18 | **Lean verified** | Theorem 1 for the source of Table I; the two-parameter family and the measured Horodecki states outside; not rebuilt |
| Moghaddam and Tran, arXiv:2612.39793v1 | G6 | Open → **Improved** | None |
| Song and Yue, Hexagon 2612.03302v1; Fredriksen, Zenodo 24088381; Childs and Gilani, arXiv:2612.41299v1; Anthropic, crypto-notes no. 140 | PA3 (proposal) | Open → **Improved** | None for the new pair |
| Gharibian, Karaiskos and Rudolph, arXiv:2612.40049v1, with Lean at 61f3774; historical literature | **A61** (new) | Improved | Authors' Lean; 11 unused `axiom` declarations in the import closure; not rebuilt; no badge |
| Childs and Gilani, arXiv:2612.41299v1, §1.3; Blanc et al., arXiv:2608.19158v1; Liu and Mutreja, arXiv:2608.20297v2 | **A62** (new) | Open | None |
| Lee, ame46-minimum-support at 40eca9f (issue #216); Goodell v1.1 | E14 | Progress | Full statement in Lean; not rebuilt; no badge (other cases open) |
| Karahuseyinoglu (issue #218); sparklesviii23 (0.83, 0.796, 0.76302, 0.627); Zhang and Cui, Physics Commons #1221 | N22 | Progress | None |
| Kuprel, revisions of #200 (a217db4), #201 (67a87cb) and #203 (ab96b8b) | B26, A40, N12 | Pins and Lean scope | Not rebuilt |
| Kuprel, oqm-n13 at 2c92d6f | N13 | Progress | Not rebuilt |
| Abdul-Hadi, Zenodo 25649275 v1 (issue #223) and GitHub preprints at 6d49b4f and d198d84; Zhang, Zang, Bai and Chen, arXiv:2612.41286v1; Prospe Labs, kg-window-bounds at e8a2253 | N11 | Progress: $1.4450887<K_G(3)<1.445117453523$; POVM threshold equal to the projective one; $K_G(3)\le1.4451348698$ | None |
| Nistal, conjecture-lab at 7a99bd5; Yang and Qian, arXiv:2612.25533v1 (issue #224); Petkov, Hexagon 2612.03323v1; Omar, bell-polytope-complete-facets at 910ecf2; Hernandez, Physics Commons #520; Titov, Physics Commons #7936 | N15 | Progress: quantum sharpness of the setting cutoff; complete $(2,2,4,4)$ list; facets opposite two ternary measurements | Nistal's Lean not rebuilt |
| Falconi, arXiv:2612.40716v1 | N5 | Progress | None |
| Li and Wang, Zenodo 25472047 v0.9.0 (announced, $3\otimes3$); trureturing; Zhang (mxym/math, October); Jung; Correia; Kocupyr; Kuprel; Peng; Tran (September) | E19 | Progress and chronology rewritten | Several Lean projects, not rebuilt |
| Wilde, Hexagon 2612.00097v1; Lami, arXiv:2610.12454v2 | E17 | Progress | None |
| Bo Chen, Physics Commons #6947 | E16 | Progress | Partial Lean |
| arXiv:2612.38247v2 | E6 | Citation moved to v2; one sentence added | None |
| Das, Hexagon 2612.07277v1 | C1 | Progress | None |
| Gharibian et al., Hexagon 2612.05342v1 | A6 | Progress | Not rebuilt |
| Anthropic, crypto-notes no. 140; Childs and Gilani; arXiv:2611.12795v2 | A11 | Progress; citation moved to v2 | Not rebuilt |
| Bo Chen, Physics Commons #6651 | A12 | Progress | None |
| arXiv:2612.28380v2, arXiv:2510.08537v4 | A42 | Citations moved | None |
| Bai, Physics Commons #6332 | A53 | Progress | None |
| Gladden, Hexagon 2612.03986v1 and 2612.03985v1 | QF8 | Progress | Not public |
| arXiv:2612.40437v1 | QF1 | Progress | None |
| arXiv:2612.39952v1 | F4 | Progress | None |
| Streltsov, arXiv:2612.41279v1; Zhou, arXiv:2612.32878v3 | F3 | Progress | None |
| Layton and Panella, arXiv:2612.39828v1; Sperzel, Hexagon 2611.00327v4 | QG6 | Progress | None |
| Wu, arXiv:2610.09997v3; FormalChem-Research at 953dd5f; Bo Chen, Physics Commons #6653; aiXiv 2612.09683, 2612.09697 | M1 | Progress | Statements read; not rebuilt |
| Barez and Long, Pei, Henriksson, Hokanson (Hexagon and Zenodo); Goel, Hexagon 2612.03662v3 | M2 | Progress; badge unchanged | Not rebuilt |
| arXiv:2612.39955v1 | M6 | Progress | None |
| Physics Commons #804, #4401 and the Zenodo and GitHub records of the three upper bounds | M13 | Progress: $R_{1,3}\le1.123871$ | Auxiliary statements only |
| Physics Commons #721, #7683 | M17 | Scope sentence | None |
| Damboeck, Physics Commons #5875; Bai, #6406; Goel, Hexagon 2612.07704v1 and 2612.07696v1 | B10 | Progress | Not rebuilt |
| Seidel and Tang, arXiv:2612.41373v1 and archive at 59d97f2; Goel, Hexagon 2612.02446v2; Peng, Hexagon 2612.02462v1 | B14 | Progress | Not rebuilt |
| Artymowicz, arXiv:2612.40063v1 | B16 | Progress | None |
| Goel, Hexagon 2612.05411v2 | U1 | Citation moved to v2; Lean scope | Hypotheses named; not rebuilt |
| Physics Commons and GitHub records | E13, E25, E37, PE6, PM4, PM6 | Progress or pins | See entries |

## Issues

**#211 to #214 and #219 to #221 (Kuprel, Lean formalizations of claimed solutions).** For each, the Lean statement and every definition it uses were read against the entry and the source paper, the forbidden tokens were searched, and the key identities or counterexamples were recomputed with independent code. In every case the formal theorem covers the full claimed solution listed in the entry, except where the badge note says otherwise: M14 leaves the equality cases and commutator bounds on paper. Where Kuprel's repository holds a later version than the issue (E32, N23, E36, C24, F17, O12), the later commit is cited. O12 credits both The Omega Institute's Lean proof (pull request #17892, 16 October) and Kuprel's, and adds Petkov's independent counterexample. No build was rerun. These entries are now closed to further proofs.

**#215, PN5 (nazeeh111).** The preprint and checkers were read in full, and the information-loss estimate, the supporting-plane argument and the equality cases were followed by hand. The archived verifier passes with the reference counts (1,753 rectangles, 250 slabs, 129 tests). Separate code agrees at 5,164 points, and about 60,000 random states showed no violation. The Lean development is conditional on four regional estimates, so there is no badge. The Contributors page cannot list proposals, so the contribution is credited in the README only, as for earlier proposals.

**#216, E14 (Jaewoo Lee).** The manuscript was read in full and its reduction followed. The author's external checks were rerun with the stated counts, and a 60-term state was rechecked with independent exact code. The Lean statement states the full result, but E14 covers many other cases and stays Improved.

**#217, N14 (Xiapeng Huang).** Both preprints were read in full and the key steps of the first followed by hand. Numerical optimization over POVMs in small cases never exceeded the claimed bound, and the values 2.9149 and 2.9727 of the maximum over all states were reproduced. Zhang's independent proof of 14 December and Liu's of 15 December are listed beside it.

**#218, N22 (Karahuseyinoglu).** The proof was followed line by line, the verifier rerun, and all 1,458 control points rechecked with independent exact code. The numerical minimum on the family is about 0.872. While checking it, the newer universal bounds of sparklesviii23 were read and their certificates rechecked independently.

**#222, N18 (Escrig).** The paper and the full proof for $p\le0.514$ were read, and the author's checks for that interval were rerun and passed. An independent program reproduced the masses and the selection rule for $2p-1$ from $10^{-5}$ to $0.028$, and a simulation of the whole protocol at $p=0.501$ and $0.514$ agreed with the quantum probabilities. This interval overlaps Kuprel's $p\ge0.5035$, so the two claims together answer the question. Above $0.514$ the certificates were replayed only in part: rows 1 to 5 and 14 fully, row 13 above 0.6425, rows 6 and 7 mostly, rows 8 to 12 in small part. The floating-point error estimates between 0.519 and 0.81 were not audited. The published command for `bands-1` stops on a missing module (`ajuste768`). This is reported to the author; it does not affect any parameter.

**#223, N11 (Nazeeh Abdul-Hadi).** The 26-page preprint was read in full, and the reduction lemmas and the passage to the finite matrix were checked by hand. The final comparison was recomputed exactly: $C_+/Q_-=0.6919999895<0.692$. The author's verifier passed in full (654 regions, both arithmetic paths). An independent numerical search over pairs of sign functions reached at most $0.6919880$. The rounding-error analysis of the 654 regions and the latitude argument were read, not rederived. The previous best lower bound on $K_G(3)$ was Pokutta's $1.44434386422$. The author's preprints of 16 and 20 December, not submitted by issue, were read in full at commits 6d49b4f and d198d84: the error bounds for the integer harmonic projections (Appendices A and B of the first), on which the second relies, were checked by hand, both verifiers were rerun and pass, and the leading coefficient and the final comparison were recomputed independently (0.69198527604951); the higher coefficients were computed only by the author's two programs, which agree to $10^{-13}$. The 20 December bound is cited as the lower end of the window. The Hexagon copy of the paper (2612.08251v1) declares the text "primarily human-written", which does not match the contribution statement of the paper and the issue.

**#224, N15 (Yang-Guang Yang).** arXiv:2612.25533v1 was read in full, Theorem 2.1 was checked step by step, and its construction was confirmed in exact arithmetic for $(X,A,B)=(2,2,2)$, $(3,2,2)$ and $(2,3,2)$. The authors' checks pass. The paper states that existence was already known. The earliest proof found is Jaime Nistal's manuscript of 3 December 2026, which the paper does not cite, followed by the MathLab project (4 December) and Brox (7 December). The entry credits Nistal first and records Yang and Qian's quantitative version and Petkov's largest mixing weights (Hexagon, 17 December). The paper is on arXiv, so the contribution is credited in the README and in the commit, not on the Contributors page.

**Revisions of #200, #201 and #203 (Kuprel).** The new Lean files were read, and the pins in B26, A40 and N12 moved to a217db4, 67a87cb and ab96b8b.

## Other decisions

- E18: the paper (v2, 22 pages) and Kuprel's statement, definitions, solution and audit files at 614b0ab were read and compared with the paper. Both gaps that led Kuprel to withdraw issue #210 (the model of private randomness and the definition of intrinsic information) are closed at that commit.
- A61 and A62: every work in their bibliographies was read in full, except the Anthropic note no. 140 and Blanc et al., read in earlier sweeps. In A62, the one-round bound $O(T^2\log(1/\delta)/\varepsilon^4)$ is our own consequence of Blanc et al.'s argument, and the entry says so.
- E19: the chronology now gives the dates of the first public versions, including trureturing (7 October onward), Zhang (mxym/math, 9 and 10 October), Jung, Correia, Kocupyr, Kuprel and Peng. Li and Wang's 3×3 proof is recorded as announced: their article, its 191-page supplement and the proof register were read in full, and 32 of the 1,143 certificates were checked with independently written exact code and pass. Zhang's release of 22 December is not cited, because most of its notes were not read.
- N11: the Prospe Labs verifier for $K_G(3)\le1.4451348698$ was rerun (1,201 steps pass).
- Not cited: Shihe Liu (Anderson model) and Yang and Yin, Liu, Shi and Zhang (M2), not read in full; Tripodo and Nowicki–Eve (N18), the earlier manuscript not read; Zenodo 25637860 (Kocupyr, E19), only its README read.
- N15: the $(2,2,4,4)$ list is complete, with 34 classes and 11,665,992 facets. Omar's note (3 December) and Hernandez's Physics Commons #520 (11 December) prove it by closing the 33 classes other than positivity under adjacency and checking the nonlocal no-signalling vertices. Both arguments were checked by hand. Independent exact code confirmed that the 34 rows are facets, pairwise inequivalent, with the stated orbit sizes, and that all 215,725 ridges of the 33 classes lead back into the list. #520's referee is a Claude sub-agent of the author's own project. Titov's #7936 was read in full; both of his programs were rerun, and a direct enumeration matched seven small outcome profiles. Not audited: Omar's claims for $(2,3,4,2)$, $(2,4,4,2)$ and $(3,3,4,2)$, and the newer count of 49,358 classes for $(4,5,2,2)$ in arXiv:2604.22859.
- Physics Commons (`OpenRSI-Foundation/physics-commons`), FormalChem-Research, Prospe-Labs, mxym/math, omar7550 and lefttosolve2/open-math-agents are added to the watched sources in `CLAUDE.md`, since each held results before the works we had cited.

## Limitations and follow-up

- #183 (F19) is still held.
- No Lean build was rerun. The 1.7 GB of generated files for Kuprel's #202 and the 6.9 GB of Pirinen's interval witnesses were not examined.
- Replies to the issue authors are drafted in the research workspace and are posted only once approved.
