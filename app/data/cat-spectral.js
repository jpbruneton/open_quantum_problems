const r = String.raw;
// OpenAI Math Release, pinned to the commit reviewed on 17 October 2026.
const OAI = "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/";

export const SPECTRAL = [
  { id: "M1", cat: "spectral", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-11-30",
    claimStanding: [
      ["Claim", "Full solution: a universal bound $N_c\\le Z+CM$ for every molecule, hence $N_c(Z)\\le Z+C$ for atoms, with $C$ not computed (OpenAI Math Release manuscript, dated 24 September 2026)."],
      ["Publication", "GitHub release, not on arXiv; not peer reviewed."],
      ["Our reading", "Theorem 1.1 matched against the question on 17 October and 8 November 2026; the proof was not checked here."],
      ["Lean", "Main theorem not formalized; OpenAI's formalization covers only ionization-energy and outer-radius asymptotics."],
      ["Independent assessment", "None found."],
    ],
    provenance: [
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. The linked Lean formalization covers generalized ionization-energy and outer-radius asymptotics, not the excess-charge bound $Z+CM$. This is OpenAI's account; the formalization was not rebuilt here.", url: `${OAI}lean/docs/263.md` },
      { summary: "Wu states that AI tools were used as auxiliary aids for exploratory discussions, preliminary proof drafting and language editing, and that he takes full responsibility for the mathematical validation and the final text.", url: "https://arxiv.org/abs/2611.30418v1", version: "v1" },
    ],
    title: "Ionization conjecture for atoms and molecules",
    statement: r`For the nonrelativistic Coulomb Hamiltonian of fermionic spin-1/2 electrons and $M\ge1$ fixed point nuclei with positive integer charges $z_1,\dots,z_M$ at arbitrary distinct positions, prove that the maximal number of bound electrons satisfies $N_c\le Z+CM$, where $Z=\sum_mz_m$ and $C$ is independent of $M$, the charges and the positions. For an atom ($M=1$) this reads $N_c(Z)\le Z+C$.`,
    definition: r`**The ionization conjecture** asks how many electrons a set of nuclei can bind. For $H_N=\sum_{i=1}^N\big(-\Delta_i+V(x_i)\big)+\sum_{i<j}1/|x_i-x_j|$ with $V(x)=-\sum_{m=1}^Mz_m/|x-R_m|$, acting on fermionic spin-1/2 electrons, let $E_N=\inf\sigma(H_N)$ and let $N_c$ be the largest $N$ with $E_N<E_{N-1}$. By the HVZ theorem $E_N$ is then an eigenvalue below the essential spectrum. The conjecture, due to Lieb in the 1980s, is that the excess charge $N_c-Z$ is at most a universal constant times the number of nuclei. For atoms it is Problem 9 of Simon's 2000 list: prove that $N_c(Z)-Z$ is bounded as $Z\to\infty$ ([Schrödinger operators in the twenty-first century](https://math.caltech.edu/SimonPapers/R40.pdf)). Lewin (2025) traces the maximal-ionization question to Lieb in the 1980s and to Simon's 1984 list of fifteen problems (Problem 10C in Lewin's numbering); the weaker statement $N_c(Z)=Z+o(Z)$ is due to Lieb, Sigal, Simon and Thirring.

Physically atoms bind at most one or two extra electrons, so one expects a small constant; Lewin asks ideally for $C=1$ or $C=2$. The Pauli principle is essential: a nucleus binds about $1.21\,Z$ bosonic "electrons" at large $Z$ (Benguria and Lieb; Solovej; see Lewin 2025). For the full many-electron operator the obstruction is controlling electron–electron screening rigorously without a self-consistent mean field. Uniform ionization-energy and radius bounds are related but separate targets. The molecular form is Open Problem 1 in Lewin, C. R. Physique 26, 369–380 (2025), [doi:10.5802/crphys.249](https://doi.org/10.5802/crphys.249).`,
    progress: r`- Zhislin proved that a neutral or positive net charge always binds: $N_c(Z)\ge Z$.
- On the upper side, Ruskai and Sigal showed that $N_c$ is finite, and Lieb's argument gives $N_c<2Z+M$, hence $N_c(Z)<2Z+1$ for atoms, without using the Pauli principle (Lewin 2025, §2.1.2; Nam 2012).
- Lieb, Sigal, Simon and Thirring showed $N_c(Z)/Z\to1$ as $Z\to\infty$. Fefferman–Seco and Seco–Sigal–Solovej sharpened this asymptotically to $N_c(Z)\le Z+O(Z^{5/7})$ (Lewin 2025; Nam 2012).
- Nam improved the explicit bound to roughly $N_c(Z)\le 1.22\,Z + 3Z^{1/3}$ ([arXiv:1009.2367](https://arxiv.org/abs/1009.2367)).
- For molecules, Lieb's bound $N_c<2Z+M$ remains the best known for the full Schrödinger operator (Lewin 2025, §2.1.2); the improved explicit bounds of Nam and of Hundertmark–Pattakos–Schulz are atomic.
- On 7 October 2026 (v1; v2 on 9 October 2026), Chen and Wu proved $N\le Z+CZ^{153/154}(1+\log Z)^{3/8}$ for two nuclei in Thomas–Fermi–Dirac–von Weizsäcker theory, uniformly in charges and positions ([arXiv:2610.09997](https://arxiv.org/abs/2610.09997v2)). This is asymptotic neutrality in a mean-field model, not the many-body statement.
- On 23 November 2026 (v1), Wu proved in the same Thomas–Fermi–Dirac–von Weizsäcker model that, for each fixed number $K$ of nuclei, every minimizer of mass $N$ satisfies $N\le Z+C_K$, with $C_K$ independent of the charges and positions. By the paper's account this extends to molecules the atomic bound previously known in this model, and it comes with uniform screened-potential, radius and ionization-energy estimates. The dependence of $C_K$ on $K$ is not made explicit, so even within this model the linear form $Z+CK$ of the statement is not obtained ([arXiv:2611.30418](https://arxiv.org/abs/2611.30418v1)).
- The sharp form $N_c(Z)\le Z+C$ has been proved in mean-field surrogates: Solovej established it for Hartree–Fock theory ([arXiv:math-ph/0012026](https://arxiv.org/abs/math-ph/0012026)), and analogous statements hold in Thomas–Fermi-type and reduced density-matrix models.
- In 2025, Hundertmark, Pattakos and Schulz reported $N_c(Z)<1.1185Z+O(Z^{1/3})$ ([arXiv:2504.18487](https://arxiv.org/abs/2504.18487)). This improves an explicit non-asymptotic estimate, not the already known asymptotic bound $Z+O(Z^{5/7})$ and not the uniform excess-charge conjecture.`,
    claim: r`**OpenAI, [“Uniform excess charge for Coulomb molecules and the outer radius of neutral atoms”](${OAI}preprints/Uniform-excess-charge-for-Coulomb-molecules-and-the-outer-radius-of-neutral-atoms-September-24-2026/paper.pdf)** (OpenAI Math Release on GitHub, not on arXiv; public 6 October 2026).

What it claims:
- For the full nonrelativistic two-spin Coulomb Hamiltonian, a molecule with $M$ fixed nuclei of real charges at least one, at arbitrary distinct positions, with total charge $Z$, strictly binds at most $Z+CM$ electrons, with $C$ universal. This covers the integer charges of the statement; $M=1$ gives $N_c(Z)\le Z+C$.
- The same manuscript claims universal two-sided bounds on the first ionization energy and on the half-electron outer radius of neutral atoms; companion manuscripts treat generalized ionization energies and radii.

Caveats:
- OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection.
- The main excess-charge theorem is not among the Lean-formalized statements; the linked formalization covers ionization-energy and outer-radius asymptotics.
- The constant $C$ is universal but not computed.
- It has not been peer reviewed, and no independent assessment was found. Hence “Claimed solved” rather than “Solved”.`,
    residual: r`Independent assessment of the claimed molecular theorem is what remains for the stated target. Further targets, not required by it:
- a reasonable explicit constant: the claimed $C$ is not computed, whereas Lewin asks ideally for $C=1$ or $C=2$;
- possible ground states at threshold: the count $N_c$ uses strict binding $E_N<E_{N-1}$, and the manuscript states that it does not exclude an eigenvalue at $E_N=E_{N-1}$;
- uniform first-ionization-energy and radius bounds for molecules; the manuscript claims them only for neutral atoms.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed universal excess-charge bound $N\\le Z+CM$ for the full Coulomb molecule, hence $N_c(Z)\\le Z+C$ for atoms; OpenAI GitHub manuscript, pending assessment.", url: `${OAI}preprints/Uniform-excess-charge-for-Coulomb-molecules-and-the-outer-radius-of-neutral-atoms-September-24-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "An improved explicit ionization bound, not a proof of uniformly bounded excess charge.", url: "https://arxiv.org/abs/2504.18487" },
      { kind: "preprint", role: "progress", summary: "Mean-field surrogate: in molecular Thomas–Fermi–Dirac–von Weizsäcker theory, N ≤ Z + C_K for each fixed number K of nuclei, uniformly in charges and positions; not the many-body statement, and the K-dependence of C_K is not explicit.", url: "https://arxiv.org/abs/2611.30418v1", date: "2026-11-23", version: "v1" },
    ],
    relations: [{ id: "M15", type: "related" }],
    refs: [
      { label: "Solovej, 'The ionization conjecture in Hartree–Fock theory', Ann. of Math. 158 (2003)", url: "https://arxiv.org/abs/math-ph/0012026" },
      { label: "Nam, 'New bounds on the maximum ionization of atoms', Comm. Math. Phys. 312 (2012)", url: "https://arxiv.org/abs/1009.2367" },
      { label: "Hundertmark, Pattakos & Schulz, 'On the Excess Charge Problem of Atoms' (2025 preprint)", url: "https://arxiv.org/abs/2504.18487" },
      { label: "Solovej, 'Structure of complex atoms and the periodic table of the elements', Quantissima lectures (2025)", url: "https://bruneau.perso.math.cnrs.fr/quantissima2025/slidesweek2/Solovej_Quantissima2025_Lectures.pdf" },
      { label: "OpenAI, 'Uniform excess charge for Coulomb molecules and the outer radius of neutral atoms' (OpenAI Math Release manuscript, dated 24 September 2026; public 6 October 2026)", url: `${OAI}preprints/Uniform-excess-charge-for-Coulomb-molecules-and-the-outer-radius-of-neutral-atoms-September-24-2026/paper.pdf` },
    { label: "Lewin, 'Some open mathematical problems concerning charged quantum particles', C. R. Physique 26, 369–380 (2025), Open Problem 1", url: "https://doi.org/10.5802/crphys.249" },
    { label: "Simon, 'Schrödinger operators in the twenty-first century' (2000), Problem 9", url: "https://math.caltech.edu/SimonPapers/R40.pdf" },
    { label: "Chen & Wu, 'Asymptotic Neutrality for the Ionization Conjecture in the Two-Center Thomas-Fermi-Dirac-von Weizsäcker Theory' (2026 preprint, v2)", url: "https://arxiv.org/abs/2610.09997v2" },
    { label: "Wu, 'Uniform Ionization Bounds in Molecular Thomas–Fermi–Dirac–von Weizsäcker Theory' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.30418v1" },    ] },

  { id: "M2", cat: "spectral", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-10-17",
    claimStanding: [
      ["Claim", "Full solution, for every $d\\ge3$ (OpenAI Math Release manuscript, dated 23 September 2026)."],
      ["Publication", "GitHub release, not on arXiv; not peer reviewed."],
      ["Our reading", "Statement matched against the question on 17 October 2026; the proof was not checked here."],
      ["Lean", "Main theorem not formalized; the family's formalization covers only the companion two-dimensional paper."],
      ["Independent assessment", "None found. Jakšić and Last give an alternative route for the final step only."],
    ],
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed almost-surely purely absolutely continuous spectrum, with nonzero weight, on a fixed open interval for every $d\\ge3$ and every sufficiently small positive uniform disorder; OpenAI GitHub manuscript, pending assessment.", url: `${OAI}preprints/Absolutely-Continuous-Spectrum-for-Weak-Disorder-Anderson-Models-in-Dimensions-at-Least-Three-September-23-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Short Bethe-lattice proof; an appendix gives an alternative route for the OpenAI manuscript's final step from boundary positivity to purity. This is not a verification of the full cubic-lattice argument.", url: "https://arxiv.org/abs/2610.11611v1", date: "2026-10-08", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Strict separation of geometric and absolutely-continuous-spectrum thresholds for bond percolation on regular trees; a different model from cubic-lattice Anderson.", url: "https://arxiv.org/abs/2609.38017v1", date: "2026-09-29", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Delocalization claim on a product involving a hyperbolic square lattice; does not establish the standard cubic-lattice Anderson conjecture.", url: "https://arxiv.org/abs/2609.20798v1", date: "2026-09-17", version: "v1" },
    ],
    provenance: [
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. The family's Lean formalization concerns the companion two-dimensional paper and only identifies its spectrum; the three-dimensional a.c.-spectrum theorem is not formalized there. This is OpenAI's account.", url: `${OAI}lean/docs/261.md` },
      { summary: "Becker and Oltman credit ChatGPT with suggesting the two-step contraction mechanism in Proposition 3.3 and assistance deriving it, alongside research and editing support. They report checking the mathematical arguments and final text.", url: "https://arxiv.org/html/2609.38017v1", version: "v1" },
      { summary: "Becker and Oltman report combining their ideas with ChatGPT 5.6 Sol assistance to strengthen the result and develop the proof; they report extensive revision and independent checking. Suggested ChatGPT 6 extensions are not claimed as results of the paper.", url: "https://arxiv.org/html/2609.20798v1", version: "v1" },
    ],
    title: "Delocalization in the 3D Anderson model",
    statement: r`For $H_\lambda=-\Delta+\lambda V_\omega$ on $\ell^2(\mathbb Z^3)$, with independent potentials uniform on $[-1,1]$, prove that all sufficiently small $\lambda>0$ admit a nonempty interval in the free band with almost-sure nonzero absolutely continuous spectrum.`,
    definition: r`**The Anderson model** $H=-\Delta+\lambda V_\omega$ on $\ell^2(\mathbb{Z}^d)$, with i.i.d. random potential $V_\omega$, describes a quantum particle in a disordered medium. The question is whether, on the cubic lattice $\mathbb Z^3$ and at weak disorder $\lambda$, it has nonzero absolutely continuous (a.c.) spectrum, the spectral signature of delocalized states.

The scaling theory of localization predicts that for $d\ge3$ and weak disorder a mobility edge separates a localized regime (low energy or strong disorder) from a delocalized regime with a.c. spectrum and diffusive transport. Nonzero a.c. spectrum at weak disorder for the standard scalar i.i.d. cubic-lattice model has been open; the statement does not exclude results for other random operators, internal degrees of freedom or non-Euclidean graphs. The problem is Problem 1 of Simon's 2000 list, which asks for purely a.c. spectrum in some energy range ([Schrödinger operators in the twenty-first century](https://math.caltech.edu/SimonPapers/R40.pdf)).`,
    progress: r`- Localization holds at every disorder in one dimension (Goldsheid–Molchanov–Pastur, Kunz–Souillard; see Bucaj et al., [arXiv:1706.06135](https://arxiv.org/abs/1706.06135)). In higher dimensions, multiscale analysis and fractional-moment methods establish it, under appropriate distribution hypotheses, at strong disorder or spectral edges. They do not prove full-spectrum localization for arbitrarily weak disorder in the standard scalar two-dimensional model; that separate question is M12.
- On the Bethe lattice (regular tree), a.c. spectrum persists at weak disorder, and Jakšić and Last give a short proof ([arXiv:2610.11611](https://arxiv.org/abs/2610.11611v1)). A tree is not the cubic lattice.
- On 17 September 2026 (v1), Becker and Oltman claimed a.c. spectrum for disordered products of a Euclidean lattice with the hyperbolic square lattice having five squares per vertex, under specified disorder laws ([arXiv:2609.20798](https://arxiv.org/abs/2609.20798v1)). The geometry is non-Euclidean and nonamenable, so this is a more structured comparison beyond trees, not delocalization on $\mathbb Z^3$.
- On 29 September 2026 (v1), Becker and Oltman claimed $p_c<p_{ac}<1$ for Bernoulli bond percolation on every regular tree of degree at least three, with an explicit supercritical interval lacking a.c. spectrum ([arXiv:2609.38017](https://arxiv.org/abs/2609.38017v1)). This separates geometric percolation from spectral delocalization on trees. It does not establish the cubic-lattice statement, nor does absence of a.c. spectrum alone imply dynamical localization.`,
    claim: r`**OpenAI, [“Absolutely Continuous Spectrum for Weak-Disorder Anderson Models in Dimensions at Least Three”](${OAI}preprints/Absolutely-Continuous-Spectrum-for-Weak-Disorder-Anderson-Models-in-Dimensions-at-Least-Three-September-23-2026/paper.pdf)** (OpenAI Math Release on GitHub, not on arXiv; public 6 October 2026).

What it claims:
- For each fixed $d\ge3$ and each sufficiently small positive disorder strength, the uniform-potential Anderson operator on $\mathbb Z^d$ has almost-surely purely absolutely continuous spectrum, with nonzero weight, on an open energy interval independent of the disorder strength.
- For $d=3$ this is the stated benchmark.

Caveats:
- OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. The main theorem is not Lean-formalized; the family's formalization concerns the companion two-dimensional paper and only identifies its spectrum.
- Jakšić and Last's arXiv note of 8 October 2026 independently proposes a shorter route for the final step, from boundary positivity to purity ([arXiv:2610.11611](https://arxiv.org/abs/2610.11611v1)). This is engagement with one step, not a verification of the multiscale argument.
- It has not been peer reviewed, and no independent assessment was found. Hence “Claimed solved” rather than “Solved”.`,
    residual: r`Diffusive transport is a stronger, separate dynamical target; a.c. spectrum alone does not supply it.

Mobility-edge subproblem (formerly M3): for this same fixed model, establish a boundary between localized and a.c. energy regions, then bound its location or regularity. The manuscript's Corollary 1.2 claims coexistence of a pure-point edge interval and a purely a.c. interval at the same coupling; it does not locate or characterize the transition between them. There need not be exactly one such boundary, and spectral localization is not identified with every possible transport criterion.`,
    relations: [{ id: "M3", type: "benchmark" }, { id: "M12", type: "related" }],
    refs: [
      { label: "OpenAI, 'Absolutely Continuous Spectrum for Weak-Disorder Anderson Models in Dimensions at Least Three' (OpenAI Math Release manuscript, dated 23 September 2026; public 6 October 2026)", url: `${OAI}preprints/Absolutely-Continuous-Spectrum-for-Weak-Disorder-Anderson-Models-in-Dimensions-at-Least-Three-September-23-2026/paper.pdf` },
      { label: "Jakšić & Last, 'Extended States on the Bethe Lattice Revisited' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.11611v1" },
      { label: "Simon Becker, Izak Oltman, 'Quantum percolation conjecture on regular trees' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.38017v1" },
      { label: "Becker & Oltman, 'Disorder on the hyperbolic square lattice I: Anderson delocalization and absolutely continuous spectrum' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.20798v1" },
      { label: "Bucaj et al., 'Localization for the one-dimensional Anderson model via positivity and large deviations for the Lyapunov exponent', Trans. Amer. Math. Soc. 372 (2019) — one-dimensional baseline", url: "https://arxiv.org/abs/1706.06135" },
      { label: "Simon, 'Schrödinger operators in the twenty-first century' (2000), Problem 1", url: "https://math.caltech.edu/SimonPapers/R40.pdf" },
    ] },

  { id: "M3", cat: "spectral", horizon: "incremental",
    archive: { kind: "merged", targets: ["M2"], reason: "Mobility edges are retained as a model-specific subproblem of the 3D Anderson problem, not counted twice." },
    title: "Mobility edges",
    statement: r`For the scalar i.i.d. cubic-lattice Anderson model specified in M2, establish and locate a boundary between localized and absolutely continuous spectral regions.`,
    definition: r`**A mobility edge** is a critical energy $E_c$ at which the nature of the spectrum changes from pure point (localized) to absolutely continuous (delocalized). It is the sharp fingerprint of the Anderson transition and is tightly linked to M2: a full solution would prove both the delocalized phase and the existence of the boundary.

The question concerns the scalar i.i.d. cubic-lattice Anderson model of M2.`,
    progress: r`- The missing a.c. regime obstructs this programme for the standard scalar i.i.d. cubic-lattice model. This is not a no-progress assertion about every random operator.
- Trees and structured quasiperiodic models have different solved transition phenomena. In the almost-Mathieu family, spectral type depends on coupling and arithmetic or phase hypotheses (Avila's global theory, [arXiv:0905.3902](https://arxiv.org/abs/0905.3902)); a coupling transition is not automatically an energy-dependent mobility edge.`,
    residual: r`Even for the random case, a proof that some mobility edge exists, without pinning its location, would be major progress, as would rigorous control of its regularity or of critical exponents. This is an incremental, quantitative target inside the M2 programme.`,
    refs: [
      { label: "Avila, 'Global theory of one-frequency Schrödinger operators', Acta Math. 215 (2015)", url: "https://arxiv.org/abs/0905.3902" },
    ] },

  { id: "M4", cat: "spectral", horizon: "programme",
    title: "Many-body localization",
    statement: r`For a specified ensemble of interacting disordered spin chains, establish or exclude thermodynamic many-body localization with a stated energy window, probability bound and quasilocal-integral-of-motion criterion. Determine stability under a bounded local perturbation class; treat higher-dimensional avalanche instability separately.`,
    definition: r`**Many-body localization** (MBL) is the conjectured survival of Anderson localization once interactions are switched on: an isolated, strongly disordered interacting system fails to thermalize, retains memory of initial conditions, and exhibits an emergent set of quasilocal integrals of motion (l-bits) with only logarithmic entanglement growth.

The question is whether such a phase exists in the thermodynamic limit for a specified ensemble of disordered spin chains, and whether it is stable under bounded local perturbations. Review: Abanin, Altman, Bloch and Serbyn, Rev. Mod. Phys. 91, 021001 (2019), [arXiv:1804.11065](https://arxiv.org/abs/1804.11065).`,
    progress: r`- The main rigorous result on localization itself is Imbrie's proof of MBL for a specific disordered 1D quantum spin chain, conditional on a physically reasonable but unproven level-statistics (limited level attraction) assumption ([arXiv:1403.7837](https://arxiv.org/abs/1403.7837)).
- Unconditionally, De Roeck, Giacomin, Huveneers and Prośniak prove that the conductance of strongly disordered interacting quantum spin chains of length $L$ vanishes faster than $1/L$ ([arXiv:2408.04338](https://arxiv.org/abs/2408.04338); v1 8 August 2024, v2 18 July 2025). This is anomalous transport, not the quasilocal-integral-of-motion criterion of the statement: the authors state that the paper neither rules out nor confirms MBL, which they establish only on rare resonance-free segments.
- Perturbative and numerical studies broadly support an MBL phase in strongly disordered 1D systems.
- The status is genuinely contested. De Roeck and Huveneers develop an ETH-based avalanche theory: rare thermal regions may destabilize localization, with particularly severe higher-dimensional predictions ([arXiv:1608.01815](https://arxiv.org/abs/1608.01815)). This is not an unconditional theorem excluding every $d\ge2$ MBL model.
- Finite-size drifts make numerical extrapolation difficult.`,
    residual: r`A rigorous result must state its disorder law, interaction strengths, energy window, localization diagnostic and perturbation norm; absence of fast transport at accessible sizes does not itself prove a stable thermodynamic phase. Higher-dimensional avalanche instability is a separate question. Related: B4, B7, U3.`,
    refs: [
      { label: "Imbrie, 'On many-body localization for quantum spin chains', J. Stat. Phys. 163 (2016)", url: "https://arxiv.org/abs/1403.7837" },
      { label: "De Roeck & Huveneers, 'Stability and instability towards delocalization in MBL systems', PRB 95, 155129 (2017)", url: "https://arxiv.org/abs/1608.01815" },
      { label: "De Roeck, Giacomin, Huveneers & Prośniak, 'Absence of Normal Heat Conduction in Strongly Disordered Interacting Quantum Chains' (2024 preprint, v2 2025)", url: "https://arxiv.org/abs/2408.04338" },
      { label: "Abanin, Altman, Bloch, Serbyn, 'Many-body localization, thermalization, and entanglement', Rev. Mod. Phys. 91, 021001 (2019)", url: "https://arxiv.org/abs/1804.11065" },
    ] },

  { id: "M5", cat: "spectral", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-12-01",
    claimStanding: [
      ["Claim", "Full solution: a uniform positive gap, with explicit bounds, on even periodic rings (OpenAI Math Release manuscript, dated 24 September 2026)."],
      ["Publication", "GitHub release, not on arXiv; not peer reviewed."],
      ["Our reading", "Theorem 1.1 matched against the even-length question on 17 October and 8 November 2026; the proof was not checked here."],
      ["Computation", "The finite numerical checks were not rerun here; Lu reproduced them independently in exact arithmetic (arXiv:2611.11049v1)."],
      ["Lean", "Partial, in two independent formalizations. Lu's Lean 4 formalization proves the ring gap with the short-ring trace totals ($5\\le n\\le12$) as hypotheses. Richards-Smith's (arXiv:2611.39275v1) proves a gap above $\\log(20)/784$ on even rings $L\\ge2304$ with 18 finite thermal-trace enclosures and one trial vector as premises certified outside Lean. Builds not rerun here; no Lean verified badge."],
      ["Independent assessment", "Tasaki's expository notes (October 2026) find that the analytic argument proves the periodic statement, without checking the computations; Lu's reproduction covers the certificates. Neither is a refereed assessment."],
    ],
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed uniform positive gap for the pure spin-1 Heisenberg chain on even periodic rings; OpenAI GitHub manuscript with a finite numerical verifier, pending assessment.", url: `${OAI}preprints/The-periodic-spin-one-Haldane-gap-September-24-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Companion gap for odd open chains with endpoint field $h=3/5$; a boundary-selected variant, not the periodic benchmark.", url: `${OAI}preprints/A-boundary-field-gap-for-the-spin-one-Heisenberg-chain-September-24-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Tasaki's expository notes report a careful study of the analytic argument of the periodic paper and find that it proves the standard periodic formulation; the computer-assisted estimates were not independently checked. A single expert's notes, not a refereed assessment.", url: "https://haltasaki.github.io/writings/AI/OpenAI_Haldane.html", date: "2026-10-19" },
      { kind: "preprint", role: "progress", summary: "Builds on the OpenAI analytic machinery and imports its numerical certificates (not recomputed) to prove uniqueness of the translation-invariant ground state of the infinite chain and convergence of finite-chain ground states. An extension, not an independent verification.", url: "https://arxiv.org/abs/2610.34330v2", date: "2026-10-27", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Generalizes the 'purity bootstrap' behind the OpenAI proof to higher dimensions, near-degenerate low-energy sectors, fermions and PEPS correlation decay, with new finite-size certificates. Engages with the method; does not re-check the spin-1 certificates.", url: "https://arxiv.org/abs/2611.07400v1", date: "2026-11-05", version: "v1" },
      { kind: "preprint", role: "progress", lean: true, summary: "Independent exact-arithmetic reproduction of the OpenAI finite certificates; bound sharpened to Δ_L > 0.0729 for every even L ≥ 36; Lean 4 formalization of the ring gap with the short-ring trace totals (5 ≤ n ≤ 12) as hypotheses checked outside Lean. Not a complete formalization.", url: "https://arxiv.org/abs/2611.11049v1", date: "2026-11-08", version: "v1" },
      { kind: "preprint", role: "progress", lean: true, summary: "Second Lean 4 formalization of the purity-bootstrap deduction (premises: 18 finite thermal-trace enclosures and one trial vector, certified outside Lean) giving a gap above log(20)/784 on even rings L ≥ 2304; extension with new finite inputs to single-ion anisotropy near D/J = 1/4 (gap above log(20)/368 for L ≥ 896), outside the statement. Not a complete formalization; build not rerun here.", url: "https://arxiv.org/abs/2611.39275v1", date: "2026-11-29", version: "v1" },
    ],
    provenance: [
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. No Lean formalization is listed for this family; the README states that its finite checks do not replace the analytic uniform-gap argument. This is OpenAI's account.", url: `${OAI}preprints/The-periodic-spin-one-Haldane-gap-September-24-2026/README.md` },
      { summary: "Tasaki writes that ChatGPT Astra developed the proofs of the convergence statements and found the separated-insertion uniqueness argument, under the author's problem selection and direction; the author revised the draft, checked the arguments and takes responsibility. The imported OpenAI numerical certificates were not recomputed.", url: "https://arxiv.org/abs/2610.34330v2", version: "v2" },
      { summary: "Grover reports extensive use of ChatGPT Astra and Codex to understand the OpenAI proof, refine arguments, implement numerical calculations and develop much of the PEPS bootstrap argument; the author developed the main extension ideas and rewrote AI-drafted explanations.", url: "https://arxiv.org/abs/2611.07400v1", version: "v1" },
      { summary: "Lu reports prompting GPT-6 Astra to recast the OpenAI proofs in tensor-network diagrams, and using the TeXRA autoformalization workflow and OpenAI Codex (GPT-6 Astra and GPT-6 Sol) for later calculations, the formalization and the manuscript. Lu states that all the arguments, certificates and formal proofs were verified by the author.", url: "https://arxiv.org/abs/2611.11049v1", version: "v1" },
      { summary: "Richards-Smith states that generative AI tools assisted with developing the Lean formalization, reviewing the implementation, and drafting and revising the manuscript.", url: "https://arxiv.org/abs/2611.39275v1", version: "v1" },
    ],
    title: "Haldane gap for the spin-1 Heisenberg chain",
    statement: r`For the spin-1 antiferromagnetic Heisenberg chain $H_L=\sum_{j=1}^L\vec S_j\cdot\vec S_{j+1}$ with periodic boundary conditions, coupling one and even length $L$, prove $\liminf_{L\to\infty,\,L\in2\mathbb N}(E_1(L)-E_0(L))>0$, where $E_1$ is the first energy strictly above the ground space.`,
    definition: r`**The Haldane gap** is the spectral gap of integer-spin antiferromagnetic Heisenberg chains. Haldane predicted in 1983 that these chains behave qualitatively differently for integer and half-integer spin: integer-spin chains have a unique ground state separated by a gap, with exponentially decaying correlations, while half-integer chains are gapless. The question is to prove a uniform positive gap for the pure spin-1 chain on even periodic rings.

For $S=1$ the gap is measured numerically at $\Delta\approx0.4105\,J$ and confirmed experimentally in quasi-1D magnets. Periodic or bulk-gap conventions avoid confusing the question with low-energy boundary spins of open chains. The statement specifies even $L$ (corrected on 17 October 2026): odd periodic rings are geometrically frustrated for an antiferromagnet and are not part of the standard periodic formulation, whereas the earlier wording took the limit inferior over all lengths. Higher integer spin is a related extension, not an additional condition.`,
    progress: r`- For half-integer spin, the Lieb–Schultz–Mattis theorem, extended by Affleck and Lieb, and in higher dimensions by Hastings ([doi:10.1103/PhysRevB.69.104431](https://doi.org/10.1103/PhysRevB.69.104431)), rigorously forbids a unique gapped ground state, consistent with gaplessness. In its general setting the theorem allows degeneracy as an alternative to gaplessness.
- On the integer side, Affleck, Kennedy, Lieb and Tasaki proved that the AKLT model, a nearby specially tuned Hamiltonian, has a unique gapped ground statewith a valence-bond-solid structure and hidden (string) order. This is the paradigm of a symmetry-protected topological phase. It concerns a different Hamiltonian and does not by itself establish a uniformly gapped interpolation to the Heisenberg chain.
- Den Nijs–Rommelse and Kennedy–Tasaki clarified the hidden $\mathbb{Z}_2\times\mathbb{Z}_2$ order and its detection.`,
    claim: r`**OpenAI, [“The periodic spin-one Haldane gap”](${OAI}preprints/The-periodic-spin-one-Haldane-gap-September-24-2026/paper.pdf)** (OpenAI Math Release on GitHub, not on arXiv; public 6 October 2026).

What it claims:
- A uniform positive gap, with explicit length-independent bounds, for the pure bilinear spin-1 chain on even periodic rings.
- The argument combines spatial-moment bounds with two finite thermal initializations checked by a supplied numerical verifier.
- A companion, [“A boundary-field gap for the spin-one Heisenberg chain”](${OAI}preprints/A-boundary-field-gap-for-the-spin-one-Heisenberg-chain-September-24-2026/paper.pdf), treats odd open chains with endpoint field $h=3/5$. This is a boundary-selected variant, not the periodic benchmark.

Caveats:
- OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. No Lean formalization is listed, and the README states that the finite checks do not replace the analytic uniform-gap argument.
- Hal Tasaki's expository notes of October 2026 report a careful study of the analytic argument and conclude that it proves the conjecture in the standard periodic formulation; they state that the computer-assisted estimates were not independently checked ([notes](https://haltasaki.github.io/writings/AI/OpenAI_Haldane.html)). These are a single expert's notes, not a refereed assessment.
- Tasaki then used the same machinery and the imported numerical inputs to prove uniqueness of the translation-invariant ground state of the infinite chain and convergence of finite-chain ground states (v1 25 October 2026; v2 of 27 October 2026, which first proves the uniqueness statement) ([arXiv:2610.34330](https://arxiv.org/abs/2610.34330v2)). This is an extension, not an independent verification.
- Grover extended the underlying “purity bootstrap” to higher dimensions, nearly degenerate sectors, fermions and tensor-network states, with new finite-size certificates (5 November 2026) ([arXiv:2611.07400](https://arxiv.org/abs/2611.07400v1)). It does not re-check the spin-1 certificates.
- Sirui Lu reports reproducing and verifying independently, in exact arithmetic, all the finite trace computations and matrix-product trial contractions of the OpenAI proof (8 November 2026, v1) ([arXiv:2611.11049](https://arxiv.org/abs/2611.11049v1)). Recasting the argument in tensor-network diagrams, Lu improves the bound from the same finite inputs to $\Delta_L>0.0729$ for every even $L\ge36$, and certifies uniform gaps for seven more reflection-positive chains and ladders. A Lean 4 formalization proves the spin-1 ring gap. Its remaining hypotheses are the short-ring integer trace totals for $5\le n\le12$, which were checked in exact arithmetic outside Lean. The formalization is therefore not complete, and the build was not rerun here.
- Richards-Smith (29 November 2026, v1) gives a second Lean 4 formalization of the purity-bootstrap deduction for the pure chain: a unique ground state and a gap above $\log(20)/784\approx0.0038$ on every even ring $L\ge2304$, with 18 finite thermal-trace enclosures ($4\le n\le12$) and one $L=72$ trial vector as premises certified outside Lean ([arXiv:2611.39275](https://arxiv.org/abs/2611.39275v1)). With new finite inputs and an axial $D_4$ symmetry reduction replacing the cyclic permutation of spin axes, the same argument proves a gap above $\log(20)/368\approx0.0081$ on every even ring $L\ge896$ with single-ion anisotropy $D=1/4$ (and $|D-1/4|\le10^{-7}$), and above $\log(20)/736$ for $|D-1/4|\le10^{-6}$, $L\ge1792$; this lies outside the statement, which fixes $D=0$. The isotropic formalization is not complete, and the build was not rerun here.
- The analytic argument has thus drawn favourable expert engagement, and the finite certificates have been reproduced independently. The manuscript has not been peer reviewed. Hence “Claimed solved” rather than “Solved”.`,
    refs: [
      { label: "Lu, 'Bridging Gaps with Tensor Networks: From the Haldane Gap and Beyond' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.11049v1" },
      { label: "Richards-Smith, 'A uniform Haldane gap bound for the spin-1 Heisenberg chain with single-ion anisotropy near D/J=1/4' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.39275v1" },
      { label: "Tasaki, 'OpenAI's proof of the Haldane gap in the S=1 antiferromagnetic Heisenberg chain' (expository notes, October 2026)", url: "https://haltasaki.github.io/writings/AI/OpenAI_Haldane.html" },
      { label: "Tasaki, 'On the uniqueness of translation-invariant ground states of the S=1 Heisenberg and J–D antiferromagnetic chains' (2026 preprint, v2)", url: "https://arxiv.org/abs/2610.34330v2" },
      { label: "Grover, 'Extensions of the Haldane gap proof: higher dimensions, near degeneracy, fermions and tensor-network states' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.07400v1" },
      { label: "OpenAI, 'The periodic spin-one Haldane gap' (OpenAI Math Release manuscript, dated 24 September 2026; public 6 October 2026)", url: `${OAI}preprints/The-periodic-spin-one-Haldane-gap-September-24-2026/paper.pdf` },
      { label: "Hastings, 'Lieb–Schultz–Mattis in higher dimensions', PRB 69, 104431 (2004)", url: "https://doi.org/10.1103/PhysRevB.69.104431" },
      { label: "Tasaki, online lectures (index page; includes the webinar 'Haldane conjecture, valence-bond picture, SPT phases and all that in quantum spin chains', February 2025)", url: "https://haltasaki.github.io/OL/" },
    ] },

  { id: "M6", cat: "spectral", horizon: "incremental", status: "improved",
    reviewedAt: "2026-11-16",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Every gapped local translation-invariant 1D spin or fermion Hamiltonian with a unique ground state has a stable gap under local perturbations of each fixed range, with a perturbation radius depending on the range; unstable 1D gaps are fine-tuned. Counterexamples: unstable gaps without translation invariance in every dimension, and fine-tuned translation-invariant ones in d ≥ 2.", url: "https://arxiv.org/abs/2611.06528v1", date: "2026-11-04", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Local topological quantum order proved for the hexagonal and Lieb-lattice AKLT models via the Kennedy–Lieb–Tasaki polymer representation, giving stability of their separately established spectral gaps under small perturbations of sufficient decay.", url: "https://arxiv.org/abs/2605.12184v3", date: "2026-05-18", version: "v3" },
      { kind: "preprint", role: "progress", summary: "Infinite-volume gap stability and quasi-local ground-state transport for gapped free fermions (pairing allowed) under weak even many-body perturbations, with polynomial decay $\\varpi>2d$ and linear gap loss. Refines the known weakly interacting fermion class rather than opening a new family.", url: "https://arxiv.org/abs/2610.40299v1", date: "2026-10-29", version: "v1" },
    ],
    provenance: [
      { summary: "Teufel reports using ChatGPT Pro (GPT-5.6 Sol) to explore and critically examine arguments and literature, and GPT-6 Astra to check and polish the final version; the author reviewed the result.", url: "https://arxiv.org/abs/2610.40299v1", version: "v1" },
      { summary: "Li and Zou state that ChatGPT was used to get a large part of the results, and that they verified the results and take full responsibility for the content.", url: "https://arxiv.org/abs/2611.06528v1", version: "v1" },
    ],
    title: "Gap stability beyond controlled classes",
    statement: r`Extend verifiable bulk-gap stability criteria to a specified interacting lattice family outside current theorems. Fix the unperturbed gap, ground-space assumptions and interaction-decay norm, and prove a system-size-independent perturbation radius preserving a positive bulk gap.`,
    definition: r`**Gap stability** is the property that a spectral gap survives the addition of small local perturbations, uniformly in system size. It underpins the very notion of a gapped quantum phase of matter: if the gap can close under arbitrarily small perturbations, “gapped phase” is not well defined. The question is to extend verifiable stability criteria to a specified interacting family not covered by current theorems.

The founding result is the Bravyi–Hastings–Michalakis theorem for geometrically local commuting-projector Hamiltonians satisfying its topological-order conditions, including toric-code-type examples, J. Math. Phys. 51, 093512 (2010), [arXiv:1001.0344](https://arxiv.org/abs/1001.0344).`,
    progress: r`- Michalakis and Zwolak extend stability to frustration-free systems with local topological order and local-gap assumptions ([arXiv:1109.1588](https://arxiv.org/abs/1109.1588)).
- Later work of Nachtergaele, Sims and Young develops further bulk and quasi-local stability tools ([arXiv:1810.02428](https://arxiv.org/abs/1810.02428)). These are different sets of sufficient hypotheses, not a theorem for every frustration-free gapped model.
- Hastings, Koma and De Roeck–Salmhofer treated weakly interacting fermions; De Roeck–Salmhofer allow polynomial decay.
- On 29 October 2026 (v1), Teufel proved gap stability directly in infinite volume for gapped free-fermion systems, pairing terms included, under weak even many-body perturbations ([arXiv:2610.40299](https://arxiv.org/abs/2610.40299v1)). Hopping, pairing and interaction terms may decay polynomially, with exponent $\varpi>2d$ for two-site terms. The proof also gives a quasi-local spectral flow with matching locality, and the gap loss is linear in the coupling. The advance is in the infinite-volume formulation, the ground-state transport and the quantitative estimates, not a new uncovered family.
- Jackson, Nachtergaele and Young prove local topological quantum order for the AKLT models on the hexagonal and Lieb lattices, which gives stability of their spectral gaps under small perturbations of sufficient decay ([arXiv:2605.12184](https://arxiv.org/abs/2605.12184v3)). These are named interacting 2D families that the stability criteria did not cover before.
- Li and Zou (4 November 2026, v1) prove that in one dimension every gapped local translation-invariant Hamiltonian with a unique ground state, for spins or fermions, has a stable gap ([arXiv:2611.06528](https://arxiv.org/abs/2611.06528v1)). The perturbations are local, not necessarily translation-invariant, and of fixed range $R$; the perturbation radius depends on $R$ but not on system size. An unstable 1D gap must therefore break translation invariance and be fine-tuned. They also construct gapped Hamiltonians with a unique ground state and an unstable gap in every dimension, and fine-tuned translation-invariant ones in every dimension $d\ge2$.`,
    residual: r`Residual targets include quantitatively weaker decay assumptions, perturbation radii uniform in the perturbation range, and a chosen family in dimension $d\ge2$ not covered by an existing criterion; the Li–Zou counterexamples show that locality and translation invariance alone do not suffice there. They must be checked against later stability theorems: neither degeneracy nor frustration alone puts a model outside all known results.

A precise target specifies, for example, a weighted interaction norm with an explicit power-law exponent, and distinguishes an infinite-volume bulk gap from gaps of finite regions with physical edges. Stability of a low-energy band is not the same as keeping every finite-volume ground-state splitting zero.`,
    refs: [
      { label: "Teufel, 'Bulk gap stability and spectral flow for fermions with weak long-range interactions' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.40299v1" },
      { label: "Li & Zou, 'Stability of energy gap of macroscopic quantum matter' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.06528v1" },
      { label: "Jackson, Nachtergaele & Young, 'Local Topological Quantum Order and Spectral Gap Stability for the AKLT Models on the Hexagonal and Lieb Lattices' (2026 preprint, v3)", url: "https://arxiv.org/abs/2605.12184v3" },
      { label: "Bravyi, Hastings, Michalakis, 'Topological quantum order: stability under local perturbations', J. Math. Phys. 51, 093512 (2010)", url: "https://arxiv.org/abs/1001.0344" },
      { label: "Michalakis & Zwolak, 'Stability of frustration-free Hamiltonians', Comm. Math. Phys. 322 (2013)", url: "https://arxiv.org/abs/1109.1588" },
      { label: "Nachtergaele, Sims & Young, 'Quasi-locality bounds for quantum lattice systems. Part I. Lieb–Robinson bounds, quasi-local maps, and spectral flow automorphisms', J. Math. Phys. 60 (2019)", url: "https://arxiv.org/abs/1810.02428" },
    ] },

  { id: "M7", cat: "spectral", horizon: "incremental", status: "improved",
    reviewedAt: "2026-11-16",
    title: "Spectral gaps of PEPS parent Hamiltonians",
    statement: r`For a stated two-dimensional PEPS tensor class, give verifiable sufficient tensor or boundary-state conditions implying a system-size-independent bulk gap of its parent Hamiltonian, with an explicit lower bound.`,
    definition: r`**PEPS parent Hamiltonians**: projected entangled-pair states (PEPS) are the two-dimensional generalization of matrix product states (MPS), and each family comes with a “parent Hamiltonian” having the PEPS as ground state. The question is which verifiable tensor or boundary conditions imply that this parent Hamiltonian has a system-size-independent bulk gap, with an explicit lower bound.

Whether the parent Hamiltonian is gapped in the thermodynamic limit controls whether the state represents a stable gapped phase. Review: Cirac, Pérez-García, Schuch and Verstraete, Rev. Mod. Phys. 93, 045003 (2021), [arXiv:2011.12127](https://arxiv.org/abs/2011.12127).`,
    progress: r`- Injective MPS have gapped parent Hamiltonians, with the appropriate boundary and interaction-length conventions.
- In 2D, ordinary injectivity gives parent-state uniqueness under its hypotheses (Pérez-García, Verstraete, Wolf and Cirac, [arXiv:0707.2260](https://arxiv.org/abs/0707.2260)), whereas G-injective PEPS deliberately accommodate topological ground-state degeneracy, including on a torus (Schuch, Cirac and Pérez-García, [Ann. Phys. 325 (2010); arXiv:1001.3807](https://arxiv.org/abs/1001.3807)). Neither property by itself supplies a uniform 2D gap.
- Additional boundary-factorization or finite-size conditions yield positive results in controlled classes (for example Kastoryano, Lucia and Pérez-García, [arXiv:1709.07691](https://arxiv.org/abs/1709.07691)).
- For the spin-3/2 AKLT model on the hexagonal lattice, Lemm, Sandvik and Wang ([arXiv:1910.11810](https://arxiv.org/abs/1910.11810)) and Pomata and Wei ([arXiv:1911.01410](https://arxiv.org/abs/1911.01410)) proved a uniform gap by combining a rigorous finite-size criterion with numerical input.
- Kastoryano (23 September 2026, v1) gives a sufficient condition on the response of overlapping PEPS boundary states to cutting bonds, which implies the approximate-factorization criterion and hence a uniform parent-Hamiltonian gap ([arXiv:2609.27993](https://arxiv.org/abs/2609.27993v1)). For Ising PEPS it reduces to a Dobrushin–Shlosman-type condition, and the gap then also requires compatible injective regional contractions. For the hexagonal AKLT model it gives an analytic proof of the uniform gap, without numerical input. The factorization constants are explicit, but no explicit numerical gap bound is stated. A Lean certificate checks the scalar Kotecký–Preiss estimate and the counting lemmas, not the quantum reduction.`,
    residual: r`Undecidability of the unrestricted Hamiltonian gap problem (U1) is important background, not automatically a theorem for each promised PEPS class: a reduction must preserve that class's assumptions. A successful sufficient certificate may leave other instances undecided.

A precise target specifies tensor conditioning, boundary locality and the meaning of any transfer-operator gap, rather than treating correlation length alone as a complete criterion. After Kastoryano's boundary-response criterion, open targets include an explicit numerical gap bound for the hexagonal AKLT model from it, and its verification for other named classes.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "A boundary-response condition on overlapping PEPS boundary states implies approximate factorization and a uniform parent-Hamiltonian gap; it reduces to a Dobrushin–Shlosman-type condition for Ising PEPS and gives an analytic proof of the uniform gap of the spin-3/2 hexagonal AKLT model. A Lean certificate covers the scalar Kotecký–Preiss and counting estimates, not the quantum reduction.", url: "https://arxiv.org/abs/2609.27993v1", date: "2026-09-23", version: "v1" },
    ],
    provenance: [
      { summary: "Kastoryano reports extensive use of frontier AI models; Proposition 5.8 relies on automated counting, and a Lean certificate checks the scalar Kotecký–Preiss estimate and the counting lemmas.", url: "https://arxiv.org/abs/2609.27993v1", version: "v1" },
    ],
    refs: [
      { label: "Cirac, Pérez-García, Schuch & Verstraete, 'Matrix product states and projected entangled pair states: Concepts, symmetries, and theorems', Rev. Mod. Phys. 93, 045003 (2021)", url: "https://arxiv.org/abs/2011.12127" },
      { label: "Pérez-García, Verstraete, Wolf, Cirac, 'PEPS as unique ground states of local Hamiltonians', QIC 8 (2008)", url: "https://arxiv.org/abs/0707.2260" },
      { label: "Schuch, Cirac & Pérez-García, 'PEPS as ground states: Degeneracy and topology', Ann. Phys. 325, 2153–2192 (2010)", url: "https://arxiv.org/abs/1001.3807" },
      { label: "Kastoryano, Lucia & Pérez-García, 'Locality at the boundary implies gap in the bulk for 2D PEPS', Comm. Math. Phys. 366, 895–926 (2019)", url: "https://arxiv.org/abs/1709.07691" },
      { label: "Lemm, Sandvik & Wang, 'Existence of a Spectral Gap in the Affleck-Kennedy-Lieb-Tasaki Model on the Hexagonal Lattice', PRL 124, 177204 (2020)", url: "https://arxiv.org/abs/1910.11810" },
      { label: "Pomata & Wei, 'Demonstrating the AKLT spectral gap on 2D degree-3 lattices', PRL 124, 177203 (2020)", url: "https://arxiv.org/abs/1911.01410" },
      { label: "Kastoryano, 'Spectral Gap of the Hexagonal AKLT Model via Boundary-State Factorization' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.27993v1" },
    ] },

  { id: "M8", cat: "spectral", horizon: "sharp",
    title: "Quantum unique ergodicity on negatively curved surfaces",
    statement: r`For every compact connected smooth surface without boundary and with strictly negative curvature, does every sequence of normalized Laplace eigenfunctions with eigenvalues tending to infinity have Liouville semiclassical measure, including arbitrary choices within degenerate eigenspaces?`,
    definition: r`**Quantum unique ergodicity** (QUE), conjectured by Rudnick and Sarnak, is the statement that on a compact negatively curved surface the full sequence of Laplace eigenfunctions equidistributes in phase space at high energy, with no exceptional sparse subsequences and in particular no strong scarring. The question is whether this holds on every such surface, including arbitrary choices within degenerate eigenspaces.

Quantum ergodicity asks how eigenfunctions of a system with chaotic classical limit distribute in phase space. The Shnirelman–Zelditch–Colin de Verdière theorem says that for an ergodic classical flow, a density-one subsequence of eigenfunctions equidistributes; QUE is the stronger statement. Standard reference: Rudnick and Sarnak, Comm. Math. Phys. 161 (1994), [doi:10.1007/BF02099418](https://doi.org/10.1007/BF02099418).`,
    progress: r`- QUE is a theorem in the arithmetic setting. Lindenstrauss proved arithmetic QUE for Hecke–Maass forms on congruence surfaces using measure rigidity for the diagonal action ([doi:10.4007/annals.2006.163.165](https://doi.org/10.4007/annals.2006.163.165)); Soundararajan removed a remaining escape-of-mass issue, and Holowinsky–Soundararajan proved the holomorphic analogue (mass equidistribution for holomorphic Hecke eigenforms). These rely crucially on the extra Hecke symmetries.
- Ergodicity alone is insufficient: Hassell proved that the Bunimovich stadium is not QUE for almost every aspect ratio ([arXiv:0807.0666](https://arxiv.org/abs/0807.0666)). Such billiards are not compact boundaryless negatively curved surfaces.
- Entropy bounds (Anantharaman, [doi:10.4007/annals.2008.168.435](https://doi.org/10.4007/annals.2008.168.435)) constrain possible exceptional measures but do not force Liouville measure.
- Dyatlov–Jin for compact hyperbolic surfaces ([arXiv:1705.05019](https://arxiv.org/abs/1705.05019)) and Dyatlov–Jin–Nonnenmacher for surfaces with Anosov geodesic flow, including variable negative curvature ([arXiv:1906.08923](https://arxiv.org/abs/1906.08923)), prove that every semiclassical measure has full support on the cosphere bundle. This excludes concentration on a single closed geodesic or other proper closed invariant set, but full support is still much weaker than equality with Liouville measure.`,
    residual: r`The restricted geometric question stated here remains open: arithmetic QUE for specially chosen Hecke eigenbases does not settle every eigenfunction sequence on every compact negatively curved surface. Related: M9, M10.`,
    refs: [
      { label: "Rudnick & Sarnak, 'The behaviour of eigenstates of arithmetic hyperbolic manifolds', Comm. Math. Phys. 161 (1994)", url: "https://doi.org/10.1007/BF02099418" },
      { label: "Lindenstrauss, 'Invariant measures and arithmetic quantum unique ergodicity', Ann. of Math. 163 (2006)", url: "https://doi.org/10.4007/annals.2006.163.165" },
      { label: "Anantharaman, 'Entropy and the localization of eigenfunctions', Ann. of Math. 168 (2008)", url: "https://doi.org/10.4007/annals.2008.168.435" },
      { label: "Hassell, 'Ergodic billiards that are not quantum unique ergodic' (with an appendix by Hassell and Hillairet), Ann. of Math. 171, 605–618 (2010)", url: "https://arxiv.org/abs/0807.0666" },
      { label: "Dyatlov & Jin, 'Semiclassical measures on hyperbolic surfaces have full support', Acta Math. 220 (2018)", url: "https://arxiv.org/abs/1705.05019" },
      { label: "Dyatlov, Jin & Nonnenmacher, 'Control of eigenfunctions on surfaces of variable curvature', J. Amer. Math. Soc. 35 (2022)", url: "https://arxiv.org/abs/1906.08923" },
      { label: "Dyatlov, 'Quantum Ergodicity in Theorems and Pictures', Notices Amer. Math. Soc. 70(10) (2023)", url: "https://www.ams.org/journals/notices/202310/noti2801/noti2801.html" },
    ] },

  { id: "M9", cat: "spectral", horizon: "programme",
    title: "Bohigas–Giannoni–Schmit conjecture",
    statement: r`Establish random-matrix local spectral statistics for an explicitly specified class of quantized chaotic Hamiltonians. A first target is unfolded two-point GOE statistics for a stated class of time-reversal-invariant, non-arithmetic negatively curved surfaces, with symmetry sectors, averaging and the high-energy limit fixed.`,
    definition: r`**The Bohigas–Giannoni–Schmit (BGS) conjecture** (1984) states that the local energy-level statistics of a quantum system whose classical dynamics is chaotic follow the universal random-matrix ensembles (GOE, GUE or GSE depending on time-reversal and spin symmetry). It is the central conjecture of quantum chaos, complementing the Berry–Tabor conjecture (Poisson statistics) for integrable systems (M21).

The question is to establish such statistics rigorously for an explicitly specified class of quantized chaotic Hamiltonians. Original paper: Bohigas, Giannoni and Schmit, PRL 52, 1 (1984), [doi:10.1103/PhysRevLett.52.1](https://doi.org/10.1103/PhysRevLett.52.1).`,
    progress: r`- The semiclassical periodic-orbit approach gives a physicist's derivation of the random-matrix form factor as a power series in time. Müller, Heusler, Braun, Haake and Altland showed that families of pairs of periodic orbits reproduce the random-matrix spectral form factor to all orders ([doi:10.1103/PhysRevLett.93.014103](https://doi.org/10.1103/PhysRevLett.93.014103)). This argument uses orbit sum rules and long-orbit statistics; it does not by itself provide uniform error control for the spectral-statistics limit specified here.
- Random-matrix and certain graph or model results do not prove the general geometric BGS prediction. Conversely, a blanket assertion that no deterministic quantum-chaotic model has any rigorous statistic is too broad.`,
    residual: r`This is a programme until a concrete class, genericity hypothesis, unfolding, averaging window and statistic are chosen; arithmetic and symmetry-induced exceptions must be excluded explicitly. Two-point correlation, nearest-neighbour spacing and the full point process are different milestones.`,
    relations: [{ id: "M21", type: "related" }],
    refs: [
      { label: "Bohigas, Giannoni & Schmit, 'Characterization of chaotic quantum spectra and universality of level fluctuation laws', PRL 52, 1 (1984)", url: "https://doi.org/10.1103/PhysRevLett.52.1" },
      { label: "Müller, Heusler, Braun, Haake, Altland, 'Semiclassical foundation of universality in quantum chaos', PRL 93, 014103 (2004)", url: "https://doi.org/10.1103/PhysRevLett.93.014103" },
    ] },

  { id: "M10", cat: "spectral", horizon: "incremental",
    reviewedAt: "2026-10-26",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Optimal lower bound on the Kolmogorov–Sinai entropy of semiclassical measures for quantum cat maps on higher-dimensional tori whose dynamics splits over the rationals; the first such bound with several positive Lyapunov exponents. A quantum-map comparison, not a result for Laplacians on Anosov manifolds.", url: "https://arxiv.org/abs/2610.28026v1", date: "2026-10-20", version: "v1" },
    ],
    provenance: [
      { summary: "Ferrari-Dominguez reports using a large language model (Coder Gwen 3.8 27B NVFP4) only to correct typos and English mistakes, find references in the literature and review the results once they were written.", url: "https://arxiv.org/abs/2610.28026v1", version: "v1" },
    ],
    title: "Scars in the semiclassical limit",
    statement: r`For a specified Anosov quantum system, bound the mass that a semiclassical measure of exact eigenstates can assign to an unstable periodic orbit, and determine whether the bounds are attainable by exceptional subsequences.`,
    definition: r`**A quantum scar** is an enhancement of eigenfunction density along an unstable classical periodic orbit, first observed by Heller. In the semiclassical limit, the question is which invariant measures can arise as weak limits (“semiclassical measures”) of eigenfunction mass, and how much of that mass can sit on periodic orbits despite classical ergodicity.

The entry asks, for a specified Anosov quantum system, for bounds on that mass and whether they are attained by exceptional subsequences. This is distinct from many-body scars (B7).`,
    progress: r`- Entropy bounds constrain semiclassical concentration for Anosov flows, with constants and hypotheses depending on the geometry (Anantharaman and Nonnenmacher, [arXiv:math-ph/0610019](https://arxiv.org/abs/math-ph/0610019)); a universal unqualified one-half rule would overstate them.
- Explicit partially scarred eigenstates exist for quantum cat maps on the two-dimensional torus: along special values of Planck's constant, Faure, Nonnenmacher and De Bièvre construct eigenstates whose semiclassical measure is half Lebesgue and half the Dirac measure on any given periodic orbit ([arXiv:nlin/0207060](https://arxiv.org/abs/nlin/0207060)). Faure and Nonnenmacher then proved that for every hyperbolic automorphism of the two-torus the pure-point part of a semiclassical measure weighs at most as much as its Lebesgue part, hence at most $1/2$, which that construction attains ([arXiv:nlin/0304031](https://arxiv.org/abs/nlin/0304031)). For these maps the question of this entry, bound and attainability, is therefore settled. A quantum map is not a Laplace operator on a negatively curved surface, so these results do not settle M8.
- Quantum ergodicity already excludes a positive-density family converging to a fixed non-Liouville measure under its usual hypotheses.
- On 20 October 2026 (v1), Ferrari-Dominguez proved an optimal lower bound on the Kolmogorov–Sinai entropy of semiclassical measures of quantum cat maps on multidimensional tori, under the hypothesis that the dynamics splits over the rationals, using a conditional quantum dynamical entropy and the multiple Ehrenfest times of the dynamics ([arXiv:2610.28026](https://arxiv.org/abs/2610.28026v1)). By the author's account this is the first proof of the conjectured optimal entropy bound for a system with several positive Lyapunov exponents; weaker bounds were known (Rivière). It bounds the mass that can concentrate on periodic orbits for these maps; it is a quantum-map result and does not settle the Anosov-flow bounds or their attainability.`,
    residual: r`For quantum cat maps on the two-dimensional torus the sharp bound $1/2$ and its attainability are known (Faure–Nonnenmacher; Faure–Nonnenmacher–De Bièvre). The question remains open for Laplace eigenfunctions on manifolds with Anosov geodesic flow.

Meaningful residuals are exceptional zero-density sequences, sharp quantitative concentration bounds, or quasimodes with an explicitly specified spectral width. Finite-energy visual enhancement need not persist as a scarred limiting measure.`,
    refs: [
      { label: "Ferrari-Dominguez, 'Half-delocalization for semiclassical measures of split higher-dimensional quantum cat maps' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.28026v1" },
      { label: "Anantharaman & Nonnenmacher, 'Half-delocalization of eigenfunctions for the Laplacian on an Anosov manifold', Ann. Inst. Fourier 57 (2007)", url: "https://arxiv.org/abs/math-ph/0610019" },
      { label: "Faure, Nonnenmacher & De Bièvre, 'Scarred eigenstates for quantum cat maps of minimal periods', Comm. Math. Phys. 239 (2003)", url: "https://arxiv.org/abs/nlin/0207060" },
      { label: "Faure & Nonnenmacher, 'On the maximal scarring for quantum cat map eigenstates', Comm. Math. Phys. 245, 201–214 (2004)", url: "https://arxiv.org/abs/nlin/0304031" },
      { label: "Dyatlov, 'Quantum Ergodicity in Theorems and Pictures', Notices Amer. Math. Soc. 70(10) (2023)", url: "https://www.ams.org/journals/notices/202310/noti2801/noti2801.html" },
    ] },

  { id: "M11", cat: "spectral", horizon: "programme",
    archive: { kind: "merged", targets: ["C10"], reason: "Infinite-dimensional information is a shared programme, now collected under C10 with explicit resource constraints." },
    title: "Infinite-dimensional quantum information",
    statement: r`Background programme: formulate energy-constrained continuity, channel coding and resource-conversion tasks on infinite-dimensional systems with explicit domains, topologies and error guarantees. See C10 for the retained programme and its residual questions.`,
    definition: r`**Infinite-dimensional quantum information** is the extension of quantum information theory to continuous-variable and bosonic systems without finite truncation. Most of the theory is proved in finite dimensions and then applied by truncation, which is unsatisfactory: von Neumann entropy is not continuous on infinite-dimensional state space, capacities can be infinite without energy constraints, and unbounded observables raise domain questions that truncation hides.`,
    progress: r`- Energy-constrained continuity results (for example Shirokov, [arXiv:1512.09047](https://arxiv.org/abs/1512.09047)) and others provide substantial infinite-dimensional information theory. Continuity and compactness require hypotheses on the constraint Hamiltonian.
- Coding and converse statements depend on the exact energy constraint: a mean-energy condition alone can fail to support a strong converse, even for pure-loss classical communication (Wilde and Winter, [arXiv:1308.6732](https://arxiv.org/abs/1308.6732)).`,
    residual: r`The retained work is to establish quantitative statements under named energy, locality and preparation constraints, not to claim that infinite-dimensional information theory has no coherent framework. C10 collects these residuals, with specific channel tasks in C2 and C3 and domain questions in O1.`,
    refs: [
      { label: "Shirokov, 'Tight continuity bounds for the quantum conditional mutual information, for the Holevo quantity, and for capacities of quantum channels', J. Math. Phys. 58, 102202 (2017)", url: "https://arxiv.org/abs/1512.09047" },
      { label: "Wilde & Winter, 'Strong converse for the classical capacity of the pure-loss bosonic channel', Problems of Information Transmission 50 (2014)", url: "https://arxiv.org/abs/1308.6732" },
    ] },

  { id: "M12", cat: "spectral", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-11-30",
    claimStanding: [
      ["Claim", "Full solution of Simon's Problem 2: almost-sure pure-point spectrum throughout the spectrum at every fixed positive disorder, without exponential eigenfunction decay (OpenAI Math Release manuscript, dated 23 September 2026)."],
      ["Publication", "GitHub release, not on arXiv; not peer reviewed."],
      ["Our reading", "Claimed scope compared with the question on 17 October 2026 and again when Simon's target was restored on 10 November 2026; the proof was not checked here."],
      ["Lean", "Main theorem not formalized; OpenAI's formalization proves only the almost-sure spectrum as a set, not its pure-point type."],
      ["Independent assessment", "None found."],
    ],
    claim: r`OpenAI claims pure-point spectral type throughout the spectrum for every fixed positive uniform disorder ([manuscript](${OAI}preprints/Pure-Point-Spectrum-for-the-Two-Dimensional-Anderson-Model-at-Every-Positive-Disorder-September-23-2026/paper.pdf), dated 23 September 2026; public 6 October 2026). This matches Simon\'s original spectral-type question. It does not assert exponential eigenfunction decay, dynamical localization, or one probability-one event covering all disorder values. The Lean artifact formalizes the almost-sure spectrum only. Independent assessment is pending.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed almost-sure pure-point spectral type throughout the spectrum at every positive uniform disorder; exponential eigenfunction decay is explicitly not asserted. OpenAI GitHub manuscript, pending assessment.", url: `${OAI}preprints/Pure-Point-Spectrum-for-the-Two-Dimensional-Anderson-Model-at-Every-Positive-Disorder-September-23-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Conditional on the unchanged parts of the OpenAI manuscript: almost-sure pure-point spectrum at every fixed disorder for a class of regular single-site densities (Gaussian, Cauchy, beta, triangular, heavy-tailed). Extends the claimed argument beyond the uniform law; no independent check of the uniform case. Zenodo preprint, AI-written, no human review.", url: "https://doi.org/10.5281/zenodo.24404912", date: "2026-11-20" },
    ],
    provenance: [
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. Its Lean formalization proves only the almost-sure spectrum $[-4-\\lambda,4+\\lambda]$ (the manuscript writes $h$ for $\\lambda$), not the pure-point spectral type. This is OpenAI's account; the formalization was not rebuilt here.", url: `${OAI}lean/docs/261.md` },
      { summary: "The extension to regular densities (Zenodo, 20 November 2026) states that GPT-6.2 Astra wrote the replacement arguments, that Claude Opus 5.5 and Claude Fable 5.2 audited the dependence on the uniform law, reviewed the work and helped draft it, and that Claude Fable 5.2 alone rederived the two checked segments of the OpenAI manuscript. The author directed the work and takes responsibility for the claims.", url: "https://doi.org/10.5281/zenodo.24404912" },
    ],
    statusNote: "The standard problem restored here is Simon (2000), Problem 2: pure-point spectrum at every disorder. OpenAI claims this full spectral-type statement; exponential eigenfunction decay and dynamical localization are stronger residual questions. Independent assessment is pending.",
    title: "Two-dimensional Anderson localization at arbitrary disorder",
    statement: r`For $H_\lambda=-\Delta+\lambda V_\omega$ on $\ell^2(\mathbb Z^2)$ with independent potentials uniform on $[-1,1]$, prove that for every $\lambda>0$ the almost-sure spectrum is pure point throughout the spectrum. This is Simon\'s Problem 2 (2000); exponential decay of the eigenfunctions is a stronger companion target.`,
    definition: r`**Two-dimensional Anderson localization at arbitrary disorder** is the conjecture that the Anderson model $H_\lambda=-\Delta+\lambda V_\omega$ on the square lattice $\mathbb Z^2$, with i.i.d. uniform potential, has almost-surely pure point spectrum throughout the spectrum for every $\lambda>0$, however weak.

This is the full-spectrum two-dimensional localization question, not the three-dimensional delocalization problem M2. The fixed scalar, real i.i.d. model excludes magnetic, correlated and multi-orbital variants with different physics. Simon's 2000 list (Problem 2) asks only for dense pure point spectrum at every disorder ([Schrödinger operators in the twenty-first century](https://math.caltech.edu/SimonPapers/R40.pdf)); this is the reference target of the statement here. Exponential eigenfunction decay is recorded separately in the residual.`,
    progress: r`- Localization is proved in one dimension (for example Bucaj et al., [arXiv:1706.06135](https://arxiv.org/abs/1706.06135)) and at strong disorder or suitable spectral edges in higher dimensions. These results do not settle all energies at arbitrarily weak disorder on the square lattice.
- Hurtado's 2026 extension of the Ding–Smart method to non-identically distributed potentials yields localization at the bottom of the spectrum, not this universal energy range ([doi:10.1007/s00220-026-05559-8](https://doi.org/10.1007/s00220-026-05559-8)).
- OpenAI's Math Release (public 6 October 2026; a GitHub release, not an arXiv preprint) claims that for each fixed disorder width the square-lattice uniform-potential operator has almost-surely pure-point spectral type on all of $[-4-\lambda,4+\lambda]$ (the manuscript writes $h$ for $\lambda$ and takes the nearest-neighbour hopping operator as kinetic term), via fractional Green-function moments, resonant-cell estimates and a Simon–Wolff readout ([manuscript](${OAI}preprints/Pure-Point-Spectrum-for-the-Two-Dimensional-Anderson-Model-at-Every-Positive-Disorder-September-23-2026/paper.pdf)). The manuscript explicitly does not assert exponential eigenfunction decay, dynamical localization or one probability-one event for all disorders. Its Lean formalization proves only the almost-sure spectrum, not the pure-point type. The stated pure-point target is therefore claimed, pending assessment. This is Simon's Problem 2 as he formulated it, which the manuscript cites as its target; the stronger exponential-decay question is not claimed.
- A Zenodo preprint by an author writing as Neko2333OWO (20 November 2026) extends the OpenAI argument from the uniform law to a class of single-site densities: bounded, positive on finitely many intervals, with controlled logarithmic derivatives. The class includes the Gaussian, Cauchy, beta and triangular laws and laws without any finite moment. For each such law and each fixed $\lambda>0$ it claims an almost surely complete basis of eigenvectors, the spectrum being the support of $\lambda V_x$ plus $[-4,4]$, unbounded potentials included. The result is conditional on the parts of the OpenAI manuscript that it uses unchanged and lists in an appendix; only two of them were rederived, by an AI model, and no human expert has checked the argument. It adds nothing for the uniform law of the statement beyond the OpenAI claim, and it is no independent assessment of that claim ([doi:10.5281/zenodo.24404912](https://doi.org/10.5281/zenodo.24404912)).`,
    residual: r`Exponential localization of the eigenfunctions remains open, even granting the pure-point claim.

The stated target is spectral localization. A stronger, separate target is dynamical localization at every disorder:
- fractional-moment bounds uniform in energy over each compact interval $I$, which by the Aizenman–Molchanov and Aizenman–Graf framework give decay of the eigenfunction correlator (a fixed-energy bound followed by Simon–Wolff gives only the spectral type);
- hence $\sup_t\mathbb E\sum_x(1+|x|)^p|\langle\delta_x,e^{-itH}\chi_I(H)\delta_0\rangle|^2<\infty$ for every $p>0$ (some $p>0$ is already a useful sub-target);
- in its strong form, exponential decay of the eigenfunction correlator.

The OpenAI manuscript states that it asserts neither a bound uniform in energy nor a dynamical-localization theorem. The one-dimensional analogue is a theorem (Bucaj et al., [arXiv:1706.06135](https://arxiv.org/abs/1706.06135)).`,
    relations: [{ id: "M2", type: "related" }],
    refs: [
      { label: "OpenAI, 'Pure-Point Spectrum for the Two-Dimensional Anderson Model at Every Positive Disorder' (OpenAI Math Release manuscript, dated 23 September 2026; public 6 October 2026)", url: `${OAI}preprints/Pure-Point-Spectrum-for-the-Two-Dimensional-Anderson-Model-at-Every-Positive-Disorder-September-23-2026/paper.pdf` },
      { label: "Bucaj et al., 'Localization for the one-dimensional Anderson model via positivity and large deviations for the Lyapunov exponent', Trans. Amer. Math. Soc. 372 (2019) — one-dimensional baseline", url: "https://arxiv.org/abs/1706.06135" },
      { label: "Simon, 'Schrödinger operators in the twenty-first century' (2000), Problem 2", url: "https://math.caltech.edu/SimonPapers/R40.pdf" },
      { label: "Hurtado, 'Localization and Unique Continuation for Non-stationary Schrödinger Operators on the 2D Lattice', Comm. Math. Phys. 407, 64 (2026)", url: "https://doi.org/10.1007/s00220-026-05559-8" },
      { label: "Neko2333OWO, 'Pure-point spectrum of the two-dimensional Anderson model for regular single-site densities at every disorder strength', conditional extension of the OpenAI argument (Zenodo preprint, 20 November 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.24404912" },
    ] },

  { id: "M13", cat: "spectral", horizon: "sharp",
    title: "Sharp three-dimensional Lieb–Thirring constant",
    statement: r`For scalar Schrödinger operators $-\Delta+V$ on $L^2(\mathbb R^3)$, is the optimal constant in $\operatorname{Tr}(-\Delta+V)_-\le L_{1,3}\int_{\mathbb R^3}V_-(x)^{5/2}\,dx$ equal to its semiclassical value $L_{1,3}^{\mathrm{cl}}$?`,
    definition: r`**The Lieb–Thirring constant** $L_{1,3}$ is the optimal constant in $\operatorname{Tr}(-\Delta+V)_-\le L_{1,3}\int_{\mathbb R^3}V_-(x)^{5/2}\,dx$ for Schrödinger operators on $L^2(\mathbb R^3)$, where $V_-=\max\{-V,0\}$ and the trace is the sum of absolute values of the negative eigenvalues. The question is whether $L_{1,3}$ equals its semiclassical value $L_{1,3}^{\mathrm{cl}}$.

Fixing the kinetic-energy normalization and the first spectral moment makes this a concrete constant problem. It controls quantitative fermionic kinetic-energy inequalities and stability estimates. Survey: Schimmer, “The state of the Lieb–Thirring conjecture” (2022), [arXiv:2203.06051](https://arxiv.org/abs/2203.06051).`,
    progress: r`- General Lieb–Thirring inequalities and progressively improved bounds are available (for example Frank, Hundertmark, Jex and Nam, [arXiv:1808.09017](https://arxiv.org/abs/1808.09017)).
- The older conjecture giving a two-candidate formula for every dimension and exponent is partly disproved by Frank, Gontier and Lewin ([arXiv:2002.04964](https://arxiv.org/abs/2002.04964)), so it is not open as a whole.`,
    residual: r`The first-moment three-dimensional semiclassical equality remains open. Better certified upper bounds are useful partial progress, not a resolution.`,
    refs: [
      { label: "Frank, Gontier & Lewin, 'The nonlinear Schrödinger equation for orthonormal functions II: Application to Lieb–Thirring inequalities', Comm. Math. Phys. 384 (2021) — counterexamples to parts of the general conjecture", url: "https://arxiv.org/abs/2002.04964" },
      { label: "Frank, Hundertmark, Jex & Nam, 'The Lieb–Thirring inequality revisited', J. Eur. Math. Soc. 23 (2021)", url: "https://arxiv.org/abs/1808.09017" },
      { label: "Schimmer, 'The state of the Lieb–Thirring conjecture', in The Physics and Mathematics of Elliott Lieb (EMS, 2022)", url: "https://arxiv.org/abs/2203.06051" },
    ] },

  { id: "M14", cat: "spectral", horizon: "sharp", status: "improved",
    reviewedAt: "2026-11-08",
    title: "Lower bound of the refined Bessis–Moussa–Villani conjecture",
    statement: r`For $d\times d$ matrices $X,Y$ and integers $n,m\ge1$, let $\mathcal A_{n,m}(X,Y)=\binom{n+m}{n}^{-1}\sum_W\operatorname{Tr}W$, the sum running over all words $W$ with $n$ letters $X$ and $m$ letters $Y$. Equivalently, $\binom{n+m}{n}\mathcal A_{n,m}(X,Y)$ is the coefficient of $t^ns^m$ in $\operatorname{Tr}(tX+sY)^{n+m}$. Prove or disprove that $\mathcal A_{n,m}(e^\alpha,e^\beta)\ge\operatorname{Tr}e^{n\alpha+m\beta}$ for all Hermitian $\alpha,\beta$, every dimension $d$ and all $n,m$. The refinement also asserted $\mathcal A_{n,m}(A,B)\le\operatorname{Tr}A^nB^m$ for $A,B\ge0$; that half is false.`,
    definition: r`**The Bessis–Moussa–Villani (BMV) conjecture**, now Stahl's theorem, states that $t\mapsto\operatorname{Tr}e^{H-tK}$ with $H$ Hermitian and $K\ge0$ is the Laplace transform of a positive measure. Its interest for physics is that it constrains all derivatives of quantum partition functions. Lieb and Seiringer showed it is equivalent to the nonnegativity of every coefficient of $t\mapsto\operatorname{Tr}(A+tB)^p$ for $A,B\ge0$, J. Stat. Phys. 115, 185 (2004), [arXiv:math-ph/0210027](https://arxiv.org/abs/math-ph/0210027). Stahl proved it in Acta Math. 211 (2013), [arXiv:1107.4875](https://arxiv.org/abs/1107.4875).

Hägele's refinement, [IQOQI problem 40](https://oqp.iqoqi.oeaw.ac.at/refinement-of-the-bessis-moussa-villani-conjecture/), sandwiches the normalized coefficient $\mathcal A_{n,m}(A,B)$ between the clustered word $\operatorname{Tr}A^nB^m$ and the Trotter limit $\operatorname{Tr}\exp(n\log A+m\log B)$, with equality for commuting $A,B$. For $n=m=1$ the lower bound is the Golden–Thompson inequality, so it interpolates between Golden–Thompson and Stahl's positivity theorem.`,
    progress: r`- The word-by-word strengthening fails: single words in two positive definite letters can have negative trace (Hillar and Johnson, SIAM J. Matrix Anal. Appl. 23 (2002), [arXiv:math/0511411](https://arxiv.org/abs/math/0511411)). A proof of the lower bound must therefore use the average over words.
- The upper bound is false. On 20 March 2026 (v1), Cha gave the $3\times3$ positive semidefinite family $A_x=1\oplus xC$, $B_x=xC\oplus1$ with $C=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ and exact formulas at $(n,m)=(5,5)$. For $x=10^{-3}$ the average exceeds $\operatorname{Tr}A_x^5B_x^5$ ([arXiv:2603.19927v1](https://arxiv.org/abs/2603.19927v1)). An independent direct summation over all 252 words confirms the violation: $\operatorname{Tr}A_x^5B_x^5\approx3.20\times10^{-14}$ against an average of about $5.10\times10^{-14}$. Version 6 (5 September 2026), with Lee, shows the ratio of the average to $\operatorname{Tr}A^nB^m$ can be arbitrarily large ([arXiv:2603.19927v6](https://arxiv.org/abs/2603.19927v6)). These matrices are singular, so they say nothing about the lower bound.
- Dinh (18 May 2026, v1) explains the failure through spectral pinching. He proposes the corrected bound $\mathcal A_{n,m}(A,B)\ge\mathcal A_{n,m}(A,\mathcal E_A(B))$, where $\mathcal E_A$ pinches to the eigenspaces of $A$, and proves it for $m=2$ together with $\mathcal A_{n,2}(A,B)\le\operatorname{Tr}A^nB^2$ ([arXiv:2605.17782](https://arxiv.org/abs/2605.17782v1)). Dinh, Le and Vuong (22 October 2026, v1) prove the corrected pinching bound for all $n,m$ via a positive planar measure ([arXiv:2610.31851](https://arxiv.org/abs/2610.31851v1)). This is a different lower bound; it is not claimed to imply the trace-exponential one.
- Hägele (29 October 2026, v1) proves the lower bound for $\min(n,m)\le2$ in every dimension, for $d\le2$, and for $d=3$ with $n+m\le7$ ([arXiv:2611.00129](https://arxiv.org/abs/2611.00129v1)). All cases go through the stronger inequality $\mathcal A_{n,m}(A,B)\ge\operatorname{Tr}(A^{n/m}B)^m$, or its mirror image with $A,n$ and $B,m$ exchanged, followed by Araki–Lieb–Thirring. The $d=3$ cases $(n,m)=(3,3),(4,3)$ rest on an exact rational Bernstein-expansion certificate supplied as an ancillary program. Human refereeing is stated to be pending.`,
    residual: r`The lower bound is open in general. By Hägele's account the first open cases are $(n,m)=(3,3)$ and $(4,3)$ in dimension $d\ge4$, and $(4,4)$, $(5,3)$ in dimension $3$. Whether the stronger evenly-spread-word inequality $\mathcal A_{n,m}(A,B)\ge\operatorname{Tr}(A^{n/m}B)^m$ holds in general is also unsettled. Either a proof for all $d,n,m$ or a single counterexample would close the problem.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Explicit 3×3 counterexample to the upper bound at (n,m) = (5,5), x = 10⁻³, with closed formulas; confirmed by direct summation over all 252 words.", url: "https://arxiv.org/abs/2603.19927v1", date: "2026-03-20", version: "v1" },
      { kind: "preprint", role: "progress", summary: "One-parameter family with a shortest-bridge cost invariant; the ratio of the word average to Tr(AⁿBᵐ) is unbounded. Concerns only the upper bound.", url: "https://arxiv.org/abs/2603.19927v6", date: "2026-09-05", version: "v6" },
      { kind: "preprint", role: "progress", summary: "Lower bound proved for min(n,m) ≤ 2 in every dimension, for d ≤ 2, and for d = 3 with n+m ≤ 7 (exact certificate); general case open. AI-assisted, human refereeing pending.", url: "https://arxiv.org/abs/2611.00129v1", date: "2026-10-29", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Pinching explanation of the upper-bound failure; corrected pinching conjecture proved for m = 2, with the clustered upper bound for m = 2.", url: "https://arxiv.org/abs/2605.17782v1", date: "2026-05-18", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Corrected pinching conjecture proved for all symmetrized word averages via a positive planar measure; a different lower bound from the trace-exponential one.", url: "https://arxiv.org/abs/2610.31851v1", date: "2026-10-22", version: "v1" },
      { kind: "published", role: "progress", summary: "Proof of the BMV conjecture (Acta Math. 211, 2013): nonnegativity of the coefficients, weaker than the refined bounds.", url: "https://arxiv.org/abs/1107.4875" },
    ],
    provenance: [
      { summary: "Hägele declares that the derivations, the computer certificate and a draft of the text were developed with Claude Opus 5.5 (Anthropic), guided by the author. He states that the proofs were checked by a Claude Opus 5.5 assistant and a Gemini agent (the arXiv comment and the acknowledgements name the Gemini model differently), and that human verification is pending.", url: "https://arxiv.org/abs/2611.00129v1", version: "v1" },
      { summary: "Dinh, Le and Vuong report using ChatGPT for literature study, calculations, and exploring and checking arguments, and for manuscript preparation. They state that Dinh also used ChatGPT to examine the known counterexamples before formulating the corrected conjecture of arXiv:2605.17782. The authors state that they verified all statements and proofs.", url: "https://arxiv.org/abs/2610.31851v1", version: "v1" },
    ],
    refs: [
      { label: "Lieb & Seiringer, 'Equivalent forms of the Bessis-Moussa-Villani conjecture', J. Stat. Phys. 115 (2004)", url: "https://arxiv.org/abs/math-ph/0210027" },
      { label: "Stahl, 'Proof of the BMV conjecture', Acta Math. 211 (2013)", url: "https://arxiv.org/abs/1107.4875" },
      { label: "Eremenko, 'Herbert Stahl's proof of the BMV conjecture', Mat. Sbornik 206 (2015)", url: "https://arxiv.org/abs/1312.6003" },
      { label: "Hillar & Johnson, 'Eigenvalues of words in two positive definite letters', SIAM J. Matrix Anal. Appl. 23 (2002)", url: "https://arxiv.org/abs/math/0511411" },
      { label: "Hägele, 'Proof of the cases p ≤ 7 of the Lieb-Seiringer formulation of the Bessis-Moussa-Villani conjecture', J. Stat. Phys. 127 (2007)", url: "https://arxiv.org/abs/math/0702217" },
      { label: "Cha & Lee, 'One-parameter counterexamples to the refined Bessis-Moussa-Villani conjecture' (2026 preprint, v1 by Cha alone; v6)", url: "https://arxiv.org/abs/2603.19927v6" },
      { label: "Dinh, 'On the Failure of the Upper Bound in the Refined BMV Conjecture and a Pinching Correction' (2026 preprint, v1)", url: "https://arxiv.org/abs/2605.17782v1" },
      { label: "Dinh, Le & Vuong, 'Positive Planar Measures for Spectral Pinching and the Corrected BMV Conjecture' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.31851v1" },
      { label: "Hägele, 'On the lower bound of the refined Bessis–Moussa–Villani conjecture: proof of the cases S_{6,3} and S_{7,3} for 3x3 matrices' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.00129v1" },
      { label: "IQOQI Vienna Open Quantum Problems, problem 40: 'Refinement of the Bessis-Moussa-Villani conjecture' (D. Hägele, communicated by R. F. Werner)", url: "https://oqp.iqoqi.oeaw.ac.at/refinement-of-the-bessis-moussa-villani-conjecture/" },
    ] },

  { id: "M15", cat: "spectral", horizon: "sharp",
    reviewedAt: "2026-12-01",
    title: "Convexity of the ground-state energy in the number of electrons",
    statement: r`Let $H(V,N)=\sum_{j=1}^N\big(-\tfrac12\Delta_j+V(x_j)\big)+\sum_{1\le j<k\le N}|x_j-x_k|^{-1}$ act on antisymmetric wavefunctions of $N$ spin-1/2 electrons, with $V(x)=-\sum_{m=1}^M z_m/|x-R_m|$, positive integer charges $z_m$ and distinct positions $R_m\in\mathbb R^3$. With $E(V,N)=\inf\sigma(H(V,N))$ and $E(V,0)=0$, prove or disprove that $E(V,N)-E(V,N-1)\le E(V,N+1)-E(V,N)$ for every $N\ge1$, every $M\ge1$ and every choice of integer charges and positions.`,
    definition: r`**Convexity of the ground-state energy in $N$** means that the successive ionization energies $I_N=E(V,N-1)-E(V,N)\ge0$ never increase with $N$: removing the electrons of a molecule one at a time costs more and more. All experimental atomic curves are convex, and for non-interacting electrons convexity is automatic; the question is whether electron–electron correlation can break it. In density functional theory, convexity concerns the energy at fractional particle number, an issue first raised by Perdew, Parr, Levy and Balduz in 1982 (see [Lewin, C. R. Physique 26, 369–380 (2025)](https://doi.org/10.5802/crphys.249)).

Parr and Yang conjectured convexity for all atoms and molecules in their 1989 monograph; Lieb asked it for every external potential in his 1983 article on density functionals (Question 7, as recalled by Lewin); Simon's 1984 list states it for atoms as Problem 10A. Lewin poses it as Open Problem 2 in C. R. Physique 26, 369–380 (2025), [doi:10.5802/crphys.249](https://doi.org/10.5802/crphys.249), where he asks more broadly for the class of potentials $V$ for which convexity holds. The statement keeps the physical case of integer nuclear charges.`,
    progress: r`- Monotonicity, $E(V,N)\le E(V,N-1)$, holds for every potential vanishing at infinity, by the HVZ theorem. Convexity is the next property and does not follow from it.
- For atoms, $Z^{-7/3}E(-Z/|x|,\lambda Z)$ converges as $Z\to\infty$ to the Thomas–Fermi curve, which is convex in $\lambda$ (see [Lewin, C. R. Physique 26, 369–380 (2025)](https://doi.org/10.5802/crphys.249), Section 2.1.4). This leading-order statement does not control the order-one energy differences in the statement.
- Convexity fails for other interactions: Lieb gave a counterexample to the inequality at $N=2$ for a hard-core repulsion, and Ayers extended it to Riesz interactions $|x-y|^{-s}$ with $s>\log_34\approx1.26$, as recalled in Di Marino, Lewin and Nenna ([arXiv:2409.08632](https://arxiv.org/abs/2409.08632)). Further failures are known for harmonic models and the one-dimensional Hubbard chain.
- Di Marino, Lewin and Nenna gave the first Coulomb counterexample, J. Phys. Chem. A 128, 10697–10706 (2024), [arXiv:2409.08632](https://arxiv.org/abs/2409.08632). Six far-apart nuclei with small fractional charges $z_m\ll1$ give $E(V,3)>\tfrac12\big(E(V,2)+E(V,4)\big)$; they bind 2 or 4 electrons but not 3. The construction rests on their grand-canonical optimal transport analysis, Arch. Ration. Mech. Anal. 249, 12 (2025), [arXiv:2201.06859](https://arxiv.org/abs/2201.06859). It disproves Lieb's version for arbitrary potentials, works equally for bosons, and needs non-integer charges, so it does not touch the statement.
- Carvalho Corso (30 November 2026, v1) proves convexity in one dimension: for spinless fermions on the line with kinetic energy $-\Delta$, any external potential in $H^{-1}_{\rm unif}(\mathbb R)$ and any convex non-increasing pair interaction $w\ge0$, including $w(r)=1/r$, $E_{n+1}+E_{n-1}\ge2E_n$ for every $n$, so a potential that binds $n$ fermions also binds $n-1$ ([arXiv:2611.40980](https://arxiv.org/abs/2611.40980v1)). For $w=1/r$ the bound extends to spin-1/2 electrons. The proof discretizes the line, where the absence of fermionic signs in one dimension makes the Hamiltonian stoquastic, and combines the Di Marino–Lewin–Nenna interaction-averaging inequality with a discrete Prékopa–Leindler inequality to show that $\mathrm{Tr}\,e^{-\beta H_n}$ is log-concave in $n$. It is the first positive result for a general class of potentials and interactions in the quantum setting, but the attractive one-dimensional Coulomb potential $-z/|x|$ is not in its class, and the three-dimensional statement asked here, where fermionic signs do not disappear, is untouched. An exact-diagonalization check of the lattice theorem, run here on chains of up to nine sites, found no violation.`,
    residual: r`Open in general for integer-charge nuclei, including the full single-atom case ($M=1$, Simon's form). A proof for atoms alone would be substantial partial progress. The one-dimensional proof of Carvalho Corso (November 2026) uses the absence of fermionic signs and does not extend to dimension two or more. A counterexample with integer charges, for instance an adaptation of the far-apart construction, would close the problem negatively. Lewin's broader question, characterizing all potentials $V$ for which convexity holds, goes beyond this statement.`,
    evidence: [
      { kind: "published", role: "progress", summary: "First Coulomb counterexample: six far-apart nuclei with small fractional charges, N = 3 above the average of N = 2 and N = 4. Disproves the all-potential version, not the integer-charge statement.", url: "https://doi.org/10.1021/acs.jpca.4c06345", date: "2024-11-27" },
      { kind: "preprint", role: "progress", summary: "Convexity of the ground-state energy in the particle number for 1D fermions with any H^{-1}_unif external potential and any convex non-increasing interaction (including 1/r); binding n implies binding n−1. A one-dimensional model, not the 3D integer-charge statement.", url: "https://arxiv.org/abs/2611.40980v1", date: "2026-11-30", version: "v1" },
    ],
    provenance: [
      { summary: "Carvalho Corso states that the main arguments of the proof of Theorem 1.1 were suggested by a large language model (not named), that his contribution was to understand, simplify and rewrite them, and that the paper contains no LLM output.", url: "https://arxiv.org/abs/2611.40980v1", version: "v1" },
    ],
    relations: [{ id: "M1", type: "related" }, { id: "M16", type: "related" }],
    refs: [
      { label: "Lewin, 'Some open mathematical problems concerning charged quantum particles', C. R. Physique 26, 369–380 (2025), Open Problem 2", url: "https://doi.org/10.5802/crphys.249" },
      { label: "Di Marino, Lewin & Nenna, 'Ground state energy is not always convex in the number of electrons', J. Phys. Chem. A 128, 10697–10706 (2024)", url: "https://arxiv.org/abs/2409.08632" },
      { label: "Di Marino, Lewin & Nenna, 'Grand-canonical optimal transport', Arch. Ration. Mech. Anal. 249, 12 (2025)", url: "https://arxiv.org/abs/2201.06859" },
      { label: "Carvalho Corso, 'Ground-state energy is always convex in the number of electrons for one dimensional systems' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.40980v1" },
    ] },

  { id: "M16", cat: "spectral", horizon: "sharp",
    reviewedAt: "2026-11-08",
    title: "Isomerization without dissociation",
    statement: r`Consider a neutral Born–Oppenheimer molecule: $N=Z$ fermionic spin-1/2 electrons and $M\ge2$ classical nuclei with positive integer charges $z_m$, $Z=\sum_mz_m$. Its energy $E(Y)$ at nuclear positions $Y=(y_1,\dots,y_M)$ is the bottom of the spectrum of the electronic Hamiltonian plus the nuclear repulsion $\sum_{k<m}z_kz_m/|y_k-y_m|$. Let $Y_0,Y_1$ be two local minima of $E$, and let $c=\inf_\gamma\max_{t\in[0,1]}E(\gamma(t))$ over continuous paths $\gamma$ from $Y_0$ to $Y_1$. Assuming $c>\max\{E(Y_0),E(Y_1)\}$, prove that some min-maxing sequence of paths $\gamma_n$, with $\max_tE(\gamma_n(t))\to c$, keeps all nuclei in a fixed ball after a common translation: $|y_{n,j}(t)|\le R$ for all $j$, $n$ and $t$.`,
    definition: r`**An isomerization** is a reaction in which a molecule passes from one stable geometry to another made of the same atoms, as in HCN → CNH. On the Born–Oppenheimer energy surface it is a mountain-pass problem. The conjecture is that the optimal reaction never needs to break the molecule into separated fragments. Compactness of min-maxing paths then yields a transition state, a critical point at the mountain-pass level. Since $E$ is Lipschitz but need not be differentiable where the electronic ground state is degenerate, the critical point is meant in the generalized sense of Lewin's framework, in which the electronic state varies along the path: Lewin, Ann. Henri Poincaré 5, 477–521 (2004), [doi:10.1007/s00023-004-0176-6](https://doi.org/10.1007/s00023-004-0176-6).

The physical input is the van der Waals attraction between neutral fragments, which Lieb and Thirring proved; it makes neutral molecules bind at zero temperature (see [Lewin, C. R. Physique 26, 369–380 (2025)](https://doi.org/10.5802/crphys.249), Open Problem 3). The statement is Conjecture 1.2 of Anapolitanos and Lewin, Arch. Ration. Mech. Anal. 236, 505–576 (2020), [arXiv:1809.06110](https://arxiv.org/abs/1809.06110), and Open Problem 3 in Lewin, C. R. Physique 26, 369–380 (2025), [doi:10.5802/crphys.249](https://doi.org/10.5802/crphys.249).`,
    progress: r`- Lewin (2004) treated a molecule made of two rigid sub-molecules. Min-maxing paths are compact when the mountain-pass level differs from the lowest energy $e$ of the two fragments at infinity, or equals it only through a splitting into charged fragments; above $e$, a path leaving to infinity can be cut and reconnected. The hard case is the level $c=e$ reached by neutral fragments. He settled it for fragments with non-degenerate ground states and nonzero dipoles, using the fact that positive-energy critical points of the dipole–dipole interaction have Morse index at least two.
- Lewin, Ann. Henri Poincaré 7, 365–379 (2006), [doi:10.1007/s00023-005-0252-6](https://doi.org/10.1007/s00023-005-0252-6), treated a molecule with one free atom, as in HCN → CNH. The escaping atom has no average multipole, so only the attractive van der Waals force acts.
- Anapolitanos and Lewin (2020) proved that the distance between two rigid sub-molecules stays bounded, under assumptions on their multipole moments. Their proof combines the critical points and Morse indices of multipole interactions with an improved van der Waals expansion.
- Anapolitanos, Olivieri and Zalczer, J. Funct. Anal. 288, 110713 (2025), [arXiv:2212.11938](https://arxiv.org/abs/2212.11938), relaxed the assumptions on the sub-molecules' ground-state eigenspaces and allowed semirelativistic kinetic energy, still for two rigid fragments.`,
    residual: r`Every proved case freezes the internal geometry of at most two fragments, or moves a single atom; general flexible molecules are open. The difficult regime is dissociation into neutral fragments, where only multipole and van der Waals forces act. Anapolitanos and Lewin recall the separate conjecture that the lowest energy of two separated fragments is attained only with neutral fragments. Natural intermediate targets:
- one rigid and one flexible fragment, or three or more fragments;
- degenerate fragment ground states with vanishing low multipoles beyond the treated cases;
- an optimal path, not only a critical point, at the mountain-pass level.`,
    evidence: [
      { kind: "published", role: "progress", summary: "Boundedness of reaction paths for two rigid sub-molecules under multipole assumptions; transition state at the mountain-pass level. States the general compactness conjecture.", url: "https://doi.org/10.1007/s00205-019-01475-5", date: "2019-12-09" },
      { kind: "published", role: "progress", summary: "Extension to relaxed ground-state assumptions and semirelativistic kinetic energy, still two rigid fragments.", url: "https://doi.org/10.1016/j.jfa.2024.110713" },
    ],
    relations: [{ id: "M15", type: "related" }],
    refs: [
      { label: "Lewin, 'Some open mathematical problems concerning charged quantum particles', C. R. Physique 26, 369–380 (2025), Open Problem 3", url: "https://doi.org/10.5802/crphys.249" },
      { label: "Anapolitanos & Lewin, 'Compactness of molecular reaction paths in quantum mechanics', Arch. Ration. Mech. Anal. 236, 505–576 (2020)", url: "https://arxiv.org/abs/1809.06110" },
      { label: "Anapolitanos, Olivieri & Zalczer, 'On boundedness of isomerization paths for non- and semirelativistic molecules', J. Funct. Anal. 288, 110713 (2025)", url: "https://arxiv.org/abs/2212.11938" },
      { label: "Lewin, 'A mountain pass for reacting molecules', Ann. Henri Poincaré 5, 477–521 (2004)", url: "https://doi.org/10.1007/s00023-004-0176-6" },
      { label: "Lewin, 'Solution of a mountain pass problem for the isomerization of a molecule with one free atom', Ann. Henri Poincaré 7, 365–379 (2006)", url: "https://doi.org/10.1007/s00023-005-0252-6" },
    ] },

  // 16 November 2026: questions from the carte v2 map of the quant-ph corpus.
  { id: "M17",
    cat: "spectral",
    horizon: "sharp",
    reviewedAt: "2026-11-16",
    title: "Amoeba formula for two-dimensional open-boundary spectra",
    statement: r`Let $f(z_1,z_2)=\sum_{(m,n)\in S}a_{mn}z_1^mz_2^n$ be a Laurent polynomial with finite support $S\subset\mathbb Z^2$. For a bounded convex domain $\Omega\subset\mathbb R^2$ let $T_L$ be the open-boundary matrix $(T_L)_{x,y}=a_{x-y}$, $x,y\in L\Omega\cap\mathbb Z^2$, of size $N_L=|L\Omega\cap\mathbb Z^2|$. For $E\in\mathbb C$ let $R_E(\mu)=\int_{[0,2\pi]^2}\log|f(e^{\mu_1+i\theta_1},e^{\mu_2+i\theta_2})-E|\,\frac{d\theta}{(2\pi)^2}$ be the Ronkin function of $f-E$ and $\varphi(E)=\min_{\mu\in\mathbb R^2}R_E(\mu)$. Prove or disprove that, for $\Omega$ the unit disk, $\frac1{N_L}\log|\det(T_L-E)|\to\varphi(E)$ for almost every $E$, so that the eigenvalue counting measures of $T_L$ converge weakly to $\rho=\frac1{2\pi}\Delta\varphi$. Wang, Song and Wang (2022, Sec. IV) propose this identity, in the form of a generalized Szegő formula (their Eq. (34)), and state that they have no rigorous proof. Variant: determine for which convex polygons $\Omega$ the same limit holds, and identify the limit when it does not.`,
    definition: r`**Open-boundary spectra and the amoeba.** In one dimension the limit of the spectra of banded Toeplitz matrices $T_n(f)$ is known rigorously from classical work, and the physicists' generalized Brillouin zone (GBZ) is a reformulation of these results; de Bruijn and Hiltunen ([arXiv:2602.09734](https://arxiv.org/abs/2602.09734)) revisit the real open limit through the polar curve traced by the two middle roots of the symbol. The amoeba of a Laurent polynomial is the image of its zero set under $(z_1,z_2)\mapsto(\log|z_1|,\log|z_2|)$; the Ronkin function $R_E$ is convex and affine on each complementary component of the amoeba of $f-E$).

Wang, Song and Wang ([arXiv:2212.11743](https://arxiv.org/abs/2212.11743), PRX 14, 021011 (2024)) propose that the logarithmic (“Coulomb”) potential of the open-boundary spectrum in any dimension equals $\min_\mu R_E(\mu)$. They write that their proof of this identity (Eq. (24)) is incomplete “because the existence of the central hole of the amoeba is assumed”, and, for the general case (Eq. (34)), “we do not find a rigorous proof”; their concluding section states that “a fully rigorous proof of all our main results is of course desirable”. When a central hole exists, that is, when the winding of $f-E$ on some torus $|z_j|=e^{\mu_j}$ vanishes, the identity is expected from classical multidimensional Szegő theorems; the open case is $E$ in the support of $\rho$, where the skin effect occurs.

In dimension $d\ge2$ no general theorem on non-Hermitian multilevel Toeplitz eigenvalues is known to cover the regime of the two-dimensional skin effect, where $f(\mathbb T^2)$ has positive area.`,
    progress: r`- Wang, Song and Wang (December 2022; v3 30 April 2024; PRX 14, 021011 (2024)) state the amoeba formula, prove it for Hermitian systems and when a central hole exists, and support the general case numerically. Their numerics for the density of states show that a disk without boundary randomness already resembles the predicted density, whereas polygons can show the geometry-dependent skin effect unless boundary randomness is added ([arXiv:2212.11743](https://arxiv.org/abs/2212.11743v3)).
- Xiong, Xing and Hu (July 2024, v1) give a geometry-adaptive spectral-potential theory. They argue that the open-boundary spectrum for a given shape lies inside the amoeba spectrum, find that the two generally differ for polygonal cuts, and conjecture that for smooth boundaries such as a disk the spectra tend to the amoeba spectrum, a statement they call “difficult to prove rigorously” ([arXiv:2407.01296](https://arxiv.org/abs/2407.01296v1)).
- Wang, Pi, Liu, Li and Liu (2025; v3 6 November 2025) find, numerically and through strip generalized Brillouin zones, that there is “no uniform thermodynamic limit of OBC spectra” for some symbols on elongated rectangles, so the limit depends on the shape ([arXiv:2506.22743](https://arxiv.org/abs/2506.22743v3)).
- In one dimension, Kaneshiro and Peters (v2 24 March 2026; Phys. Rev. Research 8, 013292 (2026)) use the Wiener–Hopf factorization to give a rigorous foundation for the amoeba analysis of multiband chains ([arXiv:2511.11349](https://arxiv.org/abs/2511.11349v2)), and de Bruijn and Hiltunen (v2 26 August 2026) prove that the GBZ coincides with a polar curve on which the symbol is real, for banded Toeplitz matrices whose two middle roots trace a closed $C^1$ polar curve with the other roots strictly separated in modulus (hence a real open limit) ([arXiv:2602.09734](https://arxiv.org/abs/2602.09734v2)). Neither treats $d\ge2$.`,
    residual: r`No proof of the amoeba formula in dimension two was found, for any non-separable symbol with $f(\mathbb T^2)$ of positive area. Sub-targets:
- the upper bound $\limsup_L\frac1{N_L}\log|\det(T_L-E)|\le\varphi(E)$ for every convex $\Omega$; a natural route (not checked in the literature) is the invariance of the determinant under the diagonal similarity that replaces $f$ by $f(e^{\mu_1}z_1,e^{\mu_2}z_2)$, combined with singular-value distribution theorems for multilevel Toeplitz matrices;
- the matching lower bound, that is, no accumulation of exponentially small singular values, for one explicit non-separable symbol on the disk, for example $f=z_1+z_2+t\,(z_1z_2)^{-1}$;
- for polygons, a description of the shape-dependent limit; the numerics above indicate that it differs from $\frac1{2\pi}\Delta\varphi$ in general.`,
    evidence: [
      { kind: "conjecture",
        role: "progress",
        summary: "Proposes that the logarithmic potential of the open-boundary spectrum equals the minimum of the Ronkin function, in any dimension (generalized Szegő formula, Eq. 34). Proved for Hermitian systems and when the amoeba has a central hole; the general case is supported numerically. Published in PRX 14, 021011 (2024).",
        url: "https://arxiv.org/abs/2212.11743v3",
        date: "2024-04-30",
        version: "v3" },
      { kind: "preprint",
        role: "progress",
        summary: "Geometry-adaptive spectral-potential theory: for a given shape the open-boundary spectrum lies within the amoeba spectrum; the two generally differ for polygonal cuts; for smooth boundaries such as a disk convergence to the amoeba spectrum is conjectured, not proved.",
        url: "https://arxiv.org/abs/2407.01296v1",
        date: "2024-07-01",
        version: "v1" },
      { kind: "numerical",
        role: "progress",
        summary: "Strip generalized Brillouin zones; for some two-dimensional symbols the open-boundary spectra on rectangles depend on the aspect ratio, with no uniform thermodynamic limit. Analytical arguments and numerics, no general proof.",
        url: "https://arxiv.org/abs/2506.22743v3",
        date: "2025-11-06",
        version: "v3" },
      { kind: "preprint",
        role: "progress",
        summary: "One-dimensional multiband chains: Wiener–Hopf factorization gives a rigorous foundation for the amoeba (Ronkin) analysis and the generalized Szegő limit theorem. Published in Phys. Rev. Research 8, 013292 (2026). Dimension one only.",
        url: "https://arxiv.org/abs/2511.11349v2",
        date: "2026-03-24",
        version: "v2" },
    ],
    provenance: [],
    relations: [],
    refs: [
      { label: "Wang, Song & Wang, 'Amoeba Formulation of Non-Bloch Band Theory in Arbitrary Dimensions', PRX 14, 021011 (2024), Sec. IV",
        url: "https://arxiv.org/abs/2212.11743" },
      { label: "Xiong, Xing & Hu, 'Non-Hermitian skin effect in arbitrary dimensions: non-Bloch band theory and classification' (2024 preprint)",
        url: "https://arxiv.org/abs/2407.01296" },
      { label: "Wang, Pi, Liu, Li & Liu, 'General theory for geometry-dependent non-Hermitian bands' (2025 preprint, v3)", url: "https://arxiv.org/abs/2506.22743" },
      { label: "Kaneshiro & Peters, 'Wiener-Hopf factorization and non-Hermitian topology for Amoeba formulation in one-dimensional multiband systems', Phys. Rev. Research 8, 013292 (2026)",
        url: "https://arxiv.org/abs/2511.11349" },
    ] },

  { id: "M18",
    cat: "spectral",
    horizon: "sharp",
    status: "claimed-solved",
    reviewedAt: "2026-11-30",
    claimStanding: [
      ["Claim", "Two claimed full solutions: Han, analytic proofs of all three inequalities (Zenodo v1.1.0, 28 November 2026; proofs complete in v1.0.0, 27 November); Zhang, a computer-assisted proof of the third inequality completing his proofs of the first two (Zenodo v1.6.1, 28 November 2026; full range from v1.5.0)."],
      ["Publication", "Zenodo working papers, not on arXiv; not peer reviewed."],
      ["Our reading", "Both read in full on 30 November 2026. Han's three proofs were rederived step by step and no gap was found; in Zhang's, the contact identities, Schur bounds and certificate logic were rederived, and Appendices B–E (sign induction, Laurent identity, polynomial inequalities of the analytic regions, weak-coupling estimates) were checked numerically only."],
      ["Computation", "Zhang's certificate scripts were rerun here with identical output; independent diagonalizations found no violation of the inequalities."],
      ["Lean", "Partial: Zhang's Lean file formalizes only the finite weak-coupling statement; it compiles here with the standard axioms. Han's proof is not formalized."],
      ["Independent assessment", "None found beyond this catalogue's reading."],
    ],
    title: "Spectral inequalities for the quantum Rabi model",
    statement: r`(Lanuza 2025–2026, reformulating a conjecture of Braak 2011.) Let $H_R=\omega a^\dagger a+g\,\sigma_x(a+a^\dagger)+\Delta\,\sigma_z$ on $\ell^2(\mathbb N)\otimes\mathbb C^2$, with $\omega>0$, $g\neq0$ and $\Delta\in\mathbb R$. The parity $\Pi=-\sigma_z(-1)^{a^\dagger a}$ splits $H_R=H_+\oplus H_-$, and each block has simple discrete spectrum $E^\pm_0<E^\pm_1<\cdots$. Prove or refute that, for all $(g,\Delta)$ and all $n\ge0$,
$$-\omega\le E^+_n-E^-_n\le\omega,\qquad E^\pm_{n+1}-E^\pm_n\le2\omega,\qquad E^\pm_n\le\left(n+\tfrac12\right)\omega-\frac{g^2}{\omega},$$
with strict inequalities when $g\neq0$.`,
    definition: r`**Braak's conjecture.** The quantum Rabi model couples a two-level system to one bosonic mode. Its spectrum is not given in closed form, yet it shows regularities. Braak derived the spectrum of each parity sector as the zeros of a transcendental function, “Integrability of the Rabi Model”, PRL 107, 100401 (2011), [arXiv:1103.2461](https://arxiv.org/abs/1103.2461). In the form recalled by Lanuza, the conjecture concerns the counts $B^\pm_n=\#\{k:\ n\omega-g^2/\omega\le E^\pm_k<(n+1)\omega-g^2/\omega\}$ and states $0\le B^\pm_n\le2$ and $1\le B^\pm_n+B^\pm_{n+1}\le3$ for all $n$.

Lanuza reports violations at large $\Delta$, all in the odd sector $H_-$ (units $\omega=1$): $(g,\Delta)=(6,30)$ gives $B^-_4=B^-_5=2$; $(11.01,119)$ gives $B^-_1=B^-_2=B^-_3=2$; $(11.542,131.2)$ gives $B^-_1=3$. He proposes the three inequalities of the statement as a replacement, which “conjecturally hold across all parameter regimes”, and writes that proving them “exceeds the scope of this work” ([arXiv:2503.15572](https://arxiv.org/abs/2503.15572v3), abstract and main text, v3).`,
    progress: r`- Boutet de Monvel and Zielinski derived a three-term asymptotic expansion of the large eigenvalues ([arXiv:1711.03366](https://arxiv.org/abs/1711.03366)).
- Rudnick (November 2023, v2 May 2024) used it to prove a density-one version of Braak's conjecture: at fixed parameters, the bunching rule holds for almost all $n$ ([arXiv:2311.12622](https://arxiv.org/abs/2311.12622v2)). This says nothing about small $n$, where the counterexamples lie.
- Lanuza (v1 March 2025, v3 6 August 2026) proves a Weyl-type bound $|E^\pm_n-n\omega+g^2/\omega|\le|\Delta|$ after displacing the mode. It implies the three inequalities, and Braak's conjecture, for $|\Delta|\le\omega/2$. A variational argument (Appendix B) gives the $n=0$ case of the third inequality, with no restriction on $\Delta$ in the appendix. Gershgorin bounds give upper bounds on all levels that are useful only for $g\gg\omega$. For $\omega\ll|g|,|\Delta|$ a harmonic-oscillator approximation describes the low spectrum, without error bounds ([arXiv:2503.15572](https://arxiv.org/abs/2503.15572v3)).
- Malagutti and Parmeggiani (v1 January 2026, v4 21 August 2026) prove, in a perturbative model of the Rabi system, that Braak's conjecture holds for finite families of eigenvalues, using Rellich's analytic perturbation theory. They do not address the reformulated inequalities ([arXiv:2601.17924](https://arxiv.org/abs/2601.17924v4)).
- Zhang, "Partial Spectral Bounds for the Quantum Rabi Model" (Zenodo working paper v1.4.1, 27 November 2026, [doi:10.5281/zenodo.24591166](https://doi.org/10.5281/zenodo.24591166); submitted in [issue #27](https://github.com/jpbruneton/open_quantum_problems/issues/27); not peer reviewed) treats both parity blocks as $N+g(a+a^\dagger)-t(-1)^N$ with $t=\pm\Delta$, in units $\omega=1$. The gap inequality $E^\pm_{n+1}-E^\pm_n<2$ is proved for every $n$, every $g\neq0$ and every $\Delta$ by a commutator sum rule with trial vectors $(a^\dagger)^2\psi_k$ and $a^2\psi_k$. The parity-splitting inequality $|E^+_n-E^-_n|<1$ is proved for every $n$ by a Schur-complement comparison of finite truncations. The third inequality is proved analytically for $n=1$, by computer-assisted proofs for $n=2$ and $n=3$ (exact rational and Arb interval certificates, with the finite-dimensional variational statements formalized in Lean 4), and for every $n$ below an explicit coupling threshold that is extremely small, about $10^{-63}$ for $n=2$. The passage from finite certificates to the full operator is a written min–max argument.
- For this catalogue, the proof of the gap inequality was rederived without finding a gap. The parity-splitting proof was rederived in full, including the three technical lemmas (the positivity of two Gram differences, the finite-interval recurrence and the last odd interval) that v1.4.1 expanded in response to the review; their intermediate claims were also tested numerically without failure. The certificate scripts and the Lean files were rerun successfully. Independent diagonalizations with $g\le15$ and $|\Delta|\le200$, including Lanuza's three counterexample points, found no violation of any of the three inequalities.
- On 27 and 28 November 2026 Han and then Zhang deposited complete proofs of the third inequality, Han's analytic and Zhang's computer-assisted; both are recorded as claimed solutions below.`,
    claim: r`**Jing-Hong Han, “Analytic Spectral Bounds for the Quantum Rabi Model”** (Zenodo working paper [v1.1.0](https://doi.org/10.5281/zenodo.24622129), 28 November 2026; the complete proofs of the three inequalities are already in [v1.0.0](https://doi.org/10.5281/zenodo.24600572), deposited on 27 November 2026 at 18:55 UTC; submitted in [issue #33](https://github.com/jpbruneton/open_quantum_problems/issues/33); not peer reviewed).

What it claims:
- Analytic proofs of all three inequalities, for every $n$, every $g\neq0$ and every $\Delta$. The first rests on half-line interlacing and position and momentum sum rules, and in fact bounds every gap of the merged spectrum by $\omega$; the second on sum rules for $x^2$ and the dilation operator, the virial identity and Ky Fan concavity.
- For the third, an auxiliary parameter $\beta$ is added to each parity block so that the eigenvalues obey a first-order partial differential equation. Along its characteristics a stationary point keeps a vanishing gradient, the flow exists for all times, and the comparison with the strong-coupling and large-detuning limits excludes any level reaching $(n+\frac12)\omega-g^2/\omega$.
- Version 1.1.0 adds a bound on the merged spectrum, $E_k\le k\omega/2-g^2/\omega$, and cites Zhang's proof.

**Second proof: Yifan Zhang, “Spectral Bounds for the Quantum Rabi Model”** (Zenodo working paper [v1.6.1](https://doi.org/10.5281/zenodo.24618866), 28 November 2026; the full-range proof of the third inequality first appears in [v1.5.0](https://doi.org/10.5281/zenodo.24618201), deposited on 28 November 2026 at 04:06 UTC; comment on issue #33; not peer reviewed). It extends the working paper recorded on 27 November, whose proofs of the first two inequalities were rederived then, to the third inequality: strong coupling by a Dirichlet comparison, the levels $n\le16$ by exact Fock-pencil certificates, and the levels $n\ge17$ by a first-contact argument excluded through a Bargmann–Laurent identity and exact interval certificates. Zhang states that he developed it independently and that Han's paper appeared first.

Caveats:
- Both papers are Zenodo working papers, neither on arXiv nor peer reviewed. Hence “Claimed solved” rather than “Solved”.
- For this catalogue, Han's proofs of the three inequalities were rederived step by step, including the commutator identities behind the differential equation (also checked to 40 digits) and the transport equations along the characteristics; no gap was found. Kato's analytic perturbation theory is cited rather than reproved for the joint analyticity in three parameters.
- In Zhang's proof the contact identities, the Schur-complement bounds and the certificate logic were rederived. Four appendices were checked numerically only, without failure: the sign induction (Appendix B), the proof of the Laurent identity (Appendix C), the polynomial inequalities of the analytic regions (Appendix D) and the estimates of Appendix E. Both certificate scripts were rerun with identical output. The Lean file compiles with the standard axioms only, but formalizes only the finite weak-coupling statement, so no Lean verified badge applies.
- Independent diagonalizations ($0.1\le g\le8$, about 1,600 detunings per coupling, $n\le23$, both parities) found no violation. The third inequality is extremely tight at intermediate coupling, with margins near $2\times10^{-13}$ at $n=21$, $g=0.5$, so numerics alone cannot settle it.

This entry is closed to further proofs of the same statement; later submissions on it are not added, except a Lean formalization of a full proof.`,
    residual: r`If the claims hold, the three inequalities are settled for every level, coupling and detuning; what remains is independent expert assessment of the two working papers. A complete Lean formalization of either proof would also be new. Braak's original counting rule is false at large detuning, and no corrected form of it beyond the three inequalities has been proposed.`,
    evidence: [
      { kind: "preprint",
        role: "claimed-solution",
        summary: "Analytic proofs of the three inequalities for every n, every g ≠ 0 and every Δ (third inequality by a characteristic flow of a first-order equation for the eigenvalues), and a bound on the merged spectrum. Zenodo working paper v1.1.0 (proofs complete in v1.0.0, 27 November 2026); not peer reviewed.",
        url: "https://doi.org/10.5281/zenodo.24622129",
        date: "2026-11-28" },
      { kind: "preprint",
        role: "claimed-solution",
        summary: "Computer-assisted proof of the third inequality on the full parameter range (Dirichlet comparison, exact Fock-pencil certificates for n ≤ 16, Bargmann–Laurent first-contact argument for n ≥ 17), completing the proofs of the first two; Lean formalization of the finite weak-coupling statement. Zenodo working paper v1.6.1 (full range first in v1.5.0); not peer reviewed.",
        url: "https://doi.org/10.5281/zenodo.24618866",
        date: "2026-11-28" },
      { kind: "preprint",
        role: "progress",
        summary: "Gap inequality for every level and parity-splitting inequality for every level, both for all g ≠ 0 and all Δ; third inequality for n = 1 (analytic), n = 2 and 3 (computer-assisted, Arb certificates and Lean-formalized finite statements) and below an explicit, extremely small coupling threshold for every n. Zenodo working paper v1.4.1; not peer reviewed.",
        url: "https://doi.org/10.5281/zenodo.24591166",
        date: "2026-11-27",
        lean: true },
      { kind: "preprint",
        role: "progress",
        summary: "Counterexamples to Braak's bunching conjecture at large Δ, all in the odd-parity sector; proposes three eigenvalue inequalities and proves them, and Braak's conjecture, for |Δ| ≤ ω/2 via a Weyl-type bound; n = 0 case of the third inequality by a variational argument.",
        url: "https://arxiv.org/abs/2503.15572v3",
        date: "2026-08-06",
        version: "v3" },
      { kind: "preprint",
        role: "progress",
        summary: "In a perturbative model of the Rabi system, Braak's conjecture holds for finite families of eigenvalues (Rellich perturbation theory).",
        url: "https://arxiv.org/abs/2601.17924v4",
        date: "2026-08-21",
        version: "v4" },
      { kind: "preprint",
        role: "progress",
        summary: "Density-one version of Braak's conjecture at fixed parameters, from the Boutet de Monvel–Zielinski three-term asymptotics of large eigenvalues.",
        url: "https://arxiv.org/abs/2311.12622v2",
        date: "2024-05-05",
        version: "v2" },
    ],
    provenance: [
      { summary: "Issue #27 states that AI tools assisted with the mathematical derivations, the formalization, the software and the manuscript of Zhang's working paper.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/27" },
      { summary: "Han's working paper states that AI tools assisted in exploring proof strategies, deriving and checking identities, and preparing the manuscript.", url: "https://doi.org/10.5281/zenodo.24622129" },
      { summary: "Zhang's v1.6.1 states that AI tools assisted with derivations, formalization, software and editing.", url: "https://doi.org/10.5281/zenodo.24618866" },
    ],
    relations: [],
    refs: [
      { label: "Braak, 'Integrability of the Rabi Model', PRL 107, 100401 (2011)", url: "https://arxiv.org/abs/1103.2461" },
      { label: "Han, 'Analytic Spectral Bounds for the Quantum Rabi Model' (Zenodo working paper v1.1.0, 28 November 2026; v1.0.0, 27 November 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.24622129" },
      { label: "Zhang, 'Spectral Bounds for the Quantum Rabi Model' (Zenodo working paper v1.6.1, 28 November 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.24618866" },
      { label: "Zhang, 'Partial Spectral Bounds for the Quantum Rabi Model' (Zenodo working paper v1.4.1, 27 November 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.24591166" },
      { label: "Lanuza, 'Universal spectral bounds for the quantum Rabi model: Reformulating Braak's conjecture' (2025 preprint, v3 2026)",
        url: "https://arxiv.org/abs/2503.15572" },
      { label: "Rudnick, 'The Quantum Rabi model: Towards Braak's conjecture' (2023 preprint)", url: "https://arxiv.org/abs/2311.12622" },
      { label: "Boutet de Monvel & Zielinski, 'Oscillatory behavior of large eigenvalues in quantum Rabi models' (2017 preprint)", url: "https://arxiv.org/abs/1711.03366" },
      { label: "Malagutti & Parmeggiani, 'Perturbation Theory and the Quantum Rabi-model' (2026 preprint, v4)", url: "https://arxiv.org/abs/2601.17924" },
      { label: "Braak, Nguyen, Reyes-Bustos & Wakayama, 'Spacing distribution for quantum Rabi models' (2023 preprint)", url: "https://arxiv.org/abs/2310.09811" },
    ] },
  { id: "M19", cat: "spectral", horizon: "sharp", status: "improved", reviewedAt: "2026-11-20",
    title: "The optimal Lieb–Oxford constant",
    statement: r`Determine the smallest universal constant $C_{\mathrm{LO}}$ such that the indirect Coulomb energy of any number of particles in three dimensions obeys $E_{\mathrm{ind}}\geq-C_{\mathrm{LO}}\int_{\mathbb R^3}\rho(x)^{4/3}\,dx$. Does the optimal constant equal minus the energy density of the classical uniform electron gas at unit density?`,
    definition: r`The indirect energy measures the reduction of repulsion due to correlations relative to a continuous charge cloud. For a symmetric $N$-particle probability measure $P$ with one-particle density $\rho$, define $E_{\mathrm{ind}}(P)=\int\sum_{i<j}|x_i-x_j|^{-1}\,dP-\tfrac12\iint\rho(x)\rho(y)|x-y|^{-1}\,dx\,dy$. Take $N\geq1$, $\rho\geq0$, $\int\rho=N$ and $\rho\in L^1\cap L^{4/3}$, with finite pair energy. The same inequality applies to electronic wavefunctions and mixed states through their position probabilities. The universal bound constrains exchange-correlation approximations in density-functional theory. [Lewin, Lieb and Seiringer, Section 1](https://arxiv.org/abs/2203.12473).

An October 2026 public data-and-code release by Ye Li reports the improved bound $C_{\mathrm{LO}}\leq1.5342$. Its documentation distinguishes archived exact-verification records from a fresh full-domain rerun. The accompanying manuscript is not publicly included and has not been assessed here; this announcement is retained as context, outside the evidence below. [Release README](https://github.com/pkupkupku123/improvement-lieb-oxford-bound/blob/60d71d55c10e2f66ea6387923f6887f47a6355fc/README.md).`,
    progress: r`Lewin, Lieb and Seiringer derive a new variational upper bound whose numerical evaluation gives $C_{\mathrm{LO}}\leq1.58$, compared with the lower benchmark above $1.44$. They separately prove the smaller bound $1.25$ for exchange and, more generally, negatively correlated pair densities. Their numerical evaluation of the universal bound should be distinguished from an interval-arithmetic certificate. [Sections 2–5](https://arxiv.org/abs/2203.12473).

Rosenzweig's August 2026 preprint proves attainment of each fixed-particle-number optimum and strict increase with $N$, for the full Riesz range, including three-dimensional Coulomb interactions. Consequently the universal supremum is not attained at finite $N$. These structural results leave its value undetermined. [Theorem 1.1 and Section 7](https://arxiv.org/abs/2608.17155v1).`,
    residual: r`Identify the universal supremum over all particle numbers and densities. Equality with the uniform-electron-gas value is one conjecture; its further identification with the approximately $1.4442$ body-centred-cubic lattice value also requires crystallization. A solution of the latter question alone does not establish the uniform inequality.`,
    evidence: [
      { kind: "published", role: "progress", summary: "New variational upper-bound method, numerically evaluated at 1.58; analytic exchange bound 1.25. Lett. Math. Phys. 112, 92 (2022).", url: "https://arxiv.org/abs/2203.12473" },
      { kind: "preprint", role: "progress", summary: "Attainment and strict monotonicity of the sharp fixed-N Riesz constants; no exact universal constant.", url: "https://arxiv.org/abs/2608.17155v1", date: "2026-08-17", version: "v1" },
    ],
    provenance: [{ summary: "Rosenzweig discloses ChatGPT and Codex use for literature searches, exploring and testing arguments, exposition and consistency checks; he reports independent verification and responsibility for the manuscript.", url: "https://arxiv.org/abs/2608.17155v1", version: "v1" }],
    relations: [{ id: "M13", type: "related" }, { id: "B19", type: "related" }],
    refs: [
      { label: "Lewin, Lieb & Seiringer, 'Improved Lieb-Oxford bound on the indirect and exchange energies', Lett. Math. Phys. 112, 92 (2022)", url: "https://arxiv.org/abs/2203.12473" },
      { label: "Rosenzweig, 'Fixed-particle-number optimizers for the Lieb–Oxford inequality' (2026 preprint, v1)", url: "https://arxiv.org/abs/2608.17155v1" },
      { label: "Li, public README for the data and code accompanying 'An Improvement on the Lieb–Oxford Bound' (October 2026 release; manuscript not assessed)", url: "https://github.com/pkupkupku123/improvement-lieb-oxford-bound/blob/60d71d55c10e2f66ea6387923f6887f47a6355fc/README.md" },
    ] },
  { id: "M20", cat: "spectral", horizon: "programme", status: "open", reviewedAt: "2026-11-20",
    title: "Exact noninteracting v-representability in Kohn–Sham theory",
    statement: r`Which ground-state electron densities of interacting Coulomb systems in three-dimensional continuum space are also ground-state densities of noninteracting electrons in a local scalar potential? Establish an exact representability theorem for a specified physical class, or an obstruction within that class, allowing ground-state ensembles.`,
    definition: r`Kohn–Sham theory replaces an interacting electronic system by independent electrons with the same density. Fix $N$, the fermionic kinetic energy $T=-\tfrac12\sum_i\Delta_i$, Coulomb repulsion $W=\sum_{i<j}|x_i-x_j|^{-1}$, and an external scalar potential $v\in L^{3/2}(\mathbb R^3)+L^\infty(\mathbb R^3)$ for which $T+W+\sum_i v(x_i)$ has a ground state. Given its density $\rho$, seek a potential $v_s$ in the same specified potential class and a normalized ground-state density matrix of $T+\sum_i v_s(x_i)$ with density exactly $\rho$. Mixtures within a degenerate ground space are allowed. A single Slater determinant is a stronger requirement. [Messud, Sections 2–4](https://arxiv.org/abs/2102.03637v2).`,
    progress: r`Messud separates exact noninteracting representability from approximation by representable densities, and explains why the usual unrestricted Gâteaux-differentiability argument cannot provide the missing existence theorem. His proposed route is conditional. [Sections 3–4 and appendices](https://arxiv.org/abs/2102.03637v2).

Corso proves uniqueness, up to constants, of a noninteracting representing potential in the larger class of Laplace form-bounded distributions, whenever the ground state exists. His criterion uses positivity of the density outside a set of zero Sobolev capacity. This addresses uniqueness of an existing Kohn–Sham potential; it does not construct one for every interacting three-dimensional Coulomb density. [Corollary 2.5](https://arxiv.org/abs/2607.12852v3).`,
    residual: r`Characterize the interacting densities that admit such an exact local noninteracting potential, specifying the density and potential spaces and the ensemble convention. Approximation of the density, representation by arbitrary orbitals, and uniqueness of a potential already assumed to exist leave this existence question open.`,
    evidence: [{ kind: "preprint", role: "progress", summary: "Hohenberg–Kohn uniqueness for noninteracting systems with Laplace form-bounded potentials; no general existence theorem for the three-dimensional interacting-to-noninteracting density map.", url: "https://arxiv.org/abs/2607.12852v3", date: "2026-08-04", version: "v3" }],
    provenance: [{ summary: "Corso acknowledges arguments supplied by ChatGPT 5.6 Sol Ultra, shared by Mihály A. Csirik, that extended Theorem 2.8 to arbitrary states.", url: "https://arxiv.org/abs/2607.12852v3", version: "v3" }],
    relations: [{ id: "E12", type: "related" }, { id: "M15", type: "related" }],
    refs: [
      { label: "Messud, 'Notes on open questions within density functional theory (existence of a derivative of the Lieb functional in a restricted sense and non-interacting v-representability)' (2021 notes, v2)", url: "https://arxiv.org/abs/2102.03637v2" },
      { label: "Carvalho Corso, 'A maximal Hohenberg-Kohn theorem for non-interacting systems via potential theory' (2026 preprint, v3)", url: "https://arxiv.org/abs/2607.12852v3" },
    ] },
  { id: "M21", cat: "spectral", horizon: "sharp", status: "open", reviewedAt: "2026-11-27",
    title: "Berry–Tabor conjecture for flat tori",
    statement: r`For Lebesgue-almost every flat two-dimensional torus, is the triple correlation of the Laplace spectrum Poissonian? With each eigenvalue counted once for every pair $\pm\omega$ of nonzero dual lattice vectors and the spectrum rescaled to unit mean spacing as $\Lambda_1\le\Lambda_2\le\cdots$, prove that $T_3(I_2,I_3;N)\to|I_2|\,|I_3|$ as $N\to\infty$ for all bounded intervals $I_2,I_3$, where $N\,T_3(I_2,I_3;N)$ is the number of triples of pairwise distinct indices $i_1,i_2,i_3\le N$ with $\Lambda_{i_2}-\Lambda_{i_1}\in I_2$ and $\Lambda_{i_3}-\Lambda_{i_1}\in I_3$.`,
    definition: r`**The Berry–Tabor conjecture** (1977) predicts that the energy levels of a generic quantum system with completely integrable classical dynamics, unfolded to unit mean spacing and split by exact symmetries, have the local statistics of a Poisson process. The levels then behave as if independent: an interval of fixed length $r$ contains exactly $k$ of them with probability $r^ke^{-r}/k!$, and the spacings between consecutive levels are exponentially distributed ([Aistleitner, Blomer and Radziwiłł, §1](https://arxiv.org/abs/1809.07881v1)). It is the integrable counterpart of the Bohigas–Giannoni–Schmit conjecture for chaotic systems (M9). Kim, Marklof and Welsh note that there is currently no complete proof of either phenomenon for a single example ([§1.1](https://arxiv.org/abs/2601.03209v2)).

The simplest test case is a flat torus $\mathbb R^2/L$. Its geodesic flow is a linear flow, hence integrable, and its Laplace eigenvalues $4\pi^2\|\omega\|^2$, $\omega\in L^*$, are the values $q(m,n)=am^2+bmn+cn^2$ of a positive-definite binary quadratic form at integers. Each nonzero value occurs for $(m,n)$ and $(-m,-n)$, so one keeps $m>0$, or $m=0$ and $n\ge0$, and sets $\Lambda_i$ to be the increasingly ordered values $\pi q(m,n)/\sqrt{4ac-b^2}$, whose mean spacing tends to $1$. The $n$-point correlation $T_n(I_2,\dots,I_n;N)$ counts $n$-tuples of pairwise distinct indices up to $N$ with $\Lambda_{i_j}-\Lambda_{i_1}\in I_j$ for $2\le j\le n$, divided by $N$, and the Poisson prediction is $T_n\to|I_2|\cdots|I_n|$ for almost every torus, with respect to Lebesgue measure on $(a,b,c)$. A rectangular box with Dirichlet conditions gives the values of $am^2+cn^2$ at positive integers, and the same questions are asked for boxes in higher dimension after unfolding.

Genericity is essential. For rational squared side ratios the two-point measure of a box diverges, and for a topologically generic set of boxes the divergence persists along subsequences ([Kim–Marklof–Welsh, §1.1](https://arxiv.org/abs/2601.03209v2)). Extreme statistics are also excluded: for every rectangular torus the smallest gaps violate the almost-sure behaviour of a Poisson sequence ([Blomer, Bourgain, Radziwiłł and Rudnick, Theorem 1.4](https://arxiv.org/abs/1604.02413)). The conjecture concerns fixed-scale correlations and the spacing distribution. The pair correlation of a flat torus corresponds to a quadratic form of signature $(2,2)$ in four variables, which brings in homogeneous dynamics; for $n\ge3$ Aistleitner, Blomer and Radziwiłł know of no comparable group structure ([§1.2](https://arxiv.org/abs/1809.07881v1)).`,
    progress: r`- Poissonian pair correlation holds for almost every flat two-torus ([Eskin–Margulis–Mozes, §1](https://doi.org/10.4007/annals.2005.161.679); [Aistleitner–Blomer–Radziwiłł, §1.2](https://arxiv.org/abs/1809.07881v1)). Eskin, Margulis and Mozes made it deterministic through the quantitative Oppenheim problem in signature $(2,2)$. Normalize one coefficient of the form to $1$ and call the others $A_1,A_2$. If some $N>0$ gives $\max_i|A_i-p_i/q|>q^{-N}$ for all integers $p_1,p_2$ and $q\ge2$, the pair correlation is Poissonian on every interval avoiding $0$. This holds when one $A_i$ is an irrational algebraic number, for example for the values of $m^2+\sqrt2\,n^2$, and the exceptional coefficients form a set of Hausdorff dimension zero (Theorem 1.7).
- On 6 January 2026 (v1; v2 of 5 November 2026, to appear in Inventiones Mathematicae), Kim, Marklof and Welsh proved Poissonian pair correlation for the Dirichlet Laplacian of a three-dimensional box whose squared side ratios $\ell_i^2/\ell_j^2$ are $\kappa$-Diophantine for $\kappa$ close enough to $1$, for example with sides $1$, $2^{1/3}$ and $2^{-1/3}$ ([Theorem 1.1](https://arxiv.org/abs/2601.03209v2)). The key input is a uniform quantitative Oppenheim theorem for the signature $(3,3)$ forms $Q_0(m_1)-Q_0(m_2)$ in shrinking intervals, with a rate of convergence, proved through unipotent averages of theta functions on $\mathrm{SL}(2,\mathbb Z)^3\backslash\mathrm{SL}(2,\mathbb R)^3$ and new escape-of-mass bounds. The result covers only two-point statistics.
- Aistleitner, Blomer and Radziwiłł evaluated the triple correlation of flat two-tori on average over the torus parameters ([Theorem 1](https://arxiv.org/abs/1809.07881v1); J. Eur. Math. Soc. 26, 41–74 (2024)). For almost every torus this gives $\liminf_N T_3(I,I;N)\le|I|^2\le\limsup_N T_3(I,I;N)$, without convergence (Corollary 2). It also gives, for almost every torus, $\limsup_i(\Lambda_{i+1}-\Lambda_i)\ge G=2.00636\ldots$, hence infinitely many gaps at least $2.006$ times the mean spacing (Corollary 3). Pair correlation alone cannot give this: some sequences with Poissonian pair correlation have all gaps at most $2$, while every such sequence has infinitely many gaps about $3/2$ times the mean or longer (Theorem 4).
- Blomer and Li treat diagonal forms $\sum_{i\le k}\alpha_ix_i^d$ with random coefficients, which for $d=2$ give rectangular $k$-dimensional tori ([arXiv:2211.02469](https://arxiv.org/abs/2211.02469v2); Int. Math. Res. Not. 2023, 20296–20336; v2 of 16 October 2026). For almost every coefficient vector the $\ell$-point correlation is Poissonian once $k>\max(2\ell(d+1)-1,B(\ell,d))$, with an explicit $B$ (Theorem 1.1); for rectangular tori and $\ell=3$ this requires $k\ge18$. For $d=2$ and $k\ge3$ they prove almost-everywhere pair correlation and the averaged triple correlation (Theorem 1.5). No fixed dimension is covered for all $\ell$.
- Blomer, Bourgain, Radziwiłł and Rudnick studied the smallest gap among the first $N$ eigenvalues $\alpha m^2+n^2$ of a rectangular billiard ([arXiv:1604.02413](https://arxiv.org/abs/1604.02413); Ann. Sci. Éc. Norm. Supér. 50, 1283–1300 (2017)). It is $\ll N^{-1+\varepsilon}$ for $\alpha=\sqrt r$ with $r$ rational and for almost every $\alpha$, consistent with Poisson statistics. Because the spectrum is closed under multiplication by perfect squares, a small gap is replicated, so the extreme-gap laws of a Poisson sequence fail for every $\alpha$ (Theorem 1.4).
- Lutsko (2 September 2026, v1) proved Poissonian pair correlation for the three-particle repulsive trigonometric Sutherland model at Diophantine coupling $g>1$, in each sector of fixed total momentum after removing the remaining reflection symmetry ([arXiv:2609.03112](https://arxiv.org/abs/2609.03112v1)). The relative spectrum is a shifted $A_2$ form, $\frac13\big((p+g)^2+(p+g)(q+g)+(q+g)^2\big)$ with $p,q\ge0$ in a congruence class, and the proof adapts Marklof's theorem on inhomogeneous quadratic forms. By the author's account this is the first rigorous Poissonian pair correlation for a deterministic Hamiltonian of several interacting particles. It is again a two-point result.`,
    residual: r`Pointwise convergence of the triple correlation is open for almost every flat two-torus and for every explicitly given one; Kim, Marklof and Welsh describe triple and higher correlations under explicit conditions as much less understood ([§1.1](https://arxiv.org/abs/2601.03209v2)). Settling the stated triple-correlation question would not settle the conjecture for these tori. That requires Poissonian $n$-point correlations for every $n$ and an exponential spacing law; Aistleitner, Blomer and Radziwiłł and Blomer and Li describe the spacing law as far out of reach. Aistleitner, Blomer and Radziwiłł note that, for large $k$, Poissonian correlations for all $n\le2k$ on a single torus would already give infinitely many gaps of length at least $k/2$.

Narrower targets remain open. Blomer, Bourgain, Radziwiłł and Rudnick call it a challenging problem to prove arbitrarily large gaps for a Diophantine rectangular billiard. Kim, Marklof and Welsh expect their uniform Oppenheim and escape-of-mass estimates to hold also for boxes of dimension at least four under suitable Diophantine conditions. Lutsko notes that the $N$-particle Sutherland model with $N\ge4$ leads to shifted forms in $N-1$ variables with additional collisions. The results listed concern quadratic spectra on lattices or shifted lattices, so they test the conjecture only for this class of integrable systems.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Poissonian pair correlation for the Dirichlet spectrum of three-dimensional boxes with Diophantine squared side ratios (for example sides $1,2^{1/3},2^{-1/3}$), via a uniform quantitative Oppenheim theorem in signature $(3,3)$ with a rate; to appear in Invent. Math. Two-point statistics only.", url: "https://arxiv.org/abs/2601.03209v2", date: "2026-11-05", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Poissonian pair correlation for the desymmetrized fixed-momentum spectrum of the three-particle repulsive trigonometric Sutherland model at Diophantine coupling; a shifted $A_2$ form handled by Marklof's inhomogeneous theorem. Two-point statistics only.", url: "https://arxiv.org/abs/2609.03112v1", date: "2026-09-02", version: "v1" },
      { kind: "published", role: "progress", summary: "Almost-everywhere Poissonian $\\ell$-point correlations for random diagonal forms in $k$ variables once $k$ is large in terms of $\\ell$ and $d$ (for rectangular tori and $\\ell=3$, $k\\ge18$); averaged triple correlation for $k\\ge3$. IMRN 2023; corrected arXiv v2.", url: "https://arxiv.org/abs/2211.02469v2", date: "2026-10-16", version: "v2" },
      { kind: "published", role: "progress", summary: "Averaged triple correlation of flat two-tori; almost surely $\\liminf T_3\\le|I|^2\\le\\limsup T_3$ and infinitely many gaps at least $2.006$ times the mean. JEMS 26 (2024). Not pointwise convergence.", url: "https://arxiv.org/abs/1809.07881v1" },
      { kind: "published", role: "progress", summary: "Deterministic Poissonian pair correlation for flat two-tori under an explicit Diophantine condition, e.g. the values of $m^2+\\sqrt2\\,n^2$. Ann. of Math. 161 (2005).", url: "https://doi.org/10.4007/annals.2005.161.679" },
    ],
    provenance: [
      { summary: "Lutsko declares that ChatGPT (OpenAI) was used to develop and check preliminary proof strategies, verify calculations and logical consistency, revise the exposition, check bibliographic information and assist with LaTeX preparation; he states that all arguments, statements and citations were independently evaluated and verified by him.", url: "https://arxiv.org/abs/2609.03112v1", version: "v1" },
      { summary: "The arXiv comment of Blomer and Li's v2 states that some human- and AI-found inaccuracies were corrected.", url: "https://arxiv.org/abs/2211.02469v2", version: "v2" },
    ],
    relations: [{ id: "M9", type: "related" }],
    refs: [
      { label: "Aistleitner, Blomer & Radziwiłł, 'Triple correlation and long gaps in the spectrum of flat tori', J. Eur. Math. Soc. 26, 41–74 (2024)", url: "https://arxiv.org/abs/1809.07881v1" },
      { label: "Kim, Marklof & Welsh, 'Values of ternary quadratic forms at integers and the Berry-Tabor conjecture for 3-tori' (2026 preprint, v2; to appear in Invent. Math.)", url: "https://arxiv.org/abs/2601.03209v2" },
      { label: "Eskin, Margulis & Mozes, 'Quadratic forms of signature (2,2) and eigenvalue spacings on rectangular 2-tori', Ann. of Math. 161, 679–725 (2005)", url: "https://doi.org/10.4007/annals.2005.161.679" },
      { label: "Blomer & Li, 'Correlations of values of random diagonal forms', Int. Math. Res. Not. IMRN 2023, 20296–20336 (arXiv v2, 2026)", url: "https://arxiv.org/abs/2211.02469v2" },
      { label: "Blomer, Bourgain, Radziwiłł & Rudnick, 'Small gaps in the spectrum of the rectangular billiard', Ann. Sci. Éc. Norm. Supér. (4) 50, 1283–1300 (2017)", url: "https://arxiv.org/abs/1604.02413" },
      { label: "Lutsko, 'Poissonian pair correlation for the three-particle Sutherland model' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.03112v1" },
    ] },
];
