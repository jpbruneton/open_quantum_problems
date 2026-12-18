# Literature update, 18 December 2026: follow-ups to issues #142, #147 and #148, and issues #151 to #157

Three contributors replied to the comments of 17 December, and seven new issues were reviewed. Two entries change status or badge:

- C14 (nestedness of quantum $p$-Wasserstein cost operators) moves from open to Claimed solved and Lean verified. Conjecture 9 of Bunth, Pitrik, Titkos and Virosztek was first claimed proved in the-omega-institute/trureturing (pull request #30875, merged 15 November 2026), then the same day in an anonymous Zenodo preprint, and independently, by a different and elementary route, by Omer Karahuseyinoglu (issue #153). The badge rests on kimihiro64's Lean formalization in Karahuseyinoglu's repository. The entry also misstated what was open: the source already settles the qutrit case and $p'=\infty$.
- A52 (Hamiltonian learning with a fixed minimum evolution time) receives the Lean verified badge. Brett Kuprel's revision (issue #156) formalizes the gate-level circuit, the gate synthesis and the classical work.

Four record progress or corrections without a status change: A59 gains Sohaib Ali's positive results for $q\le20$ (issue #151) and Kuprel's smaller counterexample; N12 gets an explicit chronology of its two proofs (issue #152); A43 is now read for strip tripartitions, after Kuprel's moving cut refuted the reading adopted on 17 December (issue #155); A57 records Kuprel's exact parametrization of the rank-two graphs (issue #157). Issue #154 on N22 is correct but bounds nothing that N22 tracks, so it is declined.

This is an AI-assisted technical review, not an independent human expert assessment. Each issue was audited in a separate AI agent session, with written notes and independent replay scripts, kept in the private research workspace. This session checked the catalogue decisions against those notes and the sources. No Lean build was rerun.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| Kuprel, oqm-a59 at d5b2339 (reply on issue #142) | A59 | Smaller witness $q=150\,000$, $n=3\,500$ recorded | `A59.Smaller.counterexample`, read statically; badge unchanged |
| Kuprel, oqm-a60-general at 11991b4 (reply on issue #147) | A60 | Verification log now compiles `Statement.lean`; Lean files unchanged | Badge unchanged |
| Ximing Wang (reply on issue #148) | Contributors page | Affiliation added (South China University of Technology) | — |
| Sohaib Ali, a59-qaoa-finite-size at 65e9c54 (issue #151) | A59 | Progress: $\nu(1,n)<\nu_1$ for $3\le q\le20$ at every $n$, and for every $q\ge3$ once $n\ge622080\,q^3$; residual rewritten | No Lean |
| xishan2024 (issue #152) | N12 | Chronology by public records; both proofs credited in the residual; arXiv:2612.26335v2 cited | No Lean |
| trureturing #30875; Zenodo 10.5281/zenodo.24261889; Karahuseyinoglu, quantum-wasserstein-nestedness at 47f3337 (issue #153) | C14 | Open → Claimed solved, three claimed proofs; statement and residual corrected | kimihiro64's formalization at 5a2c21b covers the full inclusion, including $p'=\infty$. **Lean verified**; not rebuilt |
| blgymtr, flagged-simplex-threshold at e1d27c3 (issue #154) | N22 | Declined: no catalogue change | No Lean |
| Kuprel, oqm-a43 at 711129a (issue #155) | A43 | Progress; clause (ii) read for strip tripartitions; stays open | Lean for the moving cut; no badge |
| Kuprel, oqm-a52 at 66caddd (issue #156) | A52 | Lean verified; status unchanged (Claimed solved) | `A52.catalogue`; explicit unary cost model, ideal gates. **Lean verified**; not rebuilt |
| Kuprel, oqm-a57 at e30f299 (issue #157) | A57 | Progress: exact parametrization and census through order 11; stays Improved | Lean for the parametrization; no badge |

## Follow-ups to the comments of 17 December

Kuprel certified, at our suggestion, a smaller A59 witness. The two-page addendum and `Smaller.lean` were read in full. The proof keeps the common damping factor $e^{-\gamma^2n/q}$ and bounds only the remainder. An independent recomputation from the exact formula gives $b=4\gamma^2=8.924$, $\nu_\infty$ normalized to $0.94288$ and $\nu_n$ normalized to $0.94736$, a ratio of $1.00475$, above the certified $251/250$ and consistent with every rational bound of the addendum. A static scan of `Smaller.lean` found no sorry, added axiom or native_decide. The witness still has $q>n$.

For A60, Kuprel's commit 11991b4 changes only `verify.sh`, the README and the verification log (checked with `git diff --stat df9d5d9 11991b4`). The log records the compilation of `Statement.lean` and only the standard axioms for `checked_path_statement`. Kuprel is content with the current listing as Brett Kuprel. Ximing Wang updated the PN6 docstrings as suggested and asked to appear with name and affiliation.

## Issue #151, A59: the inequality for $q\le20$ and at large $n$ (Sohaib Ali)

Ali's manuscript (read in full) proves, at depth one, that $\nu(1,n)<\nu_1$ strictly for every $3\le q\le20$, every $n\ge1$ and every global maximizer of $\nu_1$, by exact rational interval arithmetic. For every $q\ge3$ it also proves analytically that the maximizer is unique up to explicit symmetries, that $c_1<0$ there, and that the inequality holds once $n\ge622080\,q^3$. Kuprel's witnesses have $q>20$ and $n<q$, far below that threshold, so the two results are consistent. The closed-entries rule allows the submission: it brings new results on the residual, not another proof of the counterexample.

What was checked: `checks/verify.py` at tag v1.0.0 passes (40 s here); an independent 60-digit implementation of Eqs. (56)–(57), with its own global maximization, matches the optimizer brackets to 12 digits and finds every ratio below 1 for $q\le20$, $n\le200$ and selected larger $n$ up to $622080\,q^3$; a Monte Carlo statevector simulation at $n\ge q$ agrees with the formula within $1.3\sigma$; the formula for $c_1$ matches a finite difference. Sections 2, 3 and 6 were checked by hand. The interval library was not audited line by line, and certificate regeneration was not rerun. No antecedent was found.

## Issue #152, N12: the chronology of the two proofs (xishan2024)

N12 already listed the proof of Zhang, Wang and Chen since 17 December. The arXiv paper (v1, and v2 of 17 December, which changes only the note added) and the Zenodo records were read. Zenodo version 1 (record 25008994, 9 December) already states and proves the theorem for every two-way distillable state, with projective measurements and no postselection; version 2 (14 December) has the same mathematics and omits the AI acknowledgment; version 3 (16 December) is the arXiv text. The entry now orders the bullets by public records: Zhang on Zenodo on 9 December, Barizien, Brunner, Donnadieu and Sekatski on arXiv on 15 December, and the full paper on 16 December. It notes that Zhang, Wang and Chen's measurements are projective whereas those of Barizien et al. are binary-output POVMs, and the residual credits both proofs. Dates are those of public records; no claim is made about when either group completed its work.

## Issue #153, C14: three claimed proofs of Conjecture 9 (Omer Karahuseyinoglu, with kimihiro64)

The source, arXiv:2501.08066v3, was read in full and compared with v1 and v2. Proposition 12 and Corollary 14 of v3 settle $\mathbb C^3$ for all finite $0<p\le p'$ (Proposition 11 and Corollary 13 in v1 and v2), and Proposition 15 settles $p'=\infty$ in every dimension. The entry, created on 16 November, wrongly listed these as open; the issue is right on this point. Our own priority audit of 24 November had found the trureturing pull request and the Zenodo preprint, but the entry had not been updated.

Order of the claimed proofs:

1. trureturing pull request #30875, merged 15 November 2026 at 15:08 UTC, with its preregistration issue #30813 closed as completed. Lean theorem for finite exponents, with the cost in the algebraic tensor product without the transpose and the link to the source's operators argued in prose.
2. The anonymous Zenodo preprint 10.5281/zenodo.24261889 (version 0.1.0-candidate, 15 November, 21:47 UTC), read in full. Same scalar route, plus results on the sign of the centred cost, a sharp relaxed triangle inequality for $p<2$ and exact approximation distances.
3. Karahuseyinoglu's note (issue #153, 17 December), read in full. Interval cuts for $p<1$, clipped ramps for $1<p<p'$, and a separating hyperplane against the closed cone of powered line semimetrics. The author's own priority comment named the Zenodo preprint but not trureturing.

Ma and Zhang's Zenodo note of 3 December (10.5281/zenodo.24768016), read in full, writes up the sine-integral proof and adds generator counts; it is cited as progress.

What was checked for #153: every step by hand; the scripts rerun (one sympy simplification prints `nan` at its last step, while the numerical checks pass); an independent replay of the exact six-term decomposition for $\mathrm{diag}(0,1,2,3)$, both integral identities by quadrature, cone membership by linear programming up to six eigenvalues with a negative control, and the operator identity on $\mathbb C^4$ in a random basis. Infinite dimension is no gap: the statement allows only finitely many observables with finite spectrum, and the proof uses only their spectral projections.

Lean (kimihiro64, merged into the author's repository, commit 5a2c21b, read statically): `costClass_nested` and `costClass_le_infinity` state the inclusion for real $0<p\le q$ and into the limit class of equation (28), on every complex Hilbert space, with the cost $|A\otimes I-I\otimes A^T|^p$ on the completed tensor product with the dual space. No sorry, admit, added axiom, native_decide, opaque or implemented_by. The term count and the strictness corollary, which the entry does not ask for, are not formalized. The full claimed solution is formalized, so C14 carries the Lean verified badge and is now closed to further proofs of the same statement.

## Issue #154, N22: the flagged regular simplex (blgymtr), declined

The proof that the singly flagged regular simplex has projective-simulation threshold $v^\ast=((d+1)s^2-1)/d$ was read in full and checked case by case; `lower.py` and `chain.py` pass, and our own seesaw, perturbation and column-generation checks agree in total dimension up to five. The values ($0.846$, $0.878$, $0.898$ in total dimension 3, 4, 5) lie above the Hesse and flagged-Hesse values and tend to 1, so they bound nothing that N22 tracks; total dimension 3 was already in issue #67. Every N22 bullet so far bounds $v_d$, so the result is not recorded, as for issue #149 on M6.

## Issue #155, A43: a moving cut (Kuprel)

A comb-shaped $A$ in a corner square of a $2m^2\times2m^2$ grid has $|\partial A|=2m^2$, equal to both faces of the $B$–$C$ interface, yet is enclosed by $4m-1$ measured qubits; moving the cut between layers gives $S_\infty(\rho_A)\le(d-1)(4m-1)$ on every outcome. This refutes the large-interface reading of clause (ii) that the entry adopted on 17 December, and the variant with $\min(|\partial A|,|\partial C|)$ that its residual suggested. Both were our additions, not the authors'. A confidence obstruction by Saturnboots (17 December, read in full) refutes them as well.

The entry no longer adds a condition of its own: it reads (ii) for strip tripartitions, the geometry of the authors' numerics and algorithm, which none of the constructions reaches, and records the three failure modes of the literal clause. A43 stays open. What was checked: the proof by hand, `check_examples.py`, an independent replay of the geometry for $m=3,\dots,7$ with a max-flow computation showing that $4m-1$ is the smallest separator, and a 21-qubit statevector test of the rank bound. Lean read statically. Kuprel's manuscript cites a Zenodo record of Zixuan He (10.5281/zenodo.24670318) that Zenodo deleted on 18 December (HTTP 410); it is not cited here.

## Issue #156, A52: the full Lean formalization (Kuprel)

The revision closes the three gaps named in our reply to issue #144. The circuit is executed gate by gate from the transmitted command streams; the compensations come from a fixed finite gate library whose only phases are $\pm1,\pm\sqrt2$ rad, with Pell-number angles; and bit work plus gate count have one polynomial bound on every history. `A52.catalogue` states the entry's claim word for word. The ten-page revision was read in full, and the Pell-number phases, the rotation circuit and the clipped integer update were replayed exactly; `check_probe.py` passes. `check_implementation.py` needs the Lean build and was not run. Classical work is counted in the author's explicit unary cost model and known gates are ideal; the badge note says so. With the badge, A52 is closed to further proofs of the same statement.

## Issue #157, A57: a parametrization of the rank-two graphs (Kuprel)

The construction paper was read in full and its proofs followed. Rank-two graphs are exactly the 0/1 zero-diagonal matrices diagonal in a split orthonormal frame with collinear squared rows, grouped into families of commuting graphs with a common $\widehat M$. `layers.py`, `census.py` and `crosscheck.py` reproduce their records; an independent enumeration of all $2^{28}$ labelled graphs on eight vertices gives the same three rank-two classes, and the 16-vertex family was confirmed with our own computation of $\widehat M$. Orders 9 to 11 of the census were not reproduced. The result is a bijective parametrization, not a structural classification: it does not say which frames occur, and searching its integer tables costs more than testing every graph with the criterion of issue #146. A57 stays Improved; the structural consequences of #146 are now marked as formalized.

## Versions of cited sources

- arXiv:2612.26335 has a v2 (17 December) that changes only the note added; N12 now cites v2.
- arXiv:2501.08066 is at v3 (27 April 2026); propositions are renumbered from v2 (see C14 above).
- The Zenodo records 24670318 and 24666545 of Zixuan He were deleted by Zenodo on 18 December; neither is cited in the catalogue.

## Watched repositories and priority

Each new source was searched by arXiv identifier and keywords in trureturing, google-deepmind/formal-conjectures, KitaKen1, sparklesviii23/solved-conjectures, n1stal/conjecture-lab, Toolbloxindex/solved-problems, 1337isnot1337/solved-conjectures, google-deepmind/formal-papers-2026 (through raw URLs; HEAD 704d409, no folder for 2612.19258, 2612.24527 or 2612.26335), openai/math and anthropics/formal-math. The Palomar Registry and Hexagon could not be reached from this session (HTTP 403 from the network proxy), and neither could the listings of the laboratories' newest repositories; these checks remain to be done.

Antecedents found: trureturing #30875 and the Zenodo preprint for C14 (both already in our private audit of 24 November); Saturnboots for A43; and Jinfu Gu's GitHub preprints of 13 December on A52 and A43 (below). Added to the watched repositories in `CLAUDE.md`: Saturnboots/quantum-research-notes and gjf-web/Jinfu-Gu-Research.

## Credits

The integrating commit credits the accepted issue authors with Co-authored-by trailers, the README Contributors list and `app/data/contributions.js`:

- Sohaib Ali (SohaibAli9) is new, with one item: A59.
- Omer Karahuseyinoglu (blgymtr) is new, with one item: C14, which names kimihiro64 as the author of the Lean formalization. The name is the one given in the manuscript.
- Brett Kuprel gains three items: A43, A52 and A57.
- xishan2024 was already credited; issue #152 corrects a chronology and adds no result, so it has no new item.
- Issue #154 is declined and not credited.

## Open points for the maintainer

- Jinfu Gu. His GitHub preprint on A52 (gjf-web/Jinfu-Gu-Research, 13 December) is the paper of his withdrawn issue #63. It claims both questions with a stronger bound and a matching lower bound, and an audit here found no substantive gap. His A43 preprint of the same day predates issue #143. On 3 December he withdrew all his submissions and asked for their removal (issue #72). The maintainer decided on 18 December not to cite either preprint, in line with that request and with the reply that his results would be republished on his request, with a journal reference.
- C14: the earlier formalization in trureturing is weaker (algebraic tensor product, no transpose); the badge rests on kimihiro64's.
- A52: the badge accepts the author's explicit cost model as the formal meaning of polynomial computation time.
- Palomar Registry and Hexagon checks for A59, N12, C14, A43, A52 and A57 remain to be done from a session that can reach them.
- Issues #151 to #157 will be closed, or answered, with thank-you comments once approved.
