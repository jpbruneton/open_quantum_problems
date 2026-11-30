# External contribution audit, 30 November 2026: issues #50, #51 and revised #45

This audit covered all three issues then open, with no open pull request. `origin/main` was fetched and remained at `313c4e3`. The submissions were frozen at the revisions below. Their manuscripts were read in full, including the appendices relevant to the submitted claims, and their executable checks were replayed. The conclusions are an AI-assisted technical review, not an independent human expert assessment. The audit initially made no GitHub comment, closure or catalogue integration. The maintainer subsequently accepted the two-copy contribution from #45; that decision and its integration are recorded in the [30 November literature report](2026-11-30-literature-update.md#integration-following-the-external-issue-audit-a42-issue-45). Recommendations for #50 and #51 remain pending.

| Submission | Frozen revision of `gjf-web/open-problems-and-solutions` | Recommendation |
| --- | --- | --- |
| [#50](https://github.com/jpbruneton/open_quantum_problems/issues/50), eight-copy CCZ concentration | `233b8a6a1e176d069c954ff8dcfbf14edcb4b006` | Suitable for a new sharp entry, Claimed solved, with Zhang credited for the earlier lower bound; no full-solution Lean badge. |
| [#51](https://github.com/jpbruneton/open_quantum_problems/issues/51), Choi-spectrum inference | `540f1203160dff202b27e5e8a85a191da78d1c47` | Suitable for a precisely scoped single-site-error inverse question. Distinguish the rank-four obstruction from identifiable regimes and unresolved larger-rank qubit cases; no full-solution Lean badge. |
| [#45](https://github.com/jpbruneton/open_quantum_problems/issues/45), A42 revision | `8d462ef2410515fd1a316ecb7a9ff5f5ec66f113` | Accepted by the maintainer as additional two-copy progress on A42. Kang's earlier claim and A42's status are preserved. No badge for the full A42 problem. |

## #50: the new contribution is the upper bound

The [frozen package](https://github.com/gjf-web/open-problems-and-solutions/tree/233b8a6a1e176d069c954ff8dcfbf14edcb4b006/research/domains/quantum-computing/papers/QC-P18-eight-copy-ccz) claims that the optimal success probability for universal exact concentration of eight identical unknown pure qubits into one CCZ state is

`p*(ψ) = m₃(ψ) = (1 − x⁶ − y⁶ − z⁶)/2`.

The protocol class allows stabilizer ancillas, Clifford operations, adaptive Pauli measurements and discarding, with all choices independent of the unknown input and without a magic catalyst. Rizzo and Leone's [arXiv:2608.13376v2](https://arxiv.org/abs/2608.13376v2), read in full with its appendices and checked for withdrawal and later versions, leaves eight-copy optimality open. Its bounds are `(2/3)m₃ ≤ p* ≤ (7/6)m₃`.

Yuxuan Zhang's earlier [28 September manuscript](https://yuxuanzhang1995.github.io/assets/pdf/agentic/eight-copy-ccz-concentration.pdf), read in full, already gives the nine-branch protocol attaining `m₃`. Its argument that no continuation of its rejected branches improves this value concerns refinements of that particular tree; it does not prove an upper bound over all trees. Gu's proposed upper bound is therefore the new claim. Any catalogue entry must credit Zhang for the lower bound and the earlier refutation of the `(2/3)m₃` candidate.

The manuscript's reduction from arbitrary stabilizer protocols to logical measurement trees was followed: refining discarded systems, removing anticommuting measurements as input-independent coins, restricting successful branches to the three-dimensional stabilizer-orthogonal part of the symmetric subspace, and reducing to five informative cuts. The enumeration uses negative even-axis witnesses and quotienting by input permutations. The target Pauli-spectrum test is used as a necessary condition, hence enlarges the feasible set in the direction needed for an upper bound. Parent and opposite-sibling compatibility is retained in the dynamic-programming graph. The argument around the five exceptional H patches uses the exact score gap `96 − (90 + 4√2)`, tied-tree positive-semidefinite inequalities and a Lipschitz estimate. No gap was identified in these arguments; the physical-protocol reduction remains part of the written proof.

The complete `sh computation/reproduce.sh <empty-directory>` replay passed with assertions enabled and the undefined-behaviour sanitizer. It reproduced the supplied transcript byte for byte:

- 379,759,260 terminal tests, 1,164,179 accepted tests, 65 distinct effects and 466,880 physical representatives from 238 seeds;
- 3,120 rank-five permutation orbits, 2,685,256 graph edges, and rank-class counts `1, 328, 61458, 249840, 75366, 3120`;
- continuous coverage of all directions: 133 patches, 95 Bernstein terminal patches, five H patches and 2,120 distinct exact support queries;
- the nine accepted lower-bound branches, each decoding exactly to CCZ, with total sector capture `6/7`;
- the separate decoder check (79,316 pairs, 1,787,116 matrix columns), orbit census (51,056,355 labelled groups), and the package's second, Python implementation of the continuous cover.

Regenerated SHA-256 values match the package: groups `8b05d9429ac05e9079bd64c98211fdf2c723e91c7e0871553f49a0ab54b14561`; graph `e699cc2957e18f80895146b6358714bb6e2e0cda914bd10dd97c067d7591d7df`. A compiler warning in the decoder harness concerns a renamed included `main` without a return statement; the checks completed without a sanitizer failure.

All 17 printed Lean declarations were rebuilt with the pinned Lean 4.19.0 toolchain. Their transitive axiom reports contain only `propext`, `Classical.choice` and `Quot.sound`, or subsets of these. They prove component identities and inequalities. The physical-protocol reduction, completeness of the measurement graph and application of the executable certificate are outside the formalization. Successful compilation does not make the whole optimality theorem Lean verified.

## #51: a physical rank-four obstruction, with exact inference elsewhere

The [frozen package](https://github.com/gjf-web/open-problems-and-solutions/tree/540f1203160dff202b27e5e8a85a191da78d1c47/research/domains/quantum-information/papers/QI-P04-hidden-spectrum) addresses the inverse problem suggested by Yu and Kos's [arXiv:2610.31580v1](https://arxiv.org/abs/2610.31580v1). That source, checked for later versions and withdrawal, was read in full, including its supplements. The audit also read the submitted main manuscript, high-rank and secondary supplements, and `channel-inference.md` in full.

The observed law is the **Born-weighted normalized Gaussian matrix law**, not the unweighted law or the raw Gaussian intensity. Its spectrum is the hidden normalized Choi spectrum. The physical interpretation is conditional on the forward model and its limiting assumptions: the source establishes the relevant global-Haar limits, uses replica-continuation assumptions in some local-circuit derivations, and supplies numerical evidence for generic qubit dynamics. An inverse theorem for the exact population law does not strengthen those physical convergence claims or provide a finite-sample guarantee.

For two visible dimensions, the spectra proportional to `(1,q,q²,q⁴)` and `(1,q,q³,q⁴)`, where `q>1` solves `q⁶=q²+q+1`, have the same entire Born-weighted matrix law and different purity. Both are realized as Choi spectra of qubit Pauli channels. Thus a single qubit error can have non-identifiable Choi spectrum and non-identifiable process purity even with the exact law available. The promise of a **single-site error** matters: a qubit channel has Choi rank at most four, whereas a joint error on several separated sites can have a larger hidden rank.

For at least three visible dimensions, the normalized observations determine the spectrum. The submitted finite-grid refinement was checked analytically. Three-coordinate moments remove the Born trace factor when their exponents sum to one. Adjacent moment ratios recover `R+1` fractional moments on the `1/R` grid when a rank bound `R` is known. Dividing out the gamma factor gives a confluent exponential polynomial of order equal to the hidden rank. Its prescribed negative-integer zeros, together with the recovered grid values, give enough zeros to apply the real exponential-polynomial zero bound, including repeated eigenvalues. This is an exact-population identifiability argument with a known rank bound, not a statistical conditioning estimate.

The exact scripts `verify_m10.py`, `global-classification/classify.py --check` and `verify_channel_readouts.py` all passed under Python 3.12.3, SymPy 1.14.0 and mpmath 1.3.0. The classification replay found 25 arrangements, 125 matched modes, two rays and one collision at rank four; at rank five, 477 arrangements, 22,147 matched modes, 58 rays and two collisions. All nine Laurent-coefficient differences for the rank-four pair vanish exactly. The physical Pauli-channel realization and distinct purities were checked; the purity difference is approximately `0.00088362501689103`. Repeated-eigenvalue finite-grid reconstruction agrees to about `7.1 × 10⁻⁶⁶`.

An additional calculation, derived separately from the hypoexponential density of a Gaussian row norm, checked the rank-four collision in the exact number field. For unnormalized eigenvalues `xᵢ`, put `T=Σxᵢ` and `wᵢ=xᵢ³/∏ⱼ≠ᵢ(xᵢ−xⱼ)`. The Born-weighted diagonal density is

`g(z) = Σᵢⱼ wᵢ wⱼ xᵢ² xⱼ² / [T (z xⱼ + (1−z)xᵢ)³]`.

The two candidates agree exactly at seven rational values of `z`. Negative controls distinguish their unweighted laws and destroy the collision when `q` is replaced by `5/4`. These seven comparisons are a separate cross-check; equality of the whole law rests on the supplied coefficient certificate and written proof, rather than on point sampling.

The Lean package includes a collision for actual normalized matrix probability laws and inverse results for independent rows. The finite-grid theorem, the entire exhaustive classification pipeline and the physical completely positive trace-preserving embedding are not all covered by one formal theorem. Companion higher-rank and stability statements should not be advertised as a complete answer to all joint-error inference questions: the general qubit-visible problem at rank six and above remains open. A new entry can use Claimed solved for the precisely stated single-site-error question, describing the negative qubit answer and the positive higher-dimensional answer. A broader joint-error programme would retain an unresolved residual.

## #45: the revised two-copy submission supersedes the old reason for deferral

The new comment on #45 authorizes submission of a [frozen author-review candidate](https://github.com/gjf-web/open-problems-and-solutions/tree/8d462ef2410515fd1a316ecb7a9ff5f5ec66f113/research/domains/quantum-information/papers/QI-P14-brickwork-designs), v1.0.0-rc.1. The comment supports the two-copy Lean result; the manuscript still says that the broader candidate awaits the author's scientific decision. The earlier report's deferral of an unsigned draft describes the earlier state, and should not be used to dismiss this new two-copy submission.

The main manuscript and its `second.tex`, `spatial.tex` and `crossover.tex` appendices were read in full. The concrete formal theorem `A42.Brickwork.physicalSecondDesign` concerns the actual open-chain circuit with independent Haar `U(4)` gates on every scheduled bond, either starting matching, and arbitrary finite ancillas through completely positive order. The chain length is represented in Lean as a natural number plus two. For a physical chain of `n≥2` qubits, its sufficient layer count is

`D ≥ 1 + ceil(log(2(n+1)(1+ε)/ε) / log(9/8))`.

The written reduction to checkerboard Ising heat-bath dynamics, the conditioned-ancestry estimate and the distinction between depth-one and covered schedules were checked. The exact replay passed: two-copy sector kernels for `n=2,…,5` at depths one through six, both starts; all computational matrix units for `n=2,3` at depths two and three; depth-one negative controls; and local higher-order spatial certificates. Its recorded transcript and generated asset match byte for byte. These finite checks do not themselves prove an asymptotic theorem.

The manuscript's sharper two-copy asymptotics, diffusion crossover and general-order `O(k² log(k+1) + log(n/ε))` bound depend on analytic arguments beyond the full formal theorem. The spatial comparison and defect-counting argument were followed without identifying a gap, but were not independently reconstructed in every detail. The two-copy theorem uses no assumed Baer–Haah gap. General-order results must keep their own analytic inputs and review status.

This warrants additional progress on A42, with the formal two-copy scope explicit. The maintainer subsequently authorized its integration and closure of #45. Kang's earlier fixed-order claimed solution from issue #36 remains credited first; A42 keeps its Claimed solved status and receives no badge for the full general-order target.

## Reproducibility, priority and publication scope

All three formal packages use Lean 4.19.0 and mathlib revision `c44e0c8ee63ca166450922a373c7409c5d26b00b`. All three `lake build` commands and explicit `Main.lean` axiom-report replays completed successfully, with exit status zero, from their respective `formalization/` directories. The command for the latter is `lake env lean -DwarningAsError=true Main.lean`. Every printed dependency report contains only standard Lean foundations (`propext`, `Classical.choice`, `Quot.sound`, or subsets); there is no `sorryAx`. In particular this includes the physical two-copy theorem for #45 and the actual matrix-law collision for #51. Package manifests for #45 and #51 match their submitted checksums.

The source identifiers, “CCZ”, “hidden spectra” and the relevant brickwork terms were searched in the issues and pull requests of the-omega-institute/trureturing and google-deepmind/formal-conjectures, with relevant repository searches under KitaKen1. No earlier solution of these specific submitted targets was located. Unrelated magic-capacity, dual-unitary and other hits do not establish priority here. Zhang's earlier CCZ construction is a substantive antecedent and is explicitly retained above. Searches are dated checks, not proofs that no antecedent exists.

The submissions disclose AI assistance. The audit does not turn their AI reviews into human expert assessments, or infer personal scientific approval of the broader manuscripts from permission to submit their narrower results. The subsequent integration of #45 records the contributor's own disclosure and the checked scope on the Contributors page, with the required co-author credit. The other submissions remain awaiting a maintainer decision.

At the maintainer's explicit request, the previously prepared C18, A30 and optional-contributor-details changes and this report were committed and pushed as `6bcfa69`. GitHub catalogue checks passed and Vercel reported the deployment complete. The live C18, A30, C10, C17 and home pages were checked for the expected content, and the published sitemap matched the dry run: 342 URLs, of which 118 changed since 27 November. IndexNow then accepted those 118 URLs, C18 included, with HTTP 200. This explicitly requested submission overrides the normal weekly cadence. The dated delivery record is in `scripts/indexnow.sent.json`.

Repository validation: `npm test` and `npm run build` passed; a direct run of `node scripts/catalogue.test.cjs` also reports all 17 tests passing. `git diff --check` passed. The catalogue remains at 237 active entries: 92 open, 99 improved and 46 claimed solved.
