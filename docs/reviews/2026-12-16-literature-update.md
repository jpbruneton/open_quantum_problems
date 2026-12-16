# Literature update, 16 December 2026: issues #135 to #140 and the arXiv listing of 16 December

Six external contributions arrived on 16 December. Two of them change a status:

- A36 (uniform mixing on cycles) becomes Claimed solved. Zhaoting Ye's Lean 4 theorem (issue #136) derives the cycle conjecture from Schanuel's conjecture. OpenAI's manuscript of 11 December claims a proof of Schanuel's conjecture.
- Proposal PO4 (battery locality) becomes Claimed solved and Lean verified. Nazeeh Abdul-Hadi proves the square-root law $F(k)=\Theta(\sqrt k)$ for qubit batteries (issue #138).

The other four record progress and leave their statuses unchanged:

- E28: Ye shows that four qubits lie strictly below the Liu–Low–Yin value (issue #135).
- F12: Damjan Žakelj extends the polygon result to any number of factors (issue #137).
- N22: Derek Zuk gives two restricted qutrit gains (issue #139).
- A50: Anson Ye proves that four CNOT layers cannot prepare the Golay logical zero (issue #140).

While reading A36, this review found that $C_{21}$, which the entry still listed as its smallest open case, had already been excluded in a Lean 4 proof merged in the trureturing repository on 8 October 2026. The entry now records that proof.

This is an AI-assisted technical review, not an independent human expert assessment. Each dossier was first audited in a separate Astra 6.3 session, with a written report and independent replay scripts. This session then reran those scripts and checked the catalogue decisions against the sources. No Lean build was rerun.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| Zhaoting Ye, four-qubit-contextuality-magic at 22fd6b2, asymptotic-multiqubit-magic at 67ba604, cubic-bent-z4-magic at 4070c5d (issue #135) | E28 | Progress: $\sum_P\langle P\rangle^4>31/16$ for every four-qubit state; the first residual target is removed; status unchanged | Lean for the selected theorems of the three manuscripts, not rebuilt; partial progress, no badge |
| Zhaoting Ye, cycle-quantum-walk-uniform-mixing at 108a44b (issue #136), with OpenAI's Schanuel manuscript (openai/math at 0a7d702) | A36 | Claimed solved, by combining the two claims; $C_{21}$ credited to trureturing PR #14443; Mullin's conjecture stays open | Ye: nine theorems, with Schanuel's conjecture as an explicit hypothesis. OpenAI: Schanuel formalized, rebuilt by A. Sutherland. Not compiled together; Lean verified on the identity of statements (maintainer, 16 December) |
| Damjan Žakelj, r42-polygons-k at 81e69ba (issue #137) | F12 | Progress: any number of regular polygons with $n_j\ge4$; residual and status note updated; status unchanged (claimed solved, negative) | Lean statement and proof, read statically, not rebuilt; the existing badge rests on Nistal's formalization |
| Nazeeh Abdul-Hadi, open-physics at 7b1196e (issue #138) | PO4 (proposal) | Claimed solved, Lean verified | Battery.Qubit.theorem_1_1 covers the whole qubit theorem; CI at 44fed662 with identical files; not rebuilt |
| Derek Zuk, qutrit-projective-simulability at d7da238, revision 2 (issue #139) | N22 | Progress: two restricted qutrit classes; status unchanged | No Lean |
| Anson Ye, golay-depth-five at f4828a3, release v1.0.0 (issue #140) | A50 | Progress: $g(4)=\infty$, so the minimum depth is five; the four-layer question is removed from the residual; status unchanged | Lean for the 23-wire depth result and witness, not rebuilt; partial progress, no badge |

## Issue #135, E28: strict four-qubit separation (Zhaoting Ye)

Paper 3 claims $F_4=\sum_P|\langle\psi|P|\psi\rangle|^4>31/16$ for every normalized complex four-qubit pure state, the sum including the identity. Hence $\max M_2<\log(256/31)$, which was the first target in the residual, with a uniform gap by compactness. The contextuality bridge bound $193/100$ does not suffice on its own, because it is below $31/16$. The numerical optimum $\approx2.150520$ is not established.

The proof combines a case tree over the Pauli spectrum with exact contextuality counts. The Astra replay recounted the case tree from the Lean data, and this session reran it (`tree.py` on the pinned repository):

- 173 splits, 476 Bessel tests, 1,483 quadratic masks and 3,770 positive intervals;
- minimal margin $321861139/64000000000000$.

The geometry was rebuilt separately (`geometry.py`):

- the upper witness gives 1,575 frustrated lines, 315 on each of the 120 checked quadrics;
- the $2^{21}$ sign classes on 27 points fall into orbits of 40, 1,080 and 4,320 classes;
- the 42 integer dual certificates were rechecked.

The step that sends the 42,433 and 126 extension survivors to the 42 representatives needs the C++ program `census.cpp`. No compiler was available in this session, so that step was rerun only in the Astra session.

Two misprints in the manuscript do not affect the Lean proof:

- The printed Bessel inequality omits the identity term and is false as printed: weight concentrated on the identity is a counterexample. The Lean statement includes the identity term.
- The set of small coordinates must consist of the identity and $m-1$ further values, not $m$ non-identity values.

The contextuality degrees 315 and 1,575 and the density bound $5/17$ already appear in Li, Gupta and Ganesh, arXiv:2610.26465v2, which credits the exact values to an earlier computation of Jonah. What Paper 3 adds is their use for the strict separation and their formalization.

The bound has a consequence at every order, observed here. For $P\ne I$ write $x_P=\langle P\rangle^2$, so that $\sum x_P=15$. Jensen's inequality with weights $x_P/15$ gives $\sum x_P^\alpha\ge15[(F_4-1)/15]^{\alpha-1}>15\cdot16^{1-\alpha}$ for every real $\alpha\ge2$. So at four qubits the maximum of $M_\alpha$ lies strictly below the Liu–Low–Yin value at every order. This is an analytic consequence of the bound, not a computation of the optimum.

Paper 4 (asymptotics and slices) proves the following:

- For $n\ge4$, $\tfrac17 2^{-n/2}\le1-2\rho^*\le2\sqrt{2^n+1}/(2^n+2)$, where $\rho^*$ is the least frustration of a Pauli sign choice. This is not a bound on $\min F_n$.
- Slice bounds exceed 2 for $m\ge4$ and tend to $17/8$, but only when a slice is Clifford-real or stabilized by a non-trivial Pauli.

Two points of Paper 4 are not established:

- Meta-obstruction 12 invokes positivity in five PPT cones for every $d\ge128$, but `gnw8_full_ppt_sdp.c` tests only $d=16,32,64$, and no other script evaluates any $d\ge128$.
- The value $2.019754$ is a solver output, not a proven bound.

The asymptotic chain also runs in one direction only. From $\liminf F^*_n=2$ follow asymptotic $L^1$ flatness and a contextuality constant tending to 2 along a subsequence; the converse would need control of fourth-order peaks.

Paper 5 (cubic-bent phases) works in a class of states with a Boolean cubic phase and a Boolean bent quadratic phase lifted to $\mathbb Z/4$. Its results:

- The minima $7/4$, $107/32$ and $1211/512$ at two, four and eight qubits are minima within that class only.
- An integer Walsh-transform replay reproduces the three values exactly (`p5_witness.py`, and `p5.py` of the complement).
- The uniform gain $F_{2m}\ge2+3/128$ assumes in addition a closed mutual spread.

The complement records three wording issues in Paper 5, none affecting the three minima:

- A strict minimum over phases must be stated modulo the global phase.
- The rank-deficit bound on $\mu$ keeps the finite term $-3/2^k$.
- The 14-qubit witness of the manuscript is not the best: an explicit example gives $F_{14}=130319/32768$.

The Palomar records of the two earlier papers of issue #26 are noted; they do not determine the four-qubit optimum.

Catalogue: a progress bullet, three evidence items, the contributor's AI-use statement and four references, including Li–Gupta–Ganesh v2. In the residual, the target "any rigorous upper bound strictly below $\log(256/31)$" is replaced by the open question of the optimum. E28 stays Improved: the unrestricted optima, the other dimensions and the prime-qudit branch are open.

## Issue #136, A36: the cycle classification (Zhaoting Ye) and $C_{21}$

Ye's Lean 4 development proves the following:

- $C_3$ and $C_4$ mix uniformly.
- Even cycles do not, unconditionally, which reproves Godsil, Mullin and Roy.
- Under an explicit hypothesis `hSchanuel : SchanuelConjecture`, every odd $n\ge5$ is excluded, hence $C_n$ mixes uniformly if and only if $n\in\{3,4\}$.

The core of the reduction runs as follows. Schanuel's conjecture forces at least $r-1$ of the $r=\varphi(n)/2$ phases attached to the cyclotomic basis to be algebraically independent, so the cleared autocorrelation polynomials share an irreducible factor. An Ostrowski-type argument carries a double minimum of its support to every shift. The cosine-difference lemma and an extremum argument on $\mathbb Z/n$ then give a shift where that minimum is unique.

The cosine-difference lemma is unconditional. It rests on a certificate over $\mathbb F_{211}$, which was recomputed without the author's code (`cycle105.py`, rerun here):

- 1,378 projective directions in $\mathbb Z[X]/\Phi_{105}$;
- distinct keys at the roots 4, 16 and 45 of order 105, with non-zero denominators.

The second half of the claim is Schanuel's conjecture itself. OpenAI's openai/math repository released "Schanuel's conjecture" on 11 December 2026 (family 382), with a Lean formalization of the standard complex statement. Under the rule for major AI laboratories, this session read the statement, its hypotheses and the stated scope in the CONTENTS listing and in `lean/docs/382.md`. The history file of the repository records no withdrawal.

Andrew Sutherland (MIT) reports a sandboxed rebuild of the solution modules at commit 0a7d702, on his verification page, run with Claude Code:

- 5,993 modules;
- standard axioms for all 14 theorems;
- a lean4lean whole-closure replay passes, while Lean's own fresh checker ran out of memory without rejecting any declaration;
- the challenge statement has the same text as the Formal Conjectures declaration.

`schanuel_pins.py`, rerun here, finds no change in the relevant modules between the commit Ye compared (d8a83e9) and commit 0a7d702. The two developments have not been compiled together: Ye's file checks only that its hypothesis type unfolds, by `rfl`, to OpenAI's statement. This review first recorded the claim without the badge; on 16 December the maintainer granted the Lean verified badge, since both halves are formalized and linked by the identity of statements, the Schanuel half being a third-party formalization by OpenAI.

The search for priority found trureturing pull request #14443, opened by ElonSG and merged on 8 October 2026. It proves in Lean 4, without Schanuel's conjecture, that $C_{21}$ admits no uniform mixing. Its own provenance credits ChatGPT Pro and codex-cli, with a Claude Opus 5.5 orchestrator. The October certificate was replayed in exact integers from the pinned files (`cycle21.py`, rerun here):

- ten autocorrelations rebuilt, 149,736 term pairs;
- every non-constant exponent cancels, leaving a strictly positive constant;
- a total-variation bound above $10^{-7}$.

The statement no longer calls $C_{21}$ the smallest open case.

Catalogue changes:

- status Claimed solved, with a status note and a "Where this claim stands" panel;
- three progress bullets (October $C_{21}$, OpenAI's Schanuel claim, Ye), three evidence items, three provenance items and four references;
- the residual keeps the unconditional odd composite cycles from $C_{25}$ and Mullin's root-of-unity conjecture open.

## Issue #137, F12: any number of regular polygons (Damjan Žakelj)

The issue answers the residual left when issue #131 was integrated. Take regular polygon systems with $n_j\ge4$, any number $k$ of factors and possibly different sizes, and any set $K$ between the product vertices and the maximal tensor product, convexity not assumed. Then every linear bijection preserving $K$ is a product of local dihedral symmetries and a permutation of equal-size factors.

The proof replaces the bipartite weighted norm, which fails for three decagons, by the Euclidean norm in self-dual coordinates. Second moments and the equality cases force a reversible map to permute the product vertices. Four-point relations then recognise the fibres and give the local form. `verify_f12.py`, rerun here, reproduces three checks:

- for three decagons, the 1,000 effect products take five values, 200 times each, and the weighted squared norm is $16+5\sqrt5>27$;
- the dependent quadruples are recovered for $(4,4,4)$ and $(4,5,6)$, among 635,376 and 8,214,570 quadruples;
- the controlled reflection of two trits lies outside the 72 local and swap maps.

Astra read the 19 Lean modules statically and found no sorry, admit or added axiom; the build was not rerun. The Astra dossier also contains an annex extending Blore's method to boxworld composites with more outcomes (`verify_boxworld.py`, rerun here). That annex is distinct from issue #137, not formalized, and not used in the catalogue.

Catalogue changes:

- a progress bullet, an evidence item, the AI-use statement and a reference;
- the status note and residual now say "any number of regular polygons", and "three or more regular polygons" is removed from the open cases.

F12 remains Claimed solved, in the negative, on Nistal's counterexample.

## Issue #138, PO4: the square-root law (Nazeeh Abdul-Hadi)

Theorem 1.1 is stated for the exact function of the proposal: the commutator normalized by the effective number of battery sites per charging term, the maximal local battery load and the operator norm of the whole charger. It keeps the supplied decompositions and allows an arbitrary finite shared auxiliary. It gives $F(1)=2$ and, for $k\ge2$:

$$\max(2,\sqrt{k+1})\le F(k)\le\min\big(2(k-1+1/k),\,30720\sqrt k\big).$$

The new bound beats Wang's linear bound only from $k=235{,}929{,}602$: `verif_croisement.py`, rerun here, finds a negative difference at 235,929,601 and a positive one at 235,929,602. The optimal constant is open.

Astra ran the author's three checkers:

- `reference.py`: 1,360 energy pairs, 1,728 support and weight triples and 800 random families;
- `stars.py`: Pauli masks for 3 to 65 stars;
- `replay.py`: dense norms, moments 1 to 9, six small systems and two negative controls.

`verification_independante.py`, rerun here, checks the constants and small Mathew and clock systems.

On the Lean side:

- the author's CI compiled the declaration at 44fed662;
- the 55 relevant files have the same Git identifiers at the submitted commit 7b1196e;
- the axiom log lists 44 declarations with the standard axioms only;
- the paper's extension to higher local dimensions is not formalized.

The formal theorem covers the whole qubit claim, the setting of the proposal, so the Lean verified badge applies.

Catalogue changes:

- status Claimed solved, with a "Where this claim stands" panel and the Lean badge;
- the assessment summary is updated, and the earlier "improved" text is kept as history;
- the AI-use statement is added.

Mathew's witness of order $\sqrt k$ and Wang's linear bound, still the best at finite size, remain credited. The Astra annex on initial product states with a ground-state battery is not part of the submission and is not recorded.

## Issue #139, N22: two restricted qutrit gains (Derek Zuk)

The first version contained an incorrect cancellation of a term with $1/b_j$. The author reported it in the issue and replaced the argument in revision 2 (d7da238) by a weighted pair argument; this report records revision 2. Write $c=(1+4\cos(\pi/9))/6$ for the Hesse value. The two results:

- POVMs whose effects share an eigenvector reach visibility $1983/2500=0.7932$, for any number of outcomes.
- After alignment to the Hesse POVM, if $\varepsilon\le1/128$ or $\delta\le1/750$, the visibility is at least $c+\delta/24\ge c+\varepsilon^2/208$, strictly above $c$ off the orbit.

Astra ran the author's three checkers at d7da238:

- `check_pairs.py`: 1,672 cells, 110 empty and 1,562 covered;
- `check_bounds.py`;
- `check_hesse.py`: 72 projective measurements and rank 55, in exact arithmetic over $\mathbb Q(2\cos(\pi/9),\omega)$.

Two independent replays were rerun here:

- `independent_pairs.py` confirms the 46,860 positive-definite $4\times4$ matrices;
- `independent_hesse.py` recomputes the rank 55 modulo 1009 and the 72 bases.

The universal bound $0.76$ and dimension four are unchanged. Astra's separate note improving $\delta/24$ to $\delta/19$ (`local_scalars.py`) is not attributed to the submission and not recorded.

Catalogue changes: a progress bullet, an evidence item pinned to d7da238, the AI-use statement, a reference and a residual sentence. No Lean; N22 stays without a status change.

## Issue #140, A50: five layers are necessary (Anson Ye)

In the full model of the entry, $g(4)=\infty$: arbitrary local Cliffords, any pairings on the 23 wires, no ancilla and no postselection. With Gülebay's 45-CNOT circuit, $g(5)\le45$, so the minimum depth is five.

The proof runs as follows:

- Since 23 is odd, some wire is idle in layer two.
- Follow the images of the two input $Z$ operators of its first-layer pair. After four layers $m\le12$, $m+d\le14$ and $m-d\le10$.
- Target stabilizers $X(x)Z(z)$ with mixed axes have weight at least 11, because $C^\perp$ and $C$ have distances 8 and 7.
- Two light stabilizers on different axes would then need $m+d\ge15$, a contradiction.

`verif_golay.py` and `verif_golay_sources.py` were rerun here, the second with the GitHub ZIP of f4828a3:

- the weight enumerators of $C$ and $C^\perp$;
- the 256 two-site CNOT configurations;
- the 2,048 outputs of the five-layer circuit, exactly $C^\perp$;
- the punctured Reed–Muller control (65,536 words, distance 7);
- 24 local Cliffords and 720 symplectic bases with 184,320 pair checks;
- 1,771 light labels;
- the 55 manifest fingerprints, and the 17 Lean modules against the author's two comparison logs;
- the 56 instructions of issue #100 against both Lean tables, with the reconstructed QASM of 826 bytes.

The Zenodo download itself was blocked. The 31-wire example and the general theorem lie outside the Lean statement.

Catalogue changes: a progress paragraph, an evidence item, the AI-use statement and a reference. The residual keeps $g(5)\le44$ and 42 CNOTs at any depth. A50 stays Improved without a badge.

## arXiv listing of 16 December

The listing of 16 December (554 items: 219 new submissions, 132 cross-lists and 203 replacements, from quant-ph, math-ph, hep-th, gr-qc, cond-mat.str-el, cond-mat.stat-mech, hep-lat, cs.IT and math.OA) was screened against the catalogue on titles and abstracts. Every paper that changes an entry was then read in full, main text and appendices, unless stated otherwise below. Replacements were read where a cited version changed. Each AI-use statement is recorded in the entry's provenance.

| Source (read in full) | Target | Change |
| --- | --- | --- |
| Douglas and Mghirbi, arXiv:2612.23769v1 | E7 | Second, independently obtained claimed solution (no finite reversible generating set for three-qubit pure states, with signed net rates and owed resources). **Lean verified**: the authors' formalization (tag v2.1.1, commit 3b469f3037d3dec5b8d8fe912cfa8bcadd8e2261) covers Theorem A, Corollary 1.1 and Theorem B; definitions inspected, build not rerun. The residual items on owed resources and Vrana's question are answered. The Gu–Wang–Qiu claim remains outside any formalization |
| Barizien et al., arXiv:2612.24527v1 | N12 | Open → Improved: a counterexample must be bound entangled |
| Yang, Liu, Li and Deng, arXiv:2612.23626v1 (main text; the 59-page supplement was not read; Lean repository at 18ddc94 inspected) | N3 | Context sentence only (MUBs in dimension 7) |
| Diebra et al., arXiv:2612.24949v1 | E35 | Second proof of the upper bound along the same route; Singh's lower bound still unassessed |
| Schmitt, arXiv:2612.24962v1 (unconditional Theorems 1.1, 2.1, 3.1 only); Mazzola, Renner and Sutter, arXiv:2612.25104v1 | E9 | Progress; the Hexagon manuscripts on which Schmitt's conditional claims rest were not read and are not cited |
| Zeiss and Berta, arXiv:2612.25029v1 (extended abstract) | E3 | Progress; the full Hexagon manuscript was unreachable (manual_todo) |
| Berta and Cheng, arXiv:2612.24957v1 | C22 | Second independent claimed proof, remainder $o(\sqrt n)$; claimStanding row added |
| Singh and Wilde, arXiv:2612.25102v1 | C13 | Progress |
| Pirandola, arXiv:2612.25094v1 | C2 | Exact finite-energy capacity for $\eta>\eta_0$ and $N_S\ge N_*$; $\eta_0$ coincides with $\eta_{\rm SL}$ of Mele et al. v3, posted a day earlier and not cited, by an independent proof |
| Bhalerao, Bhatia and Leditzky, arXiv:2612.25015v1 | C1 | Progress (additivity $C=\chi$ on a region; C16 not changed, the zero-capacity channels being qutrit) |
| Arqand and Smith, arXiv:2610.13854v2 | C10 | Citation moved to v2 (multimode extension, strong converse) |
| Barber and Pirandola, arXiv:2611.33317v2 | C15 | Citation moved to v2, with Appendix I (non-entangling assistance) |
| Luo and Wei, arXiv:2612.23538v1 | B19 | Progress; the residual now starts at four points per cell |
| Mishra and Senthilkumar, arXiv:2612.23527v1 | B10 | Progress |
| Zhang, Haegeman and He, arXiv:2611.09881v2; Arora et al., arXiv:2612.24942v1 | B15 | v2 numbers; cautious bullet on the full-update PEPS gap claim |
| Wang, arXiv:2612.24026v1 | O5 | Progress |
| Gould et al., arXiv:2612.19320v1 | M15 | Progress; status open, a certified counterexample remains to be found |
| Reuvers, arXiv:2612.22877v1 | **B26 (new, improved, sharp)** | Yang's 1962 conjecture on the largest eigenvalue of fermionic reduced density matrices; leading-order theorem |
| Calisto, Cheung, Remmen, Sciotti and Tarquini, arXiv:2512.11955v2 (Phys. Rev. D 113, 106008) and arXiv:2605.20319v1; Rodina, arXiv:2612.25053v1 | QG3 | Progress: charge-lattice completeness, representation completeness under a high-energy bound, density bound of at least 314/315 |

Not read in full and therefore not cited, added to `manual_todo.md`: Martínez González and Ayers, J. Phys. Chem. Lett. 17, 2524 (2026) (M15); Yang, Rev. Mod. Phys. 34, 694 (1962) and J. Math. Phys. 4, 418 (1963) (B26); the Zeiss–Berta Hexagon manuscript (E3); Mazzola and Renner, "Operational transformation rates of quantum states" (E9).

Priority checks. The nine sources that change an entry (E7, B19, N12, O5, B26, C2, E3, QG3, C22) were searched by arXiv identifier and keywords in the watched repositories: trureturing, google-deepmind/formal-conjectures, KitaKen1, sparklesviii23/solved-conjectures, n1stal/conjecture-lab, Toolbloxindex/solved-problems, openai/math (CONTENTS.md), anthropics/formal-math and the Palomar Registry. Nothing found predates these results or contains them. google-deepmind/formal-papers-2026 at commit 704d409 has no 2612.* folder yet. The nearest related items are only background. For O5, the trureturing pull requests on memory dimension (#33262, #33311, #32948, #38937) concern finite records and fixed qubit resets, not continuous-time fields. For B19, openai/math family 090 concerns two-dimensional jellium. For C2, openai/math family 273 is the entropy photon-number inequality. For N12, formal-conjectures issue #3449 asks for a Lean statement and contains no solution. For E3, trureturing #26701 covers Dicke extensions without the convergence question.

## Credits

The integrating commit credits the five issue authors with Co-authored-by trailers, the README Contributors list and `app/data/contributions.js`. Zhaoting Ye and Damjan Žakelj gain items; Derek Zuk and Anson Ye are new. PO4 is a proposal and, as for PM2 and PN4, is credited in the README and the commit only. Contributors are described only by what they state in their issues and GitHub profiles.

## Open points for the maintainer

- A36: Lean verified badge granted by the maintainer on 16 December; a single build combining the two developments remains to be done.
- E28: the census step of the geometry replay (`census.cpp`) was not rerun in this session (no C++ compiler).
- Issues #135–#140 were closed with thank-you comments.
- B26 cites Yang only through Reuvers; the original 1962 and 1963 papers await download (manual_todo).
