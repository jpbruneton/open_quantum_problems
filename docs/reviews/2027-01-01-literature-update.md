# Literature update, 1 January 2027 — semiclassical gravity, censorship and the OpenAI Math Release

Note added later on 1 January: G11 and G12 were moved the same day to the proposals [PG3](https://openquantumproblems.com/np/PG3) and [PG4](https://openquantumproblems.com/np/PG4), because their formulations are this catalogue's own and the catalogue holds questions posed in the literature (maintainer's decision). G13 and G14 keep their identifiers, and the catalogue has 274 active entries. Read "G11" and "G12" below as PG3 and PG4.

Four new semiclassical questions bring the catalogue to 276 active entries. G11 asks whether trapped surfaces force null incompleteness without assumptions on future regularity. G13 examines the entropy inequality used in an alternative singularity theorem. G12 asks whether light can escape a near-extremal black hole when the throat has finite length. G14 asks what happens at the threshold of trapping in quantum scalar collapse. G3, G9, G10 and H2 retain their previous statuses. Classical black-hole results enter as context for existing questions.

This report covers the OpenAI Math Release commit of 31 December 2026 (merge a2bbc6fd79ca59f967fa6599169d1e688ca75185, 22:34 UTC). It was pushed after the 31 December survey, which had recorded no commit since 30 December. The commit adds four families: 388 (robust blowup for the 3D Navier–Stokes equations), 389 (the arithmetic tensor curve: the grand Riemann hypothesis and Langlands functoriality for GL_n), 390 (vacuum gravitational collapse I–VI: failure of weak and strong cosmic censorship) and 391 (Newtonian explosions, computation and the semiclassical limit).

- G3 (quantum strong cosmic censorship for Kerr–de Sitter and Kerr) gains a classical context line. OpenAI claims that weak and strong cosmic censorship both fail on a nonempty open set of smooth, asymptotically flat vacuum data in 3+1 dimensions, through naked singularities without a black hole. The Kerr Cauchy horizons and the quantum question of the entry are untouched. Status unchanged (Improved).
- H2 (nonlinear instability of anti-de Sitter space) gains an adjacent progress line. It rests on a Lean statement with no accompanying manuscript: arbitrarily close to empty AdS₄ with a reflecting boundary, an open set of vacuum data has maximal developments that admit a smooth extension, and an observer crosses into that extension in finite proper time. No trapped surface or black hole is claimed, so part (a) stays open. Status unchanged (Open).

A second part, after the maintainer's request for a survey of singularity theorems, records two older OpenAI families that the catalogue had never recorded, and one Zenodo deposit:
- G10 (quantum Penrose inequality). OpenAI's family 260 (27 September–5 October 2026) claims the sharp classical spacetime Penrose inequality, in its enclosing-area form, in every spatial dimension n ≥ 3 under the dominant energy condition. The entry said the general classical case was open; it now records the claim, stating that it concerns the classical problem and leaves the quantum inequality untouched. Yao's Zenodo record 25562452 (v4, 23 December) is added as a scope counterexample: it turns on whether mixtures of asymptotic vacuum sectors are admitted. Status unchanged (Open).
- G3 gains a second classical context line, for part (b). OpenAI's family 264 (23 September 2026) claims generic future inextendibility with square-integrable connection near each rotating subextremal Kerr spacetime.
- G3 part (a) gains a progress line. Canli's GitHub preprint (v1.0.1, 30 December, commit 5b41a6e) treats the Kerr–de Sitter mode sum rigorously for the minimally coupled scalar, with a state-independent V⁻² divergence that is conditional on Hintz 2608.25868v2.
- G3 also gains a classical linear context line: Physics Commons PC-90742, with the two independent scalar proofs #6290 (Abylkairov) and #6310 (Bai) and the partial gravitational result #12675 (Ma), all claim β < 1/2 for every rotating subextremal Kerr–de Sitter black hole.
- G3 status unchanged (Improved).

This is an AI-assisted technical review, not an independent human expert assessment. No Lean build was rerun.

## Decision

| Source | Entry | Decision | Reason |
| --- | --- | --- | --- |
| OpenAI, "Vacuum gravitational collapse I", Theorem A (commit a2bbc6f); Lean `cosmicCensorship` | G3 | Context line, provenance, reference; status unchanged | Classical failure of censorship away from Kerr; the entry's quantum question is not addressed |
| OpenAI Lean statement `ADS.Coordinates.nonResidual` (AntiDeSitterCosmicCensorship.lean, commit a2bbc6f) | H2 | Progress line and evidence; status unchanged | Strong censorship fails near AdS and small perturbations have incomplete developments; no black-hole formation is claimed |
| Family 391, "Newtonian explosions and superlinear escape in the semiclassical limit" | F6 | Not integrated (maintainer's decision) | Qualitative convergence at a fixed time, or on diverging time scales without error bounds; F6 asks for quantitative windows |
| Families 388 and 389 | none | Out of scope | Classical fluid dynamics; number theory, on which no entry depends |
| OpenAI family 260, "The spacetime Penrose inequality and enclosing area", Theorems 1.3 and 1.5 (commit a2bbc6f) | G10 | Progress line (classical, claimed), provenance, reference; residual updated; status unchanged | The entry stated that the general classical case was open; the quantum inequality is not addressed |
| Yao, Zenodo 25562452 v4 | G10 | Context evidence, progress line, provenance, reference; residual names the state-class question | Counterexample only if mixtures of vacuum sectors are admitted; each sector saturates the bound |
| Canli, `quantavane-kerr-de-sitter-inner-horizon` v1.0.1 (commit 5b41a6e) | G3 | Progress line, evidence, provenance, reference; status unchanged | Unconditional results on the mode sum; state independence and non-vanishing off a null set conditional on an unpublished preprint; several analytic steps are sketches |
| Physics Commons #6290, #6310 (review #6344), #12675 (PC-90742) | G3 | Context line, three evidence items, provenance, reference | Classical linear censorship for Kerr–de Sitter; both scalar proofs read in full with no gap found; spin-2 step of #12675 not rechecked |
| OpenAI family 264, "Generic Future Inextendibility with Square-Integrable Connection Near a Fixed Kerr Spacetime", Theorem 1.2 (commit a2bbc6f) | G3 | Context line for (b), provenance, reference; status unchanged | Classical, local Baire-category censorship near Kerr; no quantum stress tensor |
| Hintz and Klein, Proposition IV.1 | G3 | Corrected the gap requirement | A positive gap suffices for the comparison of states |
| Cao, Physics Commons #16334 | G9 | Conditional progress, still Open | The exact stress form factors at fixed coupling remain unknown |
| Fewster and Kontou, Freivogel et al., Canli v3.3.3 | G11 | New sharp question, Improved | A quantitative bound on loss of regularity and a conditional incompleteness result |
| Khodabakhshi v1, Freivogel et al. Appendix A | G12 | New programme, Open | The finite-throat problem lies beyond the leading mean-field equations |
| Engelhardt and Nagar, Conjecture 2 | G13 | New programme, Open | Strong subadditivity of the full generalized entropy is assumed in the singularity theorem |
| Tomašević and Wu, Section V(d) | G14 | New programme, Open | The nonlinear critical solution and its lifetime law remain to be established |

## Semiclassical questions and energy bounds

**G11.** We read the following three papers in full, including appendices.

- [Fewster and Kontou](https://doi.org/10.1088/1361-6382/ac566b), Theorem 5.1 and Section 7. The timelike theorem assumes a sampling scale, a bound on the Wick square and initial conditions on the energy and contraction. Its conclusion does not cover null normals to a trapped surface.
- [Freivogel, Kontou and Krommydas](https://doi.org/10.21468/SciPostPhys.13.1.001), Lemmas 4.1–4.2, Section 5 and Appendix A. The four-dimensional application assumes the smeared null energy condition. The two-dimensional conformal bound in Eq. (103) has a different scope.
- [Canli, Quantavane v3.3.3](https://github.com/arhancanli/quantavane-semiclassical-singularities/blob/bf15a196ed8b8aa60bece12bc5a01ac302a772c0/paper/main.pdf), 26 December, 42 pages. Theorem 7 averages a null contraction over timelike curves. Theorem 1(b) controls the infimum of a local regularity scale. Part (a) assumes a lower bound along long normals to obtain incompleteness. The curvature version and the spherical refinement also impose extra hypotheses. We did not independently verify every uniform estimate or rerun this paper's programs. Canli discloses AI assistance throughout.

The fixed scalar model, renormalization and smallness test on the product of expansions are OQM's formulation. Equalizing the expansions by reciprocal rescaling avoids using an arbitrary boost to set a trapping threshold. The open question concerns geodesic completeness, which a small regularity scale alone cannot decide.

**G12.** [Khodabakhshi](https://arxiv.org/abs/2612.20685v1), Sections 3–6 and Appendix B.5, identifies finite-throat corrections as open. In the threshold for the prescribed interior, E is initial energy above extremality and W is the zero-temperature entropy slope at fixed charge. The transparent radiating model is critical. Its exclusion applies at the preparation time and the reference radius is that of the semiclassical extremal solution. The stationary correction in Eq. (B.22) cannot decide the dynamical threshold. OQM proposes the spherical Einstein–Maxwell reduction with a two-dimensional matter sector to specify this next question.

**G13.** [Engelhardt and Nagar v1](https://arxiv.org/abs/2605.05326v1), 6 May 2026, was read in full, including the appendix. We rechecked Conjectures 1–2 and the proof of Lemma 2. In that proof the same auxiliary region is added to both sides of an entropy comparison. Strong subadditivity transfers the sign of a local entropy change to the larger region. The generalized second law in Conjecture 1 compares cuts of a causal horizon under additional causal hypotheses. G8 and G13 therefore require different comparisons. OQM suggests concentrating first on saturation of the leading matter inequality, where the sign of the first nonzero correction matters.

**G14.** We read the full [Tomašević and Wu article, v3](https://arxiv.org/abs/2509.03587v3), revised 14 May 2026 and published in [Physical Review D](https://doi.org/10.1103/7rkc-hmxd). Sections III–IV describe a one-loop spherical reduction and first trapping in continuously self-similar models. The authors distinguish the Roberts background from the discretely self-similar scalar solution. Section V(d) asks whether a metastable configuration governs the nonlinear transition. We separated the mass at first trapping from a second observable, the lifetime near the proposed intermediate solution. We did not reproduce the horizon-tracing numerics. Neither this article nor the G13 manuscript contains an explicit statement about AI use in the text inspected.

**G9.** [Physics Commons #15716](https://github.com/OpenRSI-Foundation/physics-commons/issues/15716) restates G9. [Cao's partial result](https://github.com/OpenRSI-Foundation/physics-commons/issues/16334) was accepted there as AI-checked on 31 December. We read the [complete argument](https://github.com/gitchw/physics-commons-contributions/blob/8f561a763a12e9f150c4da47c2439af078015835/pc91569/proof.md) and reproduced the recorded output of `check.py`. In the single-shell case Theorems 1 and 3 give necessary conditions and, under stronger hypotheses, sufficiency for that compression. At tree plus one loop the second condition fails by λ/480. This calculation gives no control of the exact high-momentum limit or of the other sectors. The author reports using OpenAI Codex for research, derivation, writing, programming and checks.

**G3.** We reread [Hintz and Klein v2](https://arxiv.org/abs/2310.19655v2) in full. Proposition IV.1 gives a strictly subleading difference between states for a positive spectral gap. The upper bound β < 1/2 in PC-90742 is compatible with that condition and does not establish positivity. The older requirement β > 1/2 is specific to the earlier charged case. Theorems 1.1, 1.2 and 1.4 of [Hintz v2](https://arxiv.org/abs/2608.25868v2), already cited in G3, give stability and a positive decay rate in the stated mass range. Neither comparison proves that the coefficient is nonzero.

## OpenAI release and earlier manuscripts

OpenAI is a major AI laboratory in the sense of the catalogue's rules. The statements, hypotheses and stated limitations were read, the commit is pinned, and the laboratory's own account of AI use is recorded in provenance: the repository README states that the manuscripts and proof artifacts were produced by an unnamed internal OpenAI model.

**Family 390.** For Paper I (732 pages) we read the abstract, Section 1 (Theorems A and B, the scope of the construction, and the related-work discussion of Christodoulou, Rodnianski and Shlapentokh-Rothman, Dafermos and Luk, Gurriaran, and Luk and Sbierski) and the Lean scope page `lean/docs/390.md`. The comparator statement `CosmicCensorship.lean` was read at the theorem. Its definitions cover finite arrival of transverse light rays, causal geodesics with unbounded Kretschmann scalar, and smooth extension through a nonempty Cauchy horizon. Its permitted axioms are propext, Quot.sound and Classical.choice.

The stated limitations are these:
- genericity is read as density in the rest-frame weighted Sobolev topology;
- Christodoulou's variable-domain criterion for completeness of null infinity is not settled;
- the open set may depend on the regularity order r.

Papers II to VI were identified from their abstracts as the supporting radiation, focusing and stability theory, and as the basin and black-hole-threshold companions. None of them is cited.

**The AdS statement.** `ADS.Coordinates.nonResidual` (comparator AntiDeSitterCosmicCensorship.lean, lines 799–808) was read with its definitions:
- vacuum with Λ = −3;
- a wall with Dirichlet conformal data on R × S²;
- the topology of uniform convergence of all compactified spatial jets;
- `HasCrossing`, in which an observer launched from the initial slice leaves the maximal development in finite proper time inside a smooth strongly causal extension.

A text search of the six PDFs found anti-de Sitter space only in bibliographies, so the result exists only in the Lean library (SmoothBranching/ADS). A static scan of that library for `sorry` was not completed; the comparator configuration allows only the three standard axioms. The catalogue text says explicitly that no manuscript accompanies the statement.

**Family 391, Paper V** (92 pages). We read the abstract and Section 1:
- Theorem 1.1: propagation through escape at a fixed time;
- Theorem 1.2: escape on every time scale;
- the non-commuting limits ℏ → 0 and window → ∞ for at least six bodies;
- the halting-problem obstruction of Theorem 13.1.

The maintainer chose not to record this paper in F6.

**Family 260** (13 manuscripts dated 27 September to 5 October 2026; `history.md` records no withdrawal). In the main manuscript, "The spacetime Penrose inequality and enclosing area" (100 pages), we read Section 1 in full:
- Definitions 1.1 (one-ended initial-data exterior, dominant energy condition, weakly future trapped boundary θ₊ ≤ 0 with no condition on the other expansion, ADM energy-momentum) and 1.2 (full enclosing cuts, A_min as the infimum of their areas);
- Theorem 1.3: m = (E² − |P|²)^{1/2} ≥ ½ (A_min/ω_{n−1})^{(n−2)/(n−1)} for n ≥ 3, with decay g − δ = O₆(r^{−q}), K = O₅(r^{−1−q}), (n−2)/2 < q < n−2, assuming E > |P| and A_min > 0, with the sharp constant;
- Corollary 1.4 (E > |P| is automatic) and Theorem 1.5 (weaker decay for n = 3, 4);
- the related-work discussion (Huisken–Ilmanen, Bray, Bray–Lee, Bi–Zhu, Bray–Khuri, Han–Khuri, Jaracz, Allen–Bryden–Kazaras–Khuri, Dong, Ellithy) and the proof outline.

Stated scope: no outermostness, outer area minimization, spin or vacuum hypothesis. For n ≥ 8 the Riemannian endpoint is the companion conformal-flow theorem for singular minimizing frontiers (same family). Equality needs further horizon hypotheses (companion manuscript). The Lean scope page `lean/docs/260.md` says the formalization covers only the Cha–Khuri–Sakovich end replacement and Schwarzschild equality examples; the general inequality is unformalized. The charged, Kerr–Newman and anti-de Sitter companions were identified from their abstracts and are not cited.

**Family 264** (three manuscripts dated 23 September 2026; no Lean). In "Generic Future Inextendibility with Square-Integrable Connection Near a Fixed Kerr Spacetime" (59 pages) we read the abstract and Sections 1.1–1.3:
- Definition 1.1 (a future C⁰ ∩ W^{1,2}_loc extension: continuous nondegenerate metric with locally square-integrable weak connection, no field equation outside the image);
- Theorem 1.2: for fixed M > 0 and 0 < |a| < M, the data in a tenth-order weighted neighbourhood of the two-ended Kerr bridge whose development admits such an extension form a meagre set.

Stated limitations: no nonrotating or extremal case, no uniformity as |a| → 0 or M, genericity only in these neighbourhoods, and inextendibility not claimed to be open. The C¹ and C² companions were identified from their abstracts and are not cited.

**Yao, Zenodo 25562452.** Version v4 of 23 December 2026 is the latest of four; the record is published and not marked retracted. We read in full the manuscript, its appendix and the supplementary proof (LaTeX sources). The 263 kB Lean file was not rebuilt. The construction:
- a locally constant field φ: M → {0,1} on Kruskal–Schwarzschild, with zero stress tensor;
- in the equal mixture the light-sheet entropy is log 2, and the cut {U = 0, V = V₀} has Θ₊ = 0, Θ₋ = −2/R and minimizes exterior generalized entropy (area bound by angular projection);
- hence 4πGM²/ℏ − S_gen[L] = −log 2, while each fixed sector saturates the bound.

The author frames the result as a question of scope: whether mixtures of sectors that do not cluster are admissible, and whether the sector label counts in the light-sheet entropy. AI-use statement: the proof and its Lean version "was given by ChatGPT (OpenAI, GPT-6.2 Sol and GPT-6.3 Astra). The author verified the formalized proof."

**Canli, Kerr–de Sitter** (repository created 30 December 2026; tags v1.0 and v1.0.1, the latter only adding a reference; no issues; nothing withdrawn; not submitted elsewhere). The LaTeX source (603 lines) was read in full, every proof included.
- Which results depend on Hintz: Theorems 1–4 and 6(a) are unconditional. Theorems 3(iii), 5, 6(b), 7 and 8 rest on Theorems 1.1, 1.2 and 1.4 of Hintz arXiv:2608.25868v2; Hintz's introduction was read to match the theorem numbers.
- Checked by hand: the algebra of Theorems 1–2, the two-turning-point argument, the analyticity argument, the structure of Theorem 4, the trapped-geodesic lemma and the corner recursion. The exact-fraction computer-assisted bound (0.0681 > 0.068) was reproduced with an independent script.
- Not verified: the complex WKB estimates, the convergence step in Theorem 4 (stated in one sentence), the extension of Klein's 2206.05073 lemmas beyond their stated hypotheses, the application of Gérard's Theorem 9.7, one unique-continuation step, and the uniform majorant.
- The disagreement with Klein et al. near a_max is probably not a contradiction: Canli's positive limit (about 3·10⁻¹⁰) lies below the stated accuracy of the earlier numerics, and their frequency cutoff removes part of the low-frequency region.
- The paper reads G3 (a) explicitly, in its version of 23 December.

**Physics Commons PC-90742.** The problem statement #5749, solutions #6290 and #6310, review #6344 and partial result #12675 were read in full, with every linked write-up (commits 7355bb0, fa89060, eae6aba). All are closed as completed and labelled accepted, with the status "AI-checked"; none is withdrawn, declined or challenged.
- #6290 (posted 24 December, 03:46 UTC): λ < κ₋ by two Sturm counts, and exact modes by a weighted energy identity and Brouwer's theorem. Checked line by line except the Sturm counts.
- #6310 (04:33 UTC the same day, different method): λ₊ < κ₊ < κ₋ by an exact identity, and modes by complex scaling, a Grushin right inverse and Rouché's theorem. Remainder bounds, sector estimates and branch choices were re-derived. Jing Du's review #6344 confirmed the proof with direct mode computations.
- The two proofs build the same family (λ₊ = λ, Ω₀ = 1/L). #6290 is credited first as first posted. #6310's self-reported log places its work earlier, which cannot be verified.
- #12675 (29 December, partial result, no review): the spin-2 Teukolsky extension with Araneda's metric reconstruction. The key cancellation at the photon orbit and the principle of the non-gauge argument were checked. The explicit spin-2 potentials, the Ψ₂ weight conventions and the horizon regularity of the tensor were not.
- A 120-digit scan of 3000 subextremal triples, including the near-extremal, Nariai and ultracold limits, found no case with λ ≥ κ₊.

## Other checks

- No README of an openai/math preprint cited in the catalogue was modified by this commit, and `history.md` records no withdrawal. The modified files are CONTENTS.md, README.md, history.md, the overview, the plane-colouring Lean files and the formalization catalogue.
- The quantum items of the formalization catalogue (generalized amplitude damping, threshold parallel repetition, quantum parity) date from September and were already mapped.
- An arXiv search on "cosmic censorship" (last three months) found no vacuum or AdS antecedent of these statements.
- arXiv:2612.20685v1 (Khodabakhshi, 13 December, 35 pages; not in our earlier reports) was read in full, appendices included.
  - Setting: near-extremal charged black holes, with a two-dimensional conformal field obeying the sharp Fewster–Hollands quantum energy inequality.
  - At leading order, an admissible pulse can let light escape from arbitrarily small radii in a prescribed charged Vaidya interior precisely when $S-S_{\rm ext}<c/24$. In the radiating model the exclusion concerns rays at or inside the semiclassical extremal radius at preparation.
  - Stated limits: mean-field equations only, a prescribed interior, and no inner-horizon fluxes. The author states that AI tools were used for research and language editing.
  - This is the starting point of G12. The conditional finite-radius entropy argument assumes a two-dimensional matter sector. It gives no general four-dimensional inequality for G6.
- Other Cauchy-horizon leads were screened for scope. No result from those leads was used to infer a statement about generic Kerr parameters.

- Watch lists (maintainer, 1 January 2027): `arhancanli` (Quantavane), `Nth-Research-Collective/research`, `drdedge/pseudo-riemannian-lean`, and prove2.me with `iphysresearch/singularity-theorems-formalization` were added to both CLAUDE.md files. None held an antecedent of a credited result.
- The antecedent search for these G3 results (trureturing, Physics Commons, Palomar, Hexagon, and the watched repositories that treat Kerr) found no earlier proof of β < 1/2 over the full Kerr–de Sitter range. The rigorous results known before are perturbative (Dyatlov, Hintz).
- A second search paired the G11 and G12 literature with queries on strong subadditivity of generalized entropy, quantum singularity theorems, Choptuik collapse, quantum critical collapse, unstable intermediate states and collapse to extremality. We searched arXiv and the web, checked the INSPIRE citation lists for seven starting papers and screened later work on exterior trapping, large dimensions and charged shells. We distinguished conditional entropy inequalities from results about boundary entropies, and the neutral scalar threshold from the extremal limit of a charged shell.
- Searches of Physics Commons, trureturing, watched GitHub trees, Hexagon, Palomar and the OpenContexts listing did not identify a resolution of these targets. DataCite supplemented direct Zenodo queries. The certXiv search route returned HTTP 404. Only sources read in full supplied the scientific claims in G11–G14. Abstracts and selected sections were used to screen other candidates.

## Second reading of the new entries

A second session checked G11–G14 and the additions to G3 and G9 against their sources after publication. Read in full for this check: Fewster–Kontou (arXiv v1, published PDF spot-checked), Freivogel–Kontou–Krommydas (arXiv v2; the SciPost page could not be fetched), Canli v3.3.3 (source and PDF at the pinned commit), Khodabakhshi v1 with appendices, Engelhardt–Nagar v1, Tomašević–Wu v3, Hintz–Klein v2, and Cao's proof with Physics Commons issues 15716 and 16334. Hintz 2608.25868v2 was read in part (statements and hypotheses). No theorem number, exponent, date, version or attribution was found wrong, and the algebra of G12 (1152, c/24, rate 1/2) and G9 (d/15, λ/480) was recomputed.

The corrections are precisions. G11, G12 and G13 now say which parts are this catalogue's formulation. G11 links the bound on the maximum of θ₊θ₋ to Canli's hypothesis and rewords the first sentence of the residual. G12 fixes section numbers, defines the critical rate 1/2 and states the units. G13 replaces "distant" by "spacelike-separated", notes that Lemma 2 uses regions sharing part of an edge, and calls the generalized second law conjectural. G14 says that the derivations sit in a companion paper (not read, not cited), that the monotone mass gap is shown in the 2+1 example while the Roberts case is abrupt and non-monotonic, and that the gap scales as √ħ. G3 names Hollands–Wald–Zahn and Petersen–Vasy where the text relied on them; G9 lists the two further missing estimates. The proofs of Canli and Cao were not rederived and no program was rerun in this check.

## Limitations

For OpenAI manuscripts the review covers the statements, hypotheses, scope and related work. We did not check those proofs or rebuild Lean. The full readings and individual computational checks for the other sources are specified above. The search was incomplete. Some GitHub trees were truncated or unavailable, and direct Zenodo searches were rate-limited. We screened up to 50 recent records per query through DataCite's Zenodo index, including searches for cosmic censorship, trapped surfaces, quantum focusing, geodesic incompleteness and inextendibility. This review establishes no priority claim.
