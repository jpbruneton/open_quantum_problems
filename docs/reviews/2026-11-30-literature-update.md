# Literature update, 30 November 2026: issues #33 to #40, arXiv sweep of 26–29 November and new versions of cited sources

Before starting, `origin/main` was fetched (head `13558d9`). The open issues received over the weekend are handled in the section “Issues #33 to #40”. The arXiv submissions announced on Thursday 26 and Friday 27 November 2026 were then screened: 536 distinct identifiers (48 submitted on 25 November after 19:00 UTC, 252 on 26 November and 236 on 27 November) in quant-ph, hep-th, gr-qc, math-ph, hep-lat, cond-mat (str-el, stat-mech, quant-gas, dis-nn), cs.CC, cs.IT, cs.DS, math.OA, math.SP, math.PR and math.FA. No announcement took place on 28 and 29 November, and the Monday 30 November listing had not appeared by 06:55 UTC, so it is not covered. Every arXiv identifier cited in the catalogue and the proposals was checked for new versions and withdrawals. Every source cited below was read in full unless stated otherwise; the checks described were done for this review and are not independent expert assessments.

## Status changes

To “Claimed solved”: O13 and A42 (from Improved), A37 and E24, all from contributions sent as GitHub issues. New entry E31 (bound secrecy in six-state quantum key distribution), Claimed solved. F12 is restated for irreducible local state spaces and stays Improved.

Entries updated without a status change: F12, G6 and E29 (issues), E16, E1, N15, E22, N3 and A44 (arXiv), plus the proposals PN5 and PN3. E16 stays “Claimed solved” with a second claimed example; E1 stays “Claimed solved” and gains progress; N15 stays Improved and gains progress.

## arXiv sweep of 26–27 November 2026

**E16 · Entanglement with zero distillable secret key (second claimed example) and E1 · NPT bound entanglement (progress).** Blakaj, Horodecki, Poszwa, Theurer and Winczewski, *NPT states with zero distillable secret key*, [arXiv:2611.37775v1](https://arxiv.org/abs/2611.37775v1) (27 November 2026; only v1 exists, not withdrawn), was read in full from its LaTeX source, appendices included. Theorem 1.1 claims that the Werner state $\rho_*=(23I-3F)/1448$ on $\mathbb C^8\otimes\mathbb C^8$, Faisal's NPT bound-entanglement candidate (arXiv:2611.34921v1, E1), has zero distillable secret key. The authors define a closed convex family by an auxiliary certificate: two local completely positive maps applied to an ancestor vector, and a map $\mathcal S$ with $\mathcal C\pm\mathcal S$ and $\mathcal S\circ T$ completely positive. They prove the family stable under tensor products of different members and under separable operations, and show that for its members every coherence $\|X_{ii,jj}\|_1$ of a separable-operation output is at most $(p_{ii}p_{ij}p_{ji}p_{jj})^{1/4}$. Summing over key labels bounds every private-state test of key dimension $d$, for any finite shield and any number of copies, by $(1+\sqrt d)/(2d)<1$, so $K_D(\rho_*)=0$. The family contains every separable state and the local CP/coCP family of the OpenAI manuscript cited in E16; twice the regularized relative entropy to it bounds $K_D$, with an exponential strong converse above that rate. The arguments were followed step by step and no gap was found. The finite certificate is Faisal's, already verified here in exact arithmetic on 26 November. The authors' own integer-program check was compared with ours: ranks $4096$, $4032$ and $4096$ for $J+Q$, $J-Q$ and $Q^\Gamma$, with $\ker(J-Q)$ exactly the $64$-dimensional range of $|u\rangle\otimes I$, as we found. The result is recorded as a second claimed solution of E16, the first with negative partial transpose and the first on arXiv, and as progress on E1, since $K_D=0$ implies $E_D=0$. The AI-use statement (ChatGPT GPT-6 Astra and Gemini, used to check arguments and edit) is recorded in provenance. Searches of the issues and pull requests of the-omega-institute/trureturing and google-deepmind/formal-conjectures for 2611.37775, 2611.34921 and “distillable key”, and of the `KitaKen1` repositories, found no antecedent; the Formal Conjectures hits for “distillable key” are open formalization requests that contain no proof.

**N15 · Facets of Bell polytopes (progress).** Zambrini Cruzeiro and Gisin, *How many settings can a tight Bell inequality require?*, [arXiv:2611.37893v1](https://arxiv.org/abs/2611.37893v1) (27 November 2026; v1 only, not withdrawn), was read in full. With Alice's scenario fixed at $X\ge2$ settings of $A\ge2$ outcomes and $B\ge2$ outcomes for Bob, every facet with any number of Bob settings is an input lifting of a facet using at most $K=A^X-X(A-1)$ of them, and facets needing all $K$ exist (Theorem 1). The upper bound applies Helly's theorem to the sets of distributions over Alice's response strings compatible with each Bob setting, which lie in an affine space of dimension at most $K-1$; this was checked by hand. Consequences: the six nontrivial classes of $(5,3,2,2)$ are complete for every $(N,3,2,2)$ with $N\ge5$, proving a conjecture of Jesus and Zambrini Cruzeiro, and complete PANDA enumerations of $(2,5,3,2)$ and $(2,6,3,2)$ (ten classes each, positivity included) classify $(2,Y,3,2)$ for every $Y$. The two explicit five-setting facets of the paper were checked here: their saturating deterministic strategies (40 and 64) span affine spaces of dimension $22$ and $28$, one less than the polytope dimensions $23$ and $29$. The facet enumerations were not rerun. The AI-use statement (GPT-6 Astra, for cross-checks, exploration of arguments and editing) is recorded in a new provenance field. The same searches for 2611.37893 and “Bell polytope” found no antecedent; the trureturing hits concern the Designolle–Vértesi–Pokutta cross-polytope conjecture, and the Formal Conjectures hits are open formalization requests.

## New versions of cited sources

The 1,408 distinct arXiv identifiers cited in `app/data` were queried in batches through the arXiv API. Four have a version posted in the window; each was compared with the cited version from both TeX sources.

**E22 · Entanglement for f-routing.** Bogner, [arXiv:2608.05775v4](https://arxiv.org/abs/2608.05775v4) (27 November 2026), is a rewrite, shortened from 24 to 13 pages. The bound is now stated for average error over uniform inputs: every protocol for the inner product modulo 2 with average entanglement infidelity $a<0.12$ (in particular with average diamond-norm error below $0.24$) needs $E_F\ge(0.12-a)^2(\log_2n-\log_2\log_2n-9)$. The proof now uses a prediction statistic, Chebyshev moments whose trace norm is bounded by the Schmidt rank, and the orthogonality of the inner-product sign matrix, instead of sign rank. v4 states that the Lean formalization proves Theorem 1 with only the three standard axioms, whereas v3 took three published results as hypotheses. The README of the Lean repository on its main branch, checked on 30 November, still states the earlier bound with constant $1/13750$ for $n\ge256$; the build was not rerun. The progress bullet, evidence, provenance (GPT-6.2 Astra and Claude Fable 5.2) and reference are updated to v4.

**N3 · Mutually unbiased bases in dimension ten.** Yang, Liu, Li and Deng, [arXiv:2611.21188v2](https://arxiv.org/abs/2611.21188v2) (27 November 2026). The theorems are unchanged. v2 records that Grassl and Szöllősi announced the count of 3040 Fourier-unbiased rays and the strong unextendibility of the Fourier triples in a 2022 talk without proof, and states that the programs and certificates (about 0.6 GB) are deposited at Zenodo (doi:10.5281/zenodo.24297026). The Zenodo record was not reachable from this review, so the certificates were not checked. Evidence, residual, provenance and reference are updated to v2.

**A44 · Optimal polynomial intersection.** Sun and Wootters, [arXiv:2604.09533v2](https://arxiv.org/abs/2604.09533v2) (27 November 2026). The theorems are unchanged; the stated range is now $0.6225\le n/m<1$, and a new section discusses later quantum algorithms that reach some of the existential bounds. The bullet, evidence and reference are updated to v2. That section cites Jo, arXiv:2607.16541, which was not read and is not cited.

**PN5 (proposal) · CQC relation for a qubit and a qutrit.** Qian, now with Teng Zhang, [arXiv:2608.14806v3](https://arxiv.org/abs/2608.14806v3) (26 November 2026). The classification is unchanged: counterexamples exist in every pair of dimensions except $2\times2$ and $2\times3$. A new theorem proves CQC whenever Alice is a qubit and one of her two readouts is unbiased, for any Bob dimension and arbitrary POVMs on Bob, so a $2\times3$ counterexample needs both qubit readouts biased; the two-ray $2\times3$ family closes with a gap above $0.012$ nats. The $2\times3$ case is still listed as open. The proposal's motivation, baseline and assessment (“Open as of 30 November 2026”) are updated; no AI-use statement was found in v3.

**Withdrawn citation removed (PN3).** Chung, Wu and Yuen, arXiv:1411.1397, cited in the baseline of proposal PN3, was withdrawn by its authors in 2015 (“withdrawn due to an error in Lemma 6.1”). The citation is removed. Its stated replacement was not read and is not substituted. No other cited source is withdrawn or carries a retraction notice.

## Flagged but not acted on

Sun, Bhatti and Elkouss, arXiv:2611.37185 (27 November 2026), prove bound secrecy in six-state quantum key distribution at the error rate $q^*=(5-\sqrt5)/10\approx27.64\%$. Their eavesdropper is quantum, so the result does not bear on E18. At the maintainer's request it becomes the new entry **E31**, “Bound secrecy in six-state quantum key distribution”, listed as Claimed solved. The proof was read line by line; the overlap $s=(1-2q)/(1-q)$, the orthogonality of Eve's equal-bit and unequal-bit states and the contraction inequality were checked numerically from an explicit purification for several $q\ge q^*$, and no gap was found. Provenance: the authors state that ChatGPT 6.1 helped obtain the main argument.

## Candidates screened and not used

These preprints were screened against the entries named. None changes an entry, and none is cited.

- B16: Liu, Ma and Fang, arXiv:2611.36879, concerns a four-dimensional toric code, and B16 concerns three dimensions.
- M14: Damase and Khare, arXiv:2611.37945, treat the Lieb–Seiringer question, not the refinement in the entry. This was checked by text search only.
- E21: Adesso, arXiv:2611.37222, studies fermionic Gaussian entanglement of formation, which E21's residual excludes.
- Blakaj, Theurer and Horodecki, arXiv:2611.37916, on key repeaters, has no catalogue entry.
- Zambrini Cruzeiro and Cabello, arXiv:2611.36617, on a magic-square conjecture, has no catalogue entry.
- Li and Ganesh, arXiv:2611.35799, prove a lower bound of 25 for Kochen–Specker sets in $\mathbb R^3$; there is no catalogue entry.
- QG6 (arXiv:2611.37379), QF5 (arXiv:2611.35098 and arXiv:2611.36666), A30 (Ashikhmin and Litsyn, arXiv:2611.35732), E14 (AME state preparation, arXiv:2611.37787), A43 (arXiv:2611.36309) and A26 (fermionic rounding, arXiv:2611.37119): no new result on the stated questions.
- Ioana, arXiv:2611.36797 (failure of the local lifting property), Bourin, arXiv:2611.35532, an Arveson–Douglas preprint, arXiv:2611.37464, and Sainz, arXiv:2611.35841: outside the catalogue's questions.

## Issues #33 to #40

There were no open pull requests and eight open issues, [#33](https://github.com/jpbruneton/open_quantum_problems/issues/33) to [#40](https://github.com/jpbruneton/open_quantum_problems/issues/40). Each was discussed with the maintainer before any change. The Lean builds could not be reproduced in this session (the Lean release servers and the Mathlib cache are blocked by the network policy), so no entry receives the “Lean verified” badge in this update. Zenodo is blocked as well, which leaves issue #33 pending.

Priority checks for every source: `the-omega-institute/trureturing` (issues and pull requests, open and closed, by arXiv identifier and keyword; positive control on 2312.02066), `google-deepmind/formal-conjectures` pull requests, and the repositories of `KitaKen1`. None contains an antecedent of the results below, except the partial antecedent noted under O13.

### O13 · issue #34 (Ximing Wang, `vexpaer`): Claimed solved

Wang, “Complete Proof and Lean 4 Formalization of the Entanglement-Depth Speed Frontier for Complete Quantum Battery Charging” (GitHub, commit `67fd424`, 28 November 2026), was read in full. Every step was rederived by hand: the trigonometric Margolus–Levitin lemma and the discrete Margolus–Levitin and Mandelstam–Tamm bounds, the block-swap minor criterion, the fixed-partition argument (pigeonhole over infinitely many times, then the identity theorem for exponential sums), the spectral product factorization, the exact additivity of the energy above the minimum and of the variance, and the balanced cluster-flip saturation. No gap was found. The Lean statement `o13_global_conjecture` and its definitions match the entry, with $E_c$ measured from the global ground energy.

On 26 November, `Asakitan/partial-quantum-battery-depth-frontiers` (Chain.Ren, release proof-v1.0.1) published the fixed-partition reduction and the variance branch, for partial charging; Wang does not cite it. The Margolus–Levitin branch appears to be new in Wang's manuscript. Sun, Lu and Jin (arXiv:2605.16935v1) announced the frontier and the construction and are recorded as the input of the claim.

**Decision.** Claimed solved, Wang's manuscript as the claimed solution, Sun–Lu–Jin as claim input, Asakitan as progress. No badge until the Lean build is reproduced. Provenance: Gemini and ChatGPT (Wang); Codex (Chain.Ren).

### A37 · issue #35 (Ximing Wang): Claimed solved

Wang, “Geometric Convergence of Carleman Linearization for Nonresonant Quadratic Systems in the Siegel Domain”, v2.0.0 (commit `8ba6316`, 29 November 2026), was read in full. The diophantine separation lemma, the Siegel–Pöschel counting lemma (case by case), the bound $\prod\delta(u)^{-1}\le(2^{3\nu+1}/\Delta)^{m-1}$, the one-entry-per-column decomposition, the tree expansion $\|\Psi_m\|\le R^{m-1}$, the majorant inversion ($S_M\le1/(4R)$), the propagator bound and the variation of constants were all rederived. No gap was found. The constant $3\cdot2^{3\nu+4}$ depends only on $\nu$, as the statement requires.

**Decision.** Claimed solved. No badge until the main Lean statements are read against the entry and the project is rebuilt. Provenance: Gemini, then ChatGPT for v2.0.0.

### A42 · issue #36 (Daegeon Kang, `d3741141-arch`, with ChatGPT and Codex): Claimed solved

“Relative-error unitary designs in logarithmic depth from independent Haar brickwork circuits”, v1.0 (commit `b461848`, 29 November 2026), was read in full. Its external input, Theorem 4.18 of Baer and Haah (arXiv:2607.20919v3: a gap above $2^{-53}$ in every representation), was checked in the v3 TeX source and is the uniform $\gamma$ of Lemma 2.2. The constraint propagation (Lemma 3.2), the simultaneous contraction on disjoint intervals (Lemma 3.3), the packing count (Lemma 4.1), the pruning recursion $z_{h+1}=R+cz_h^2\le R+1$ and the conversion to completely positive order through a Hermitian Parseval frame (Lemma 6.2) were rederived. No gap was found.

**Decision.** Claimed solved, conditional on Baer–Haah, which becomes claim input. The Lean development assumes the spectral gap, so there is no badge. Provenance from `CONTRIBUTIONS.md`: ChatGPT (web) and Codex did the mathematics and the Lean work; Kang, with a humanities background, drew the problem at random from the catalogue and coordinated the work.

### M18 · issue #33 (Jing-Hong Han, with a comment by Yifan Zhang): left to the maintainer

Han's v1.1.0 and Zhang's v1.6.0, which both claim the third inequality, are on Zenodo, which is blocked here. Nothing is cited before a full reading, and M18 is unchanged. The maintainer will handle the issue; the two manuscripts are listed in `manual_todo.md`.

### F12 · issue #37 (Ximing Wang): restated, progress

Wang's manuscript (commit `69559dc`) gives two counterexamples to the earlier formulation of F12. They have reducible local spaces: a square gbit with a classical bit (dimension 6), and two copies of a gbit tensored with a classical bit (dimension 36). The square-gadget obstruction (Theorem 2.3: Hermitian square roots and the trace of products of positive operators) was checked, as were the two constructions. They are correct. They make explicit Theorem 2 of Al-Safi and Richens (arXiv:1508.03491), which gives controlled reversible gates whenever a local space is reducible; Wang claims no priority.

**Decision (maintainer).** The maintainer chose to restate the entry for irreducible local spaces, keep the status Improved and record the counterexample as progress. Provenance: Gemini and ChatGPT.

### G6 · issue #38 (HandsomeSteven666): progress

The note “Four-dimensional quantum focusing” (29 November 2026) was read in full. In Minkowski vacuum with free massless Dirac fields, the type-A sphere entropy anomaly contradicts the Lorentz-covariance consequence of the raw QFC, and two smooth, strictly future-ordered light-cone cuts give an explicit increase of the quantum expansion on a fixed generator. The positive response is localized at the species cutoff scale $\sqrt{\mathcal C}$, where Leichenauer's smearing argument applies, and the note proves nonpositivity of smeared responses for vacuum cone cuts under a scale condition.

**Decision.** Progress on the unsmeared statement, with the residual narrowed to the cutoff-smeared QFC. Status unchanged. Provenance: GPT-6.2 Astra.

### E29 · issue #39 (Ximing Wang): progress

“Coupled Eigenvalue Pauli-Compression Bounds on the Multiqubit Magic Purity Threshold” (release e29-magic-purity-threshold-v1.0.0, 29 November 2026) was read in full. The eigenvalue Pauli-compression inequality, its minimum-eigenvalue companion and the capped third-moment bound were checked by hand. The coupled recursion was re-iterated independently with 50-digit arithmetic, without running the author's script: from $Q_4=2$ and $L_4=(1+\sqrt3)/2$ it converges to $1/Q_\infty\approx0.484626$, above the claimed $a_\ast>0.484618$, and from $Q_4=2$ alone to $0.471427$, above the claimed $0.471419$. The Lean project assumes the compression hypotheses for the actual witness sets.

**Decision.** Progress, status Improved; the statement's “Known” clause names both constants. Provenance: generative AI, as disclosed in the repository.

### E24 · issue #40 (Daegeon Kang, with ChatGPT and Codex): Claimed solved

“The minimum order separating levels of local equivalence of graph states”, v1.1 (commit `7f45a68`, 30 November 2026), was read in full. It claims $c(3)=79$ and $2^r\le c(r)\le2^{20r}$, so $\log_2c(r)=\Theta(r)$. The 79-vertex certificate was checked with an independent script from the tables of Appendix A: the level-three divisibility conditions hold, the move toggles 19 pairs, and a dual functional vanishes modulo 4 on all 68 neighbourhoods but not on the set of toggled pairs. Theorem 4.25 of Claudet–Perdrix v4, used to pass from graph moves to states, was checked in the source. The minimality proof rests on a finite classification carried out in Lean (383 modules), which was not rebuilt.

**Decision.** Claimed solved, no badge. Provenance: ChatGPT and Codex, coordinated by Kang.

### Contributors

Daegeon Kang (A42, E24) is added to the Contributors list of `README.md`, and the entries of Ximing Wang and Xiuzhi Yang are extended.

## Validation

`npm test` and `npm run build` pass. One entry was added (E31); the entry counts, the claimed-solved list and the home-page counts in the tests were updated accordingly.
