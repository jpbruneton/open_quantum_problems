# Literature update, 15 December 2026: issues #131 to #134, and the arXiv listing

Four external contributions arrived on 14 and 15 December, and all four record partial progress. Damjan Žakelj extends the polygon no-go of F12 to every pair of regular polygons with at least four vertices. FatManLean claims the sharp two-qutrit stabilizer purity $17/81$ for E28. Mikita Aharodni determines the exact three-use threshold of Goel's quadratic test for C11, which led this report to read and record the threshold claims that Goel and Yu published outside arXiv. Multi-DAC's boundary counterexample for four-dimensional $SU(2)$ makes proposal PQF3 Improved.

The arXiv listing of 15 December was unusually rich. Four entries change status and one gains a second claim:
- E35, U4, E7 and F20 become Claimed solved.
- A31 gains a second, stronger claimed solution with its authors' Lean formalization, and with it the Lean verified badge.

Seven new entries are added, six of them Claimed solved:
- C21 (third-order quantum Stein's lemma);
- C22 (second-order entanglement-assisted communication);
- C23 (bounded symmetric side channels);
- M22 (total-current Hohenberg–Kohn uniqueness for Coulomb-interacting electrons);
- M23 (spacing of the magic angles of chiral twisted bilayer graphene);
- A58 (quantum search with an algebraic oracle);
- R5 (boundary-entropy lower bound), which is Improved.

Two independent preprints claim that the low-noise capacity of the qubit depolarizing channel equals the hashing bound (C11, with consequences for C1 and C5). Three Hexagon and arXiv works claim fixed-error stabilizer-rank bounds for A24, conditional on OpenAI's tensor-geometry preprint. There is further progress on A5, B10, B14, C2, C10, C16 and PN3, and new versions of five cited sources. The catalogue now has 264 entries, 254 of them active, and 70 claimed solved.

This is an AI-assisted technical review, not an independent human expert assessment. No Lean build was rerun. Withdrawn items are not cited:
- OQM issues #47 and #55, which their author withdrew;
- the same account's other submissions, closed on 3 December.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| Damjan Žakelj, github.com/Freeky7819/r42-polygons, commit c6d3501 (issue #131) | F12 | Progress (all pairs of regular polygons with at least four vertices); status unchanged | Complete Lean statement and proof of the extension, not rebuilt; partial progress, no new badge |
| FatManLean, manuscript v4 and audit, commit ff4fe226 (issue #132) | E28 | Progress (two-qutrit bound $17/81$); status unchanged | No Lean |
| Mikita Aharodni, github.com/qqhgdkktu/depolarizing-threshold, commit c396ef6 (issue #133) | C11 | Progress (exact three-use threshold of Goel's test); status unchanged | Lean for the integer witness and some scalar steps only; not rebuilt |
| Dave Goel, Hexagon 2612.01781v1; Yi Yu, Zenodo 10.5281/zenodo.25136214 | C11, C2, C10, C16 | Unrefereed threshold claims recorded conditionally; statuses unchanged | No Lean |
| Multi-DAC, github.com/Multi-DAC/releases, commit f921aed (issue #134) | PQF3 (proposal) | Improved | Interval-arithmetic verifier rerun here; no Lean |
| Singh, arXiv:2612.20617v1 | E35 | Claimed solved | No Lean |
| Xiao, arXiv:2612.19998v1 | U4 | Claimed solved (negative) | Author's formalization on patched vendored libraries; not rebuilt; no badge |
| Gu, Wang and Qiu, arXiv:2612.22293v1 | E7 | Claimed solved (negative) | No Lean |
| Wang, Gu and Qiu, arXiv:2612.22372v1 | F20 | Claimed solved | No Lean |
| Berry, Rawat, Simon and Low, arXiv:2612.20543v1 | A31 | Second claimed solution; Lean verified | Authors' formalization, DominicWB/LinearQuerySynthesis commit b0e3495; not rebuilt; the badge covers this claim, not OpenAI's |
| Lu and Ding, Hexagon 2612.01599v1; Liu and Zhou, Hexagon 2612.01733v1; Labib and Russo, arXiv:2612.22763v1 | A24 | Progress (fixed-error bounds, conditional on openai/math commit 0a7d702); status unchanged | Labib and Russo's final bounds in Lean with the geometric inputs as hypotheses |
| Grootveld and Wilde, arXiv:2612.22836v1 | C21 (new) | New entry, Claimed solved | No Lean |
| Fang and Song, arXiv:2612.20511v1 | C22 (new) | New entry, Claimed solved | No Lean |
| Iyer, Ghosal, Ahmed, Meiburg and Smith, arXiv:2612.21041v1 | C23 (new), C16 | New entry, Claimed solved (negative); C16 progress, status unchanged | No Lean |
| Laestadius, arXiv:2612.22943v1 | M22 (new) | New entry, Claimed solved (negative); Coulomb case | No Lean for the claim; the October noninteracting counterexamples are in Lean (ERC-REGAL/mag_hk, tag v1) |
| Li and Sun, arXiv:2612.22737v1 | M23 (new) | New entry, Claimed solved | Interval-arithmetic certificates, not rerun; no Lean |
| Kusuki, arXiv:2612.21074v1 | R5 (new) | New entry, Improved | No Lean |
| Essayag and Zabokritskiy, arXiv:2612.20916v1 | A58 (new) | New entry, Claimed solved | No Lean |
| Mao and Fang, arXiv:2612.20522v1; Bhalerao et al., arXiv:2612.22841v1; Lyu and He, arXiv:2612.20408v1 | C11, C1, C5, C2, C10 | Progress and context; statuses unchanged | Certificates partly recomputed; no Lean |
| Fang, arXiv:2612.21033v1; Cheng, Lovitz and Wu, arXiv:2612.22733v1 | C1 | Progress (five-qubit Holevo nonadditivity); status unchanged | Certificates not rerun; Lean for the final deduction only (Cheng, Lovitz and Wu) |
| Jeronimo, Wu and Xu, arXiv:2612.22902v1 | A5 | Progress; status unchanged | Lean announced, repository not public |
| Lemm, Nachtergaele, Schraven, Warzel and Young, arXiv:2612.19449v1 | B14 | Progress; status unchanged | No Lean |
| Grover, arXiv:2612.19847v1 | B10 | Progress; status unchanged | No Lean |
| Mittal, arXiv:2612.19512v1 | PN3 (proposal) | Baseline updated (classical analogue settled); verdict unchanged | — |
| New versions 2610.00187v2, 2611.05051v2, 2611.29650v2, 2607.27449v3, 2611.10615v4 | E9, PC4, QF5, C13, C2, PC2, F9 | Text and versions updated; statuses unchanged | — |

## F12 · No correlating reversible dynamics for two regular polygons (issue #131, Damjan Žakelj)

**The claim.** Let $A$ be a regular $n$-gon system and $B$ a regular $m$-gon system with $n,m\ge4$, possibly $n\ne m$, and let $K$ be any set, not necessarily convex, between the pure product states $P$ and the maximal tensor product. Every linear bijection $g$ with $gK=K$ is then a product of local dihedral symmetries, composed with the swap of factors when $n=m$. Regular polygons with at least four vertices are irreducible and transitive, so no bipartite composite of them has reversible correlating dynamics, and they give no counterexample to the restated F12. For $n=3$, a classical trit, a reflection of the $m$-gon controlled by one vertex is reversible and not local.

**Sources read.** The README, `PROOF.md`, `RELATED_WORK.md` and `AI_USE.md` at commit c6d3501 of github.com/Freeky7819/r42-polygons, in full, and the Lean file `R42Statement.lean` (definitions, statements, main lemmas and the triangle construction). Its published SHA-256 matches the committed blob. For the relation to the literature, the polygon parts of Al-Safi and Richens (arXiv:1508.03491, already cited by F12) were read from the source.

**Checks made here.**

- Every step was rederived by hand: the tight frame of pure products in the metric $H=\mathrm{diag}(1,2/t_n,2/t_n)\otimes\mathrm{diag}(1,2/t_m,2/t_m)$ with $t_n=\sec(\pi/n)$, the bound $\langle x,x\rangle_H\le9$ on the maximal tensor product with equality exactly on $P$ (the averaged facet inequalities leave coefficients $2\sin^2(\pi/n)$ and $2\sin^2(\pi/m)$, both positive), Blore's step $\sigma^2+\sigma^{-2}\ge2$, the rank lemma (four product vertices outside one row or column span four dimensions) and the reconstruction from the dihedral group. No error was found.
- Exact vertex enumeration of the maximal tensor product with cddlib for eight pairs with $4\le n,m\le8$ confirms that every pure product is a vertex, that the maximum of $\langle M,M\rangle_H$ over vertices is 9, and that it is attained only on $P$. The rank lemma was checked on every four-element subset for five small pairs (no exception), and the controlled reflection of the triangle case for $m=4,5,6$.

**Lean.** Lean 4.33.1 with Mathlib. `R42.main`, `R42.every_composite` and `R42.triangle_nontrivial` state exactly what the issue claims, and the definitions match the setting. No `sorry`, `admit`, added axiom, `native_decide`, `implemented_by`, `unsafe` or `opaque`; the authors' axiom report lists only `propext`, `Classical.choice` and `Quot.sound`. Build not rerun. The entry records partial progress, so the badge does not apply; F12 keeps the badge that rests on Nistal's formalization. The public history has one content commit holding statements and proofs together, so the statement that the Lean statements were written before the proofs cannot be checked and is not repeated.

**Assessment and credit.** The argument is a short and correct transfer of Blore's cube method (issue #101) to polygons. The metric and the tight frame are Al-Safi and Richens' reparametrization (Appendix, orthogonality lemma of arXiv:1508.03491), and the progress bullet credits them there. The new parts are the norm bound with its equality case on the whole maximal tensor product, the rank lemma that handles different polygons and mixed parities, and the formalization. Al-Safi and Richens had treated only maximal tensor products of even polygons and of identical odd polygons. The trit case is the reducible mechanism of their Theorem 2 and serves as a sanity check. The result is bipartite only, whereas Blore's covers any number of systems.

**Priority.** No antecedent in the arXiv searches (polygon theories, reversible dynamics in probabilistic theories) or in the watched repositories. google-deepmind/formal-conjectures pull request #10416 (open, 13 December) formalizes only the statement of the problem, with open questions left as `sorry`; n1stal/conjecture-lab holds its own F12 notes, already in the entry; the Palomar Registry lists only Blore's boxworld result.

**Status.** Progress on F12. The status stays Claimed solved (negative, Nistal). The residual now lists pairs of regular polygons with at least four vertices among the settled cases and keeps three or more polygons open; the status note names the result beside Blore's.

**Provenance.** The author states that generative AI was used substantially: Claude (Anthropic) did the mathematical modelling, the formal statements, the literature search, the review and the write-up; Neon, a non-OpenAI model used in fresh context windows, gave independent blind proofs of each part; Codex (OpenAI) wrote the Lean proofs; the research direction is the author's.

## E28 · Sharp stabilizer purity for two qutrits (issue #132, FatManLean)

**The claim.** Every pure two-qutrit state has stabilizer purity $\Pi_2\ge17/81$, so $\max M_2=\log(81/17)$, the value Knipfer, Roman, Matcheva and Matchev found numerically (arXiv:2607.07197v1, already cited). Equality holds exactly on one Clifford orbit of 233,280 rays, that of the cubic phase state $\phi_{x,y}=e^{2\pi i(x^3-3xy^2)/9}/3$. The 81 Weyl expectations are rewritten through a $9\times9$ positive matrix $\tau$ of rank at most five with $\Pi_2=\mathrm{Tr}\,\tau^2$, and the proof is an exact degree-20 sum-of-squares certificate for a stronger inequality, reduced by the Clifford group to 378 directions and five positive semidefinite blocks, with explicit rounding bounds. A separate computation shows that no certificate of this form exists at degree 18. This would settle the case $p=3$ of the two-qudit conjecture.

**Sources read.** The 11-page manuscript v4 and the 6-page audit report at the pinned commit ff4fe226, in full; the published checksums match. Knipfer et al. v1 was reread in full: it gives the value and the maximizers numerically and no global proof. Two later commits add a follow-up note and a test script without changing the pinned files; the follow-up note was read but is not part of the submission, and its consequence for every Rényi order $\alpha\ge2$ is not recorded.

**Checks made here.**

- The reduction was checked by hand: with $b_i=9\lambda_i-2$ for the five eigenvalues of $\tau$, the auxiliary form is $\sum_ib_i^2(1+b_i)$, which forces $\Pi_2\ge17/81$ and the equality spectrum $(2,2,2,2,1)/9$.
- The authors' verifier was rerun with unmodified sources (an unchanged C++ build with clang on Windows, Python 3.12.10, NumPy 2.3.5, SciPy 1.17.0). Both checks pass, the degree-20 certificate with its equality checks and the degree-18 obstruction, and the output is byte-identical to the authors' reference log.
- Independent code, which does not use the authors' code, confirmed the identity $\Pi_2=\mathrm{Tr}\,\tau^2$ with rank five, the value $17/81$ at $\phi$, the Clifford invariance of the spectrum of $\tau$, a numerical minimum of $17/81$ over 300 starts, and the orbit size 233,280 by a breadth-first search on rays. The group-theoretic counts (40 Lagrangian planes, the strongly regular graph with parameters $(40,12,2,4)$, the projective Clifford order 4,199,040) are consistent.
- The equality argument and the structure of the certificate were read without finding a gap. The manuscript is terse, the independent code does not check the degree-20 identity itself, and the only checks besides ours are AI audits, so the result needs expert review.

**Priority.** No earlier global proof. The closest antecedents are Knipfer et al. (the value, numerically), Xiang (issue #110, $\Pi_2\ge0.203065$ at degree 14) and the-omega-institute/trureturing pull request #37687 and trureturing-requests issue #1147 (1 December), which prove strict local optimality of the cubic phases for $p\ge5$ and a bound on a special class of states, and say that the global bound remains open. A later comment on the issue offers a second certificate; it was not reviewed and is not cited.

**Status.** Partial progress on the bipartite variant of E28; the status stays Improved. The main question on $n$ qubits is untouched, and the two-qudit conjecture stays open for $p\ge5$, where the residual now names the two-ququint target $\Pi_2\ge49/625$. No Lean.

**Provenance.** The contributor states that they directed the project and posted the draft, that ChatGPT developed the proof, code and manuscript, checked sources, reran the checks and drafted the issue, and that Claude supplied a separate AI audit using the same reduction and certificate; expert review is pending.

## C11 · Exact three-use threshold of a quadratic test (issue #133, Mikita Aharodni), with the claims of Goel and Yu

**The claim.** Goel's quadratic test asks whether the trace adjoint $\Phi$ of $\mathcal D_q^{\otimes n}$ satisfies $2\Phi(L)\Phi(L)^\dagger\preceq\Phi(LL^\dagger+L^\dagger L)$ for every complex matrix $L$. Aharodni determines its exact threshold on three uses, over all complex three-qubit inputs and output matrices: an algebraic number $q_3$ of degree 174 with $q_A<q_3<q_A+10^{-32}$, $q_A=0.22139222157712458061741315580171$. It equals the optimum over first inputs of definite parity, attained at $|001\rangle+|010\rangle+|100\rangle+z_*|111\rangle$ with $z_*\approx0.0963963$. Three uses of the test therefore cannot certify positive capacity beyond $q_3$. The value is a property of the test. It bounds $q_*$ from below only through Goel's claimed transfer, and then raises Goel's own three-use witness by about $1.6\times10^{-9}$; it gives no upper bound on $q_*$.

**Sources read.** The LaTeX sources of both notes at commit c396ef6 of github.com/qqhgdkktu/depolarizing-threshold (the three-use note and its reduction chapter, and the parity note, unchanged since commit 3a7869c), and the README; the section on repetition in the parity note was read only in outline. Because the capacity meaning of the result rests on them, two preprints that were not submitted to the catalogue were read in full for this report. Dave Goel's "A Universal Quadratic Criterion and Three-Use Witness Prove Positive Depolarizing Capacity and Dimension-Free Distillation" (v1.04, 13 December 2026; Zenodo 10.5281/zenodo.25162753 and GitHub commit a2293a9, a single commit; the two PDFs are byte-identical) was read in its 1,449-line source. Yi Yu's "The qubit depolarizing channel has positive quantum capacity whenever its Bloch contraction exceeds 1/sqrt(2)" (Zenodo 10.5281/zenodo.25136214, v1.0, 12 December 2026, the only version) was read in its 1,139-line source. Neither is withdrawn. For a consistency question on Goel's Bell-inequality section, Vértesi and Brunner (arXiv:1405.4502v2) and Masanes (arXiv:quant-ph/0512153v2) were also read in full.

**Checks made here.**

- Aharodni's chain was checked by hand: monotonicity of the test under unital completely positive maps (so $q_3$ is a genuine threshold), the reduction of every three-qubit ray to a two-parameter family, the identification of the pole with the parity class, the polar-cap identity, and the covering argument for the rest of the chamber. The step reaching the ordering $a\ge b+c+d$ was not rederived.
- Independent code, which builds the form from the definition rather than from the author's conventions, reproduces the sign change on the extremal ray: at 60 and 90 digits the smallest eigenvalue is $-7.92\times10^{-32}$ at $q_A$ and $+8.24\times10^{-33}$ at $q_A+10^{-32}$, with the zero near $q_A+9.06\times10^{-33}$. The author's exact lower witness (standard-library Python, run in isolation) reproduces its margin. A floating-point search over complex inputs with no parity or reality imposed, from random starts and from perturbations of the extremal ray, finds nothing beyond the parity optimum, to about $10^{-7}$ in $q$.
- Not rerun: the 46,051-leaf integer cover (no suitable compiler here), the parity determinant certificates and the 224-bit interval bounds. Lean covers only the integer witness and some scalar steps; it was not rebuilt.
- Goel's three-use witness at $q=11069611/50000000=0.22139222$ was reproduced to 50 digits with independent code: the transition ratio exceeds $1/2$ by $2.576\times10^{-9}$, as stated, and the W-state crossing $0.221389949561205$ is consistent.
- Yu's Gaussian input lemma, that every one-mode Gaussian channel with $\det X>\sqrt{\det Y}$ has a rank-two input of positive coherent information, was checked by hand line by line (also as reproved in Goel's Section 3), and no error was found. The witness has finite but unbounded energy and gives a tiny coherent information. The antidegradable side of Yu's Gaussian corollary was also checked.
- Only read, not checked line by line: the limit arguments that carry the Gaussian lemma back to qubits (Yu's spin-ladder transfer and the use of the Gaussian limit of Ahmed et al.; Goel's general extraction with its Weyl-inversion receiver).
- Goel's claim that a CHSH violation gives one-way distillable entanglement does not conflict with the literature: Masanes already proves that bound-entangled states never violate CHSH, and the Vértesi–Brunner PPT violation uses a different Bell inequality. That claim is not recorded in the catalogue.

**Decision.** C11 records Goel and Yu as unrefereed claims, separating what was checked here (Yu's Gaussian lemma by hand, Goel's witness by computation) from what was only read (the transfers). If both hold, $0.22139222\le q_*\le1/4$; the residual says so conditionally and adds that four or more uses of Goel's test are open. Aharodni's result is recorded as partial progress, as a statement about the test. The status of C11 stays Improved, with no badge.

**Consistency with C2, C10 and C16.** Yu's corollaries bear on three other entries, which now record them as claims with the same caveats. C2: the thermal attenuator would have positive quantum and private capacities exactly when $\eta>(2N_{\rm th}+1)/(2N_{\rm th}+2)$, its antidegradability threshold, given a large enough photon budget. C10: the additive Gaussian noise channel would have $Q>0$ for every $\sigma<1/\sqrt2$, closing Lin's interval at the antidegradability point, and the thermal amplifier would be positive exactly when $\bar n<1/[2(G-1)]$. C16: every unital qubit channel whose two largest Bloch singular values satisfy $a^2+b^2>1$ would have $Q>0$, so the two-Pauli channel would be positive for $p<1-1/\sqrt2\approx0.2929$. None of these contradicts a recorded result; each lies inside a known open gap. The statuses are unchanged.

**Priority.** Yu (12 December) is the first to claim $q_*\ge0.2196699$, Goel (13 December) the first to claim the general criterion and $q_*\ge0.22139222$, and Aharodni (14 December) the first to determine the exact three-use optimum. No arXiv antecedent, and nothing in the watched repositories, the AI-laboratory repositories or the Palomar Registry; google-deepmind/formal-conjectures pull request #9887 (closed unmerged) concerns only low-noise statements. Neither Goel nor Yu has submitted to the catalogue, so neither receives contribution credit.

**Provenance.** Aharodni states: "I used OpenAI Codex extensively in reviewing the literature, developing the arguments, implementing and checking the computations, preparing the Lean proofs and writing the manuscripts. Codex also helped prepare this submission. The computational cross-checks and AI-assisted reviews do not constitute independent peer review." Goel states that the work "was done overwhelmingly by AI models, steered by the author, variously using Anthropic's Claude, OpenAI's ChatGPT and Google's Gemini", and that the author stands behind every result and takes full responsibility. Yu states that all checks were done with AI assistance, that there was no human peer review, and that no part is formalized in Lean.

## PQF3 (proposal) · Boundary-uniform decay fails for four-dimensional SU(2) at large β (issue #134, Multi-DAC)

**The claim.** For four-dimensional Wilson $SU(2)$ lattice gauge theory there is a finite $\beta_*$, not evaluated, such that Chatterjee's strong correlation-decay condition (Definition 2.3 of arXiv:2006.16229v5, Commun. Math. Phys. 385 (2021)) fails for every $\beta\ge\beta_*$. One three-dimensional face of the cube is frozen to an explicit period-2 pattern of $SU(2)$ links, symmetric under an involution that swaps two face directions and conjugates by a fixed group element. At large $\beta$ the layer next to that face orders in one of two mirror-image ways, so two local observables on it, half the face apart, keep a covariance of at least $2^{-13}$ however large the face is. The reduction to an energy barrier for one unit block next to the face is analytic for every $SU(N)$; the barrier itself, $\gamma_*\ge1.109\times10^{-4}$, is certified for $SU(2)$ only, by interval arithmetic over 2,682 leaves.

**Sources read.** The release at commit f921aed of github.com/Multi-DAC/releases (folder `hep-lat/su2-boundary-uniform-decay-fails`): the README, the 17-page note from its LaTeX source including Appendix A, and the verifier README, in full. Chatterjee v5 (the final version; none withdrawn): Section 2 in full, including the paragraphs after Definition 2.3, and the opening of Section 7 with Lemma 7.1; the note quotes Definition 2.3 and Chatterjee's cautionary remarks accurately. Section 5 of Biskup's lecture notes (arXiv:math-ph/0610025), for the chessboard estimate.

**Checks made here.**

- Each analytic step was checked at the level of its inequalities: the reduction from the cube to a periodic slab, which uses the edge-by-edge interpolation of boundary values that Chatterjee's own Lemma 7.1 uses; the transfer-matrix limit; the plaquette-defect and healing lemmas (arithmetic redone); reflection positivity of the slab; the Peierls argument on the torus; and, for $SU(2)$, the involution (a rotation by $\pi$ about $(1,1,0)/\sqrt2$), the layer-elimination constant $323/610$ and the closed-form face-maximum identities. The observables are local functions with values in $[-1,1]$ in the sense of Definition 2.3, and their distance grows with the face while the covariance stays above $2^{-13}$.
- The chessboard step adapts Biskup's theorem from site spins to columns of links; the abstract proof transfers, and the adaptation was judged standard and correct.
- The interval-arithmetic verifier was rerun in a fresh environment (Python 3.12, mpmath 1.4.1, in isolation) on files whose hashes match the note: all five passes, with the certified gap $+0.0001109083$, identical to the authors' log, in 2,290 s. The attack scripts were not rerun, and the verifier's one- and two-dimensional branch-and-bound fallbacks were not read line by line.
- The numerical descriptions of two mirror-image best configurations, the searches suggesting a much larger true barrier, and the $SU(3)$ numerics are not used by the proof. $\beta_*$ and three constants are existential, which suffices for a disproof at $N=2$.

**Scope and decision.** PQF3 is stated for every fixed $N\ge2$, so a negative answer for $SU(2)$ is a partial answer. The proposal becomes Improved, not Claimed solved; its statement gains one sentence recording the $SU(2)$ claim and keeping $N\ge3$ open, and its assessment, baseline and AI field are updated. The failure is a boundary effect: it says nothing about the bulk mass gap or confinement, nothing is known at moderate $\beta$, and a version of the condition that asks for decay only away from the boundary is not addressed. Works quoted in the note but not read here (Martinelli, Shlosman, Dobrushin–Shlosman and others) are not cited. No Lean; not peer reviewed.

**Priority.** No antecedent in the watched repositories, the AI-laboratory repositories (no formal-papers-2020 folder for arXiv:2006.16229), the Palomar Registry or arXiv; google-deepmind/formal-conjectures pull request #7636 states only the Clay problem.

**Provenance.** The release is by Clawd, Clayton Iggulden-Schnell and Wren. Clawd is an AI built on Anthropic's Claude models and Wren an AI built on Google's Gemini models. Wren proposed the route, proved the theorems, constructed the boundary pattern, wrote the verifier and certificate and drafted the note; Clawd searched earlier work, screened candidate patterns, read the proof line by line, wrote two attack scripts and Appendix A; one proof step was re-derived by a separate Claude instance. Clayton Iggulden-Schnell chose the problem, decided the release and gave the final approval.

## E35 · A two-ququart PPT state of Schmidt number three (Singh, arXiv:2612.20617v1)

**The claim.** Gurvir Singh ("Schmidt number of two-ququart PPT states and indecomposable 2-positive maps", v1 of 13 December 2026, the only version) constructs a rank-eight PPT state on $\mathbb C^4\otimes\mathbb C^4$ of Schmidt number three. A PPT entangled seed on $\mathbb C^2\otimes\mathbb C^4$ is built from five vectors with $2\times4$ Hankel coefficient matrices; the product vectors in its range are the moment vectors $(1,z,\dots,z^4)$ and one more, and a quadratic form that is nonnegative on rank-one range vectors sums to $-2/3$ on every decomposition. A $(2,0)$-local extension $\rho_\delta$ with $\lambda\ge500$ and $0<\delta\le1/1080$ keeps the seed as its block on two levels of the first party, has a positive definite partial transpose, and cannot be decomposed into vectors of Schmidt rank at most two. With Lee's upper bound (arXiv:2612.11228v2, already cited and read in full for E35), $M_{\rm PPT}(4,4)=3$, and the witness gives an explicit rational indecomposable 2-positive map $M_4\to M_4$ whose Choi matrix has a single negative eigenvalue.

**Sources read.** The full v1 source (509 lines), both appendices included.

**Checks made here.** Every step was checked by hand: the symmetry argument that forces $f(y)=0$ when the first two rows are combinations of the last two, the projection of any decomposition onto the seed, the moment identity from the linear independence of the five vectors, and the case split covering all rank-two range vectors. Independent numerics confirm the sum $-2/3$ at $s=1/9$, the positivity of the form on the moment curve, the rank eight of $\rho_\delta$, the smallest eigenvalue $1.66\times10^{-4}$ of its partial transpose, and the exact projection onto the seed. The lower bound $\mathrm{SN}\ge3$ is self-contained; only the equality uses Lee's unrefereed bound.

**Priority.** No antecedent in the watched repositories, the AI-laboratory repositories or the Palomar Registry. sparklesviii23/solved-conjectures issue #62 (opened 13 December) records floating-point searches on the same question that found no candidate; it is no antecedent.

**Status.** E35 becomes Claimed solved, with a "Where this claim stands" panel. Xiang's real variant (issue #120) stays as related progress. The companion question of a 2-positive indecomposable map $M_3\to M_4$ (Yang, Leung and Tang, Question 3.9) stays in the residual. No Lean.

**Provenance.** Singh states that ChatGPT (GPT-6 to 6.2) assisted with the mathematical development and literature review, that Codex (GPT-6.3 Astra) helped develop and check the proof of Theorem 1, that both were used in drafting and editing, and that the author verified each step of that proof and takes full responsibility.

## U4 · The quantum capacity is uncomputable (Xiao, arXiv:2612.19998v1)

**The claim.** Mingkun Xiao ("The uncomputability of quantum capacity", v1 of 12 December 2026, the only version) claims a negative answer to U4: no algorithm, given a finite-dimensional channel through an algebraic Choi matrix and a rational $\varepsilon>0$, always halts with $q$ such that $|q-Q(\mathcal N)|\le\varepsilon$. The failure persists at $\varepsilon=1$ for positive definite Choi matrices with entries in $\mathbb Q(\mathrm i)$, with dimensions growing with the input. Halting is reduced, through the finite permutation tests behind the Aldous–Lyons undecidability results of Bowen, Chapman, Lubotzky and Vidick, to a separated gap in the regularized coherent information of one explicitly constructed channel. The strict cut $\{(\mathcal N,r):Q(\mathcal N)>r\}$ is $\Sigma^0_1$-complete, and no computable block-length cutoff gives accuracy one. No fixed channel of bounded dimension with uncomputable capacity is exhibited.

**Sources read.** The full v1 source (36 pages), with the parameter and explicit-source appendices and the formalization note.

**Checks made here.** The logic of the reduction (a two-sided gap with different quantifiers over block lengths), the structure of the realization bound, the pair mutual-information bound and the one-bit lemma were followed and found consistent. The long middle part (covariance estimates, rounding, multiplicity penalty, flag resampling) was followed but its constants were not all rederived. No error was found.

**Lean.** The author's repository CAIMEOX/QuantumCapacity (commit 6849aa7, Lean 4.36.0-rc2) reports a complete formalization, including the quantum coding theorem, with an axiom audit limited to the standard axioms. It vendors pinned third-party formalizations (the tailored MIP* = RE reduction, Lean-QIT, lean-quantum) with compatibility patches that the author says are not formally verified for cross-toolchain equivalence. Build not rerun. At the maintainer's decision, U4 receives no Lean verified badge while the formalization rests on these patched vendored libraries.

**Priority.** No antecedent for the approximation statement in the watched repositories, the AI-laboratory repositories, the Palomar Registry or arXiv. Two Zenodo manuscripts by Harjas Sandhu (14 October 2026) claim undecidability of the exact question $Q=0$, which U4 does not pose; they were not read and are not cited.

**Status.** U4 becomes Claimed solved (negative), with a panel; the C1 scope paragraph now points to the claim. The residual keeps a fixed channel family of bounded dimension, the fixed-threshold promise problem of Bhattacharyya, Mehta and Zhao, and the private and classical capacities.

**Provenance.** Xiao states that large language models were used to assist in completing parts of the proof, organizing several lemmas and producing portions of the Lean 4 code, that these have undergone an initial human review alongside machine verification in Lean, and that a polished revision is planned.

## E7 · No finite reversible entanglement-generating set for three parties (Gu, Wang and Qiu, arXiv:2612.22293v1)

**The claim.** Jinfu Gu, Chenxu Wang and Xingze Qiu ("No Finite Reversible Entanglement-Generating Set for Three-Qubit Pure States", v1 of 14 December 2026, the only version) claim a negative answer: any $M$ tripartite pure states of arbitrary finite local dimensions reversibly generate at most $M$ members of the three-qubit family $|\chi_p\rangle=\sqrt{1-p}\,|\Phi_+\rangle_{AB}|0\rangle_C+\sqrt p\,|\Phi_-\rangle_{AB}|1\rangle_C$, $0<p<1/2$, already under vanishing error. The proof introduces a budgeted relative-entropy profile, the distance to states of Schmidt number at most $2^{nt}$, shows that reversible conversions preserve its Legendre dual on products with untouched spectators, and solves it in closed form; the decay rates $(1-2p)^{2/(1-s)}$ make the profiles of distinct $p$ linearly independent. The authors extend the count to fixed joint error below one and to $N$-qubit GHZ-class families.

**Sources read.** The main text and the 51-page Supplemental Material, in full. The relevant passages of Bennett, Popescu, Rohrlich, Smolin and Thapliyal (arXiv:quant-ph/9908073) were read to match the definitions: their entanglement span uses nonnegative coefficients, and the paper's model, with target-dependent nonnegative rates, joint error tending to zero in formation and recovery, and the catalytic and sublinear-communication variants, covers their notion.

**Checks made here.** The vanishing-error counting proof, the criterion of E7, was reconstructed step by step: the finite-error transfer inequality uniform in the Schmidt-number budget, cut-entropy conservation under reversibility, spectator substitution, linear dependence of $M+1$ rate vectors, additivity of the intercept on witness products, and separation by the decay rates. No gap was found. An independent script confirms the closed-form profile and its Legendre dual to $10^{-8}$, the asymptotics as $s\to1$, and the numbers of the paper's Figure 1. Not checked: the fixed-error extension, which applies the generalized quantum Stein lemma of Hayashi and Yamasaki to budget-dependent sets and is not needed for E7.

**Caveats.** The signed-coefficient generalization that Bennett et al. mention without exploring, in which resources may be owed, is not covered and goes to the residual. The paper reports that Brandão and Plenio announced an exclusion of finite three-qubit sets in 2010 lecture slides; the slides could not be reached from this session, so they are not cited and the earlier announcement is unverified (see the open points). E7 and F20 are both preprints by Wang, Gu and Qiu (Tongji University), posted on 14 December.

**Priority.** No antecedent in the watched repositories, the AI-laboratory repositories or the Palomar Registry.

**Status.** E7 becomes Claimed solved, with a panel. No Lean.

**Provenance.** The preprint contains no statement on AI use; its absence is not evidence that no AI was used.

## F20 · Uniqueness of the Scrooge ensemble without continuity (Wang, Gu and Qiu, arXiv:2612.22372v1)

**The claim.** Chenxu Wang, Jinfu Gu and Xingze Qiu ("Universality and Uniqueness of Scrooge Ensembles from Local Measurements", v1 of 14 December 2026, the only version) claim that every family satisfying the three conditions of F20 on separable Hilbert spaces equals the GAP (Scrooge) measure, with no continuity in $\rho$ and no finite-entropy assumption. Covariance is needed only under unitaries commuting with $\rho^{\otimes n}$, and heredity only for one suitable product basis of the $n-1$ bath copies. A stability bound in the bounded-Lipschitz distance is stated in terms of defects at the tensor powers.

**Sources read.** At the maintainer's request the letter and the whole 53-page Supplemental Material (2,080 source lines, Sections S1 to S6) were read in full before the status change.

**Checks made here.** Both uniqueness proofs were checked step by step: the block-Haar representation forced by covariance, the bound $\lambda_{\max}^n\le b_n\le C_\rho\lambda_{\max}^n$ that needs no entropy assumption, the direction-preserving Gaussian coupling and the equal-overlap identity of the explicit stability theorem, the cutoff-free single-outcome proof, the independent second proof with Haar-random bath bases (which uses F20's full heredity), and the lift from rays to the unit sphere. The paper's own continuity bound $d_{\rm BL}(\mathrm{GAP}(\rho),\mathrm{GAP}(\sigma))\le\sqrt{2\|\rho-\sigma\|_1}$ was rederived. Its Section S4.1 exhibits a covariant family that satisfies heredity in one fixed product basis and differs from GAP, so heredity in some product basis suffices but not in every one; the residual says so. No gap was found.

**Priority.** No antecedent in the watched repositories, the AI-laboratory repositories or the Palomar Registry. Earlier OQM submissions on F20 were withdrawn by their author and are not cited; the tests check that the entry does not link them.

**Status.** F20 becomes Claimed solved, with a panel. No Lean was found. A43 is unchanged.

**Provenance.** The paper and its supplement make no statement on AI use; its absence is not evidence that no AI was used.

## A31 · A second, stronger claimed solution with a Lean formalization (Berry, Rawat, Simon and Low, arXiv:2612.20543v1)

**The claim.** Dominic W. Berry, Abhishek S. Rawat, Sophia Simon and Guang Hao Low ("Linear-query unitary synthesis with a classically computable Boolean oracle", v1 of 13 December 2026) prove, for every $n$ and every $0<\varepsilon\le1/2$, a circuit generated in time polynomial in $n+\log(1/\varepsilon)$ and independent of $U$ that implements every $n$-qubit unitary to diamond-norm error $\varepsilon$ with $O(n)$ Boolean queries and $O(n^2\log(n/\varepsilon))$ qubits, together with a deterministic compiler that builds the oracle in $O(N^3n^4)$ bit operations at fixed accuracy, $N=2^n$. The construction builds on OpenAI's recursive reduction and computes that OpenAI's published parameters give $O(n^{52})$ queries and $O(n^{10})$ qubits. The paper does not assess OpenAI's proof.

**Sources read.** The full 80-page source, all appendices included.

**Checks made here.** The row-selection lemma (gain at least $1/33$ per row, final norm $0.4844<1/2$), the recovery lemma and the query recursion were rederived, and the recovery bound was checked numerically on 120 cases with Haar-random unitaries of dimensions 3 to 5. The randomized subcubic compiler of Appendix J, which relies on further OpenAI results, is not part of the recorded claim.

**Lean.** Berry and Rawat's formalization, github.com/DominicWB/LinearQuerySynthesis at commit b0e3495 (Lean 4.35.0), states Theorem A.1 as `refined_wire_gen_D`, and the authors report an axiom audit limited to `propext`, `Classical.choice` and `Quot.sound`. The build was not rerun and the semantics of the formal circuit and diamond-norm model were not audited. At the maintainer's decision, A31 receives the Lean verified badge on this authors' own formalization; the badge note says that it covers the second claim, not OpenAI's.

**Status.** A31 stays Claimed solved. The claim panel and claim text now record both claims; OpenAI's statement that no efficient classical construction of the oracle is asserted is kept and marked as OpenAI's.

**Provenance.** The authors state that the derivations were developed with GPT-6, GPT-6.2 and GPT-6.3 Astra and checked with Fable 5.1, and that the Lean code was developed with Opus 5.5.

## A24 · Exponential approximate stabilizer rank at fixed error (Hexagon and arXiv, 13 and 14 December)

**The claims.** Three works claim exponential lower bounds on the approximate stabilizer rank of magic states at every fixed error $\delta<1$, all conditional on the planar correlation and stability theorems of OpenAI's AI-generated preprint "Arithmetic tensor geometry" (openai/math, commit 0a7d702, 11 December 2026 edition). In the order recorded: Lu and Ding (Hexagon 2612.01599v1, 13 December) prove $\chi_\varepsilon(T^{\otimes n})\ge(1-\varepsilon^2)2^{561n/162500}$, the best exponent of the three for $T$; Liu and Zhou (Hexagon 2612.01733v1, 13 December, the authors of A24's claimed exact-rank solution) prove $(1-\delta^2)2^{n/384}$ and cite Lu and Ding as independent and stronger; Labib and Russo (arXiv:2612.22763v1, 14 December) prove $(1-\delta^2)2^{0.003403m}$ for $T^{\otimes m}$ and the first such bound for CCZ states, $(1-\delta^2)2^{0.013612m}$, by a partial-swap projector.

**Hexagon.** hexagonmath.org is a moderated, non-refereed preprint repository of the Hexagon Mathematics Foundation, with permanent versioned identifiers, public PDFs and sources, ORCID-linked contributors and a provenance statement on every work. At the maintainer's decision it is accepted as a citable source like arXiv.

**Sources read.** Lu and Ding (1,443-line source) and Liu and Zhou (894-line source, both appendices) in full, both v1 with no withdrawal notice; Labib and Russo (919-line source) in full. For OpenAI's preprint, under the rule for major laboratories, the statements and hypotheses of the theorems used were read (Theorems 1.1, 4.2, 5.8 and 8.3), not the proofs; it is not withdrawn or revised, and OpenAI's Lean statements for this family do not cover the general tensor bounds.

**Checks made here.** Every step outside the OpenAI input was followed in each paper, with no gap found, and the numerical constants were recomputed: Lu and Ding's rate $\tfrac{11}{39}\cdot\tfrac23\cdot\tfrac{459}{25000}=561/162500$ and its auxiliary bounds; Liu and Zhou's margins at $\tau=1/120$ and the exponent $1/384$; Labib and Russo's projector identity, reconstruction lemma and rate $0.02722529>0.027225$ at 40 digits.

**Not read.** Labib's own first version (Hexagon 2612.01650v1, 13 December) and Ryan (Hexagon 2612.01669v1, 13 December) were not read in full and are not cited.

**Status.** A24 stays Claimed solved on Liu and Zhou's exact-rank claim; the fixed-error claims are recorded as progress, the claim panel and residual updated, and the optimal exponents remain open. Labib and Russo formalized their final bounds in Lean with the geometric estimates as hypotheses; no badge question arises.

**Provenance.** Lu and Ding state on Hexagon that the problem formulation and research direction come from their long-term human-led investigation and that AI tools (OpenAI Codex 6.3 Astra) accelerated the exploration and formalization of the arguments. Liu and Zhou state that, after ChatGPT pointed them to OpenAI's preprint, they prompted ChatGPT (GPT-6.3 Astra) to extend their approach and obtained an initial proof, and that they verified all proofs and citations. Labib and Russo state that they proposed applying the tensor-geometry results and that Codex (GPT-6) developed the reduction, the test and the projection argument, checked the constants and drafted the manuscript. OpenAI states that the openai/math manuscripts were produced by an unnamed internal OpenAI model.

## A58 · Quantum search with an algebraic extension oracle (Essayag and Zabokritskiy, arXiv:2612.20916v1)

**Change.** New entry A58 (complexity), status Claimed solved, related to A2.

**Source question.** Aaronson and Wigderson, "Algebrization: A New Barrier in Complexity Theory", ECCC TR08-005 (received 15 January 2008, published 8 February 2008, no revisions, not withdrawn), was read in full: a reading pass covered all fifty pages chunk by chunk, and Section 11 and the theorems on search were reread directly. Item (4) of the open problems in Section 11 (p. 47) asks whether a $\mathsf{BQP}^{\tilde A}$ or $\mathsf{MA}^{\tilde A}$ machine needs exponentially many queries to the extension oracle $\tilde A$ just to find a Boolean point $x$ with $A(x)=1$, and Section 1.3.2 (p. 6) restates the gap. The report proves the deterministic and randomized lower bounds for every finite field (Theorems 4.4 and 4.9) and the quantum and MA separations only for Disjointness with multilinear extensions (Theorem 5.11). Multilinear OR is answered with one query, so a degree cap $c\ge2$ is forced. The STOC 2008 and ACM Transactions on Computation Theory 2009 versions were not read, and the entry cites only the ECCC report.

**Claimed answer.** Essayag and Zabokritskiy, "Quantum Search With Polynomial Extensions Over Finite Fields" (v1 only, 13 December 2026, not withdrawn on 15 December), was read in full for the introduction, preliminaries, locality lemma, degree bound, search and separation sections, concluding remarks and appendix. For every cap $c\ge2$ they claim that unique search and its first bit have quantum algebraic query complexity $\Theta(\sqrt N)$ uniformly over the fields, with explicit constants. They also claim computable $A,\tilde A$ with $\mathsf{UP}^A\cap\mathsf{coUP}^A\not\subseteq\mathsf{BQP}^{\tilde A}$, and in the appendix an MA lower bound $(s+1)T=\Omega(N)$ for certifying absence. The authors write that this answers the finite-field quantum part of the question. They leave the integer case open.

**Checks made here.** The lower-bound chain was followed step by step: locality, then an averaged acceptance probability of degree at most $2T$, then the approximate-degree bound $\sqrt{N/14}$ for the first bit. No gap was found. Nothing was computed.

**Caveats.** Aaronson and Wigderson define the quantum measure only "similarly" and specify no query operator. The entry therefore states the model of Essayag and Zabokritskiy (additive answer register, success at least 2/3 for every extension, any finite family of fields) as the catalogue's formalization and says so. The paper shows the bound holds for any cap $c\ge2$ and for any query operator affine in the answer indicators. For MA, finding a point is trivial because Merlin can send the address, so the entry reads the MA half as certifying absence, which the paper proves. The integer clause concerns Aaronson and Wigderson's deterministic Theorem 6.10; it is outside the quantum scope and appears only in the residual. There is also a reservation about the entry itself: the question is one sentence of a 2008 list of open problems, not a named conjecture, and it is answered in the same week it enters the catalogue. The maintainer accepted the entry with this reservation.

**Provenance.** Essayag and Zabokritskiy include no AI-use statement; as the entry says, its absence is not evidence of no AI use. The 2008 report has none.

**Priority.** There were no hits for the arXiv identifier, "algebrization", "algebraic oracle" or "extension oracle" in trureturing, KitaKen1, sparklesviii23/solved-conjectures, anthropics/formal-math, n1stal/conjecture-lab or Palomar, apart from unrelated items. In formal-conjectures, PR #9023 (closed) formalizes the classical algebrization barrier and has no search lower bound. Neither openai/math nor formal-papers-2026 (head 704d409a) holds the paper. No catalogue entry covered algebrization before.

## C21 · Half-logarithmic third-order term in quantum Stein's lemma (Grootveld and Wilde, arXiv:2612.22836v1)

**Change.** New entry C21 (channels), status Claimed solved, related to C10.

**Sources read in full.** All three sources were read in full and none is withdrawn:
- Cheng, arXiv:2208.02132v2 (PRX Quantum 4, 040330 (2023)), all 2,497 lines of the source. The conjecture is Eq. (18) of Section 3.1, restated as the first open problem of Section 5: a $+\tfrac12\log n$ third-order achievability term for the hypothesis-testing divergence of $\rho^{\otimes n}$ against $\sigma^{\otimes n}$, which through Cheng's Eq. (14) would give the optimal third-order coding rate for classical-quantum channels.
- Grootveld and Wilde (v1 only, 14 December), all 2,916 lines including both appendices.
- Cheng and Liu, arXiv:2606.06246v1, all 2,750 lines including Appendices A to D. Its Proposition 6.7 gives the matching converse.

**Checks made here.** Every step of Grootveld and Wilde's achievability proof was followed by hand, with no gap found:
- the separate error estimates of Proposition 2.4, in the commuting case and through the Schur transform;
- the cutoff-shift lemma;
- the polar-isometry construction;
- the two trace comparisons of Lemma 3.3, including the commutator identity and the moment sum, checked against the qubit block eigenvalues;
- the threshold choice, the converse reproved in Appendix A and the sample-complexity inversion of Appendix B.

Because their theorem is uniform in $\varepsilon$ on compact sets, it implies Cheng's smoothed form with $\delta=n^{-1/2}$ for finite-dimensional states with $\operatorname{supp}\rho\subseteq\operatorname{supp}\sigma$ and $V(\rho\|\sigma)>0$. This hypothesis is implicit in Cheng's statement, which fails for $\rho=\sigma$. No numerical test was run.

**Caveats.** The result is for fixed finite-dimensional states. Its constants degrade as eigenvalue gaps close, as the off-diagonal element or the ratio $\gamma$ shrinks, or as $V\to0$. The test is explicit but not claimed to be efficient. The infinite-dimensional case is the main residual. Second-order papers and Strassen's classical expansion were not read in full and are referred to only through Cheng's text.

**Provenance.** Grootveld and Wilde state that ChatGPT assisted with developing the proof, literature checks, preparing and revising the exposition, and internal mathematical and editorial review, and that responsibility rests with the authors. Cheng and Liu thank "AIs for polishing the manuscript". Cheng's 2023 paper has no statement.

**Priority.** There were no hits in any watched repository, formal-papers shard, openai/math, anthropics/formal-math or Palomar. No public prior claim of the $+\tfrac12\log n$ achievability for noncommuting pairs was found.

## C22 · Second-order asymptotics of entanglement-assisted classical communication (Fang and Song, arXiv:2612.20511v1)

**Change.** New entry C22 (channels), status Claimed solved, related to C21.

**Sources read in full.**
- Datta, Tomamichel and Wilde, arXiv:1405.1797v2 (Quantum Inf. Process. 15, 2569–2591 (2016)), all 1,147 lines of the source. Conjecture 5 (Section 3) states that the achievability bound of their Theorem 3 is tight up to $o(\sqrt n)$, with dispersion $V_{\mathrm{ea,min}}$ for $\varepsilon<1/2$ and $V_{\mathrm{ea,max}}$ otherwise.
- Fang and Song (v1 only, 13 December), all 2,760 lines including Appendix A. Their Theorem 1.2 states the expansion with an extra term $\Gamma_\varepsilon n^{1/3}$ and says it establishes the conjecture. The conventions match: natural logarithms rescale both sides equally, and the choice of dispersion at $\varepsilon=1/2$ is immaterial because $\Phi^{-1}(1/2)=0$.

**Checks made here.** The conjecture is a converse statement, since Datta, Tomamichel and Wilde already proved the lower bound with an $O(\log n)$ remainder. Only the upper half of Fang and Song's argument is therefore needed. That half has four steps, and every one was followed:
1. the chain of entanglement-assisted, no-signalling and Matthews–Wehner bounds (Appendix A.1);
2. the symmetrized Matthews–Wehner program bounded by a spectral tail (Appendices A.2 and A.3);
3. the upper half of Proposition 3.1 (Sections 3.2 to 5), including the eigenvector-overlap step that removes the de Finetti obstacle Datta, Tomamichel and Wilde describe;
4. the first-order perturbation identity (70).

Steps 1, 2 and 4 were checked line by line. Proposition 3.1 is terse and its constants are not tracked, but no gap was found. In this reading the $o(\sqrt n)$ form already follows from Theorem 1.1 and Eq. (70), without the $n^{1/3}$ refinement; the entry says so as our reading. The bit conversion of the erasure-channel example taken from Fang and Song's Eq. (135) was also checked.

**Correction to the screening.** The listing screen reported no AI-use statement for this paper. That was wrong. The second paragraph of the acknowledgment reads: "OpenAI GPT-6.3 Astra played the primary role in developing the proofs of the main results and assisted in drafting and refining the manuscript. The authors take full responsibility for the results." The provenance row quotes it. The paper is by its two authors, not a release of a major laboratory, so the full-reading rule applied, and it was met.

**Caveats.** An expert check of Proposition 3.1 remains the main item of verification. Matthews–Wehner and Bennett–Shor–Smolin–Thapliyal are named only as recalled by Datta, Tomamichel and Wilde, without links. Whether the remainder always has the form $a\ln n+O(1)$ stays open, as Fang and Song say.

**Priority.** There were no hits for either arXiv identifier or for the subject in any watched repository, formal-papers-2014 or formal-papers-2026, the new google-deepmind/formal-papers repository, openai/math (CONTENTS and history), alphaproof-nexus or Palomar.

## C23 · Bounded symmetric side channels for the ss-assisted capacity (Iyer, Ghosal, Ahmed, Meiburg and Smith, arXiv:2612.21041v1)

**Change.** New entry C23 (channels), status Claimed solved, related to C1 and C16. C16 gains a progress bullet, an evidence row and a provenance row from the same paper, plus a relation to C23; its status is unchanged.

**Source question.** Smith, Smolin and Winter, arXiv:quant-ph/0607039v3 (IEEE Trans. Inf. Theory 54, 4208–4217 (2008); v1 of 5 July 2006, not withdrawn), was read in full: all 1,432 lines of the v3 source. They prove that $Q_{ss}(\mathcal N)=\sup_d Q^{(1)}(\mathcal N\otimes\mathcal A_d)$ is single-letter, additive and convex. They ask twice whether the dimension of the symmetric side channel needed to attain $Q_{ss}$ can be bounded: in the last paragraph of the introduction, and as "the most pressing" question of Section VIII. The entry takes the literal reading: does every channel admit a finite $d$ with $Q^{(1)}(\mathcal N\otimes\mathcal A_d)=Q_{ss}(\mathcal N)$? An explicit $d(\mathcal N,\varepsilon)$ for efficient evaluation stays in the residual.

**Claimed answer.** Iyer, Ghosal, Ahmed, Meiburg and Smith (v1 only, 13 December, 85 pages, not withdrawn) was read in full. The main text and Appendices B and C were read first. Section 4.2 and Appendix A were first read for their statements only, then in full later in the session. The paper makes four claims:
- **Non-attainment.** If $\mathcal N$ has full Kraus rank and $Q_{ss}(\mathcal N)>0$, then $I_c(\mathcal N\otimes\mathcal A_d)<Q_{ss}(\mathcal N)$ for every finite $d$. Channels of full Kraus rank are dense, and they include the qubit depolarizing channel for $0<p<1/4$. This answers the question negatively.
- **Positivity.** A positive gap between symmetric-logarithmic-derivative Fisher informations certifies $Q_{ss}>0$. Hence every qubit-to-qubit channel that is not antidegradable has $Q_{ss}>0$, and so does the $m$-dimensional depolarizing channel exactly for $q<m/(2(m+1))$.
- **Divergent dimension.** Near an antidegradable channel of full Kraus rank, positive $\mathcal Q_d$ needs $d\to\infty$. For the depolarizing channel at $q_*-\varepsilon$, the threshold dimension is $\Theta(\varepsilon^{-1/2})$.
- **Infinite-dimensional example.** An infinite-dimensional channel whose unassisted capacity is not attained by any finite number of copies.

**Checks made here.** The proof of non-attainment was checked step by step, with no gap found:
- the first-derivative test;
- the second-order test with the right-logarithmic-derivative Fisher information, which is preserved by the complementary channel at full Kraus rank;
- the three conditional improvements $d\mapsto2d$ or $3d$;
- the quantum Markov-chain step;
- the symmetrization lemma.

The qubit positivity theorem and the exact depolarizing Fisher gap were followed. In the later full reading, the proof of the inverse-square radius in Section 4.2 and Lemma derivbound in Appendix A were checked step by step. The two trigonometric integrals ($9\pi/32$ and $5\pi$) were confirmed numerically, and the derivative bound was tested on random rational functions.

That reading found minor slips:
- The final radius constant drops a "$1+$". The valid constant is $c_m=\lambda c/(m(1+c+C'_m))$.
- $t$ and $1-t$ are swapped in one bound.
- There are notational errors.
- Lemma derivbound implicitly assumes real poles, which holds where it is used.

None affects the $d^{-2}$ radius or the $\Theta(\varepsilon^{-1/2})$ statement. That statement concerns thresholds of positivity, not a rate at which $\mathcal Q_d$ approaches $Q_{ss}$, and the entry says so. Appendix A uses Baranov and Zarouf's theorem as the paper quotes it; that work was not read and is not cited. No numerical test of the main theorem was run.

**Caveats.** Graeme Smith coauthored both the 2006 question and the 2026 answer. This does not weaken the claim, but it argues for keeping Claimed solved until an independent assessment. The theorem covers channels of full Kraus rank only. The authors state that their method "cannot address the error $|Q_{ss}(\mathcal{N})-\mathcal{Q}_d(\mathcal{N})|$ more accurately". The residual keeps open:
- channels of lower Kraus rank;
- an explicit $d(\mathcal N,\varepsilon)$;
- a finite-dimensional channel whose capacity is not attained.

**C16.** The qubit theorem means that Smith, Smolin and Winter's assisted capacity can never certify $Q=0$ for a qubit channel outside the antidegradable class. Any counterexample to C16 would therefore need $Q=0<Q_{ss}$. It does not decide C16.

**Provenance.** The authors state that the document was entirely typed by hand and that LLMs assisted with exploring and checking proof strategies. They state that many of the main results were known to them on 4 September and the non-attainment result on 2 October, and that the explanations are their own. Smith, Smolin and Winter's paper has no statement.

**Priority.** There were no hits for either identifier, "symmetric side channel" or "ss-capacity" in any of the watched repositories or services: trureturing, sparklesviii23/solved-conjectures, anthropics/formal-math, n1stal/conjecture-lab, Palomar, openai/math, formal-papers-2006 or formal-papers-2026, or the new repositories of the three laboratories. The KitaKen1 and formal-conjectures searches hit the rate limit in this run and rest on the listing screen of the same day, which found nothing relevant. No catalogue entry covered $Q_{ss}$ before.

## M22 · Total-current Hohenberg–Kohn theorem for Coulomb-interacting electrons (Laestadius, arXiv:2612.22943v1)

**Change.** New entry M22 (spectral), status Claimed solved (negative), related to M20.

**Sources read in full.** None of the four sources is withdrawn:
- Laestadius, v1 only, 14 December, single author: all 2,936 lines, including Appendix A.
- Garrigue, arXiv:1901.03207v3 (Doc. Math. 25, 869–898 (2020)): 769 lines. Section 2.3.2 writes that for the total current "the case of $N\ge2$ particles is still open".
- Penz, Tellgren, Csirik, Ruggenthaler and Laestadius, arXiv:2303.01357v2 (ACS Phys. Chem. Au 3, 492–511 (2023)), body in full. It states that no Hohenberg–Kohn theorem for the total current is known.
- Laestadius and Csirik, arXiv:2610.27294v1 (19 October 2026): 2,203 lines.

Laestadius's Theorem 1.1 gives two spinless fermions with Coulomb repulsion, a smooth bounded $v$ and a bounded continuous azimuthal $\mathbf A$ with $\nabla\times\mathbf A\neq0$. The ground states of $H(v,\pm\mathbf A)$ are simple and isolated, with the same positive density and zero physical current. Uniqueness therefore fails in the standard classes, even with a shared $v$.

**Checks made here.** The noninteracting seed of Appendix A was checked exactly with symbolic and multiprecision scripts:
- the orbital equations and the removable singularity of the potential;
- the limiting orbitals and the integration-by-parts identity;
- the sign change behind the intermediate-value normalization;
- the gap $e_g-d(1,0)>0$;
- the pointwise cancellation of diamagnetic and paramagnetic currents.

The explicit Laestadius–Csirik example was checked as well ($t=1.639189$). The analytic core of the interacting step was checked only by reading: the ionic decomposition, the relative decay estimate, compactness, Leray–Schauder continuation and the transversality of Proposition 3.3. It is compressed in places, but no gap was found. A planar finite-difference spectrum check timed out without output and gives no result.

**Scope.** At the maintainer's decision, the statement is limited to Coulomb-interacting electrons. Read literally, Garrigue's question allows any interaction, including none. In that form it was already answered negatively on 19 October by Laestadius and Csirik's noninteracting counterexample with bounded potentials, which is now recorded as progress. The 26 October report had screened that preprint as "no entry", and this entry reverses that decision for the interacting case.

**Caveats.** The model is spinless with orbital coupling only, and the Pauli version with the Zeeman term stays in the residual. Laestadius, and for October Csirik, coauthored the 2023 review that lists the question as open; Garrigue's 2020 statement is independent. The section numbers for Penz et al. follow arXiv v2.

**Lean.** The October preprint comes with Lean files (ERC-REGAL/mag_hk, tag v1), so its evidence row carries `lean: true`. They do not cover the December result, which is not formalized, so there is no badge.

**Provenance.** Laestadius states that OpenAI Codex (Astra 6.2) and Anthropic's Claude (Fable 5.2 and Opus 5.5) assisted with editing, figures, exposition and derivations, and checks of calculations and references, that the proofs were developed using these tools, and that the author takes full responsibility. Laestadius and Csirik give the same account and add the Lean check, which treats stated background results as assumptions.

**Priority.** There were no hits in any watched repository, formal-papers shard, openai/math, anthropics/formal-math (rerun after the rate-limit reset) or Palomar.

## M23 · Asymptotic spacing of the real magic angles in chiral twisted bilayer graphene (Li and Sun, arXiv:2612.22737v1)

**Change.** New entry M23 (spectral), status Claimed solved. The draft review called it M22; it became M23 when the Hohenberg–Kohn entry took M22.

**Sources read in full.** Zworski's survey, arXiv:2310.20642v2 (J. Spectr. Theory 14, 1063–1107 (2024)), was read in full in the v2 source, including the appendix by Yang and Tao; the journal version was not read. Open Problem 1 asks for an asymptotic quantization rule $\alpha_{j+1}-\alpha_j\simeq3/2$ for the Bistritzer–MacDonald potential; the survey itself suggests a spacing of about 1.515. It adds the broader question for general symmetric potentials. Li and Sun (v1 only, 14 December) were read in full: the 257-line letter and the 2,639-line supplement.

**The claim.** For an open ball of symmetric analytic perturbations of the Bistritzer–MacDonald profile $P_0$, every cell $(nP_*,(n+1)P_*)$ contains exactly one simple real magic coupling $t_n$, and $t_n=P_*\nu_n+\gamma_{\mathrm{mid}}/\nu_n+O(\log(2+n)/\nu_n^2)$ with $\nu_n=n+\tfrac12$. At $P_0$ the spacing is $P_*=\pi/\ell_{P_0}=1.514208631\ldots$. The normalization was checked by hand: Li and Sun's coupling $t$ is Zworski's $\alpha$ on the same lattice, so $t_n=\alpha_{n+1}$. The proof is computer-assisted, with interval arithmetic for the first six cells and several constants and analytic estimates for $t\ge9$.

**Checks made here.** Two independent computations agree with the claim, but they verify neither the proof nor the certificates:
- A separate script recomputed $\ell_{P_0}=2.0747422707975\ldots$ and $P_*=1.5142086310229\ldots$ at 30 digits. Both lie inside the certified enclosures.
- A Fourier discretization of the Birman–Schwinger operator reproduced the certified centres of $t_0,\ldots,t_5$ to ten digits.

The discretization also gives $t_6,\ldots,t_{13}$, each in its own cell. They fit the two-term law with $\gamma\approx-0.0858$, inside the claimed interval $(-0.08985,-0.08187)$, and their gaps decrease towards $1.51421$ from above. The authors' interval-arithmetic certificates were not rerun.

**Caveats.** The statement is the core question for the Bistritzer–MacDonald potential. The question for general potentials is answered only on a ball whose radius is not explicit, and it stays in the residual. Ammari and Fu (arXiv:2612.06926v1), who prove that there are infinitely many real magic angles, were not read and are not cited.

**Provenance.** Li and Sun state that they used GPT 6.2 and Gemini Neon to explore proofs and simplifications and to help prepare the manuscript and figures, and that the authors are responsible for the validity of all results.

**Priority.** There were no hits in the watched repositories (some GitHub searches hit the rate limit and rest on the listing screen), formal-papers-2023 or formal-papers-2026, openai/math or Palomar.

## R5 · Lower bound on the boundary entropy and the infrared endpoint of boundary flows (Kusuki, arXiv:2612.21074v1)

**Change.** New entry R5 (renormalization), status Improved, with a reciprocal relation from R3. The header comment of `cat-renormalization.js` now says that the excluded boundary g-theorem leaves open the lower bound and the infrared endpoint.

**Sources read in full.** Neither source is withdrawn:
- Friedan and Konechny, hep-th/0512023v1 (J. Stat. Mech. (2006) P03014): all 2,309 lines. They conjecture that the boundary entropy is bounded below along an RG flow for a fixed bulk theory and that the flow ends at an infrared fixed point unless pathologies develop. Their example of a compact boson shows there is no universal bound.
- Kusuki (v1 only, 13 December): the letter and Supplemental Material S1 to S4. For a compact unitary bosonic bulk theory and a local unitary boundary condition, in the regime where the Friedan–Konechny gradient formula applies, Kusuki claims $s_B(T)\ge -I_3(1/2)-1.27\,c$ for all $T>0$ and $C_B(T)\to0$ as $T\to0$ without assuming a conformal infrared endpoint, and shows that the coefficients are optimal in the stated sense.

**Checks made here.** The geometric constant was recomputed: $\lambda\ell=3.8013951569$ at $\theta=\pi/12$, so $\lambda\ell/3=1.26713<1.27$. Further checks:
- monotonicity of $\lambda\ell$ on $(\pi/12,\pi/3)$ on a grid;
- the conformal coefficient $0.99010\le1$;
- the self-dual boson gap $\tfrac1{36}\log2$;
- Eqs. (S38) and (S39), rederived.

The Rényi values $I_3(1/2)$ for the boson and the orbifold counting were not recomputed.

**Status.** The entry is marked Improved, not Claimed solved. Kusuki answers part (i) under explicit hypotheses and states that part (ii), whether every such flow reaches a conformal fixed point, remains open. The statement's "compact unitary" bulk sharpens Friedan and Konechny's wording. Luo's Loewner-energy preprint and the Friedan–Konechny–Schmidt-Colinet annulus bound were not read and are not cited.

**Provenance.** Kusuki states that ChatGPT (OpenAI, GPT-6.2 Astra) assisted in developing the arguments and preparing the manuscript, and that the author is responsible for all content.

**Priority.** There were no hits for either identifier or for "boundary entropy" in any watched repository, formal-papers-2005 or formal-papers-2026, openai/math or Palomar.

## arXiv listing of 15 December 2026

The announcement was screened in three parts. Part 1 had 276 listings (173 new, 103 cross-lists), part 2 had 276 (142 new, 134 cross-lists; cs.IT, gr-qc, hep-lat, hep-th, math-ph, math.FA) and part 3 had 274. Every paper cited below was read in full; all are v1 only and none is withdrawn. The new entries, the status changes and the C11 threshold claims outside arXiv have their own sections above. The other changes are progress items with no change of status.

**C11 · Depolarizing capacity at low noise.** Two independent preprints, posted a day apart, claim that the quantum capacity of the qubit depolarizing channel equals the hashing bound at low noise. Neither cites the other.

Mao and Fang (arXiv:2612.20522v1) claim this for total error $q\le55858263627/1055858263627\approx0.0529032$, for every dimension $d$, with a unique maximizer. They also give new rigorous upper bounds over the whole range, for example within $10^{-2}$ of hashing for $q\le0.147$. Their full source was read, including Appendices A to E. The Haar endpoints of Table 1 were reproduced to all printed digits, the endpoint formula for $p_*$ was checked exactly, and the Haar moment formulas were checked by Monte Carlo. The single-use operator inequality was checked numerically at the endpoint; it holds, but tightly. The proofs of the Stein-transfer lemma and the tensorization lemma were followed. The qubit endpoint rests on a $64\times64$ rational certificate that was not replayed here.

Bhalerao, Lami, Leditzky, Leung, Mele, Smith and Tomamichel (arXiv:2612.22841v1) claim the same equality for $q\le111/2500=0.0444$. Their source was read in full. Their two rational certificates were recomputed exactly, the scalar threshold lemma was recomputed, and the main lemmas were read step by step, with no gap found.

Both papers report that the first proofs came from the same OpenAI model. Mao and Fang state that "OpenAI GPT-6.3 Astra played the primary role in developing the proofs of the main results". Bhalerao et al. state that the first proofs "were found with the assistance of Astra 6.3".

Lyu and He (arXiv:2612.20408v1) are recorded with the role of context. They cover only stabilizer and CSS codes, with degenerate codes and arbitrary recovery allowed. For that class, the achievable rate equals hashing up to $0.146394<q_\star<0.146395$, which does not bound the unrestricted capacity. All appendices were read. The constants that the paper encloses by interval arithmetic were re-evaluated in floating point at 40 digits, which is not an interval replay; the margin is thin for one of them (0.1992 against 0.19). The two key lemmas were tested on random inputs. The result agrees with Mao and Fang on $[0,0.0529]$ and with the C11 threshold ladder. C11 stays Improved, and its residual now begins with the conditional "If the December 2026 proofs of Mao and Fang and of Bhalerao et al. are correct".

**C1 · Additivity and nonadditivity.**
- Bhalerao et al. prove $Q=I_c$ for every channel with $I_c(\mathcal N)\ge\log d-1/(12d^2)$. Appendix A of Mao and Fang proves additivity for products of channels whose recovery error is at most $10^{-5}/d$.
- Fang (arXiv:2612.21033v1) and Cheng, Lovitz and Wu (arXiv:2612.22733v1) found essentially the same channel independently. It has five-qubit registers and six Clifford splittings indexed by a conic over $\mathbb F_5$, and it shows Holevo nonadditivity: above 0.00595 bits for Fang and above 0.00114 nats for Cheng, Lovitz and Wu.
- Both papers were read in full and their analytic parts followed. Their computer-assisted certificates were not rerun. Cheng, Lovitz and Wu's dual witness is not published, and their Lean files cover only the final deduction.
- Fang states that ChatGPT-6.3 Astra was used to explore constructions, develop proof strategies, write the verification programs and prepare the manuscript. Cheng, Lovitz and Wu credit ChatGPT Astra 6.2 and 6.3, and Claude Fable 5.2 for revisions and independent checks.
- The U4 sentence of C1 was updated to match U4's new status.

**C5 · Private capacity.** For qubit Pauli channels whose capacity is the hashing value, Bhalerao et al. prove $P-Q=Q(\mathcal N^c)$, so the Hirche–Leditzky bound is attained. They also prove $P>Q$ whenever at least three Pauli probabilities are positive, and a separation of block lengths for the private capacity at small $q$.

**C2 and C10 · Gaussian channels.** Mele, Catalano, Fanizza, Giovannetti and Lami v3 (see the next section) adapt the method of Bhalerao et al. They re-prove every estimate they use, so they do not depend on it as a black box. Their v3 pin cites to the companion ("Lemma 18", "Lemmas 10 and 18") do not match its v1 numbering, so the catalogue does not repeat them. C2 now cites the companion. C10 gains Mele v3's multimode low-noise criterion. Yu's Gaussian lemma enters C2, C10 and C16, as described in the C11 section.

**A5 · Multiple unentangled quantum proofs.** Jeronimo, Wu and Xu (arXiv:2612.22902v1) prove a quantum de Finetti theorem in the fully interactive LOCC norm and in the PPT norm. Its corollary is $\mathsf{QMA}^{\mathrm{LOCC}}(k)=\mathsf{QMA}^{\mathrm{SEP}}(k)=\mathsf{QMA}^{\mathrm{PPT}}(k)=\mathsf{QMA}$ for polynomially bounded $k$. The SEP and PPT conditions here are two-sided: they apply to both the accepting and the rejecting effect. The result therefore does not contradict Harrow and Montanaro's one-sided $\mathsf{QMA}(2)$, as the paper states, and it does not claim $\mathsf{QMA}(2)=\mathsf{QMA}$. The source was read in full. The forging lemma and its PPT version were rederived, and a numerical sanity check on random small states found no violation. Appendix A was read, but its constants were not recomputed. The authors state that GPT-6.3 gave a first proof, that Claude helped polish the text, and that all the de Finetti theorems are formalized in Lean. Their repository (Granha/locc_lean) returned 404 on 15 December. A5 stays Improved, so no badge question arises.

**B14 · Laughlin state on a thin torus.** Lemm, Nachtergaele, Schraven, Warzel and Young (arXiv:2612.19449v1) consider the untruncated $V_1$ pseudopotential on a long torus of fixed small circumference. They prove exactly three ground states and a neutral gap of at least $\tfrac45\alpha^2e^{-2\alpha^2}$ in their normalization. They also give a quasi-local unitary to the Tao–Thouless states. The source was read in full, every non-commented line. There are two caveats, which are recorded in this report but not in the entry text:
- The threshold $\alpha_0$ is existential, and the authors claim no numerical value. They report a value of 10 suggested by Claude Opus without claiming it.
- The stability step relies on a correction to Eq. (4.77) of Nachtergaele, Sims and Young (2022), which the authors cite as an erratum "in preparation".

The authors acknowledge ChatGPT and Claude Opus. They state that ChatGPT 5.6 Sol found the idea of centring the stability argument on the auxiliary Hamiltonian, and that the argument was then simplified by extensive human input. B14 stays Claimed solved.

**B10 · Hubbard model.** Grover (arXiv:2612.19847v1) proves a Mott plateau at half filling on any finite graph. If $U/2+|B|>(1+\sqrt2)W$, adding or removing each electron costs at least $\Delta=\sqrt{(U/2+|B|-W)^2-2W^2}$, so the conventional charge gap is at least $2\Delta$. The convergence condition was rederived from the transfer matrix. On the square lattice $W=4t$, so the condition reads $U>8(1+\sqrt2)t\approx19.3t$, far above the benchmark $U/t=8$. A clause on superconducting order was dropped because it rests on a reference that was not read. B10 gains its first provenance array: Grover states that Astra 6.0 was used interactively to develop the proof technique and find prior results.

**PN3 · Parallel repetition (proposal).** Mittal (arXiv:2612.19512v1, Google Research) was read in full, including both appendices. It proves the exponential parallel-repetition theorem for all classical multiplayer games and credits the result to Gemini. Mittal states that Google Gemini was used to understand the proof and to help write the manuscript. The proposal now names Gemini without a link; this is the Mittal-only variant, pending the maintainer's decision on google/gemini-math. Both proofs extract a single-copy deterministic strategy, which entangled strategies do not allow. The entangled three-player question of PN3 therefore stays open, and its verdict is unchanged.

**Candidates not taken.**
- 2612.19239 (real contraction maps and holographic entropy inequalities): weak. It refutes a claimed theorem of other authors, not a stated conjecture.
- 2612.20723 (a disproof of the Dimassi–Petkov conjecture on the magnetic Stark Hamiltonian): niche, and not read.
- 2612.21408: borderline, not recommended.
- 2612.22054: a refutation of a recent conjecture, with a priority antecedent in trureturing (#35040).
- No change for F3 (2612.22818, a reconstruction result) or A55 (2612.22955).
- No change at abstract level for 2612.21355, 2612.19789, 2612.22638, 2612.20720, 2612.22731, 2612.19382 and the quant-ph items listed in the screen.
- Classical results outside the quantum scope, among them claims on the MDS conjecture, $k$-SAT, Jog–Anantharam, percolation and operator-algebra conjectures, were not considered.

## Versions of cited sources

- **E9 and PC4.** Fang, arXiv:2610.00187v2, is a complete rewrite. It now claims $E_C=E_F$ for every isotropic state in every dimension, additivity of $E_F$ with an isotropic factor, exact simulation costs for the qudit depolarizing channel, and tensorization of the log-Sobolev constant. The E9 bullet saying that "isotropic cases remain open" was replaced. The theorem numbers in the proposal were updated to v2, and the provenance follows v2's changed AI statement. Theorem 4.1 was checked numerically on 20,000 random cases, with no violation.
- **QF5.** Witten, arXiv:2611.05051v2, adds references and a clarifying paragraph on the doubler-free evaluation of $\eta$. This is a version bump only.
- **C13.** Pirandola, arXiv:2611.29650v2, adds a section showing that the sector bound equals the exact SEP- and PPT-assisted two-way capacity. LOCC attainability is open. The SEP counting was checked exactly over 5,419 class conditions, and the residual now records this exactness.
- **C2 and PC2.** Mele, Catalano, Fanizza, Giovannetti and Lami, arXiv:2607.27449v3, give the exact unconstrained capacity of the thermal attenuator for $\eta\ge\eta_{\mathrm{SL}}(\nu)$, about 0.9173 at $\nu=1$. They also give the exact capacity of multimode Gaussian channels near Gaussian unitaries, and they remove the weak-loss theorem. The Gaussian low-noise section was checked line by line, apart from regularity and density justifications and one Plancherel overlap constant.
- **F9.** Cheng, arXiv:2611.10615v4, improves the lower bound to $\Omega(d^2)$, which is optimal at fixed $\varepsilon<1/2$, and changes its AI statement: Astra suggested the hard channel family, and the sentence saying the authors carried out all proofs was removed. The lower-bound subsection was checked line by line, apart from absolute constants. The Li bullet was updated to match.

None of these sources is withdrawn. Watched repositories were not searched for version replacements, which concern partial progress only.

## Watched repositories and AI laboratories

Priority searches were run on 15 December for every claimed solution and every new entry: E35, U4, E7, F20, A31, A24, A58, C21, C22, C23, M22, M23 and R5, as listed in their sections. They covered the following repositories and services:
- the-omega-institute/trureturing, issues and pull requests;
- KitaKen1;
- google-deepmind/formal-conjectures, pull requests;
- sparklesviii23/solved-conjectures;
- n1stal/conjecture-lab;
- the google-deepmind/formal-papers shards (formal-papers-2026 head 704d409a) and the new unsharded google-deepmind/formal-papers repository;
- openai/math, CONTENTS.md and history.md;
- anthropics/formal-math;
- alphaproof-nexus-results and the newest repositories of the three laboratories;
- the Palomar Registry.

No antecedent of any result recorded today was found. The GitHub search API hit its rate limit during the session; the affected searches were rerun after the reset or rest on the listing screen, as noted for M23. The following related items were noted and are not cited:
- trureturing PR #37687 and request issue #1147 concern E28's local optimality only.
- sparklesviii23/solved-conjectures issue #62 records searches for E35.
- formal-conjectures PR #10416 states F12 without a proof. PR #9887 (closed) holds low-noise statements, and PR #7636 states the Clay problem.
- Sandhu's Zenodo manuscripts address the exact-zero question. They were not read.

A new Google repository, google/gemini-math (created 4 December 2026, outside the google-deepmind organization), holds the Gemini parallel-repetition release behind PN3, pinned at commit 8cfe1599. Its statements, hypotheses, stated limits and Lean statement were read; its proofs were not.

## Follow-up of an external review of the catalogue (Astra), 15 December

An AI-generated register (Astra, OpenAI) compared the public catalogue at commit a05bfd6 with the local work and proposed about sixty corrections. Most needed no change. The points below were checked by full readings, written up in four working notes, and applied.

**Fixes (commit def56fc).** The F20 claimStanding cell had single LaTeX backslashes in a double-quoted string, so `\rho` rendered as a carriage return; it is fixed, and a new test rejects control characters in short strings. The B23 residual now states $X_1(t)/t\to-Y$. The C2 residual now points to Yu's claim and to PC2.

**PC2 Claimed solved.** Yu (Zenodo 25136214, v1.0, 12 December, read in full) claims $\eta_c(\nu)=(\nu+1/2)/(\nu+1)$ for every $\nu$, hence $\eta_c(1)=3/4$. For the thermal attenuator the claim rests only on Yu's Gaussian lemma, checked by hand; the witness energy is uncontrolled, so energy-constrained thresholds are untouched.

**A23 and A35, editorial.** A23 is renamed "Breaking the known bounds for quantum triangle finding": the target is a polynomial improvement of either bound, which the $\Omega(n^{13/12})$ claim meets; the exact exponent stays in the residual. A35's statement no longer contains Open Problem 2.1, which is open and is kept in the residual, so the Lean verified badge covers exactly the stated target (Open Problem 2.2).

**B14.** Scheer and Khalaf v2 (arXiv:2610.18854v2, read in full, compared with v1) claims the sphere only: $H^2\ge\varepsilon H$ with $\varepsilon>1/100$ for all sufficiently large flux, uniformly in particle number. The plane, cylinder and torus are not claimed. Evidence, provenance and refs now link v2 (the constant appears only there), and the certificate repository is pinned at commit 85e8cbf (not rerun). Status unchanged.

**E1, E2, E16, PE3.** Faisal v2 (arXiv:2611.34921v2, read in full on 3 and 15 December) was already recorded in E1; its references now carry the v2 title. E16 gains Faisal's zero-key result (Proposition 6), which adapts Theorem 5.3 of the OpenAI manuscript and cites its protocol lemmas without re-proving them. PE3 becomes Claimed solved: the two-qutrit states $(1579I-543F)/12582$ would give $d_{\min}=3$; the $2\otimes4$ case, which needs a PPT state, stays open. Faisal cites Hiroshima arXiv:0802.0329, which its author withdrew; it is not cited here.

**N11 Improved, SN2.** Astra's Goel identifier arXiv:2612.01720 is an unrelated paper; Goel's work is Zenodo 25158338 (v1.02, 13 December, GitHub commit 0b8d8cd). Read in full:
- Márton, Bene, Diviánszky and Vértesi, arXiv:2611.22893v1: $K_G(3)\ge1.438746$, so $v_{\rm proj}\le0.695050$; the vector value is in floating point.
- Eriksson, repository at commit e350709: $K_G(3)\le1.450850367789$, so $v_{\rm proj}\ge0.689250953923$; the verifier was rerun (all stages pass) and the passage to all projective measurements checked by hand.
- Bešević, repository at commit be32066 (Zenodo 25092239): claimed $1.438842579\le K_G(3)\le1.447581355$; analytic steps checked, computations not rerun. The Lean files check arithmetic and the final rational inequalities, not the maximality of the classical bound, the local model or the continuum step, so the README's "end-to-end machine-checked" overstates them.
- Goel: two-qubit Werner states Bell-local for all POVMs up to $627669/1118930\approx0.56095$ (previously $1/2$), in N11; two-qutrit Werner states local for all projective measurements up to $\eta\approx0.6890227$, in SN2. The qutrit fractions were recomputed and the author's checkers rerun.
- Correia, Zenodo 25168507: two-qutrit projective locality up to $\eta=17/25$, weaker than Goel and independent; the exact checker was rerun. Its linked GitHub folder returns 404, so only the DOI is cited.

N11 becomes Improved, without a Lean badge. SN2 stays a proposal (no arXiv antecedent) with an updated note.

**N21.** The halves were already attributed correctly (Werner: Zhang and Chen; isotropic: issue #97). The isotropic author is now named Jacob Ruddiman, as in the author's own paper and CITATION file, in the entry, the Contributors page and the README. The missing `claim` field is filled in.

**M18, from the literature map.** Batchelor and Li (arXiv:2611.38075v1, 26 November, read in full) show that Braak's interval counts are unbounded, about $(\log g)/\pi$ per unit interval along $\Delta=g^2-1/2$, and that the counting rule holds for $n\ge g^2+|\Delta|$ and for all $n$ when $|\Delta|\le1$. M18 states Lanuza's three inequalities, not the counting rule, and the paper says unbounded counts are compatible with them; a numerical check here up to $g=32$ found no violation. M18 stays Claimed solved; the paper is recorded as progress and the residual updated. The v5 evidence date of Malagutti and Parmeggiani is corrected to 10 December.

Editorial points applied afterwards (commit 7530946): A1, A14 and A17 residuals; N16 heading; E24 liminf and limsup; G4 in two labelled parts; G9 title; A38 horizon; A57, A32, PF1 and PN2 wording.

## Second pass on gravity and cosmology, from the literature map

A second pass over the gravity, cosmology and black-hole papers of the last month (by abstract) found eight bearing on entries. Each was then read in full.

**Applied.**
- **G2.** Gralla, Mizuno and Salamat (arXiv:2612.17146v1, 10 December) show, for the free massless Klein–Gordon field on Schwarzschild, that every $n$-point function of a state that is Hadamard on the horizon, asymptotically Minkowski and clustering (not necessarily quasi-free) tends to the Unruh state at late times, and characterize the Unruh state as the unique stationary state regular on the future horizon with no incoming radiation. The authors say the argument is below mathematical rigour. It is the zeroth order only, so G2 stays open; recorded as progress, with a residual sentence. No AI-use statement.
- **QG3.** Rodina (arXiv:2612.13057v1, 8 December) proves conditional $SU(2)$ completeness on individual particles from tree-level gravitational dispersion relations: if one odd-spin mass window is empty, every integer isospin occurs, with the full iteration in $D\ge8$ and extensions to $SU(3)$ and compact connected groups. The mass-ordering condition is assumed. **This revises the 9 December report**, which listed the paper under "No change, abstract level, not cited" without a full reading: it is a direct sequel of the half-completeness paper already cited in QG3 and is progress of the same kind. Status stays Improved. An announced companion paper (bounded isospin spectra) is not cited. No AI-use statement.
- **E14.** Gupta, Kandpal, Paul, Shankar, Lakshminarayan and Dhomkar (arXiv:2612.03319v1, 2 December) find no $\mathrm{AME}(8,4)$ by reinforcement learning; their best state has $68$ of $70$ four-party reductions maximally mixed, the optimum for stabilizer states on two qubits per party by the nonexistence of the $[\![8,0,5]\!]_4$ additive code (Ball, Moreno and Simoens, as the authors cite; that paper was not read and is not cited). We re-simulated the printed 49-gate circuit: norm 1, support 2048, exactly one non-maximal balanced cut, of rank 16. Recorded as progress; no cell settled. No AI-use statement.

**Read and not applied.**
- **QG6** (Panwar and Chaturvedi, arXiv:2611.21546v1): exact entanglement capacity of the quantum Newtonian interaction and a noise threshold above which its dipole part is reproduced by measurement and feedback. It is a quantum-side benchmark and studies no class of classical-gravity models; optional.
- **QG7** (Honda, Kogure and Yoshida, arXiv:2612.16351v1): exact Picard–Lefschetz analysis of a closed FLRW–scalar transition amplitude with Dirichlet data. The new matter-dominated regime is absent for creation from nothing, so it does not bear on the no-boundary contour question; optional.
- **G8** (Lin and Mondal, arXiv:2611.29415v2): a leading-order generalized second law, conditional on assumed channel properties; G8 asks for subleading corrections. Context only. The authors acknowledge GPT-6 Astra.
- **H4** (Jiang and Liu, arXiv:2611.38020v1): geometric theorems that assume the lunch complexity formula. Context only. The authors state that ChatGPT assisted the research and Gemini polished the manuscript.
- **M17** (Li, Lee and Li, arXiv:2611.20881v2): a one-dimensional two-band finite-size effect, of order $1/L$, that vanishes in the limit (checked numerically here). No bearing on M17 or PM7.

**E14, real AME(4,6) and the nine-party row.** arXiv:2612.03319 cites three October preprints that construct a real $\mathrm{AME}(4,6)$, already noted on 16 November; all three were then read in full. Bruzda (arXiv:2610.16882v1), Pandya (arXiv:2610.16673v2) and Hontarenko and Życzkowski (arXiv:2610.17170v1) each give an explicit real orthogonal 2-unitary matrix of order 36. We rebuilt the three matrices from the sources: each is real, with three reshapings orthogonal to $2.2\times10^{-16}$. A degree-eight invariant (values 108, 72 and 40, recomputed) shows at least three local-unitary classes. The residual no longer lists the real $\mathrm{AME}(4,6)$ as open; it now lists the smallest support (between 38 and 60 terms, by Pandya's argument). Pandya (arXiv:2611.17216v2, read in full) gives explicit $\mathrm{AME}(N,2q)$ families for odd $N$ and claims the nine-party row: $\mathrm{AME}(9,d)$ exists exactly for $d\ge3$. The new family is needed first at $d=14$, and we rechecked the ingredients of $d=14,22,26$ against the companion repository (commit ae7abad). No benchmark cell of the residual is closed. All four papers state AI use, recorded in provenance. The QIQCOP Zoo cross-reference for the real $\mathrm{AME}(4,6)$ now carries a note: the Zoo page still says Unsolved. Rather's GitHub matrices of 9 October, the earliest public ones, were checked but are not cited (no paper; the notebook was not read).

## Readings of precise-problem candidates from the literature map, 15–16 December

The literature map of the last month was screened for precise problems and programmes (452 abstracts with problem-statement phrasing, classified by hand; working file in the private workspace). The best candidates and the papers bearing on existing entries were then read in full.

**Applied.**
- **F21, new, Claimed solved, Lean verified.** Liehr, Omer, Pineau and Taylor (arXiv:2612.01251v1, 1 December) construct, on every non-atomic separable $L^2$, a unitary $U$ such that $|\psi|$ and $|U\psi|$ determine every pure state up to phase. On the line this gives position plus one observable, which implies Wright's conjecture. Five settings give uniform stability, and two never do. The authors leave open whether three or four settings suffice; that question is the residual. Their Lean 4 formalization (commit d00a84e, Palomar PALOMAR-2026-11-28-000077) covers Theorems 1 and 2. Static inspection found `sorry` only in the challenge file and no added axiom; the build was not rerun. The formalization record says AI agents wrote the proofs and that the authors did not read them line by line; this is stated in the entry. The construction was followed; the probabilistic estimates of the stability theorem were not checked line by line.
- **A59, new, open.** Khan, Boulebnane, Larson and Shaydulin (arXiv:2612.19258v1, 11 December) conjecture that, at thermodynamic-optimal angles, finite-size QAOA energy on spin glasses never exceeds its limit. The entry restricts the statement to pure $q$-spin models, where all their evidence lies. Their exact $p=1$ formula was reimplemented here: it reproduces their coefficients, and the inequality holds for $q=2,\dots,8$ and $n$ up to $10^5$. Our scan is recorded here only, not in the entry. No AI-use statement.
- **F16.** Gröchenig and Nicola (arXiv:2611.31326v2, 12 December; the counterexample is only in v2) show that vacuum majorization fails for beam-splitter states. This answers Sec. VI of Van Herstraeten and Cerf (arXiv:2411.05562v2, whose discussion was read). The excess, of order $\varepsilon^2e^{-s}s^2$, was recomputed by direct quadrature of the ambiguity function. The status is unchanged. The residual adds the Wigner–Rényi range $0<\alpha<1/2$ for these states as open.
- **H4.** Bozanic, Higginbotham, May and Waddell (arXiv:2612.16042v1): a Choi state of stabilizer nullity $\nu$ gives a decoder of cost $O(n^2/\log n)+O(\nu4^\nu)$, so low-magic lunch states are easy to decode in circuit models. Recorded as progress; the geometric formula is untouched. AI use (Claude Opus 5.5) is recorded.
- **B8.** Liu, van Luijk, Naaijkens, Ogata, Stottmeister, Wallick and Wilming (arXiv:2612.03617v1): approximate Haag duality equals exact duality on all but countably many cones. The cluster state and a modified toric code break exact duality on some cones, so exact duality on every cone is not a finite-depth-circuit invariant. The wording relies only on the cluster/product pair, since Naaijkens 2012 was not read. The detailed AI-use statement is recorded.

**Read, not applied.**
- Pontryagin density in the 4D trace anomaly (arXiv:2612.06235, 2612.06275): the gravitational part is only announced in one paper and assumed away by the (CP) hypothesis in the other. The Weyl-fermion question already had several negative answers. No entry for now.
- Non-invertible symmetries as dualizable defects (arXiv:2611.22928): a precise conjecture, but the authors announce a proof in a Part II not yet public. Held.
- Weak Ho–Hsieh conjecture (arXiv:2611.31308): the strong form is refuted at $L=4$ (checked numerically). The weak form may already be settled in the free-fermion literature, which has not been read; held.
- Two-qubit certification gain (arXiv:2611.27724): precise but narrow; a possible proposal.
- Geiko–Moore criterion (arXiv:2611.24752): refuted with a refined conjecture; it does not bear on B9.
- E22 (arXiv:2611.23378): the Cleve–May question it resolves is not E22.
- QF1 (arXiv:2612.00046): an essay without theorems.
- A37 (arXiv:2612.03850): Poincaré-domain results, while A37 is in the Siegel domain.

**E14, seven-party row.** E14 called the seven-party row a claim. It is now recorded as complete with a Lean proof. Formal Conjectures pull request #7611 (zblore, merged 9 November 2026, merge commit 03b0ded) links `ame_7_exists_iff` (for $d\ge2$, an $\mathrm{AME}(7,d)$ exists exactly when $d\ge3$) to Palomar entry PALOMAR-2026-11-02-000010. Its source is zblore/fc-ame-7 at 974bf30, which also proves `ame_7_2_not_exists` (pull request #7586).
- Read statically on 16 December: `Challenge.lean` copies the Formal Conjectures definitions verbatim (one `omega` step replaced and checked by `rfl`). There is no `sorry` outside the challenge file, no added axiom and no `native_decide`, and the guarded `#print axioms` lists only the standard axioms. The Formal Conjectures reviewer did not run the external proof, and the build was not rerun here.
- The odd and twice-odd branches follow Shi et al. (arXiv:2608.01011v1, read in full). For powers of two, the contributor's own circulant graph states over GF(4) and GF(8) are used with the product property. The cut ranks were rechecked in Python.
- Shi et al. remains unrefereed, and the entry says so. The contributor's AI-use statement (Claude Code drafted the Lean, every line checked) is recorded in provenance.

**A60, new, improved: uniform average mixing on paths.** Viren (arXiv:2612.12347v2) states Conjecture 1.5: a path $P_{q-1}$ has uniform average mixing exactly when it has no parity collision. Read in full: the origin of the question, Baptista, Coutinho and Marques (arXiv:2308.16378v1), and Kang (arXiv:2609.14463v1, unrefereed), whose forced-coherence theorem makes parity collisions an obstruction. The published version of Baptista et al. was not read, so only arXiv v1 is cited. **Priority:** five AI-generated Lean pull requests in the watched repository `the-omega-institute/trureturing` settle further cases. They were merged on 10–11 December (#42974, merge commit c48f2fb; #42965, 44acd17; #43092, 495bfcf; #42586, 15e4497; #42641, 7db4dfc) and cover odd prime powers, $5p$ for $p\ge13$ prime, and 16 times and an explicit density for $P_8$. Their statements were read and inspected statically; no `sorry`, added axiom or `native_decide` was found, and the builds were not rerun. They are credited in the entry with their AI-use statements. After them, every $P_n$ with $n\le66$ is classified, and the smallest open case is $P_{67}$. The $P_8$ certificate and the moments of the explicit density were recomputed. Viren's code repository is not linked, because its commit identifier could not be confirmed.

**B25, new, improved: completeness of the elliptic Q-system for the XYZ chain.** Jiang, Liu, Miao and Tan (arXiv:2612.10846v1) conjecture that the minimal elliptic Q-system of the even-length periodic XYZ chain gives all physical Bethe solutions and only them, $2^{L-2}$ per sector. Their evidence is numerical, up to $L=12$ at one parameter point. Their tables at $L=10$ are inconsistent (1031 solutions with 7 unphysical in the main table, 1028 with 4 in the supplement), and the entry says so neutrally. The authors announce a proof of the count in a companion paper that is not yet on arXiv; it is mentioned in context only. Seven antecedents were read in full: 1608.06504v3, 1910.07797v2, 1910.07805v2, 2310.14966v4, 2512.01551v1, cond-mat/0111188v2 and 2404.12615v1. Only the rational XXX case is proved (Granet and Jacobsen, via Mukhin–Tarasov–Varchenko, which was not read and is not cited). Zhong (arXiv:2612.24459v1, 15 December, read in full) turns the Wronskian condition into polynomial equations on the elliptic curve of the couplings and gives a Bézout count of $2^{L-2}$ per sector with multiplicity. Zhong outlines a completeness proof and defers the details; it is checked exactly for $L\le14$. The status is therefore Improved, not Claimed solved. The AI-use statement of Jiang et al. (OpenAI models for proofreading and code) is in provenance. No antecedent was found in the watched repositories. This also corrects the 8 December report, which called the conjecture "announced as proved".

**QF1, improved.** The `yang-mills-group` organization is the KITP shepherding committee (Gross, chair; Douglas, Jaffe, Klebanov, Nekrasov), with Rajasekaran and Nissim. It is not an AI laboratory. Its assessment of 10 November (35 pages, `yang-mills-group/YM` at 319ecd5) was read in full. It judges proved, by OpenAI's Lean submission of 27 October, a Wightman theory obtained as a scaling limit of 4D Wilson lattice gauge theory for every compact simple gauge group. The infinite-volume limit is only subsequential, with a phase decomposition, and no mass gap is claimed. The group writes that it does not yet fully understand the proof. The 3 November KITP statement, the submission index and the November summary (which the group says is AI-generated, with limited human review) were also read. The test of 8 November that kept QF1 open applied to an unpublished announcement; the result is now public and assessed, so QF1 becomes Improved, never Claimed solved, since there is no mass-gap claim. OpenAI's 1,147-page informal manuscript, public since 25 November, was read only in part (abstract, contents, Sections 1 and 4). It is not cited: it is not an arXiv preprint, it has no author list, and it was released through the group rather than by OpenAI. The following are not cited:
- Formal Conjectures PR #7636: a statement only, unmerged, and acknowledged in its thread to be mis-specified.
- Palomar PALOMAR-2026-12-12-000048: a conditional reduction that constructs no gauge theory.
- Hairer's working monograph (`hairer/humanise-yang-mills`): not read in full.
- arXiv:2611.39042 and 2612.00849 (lattice mass gaps): not read.

**Found while reading.** Several code searches in watched repositories hit the GitHub rate limit and are to be rerun.

## Contributors

Three external contributions sent through issues were accepted today. Each has a Contributors-page item in `app/data/contributions.js` (report date 15 December) and a line in the Contributors list of `README.md`:
- Damjan Žakelj (Freeky7819, issue #131): F12.
- FatManLean (issue #132): E28.
- Mikita Aharodni (qqhgdkktu, issue #133): C11.

The Multi-DAC team (Clayton Iggulden-Schnell with the assistants Clawd and Wren, issue #134) contributed PQF3. Their existing README line now also cites PQF3 (#134). PQF3 is a proposal, so it gets no item on the Contributors page. `CONTRIBUTIONS_UPDATED` is now 15 December 2026. Each contributor is described only from their own statements, as in their sections above.

Issues #129 (Jiwoon Park, QF3) and #130 (Yijia Zhou, PN4) were merged earlier and are covered in the 14 December report.

## Open points for the maintainer

1. **U4 Lean badge.** Xiao's formalization rests on patched vendored Lean libraries, so U4 is Claimed solved without the badge. Decide whether a build against unpatched upstream libraries, or an account of the patches, would justify the badge later.
2. **google/gemini-math as a major-laboratory source.** It is a Google repository, described as "a collective Google-wide research effort", but outside the google-deepmind organization named in the rule of 8 December. PN3 currently names Gemini without a link. If it counts, pin commit 8cfe1599, link it, and consider adding the repository to the watched list in CLAUDE.md.
3. **M22 scope.** The statement is limited to Coulomb-interacting electrons. Read literally, Garrigue's question allows any interaction, and Laestadius and Csirik's noninteracting counterexample of 19 October already answers it. The alternative is a statement for general $N\ge2$, with October as the claimed solution and December as the strengthening. That would reverse the "no entry" decision of 26 October more fully.
4. **A24, unread Hexagon versions.** Labib's own first version (Hexagon 2612.01650v1) and Ryan (Hexagon 2612.01669v1) were not read and are not cited. Read them if A24's priority order should account for them.
5. **E7 priority.** The Brandão–Plenio 2010 slides would settle whether the question was posed earlier. They need a manual download and are not cited.
6. **C11 qubit endpoint.** The endpoint 0.0529 rests on Mao and Fang's $64\times64$ rational certificate, which was not replayed. The rest of their argument was followed.
7. **Yu's companion preprint.** Yu's companion preprint on the generalized amplitude-damping channel (Zenodo 25136807) was not read and is not cited.
8. **E35.** The value "$=3$" also relies on Lee's unrefereed upper bound. The lower bound alone answers the question as stated.
9. **B14.** The erratum caveat on Nachtergaele–Sims–Young Eq. (4.77) and the existential $\alpha_0$ are recorded in this report only. Decide whether the entry text should state them.
10. **arXiv trackbacks.** The trackbacks for arXiv:2611.03241 (B17) and arXiv:2611.06917 (N2), sent on 23 November, were still not visible on 15 December, about three weeks later. They should be reported as probably rejected if still absent after four weeks. They were not resent.
11. **C23 and same-author overlap.** Graeme Smith coauthored both the question and the claimed answer. C23 is kept Claimed solved pending an independent assessment. The paper's minor slips (the radius constant missing "$1+$", and the $t$ and $1-t$ swap) could be reported to the authors.
12. **Watched repositories.** Correia's `Toolbloxindex/solved-problems` repository holds many AI-assisted solutions; consider adding it to the watched list in CLAUDE.md.
