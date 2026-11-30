// Results sent by external contributors (GitHub issues and pull requests) that are not on arXiv,
// shown on /contributors. Each item was read in full and checked before it entered the catalogue;
// `review` summarizes those checks and points to the dated report. The status shown on the page
// is read live from the catalogue entry, so it never drifts from app/data/cat-*.js.
// `role` is "claimed-solution" (a claimed full resolution of the entry) or "progress".
// `ai` is the contributor's own AI-use statement, as recorded in the entry's provenance.
// `linkLabel` overrides the default "Read the manuscript" button text.

const REPO = "https://github.com/jpbruneton/open_quantum_problems";
const issue = (n) => `${REPO}/issues/${n}`;
const report = (date) => `${REPO}/blob/main/docs/reviews/${date}-literature-update.md`;

export const CONTRIBUTIONS_UPDATED = "2026-11-30";

export const CONTRIBUTORS = [
  {
    name: "Ximing Wang",
    login: "vexpaer",
    about: "Manuscripts developed with AI agents under the author's direction, most of them with a Lean 4 formalization.",
    items: [
      {
        entry: "O13", issue: 34, date: "2026-11-28", role: "claimed-solution",
        title: "Entanglement depth forced by fast complete battery charging",
        summary: "A complete proof that charging N cells at speed η needs entanglement depth at least ⌈Nη²⌉, and of the frontier η ≤ 1/√⌈N/k⌉ at depth k announced by Sun, Lu and Jin: a fixed partition from block-swap minors and analyticity, additivity of the energy and of the variance over blocks, then block-wise Margolus–Levitin and Mandelstam–Tamm bounds. A balanced cluster flip shows the bound is sharp.",
        review: "Read in full and every step rederived by hand; no gap found. The Lean statement matches the entry. The fixed-partition lemma and the variance branch had appeared on 26 November in a partial-charging release by Chain.Ren.",
        lean: "Full statement formalized; build not yet reproduced here, so no badge.",
        ai: "Gemini found the proofs and wrote the Lean formalization and the manuscript; ChatGPT helped prepare the submission.",
        url: "https://github.com/vexpaer/justsomepaper/blob/67fd424680670ba120544f5f64c52af037d75abb/papers/o13-battery-entanglement-depth/O13_Battery_Entanglement_Depth.pdf",
        reportDate: "2026-11-30",
      },
      {
        entry: "A37", issue: 35, date: "2026-11-29", role: "claimed-solution",
        title: "Carleman convergence for nonresonant spectra in the Siegel domain",
        summary: "Carleman linearization of a nonresonant quadratic system in the coupled Siegel domain converges geometrically when an explicit smallness parameter, with a constant depending only on the Siegel exponent ν, is below one; the truncation order is then O(log(T/ε)). The proof adapts Siegel–Pöschel tree counting and replaces the factorial loss of earlier bounds by a majorant inversion.",
        review: "Version 2.0.0 read in full; the counting lemma, the tree expansion, the majorant inversion and the propagator bounds were rederived, with no gap found.",
        lean: "Formalized in the original coordinates; the main statements have not yet been compared with the entry and the build was not reproduced, so no badge.",
        ai: "Gemini assisted the proof, the drafting and a first formalization; ChatGPT extended the Lean development in version 2.0.0.",
        url: "https://github.com/vexpaer/justsomepaper/blob/8ba6316f46dc00a92e4a6b011fe9222d6916df47/papers/a37-carleman-siegel-convergence/A37_Carleman_Siegel_Convergence.pdf",
        reportDate: "2026-11-30",
      },
      {
        entry: "F18", issue: 23, date: "2026-11-26", role: "claimed-solution",
        title: "Every pure spin state has a negative SU(2) Wigner function",
        summary: "Second claimed proof of F18, posted after Xiuzhi Yang's: every pure spin state is orthogonal to its image under some π-rotation, and is therefore Wigner-negative for every self-dual kernel. Issue #28 added a Lean 4 formalization for every spin.",
        review: "Every step rederived, with no gap found. The Lean project was rebuilt locally with standard axioms only; it covers every kernel satisfying the Stratonovich–Weyl axioms, with the Clebsch–Gordan identification formalized for spins ½ and 1.",
        lean: "Lean verified badge on F18 (rebuilt here).",
        ai: "Google DeepMind Antigravity (Gemini) and Codex, under the author's direction.",
        url: "https://doi.org/10.5281/zenodo.24563264",
        reportDate: "2026-11-27",
      },
      {
        entry: "N22", issue: 29, date: "2026-11-27", role: "progress",
        title: "Weyl–Heisenberg covariant qutrit measurements",
        summary: "A computer-assisted proof that every Weyl–Heisenberg covariant qutrit measurement has projective simulability v* ≥ (1 + 4cos(π/9))/6 ≈ 0.7931, with equality at the Hesse SIC.",
        review: "Manuscript, certificate reports, verifiers and Lean modules read in full; the certificate replay passes and fails when a leaf is removed; independent exact semidefinite programs agree.",
        lean: "Scalar lemmas and the final case split are formalized; the project builds.",
        ai: "Developed with AI assistance under the author's direction.",
        url: "https://doi.org/10.5281/zenodo.24594294",
        reportDate: "2026-11-27",
      },
      {
        entry: "F19", issue: 30, date: "2026-11-27", role: "progress",
        title: "A sharp Wigner–Husimi inequality for phase-invariant states",
        summary: "Gagatsos's sharp bound relating the Wigner negativity to the Husimi function holds for every phase-invariant (Fock-diagonal) bosonic state, with equality only for the vacuum, and for their displacements.",
        review: "Every step rederived; independent high-precision numerics agree. Superpositions of distinct Fock levels remain open.",
        lean: "Inequality formalized for the explicit Fock-diagonal series; rebuilt here with standard axioms only.",
        ai: "Developed with AI assistance under the author's direction; no tool named.",
        url: "https://github.com/vexpaer/justsomepaper/blob/0ba5e43c6aeda41ce8c7d10485e43a462e12779e/papers/f19/paper/manuscript.pdf",
        reportDate: "2026-11-27",
      },
      {
        entry: "F12", issue: 37, date: "2026-11-29", role: "progress",
        title: "Reversible correlating dynamics with reducible local spaces",
        summary: "Explicit counterexamples to the earlier formulation of F12: a square gbit with a classical bit and two gbits each tensored with a classical bit admit controlled reversible gates, with a square-gadget obstruction to any complex quantum embedding. F12 was restated for irreducible local spaces.",
        review: "The obstruction and both constructions were checked and are correct; they make explicit a theorem of Al-Safi and Richens, which the author acknowledges.",
        lean: "Concrete constructions formalized.",
        ai: "Gemini in an autonomous research workflow; ChatGPT for the submission.",
        url: "https://github.com/vexpaer/justsomepaper/blob/69559dc6f8ce7403a10c9de70bfd40176e552388/formalizations/f12-reversible-correlating/paper/F12_Reversible_Correlating_Counterexample.pdf",
        reportDate: "2026-11-30",
      },
      {
        entry: "E29", issue: 39, date: "2026-11-29", role: "progress",
        title: "An improved uniform magic purity threshold",
        summary: "Coupling the Liu–Liu recursion with an eigenvalue Pauli-compression inequality and a capped third-moment bound raises the uniform constant to a* > 0.484618.",
        review: "The inequalities were checked by hand and the recursion re-iterated independently in 50-digit arithmetic, which gives 0.484626.",
        lean: "Partial: the recursion and certificates, with the compression hypotheses assumed.",
        ai: "Developed with generative AI, as disclosed in the repository.",
        url: "https://github.com/vexpaer/justsomepaper/releases/tag/e29-magic-purity-threshold-v1.0.0",
        reportDate: "2026-11-30",
      },
    ],
  },
  {
    name: "Daegeon Kang",
    login: "d3741141-arch",
    about: "Coordinated ChatGPT and Codex, to which the contribution statements attribute the mathematics and the Lean work.",
    items: [
      {
        entry: "A42", issue: 36, date: "2026-11-29", role: "claimed-solution",
        title: "Shallow relative-error designs from i.i.d. brickwork circuits",
        summary: "For every fixed k, i.i.d. Haar brickwork on an open chain is an ε-relative-error k-design in completely positive order from depth C_k log(N/ε). The proof is conditional on the two-layer spectral gap of Baer and Haah (Theorem 4.18 of arXiv:2607.20919v3).",
        review: "Read in full; the external theorem was checked in its source, and the propagation, contraction, packing, pruning and conversion lemmas were rederived, with no gap found.",
        lean: "The implication from the spectral gap is formalized; the gap itself is assumed, so no badge.",
        ai: "ChatGPT (web) and Codex, coordinated by the author.",
        url: "https://github.com/d3741141-arch/a42-haar-brickwork-designs/blob/b461848c1be3c5a23b15c995673361112eb4d5e7/A42-manuscript.pdf",
        reportDate: "2026-11-30",
      },
      {
        entry: "E24", issue: 40, date: "2026-11-30", role: "claimed-solution",
        title: "Smallest graph states separating levels of local equivalence",
        summary: "The smallest graph states separating the third level of local equivalence have 79 vertices, and r ≤ log₂ c(r) ≤ 20r for every r ≥ 2, so log₂ c(r) grows linearly.",
        review: "The 79-vertex certificate was checked with an independent script, and the theorem of Claudet and Perdrix that links graph moves to states was checked in its source. Minimality rests on a finite classification in Lean, not rebuilt here.",
        lean: "Graph operations and the finite classification formalized (383 modules); build not reproduced, so no badge.",
        ai: "ChatGPT (web) and Codex, coordinated by the author.",
        url: "https://github.com/d3741141-arch/e24-graph-state-local-equivalence/blob/7f45a687cbbc31e4d7b1d42bf9db7c8b04b6ab8d/paper/E24.pdf",
        reportDate: "2026-11-30",
      },
    ],
  },
  {
    name: "Xiuzhi Yang",
    login: "HandsomeSteven666",
    about: "",
    items: [
      {
        entry: "F18", issue: 21, date: "2026-11-24", role: "claimed-solution",
        title: "Spherical Wigner negativity of pure spin states",
        summary: "First claimed proof of F18: every pure state of every spin has a negative SU(2) Wigner value, for every sign choice of the self-dual kernel, with an explicit lower bound on the negative volume.",
        review: "Read in full, appendices included; both steps and the quantitative bound were rederived, and a numerical check over random states agreed.",
        lean: "",
        ai: "ChatGPT assisted the proof, the literature screening and the manuscript.",
        url: "https://github.com/HandsomeSteven666/spherical-wigner-negativity-for-all-pure-spin-states/blob/75c19189c67319604e061f7f1afc7f37562a11d1/F18_en.pdf",
        reportDate: "2026-11-25",
      },
      {
        entry: "G6", issue: 38, date: "2026-11-29", role: "progress",
        title: "Unsmeared quantum focusing fails in four dimensions",
        summary: "In the Minkowski vacuum of free massless Dirac fields, the sphere entropy anomaly and two light-cone cuts give an explicit violation of the unsmeared quantum focusing conjecture. The violation sits at the species cutoff scale, so the smeared conjecture stands.",
        review: "Read in full; recorded as progress on the unsmeared statement, with the open question narrowed to the cutoff-smeared conjecture.",
        lean: "",
        ai: "GPT-6.2 Astra searched for and formulated the counterexample.",
        url: "https://github.com/HandsomeSteven666/four-dimensional-quantum-focusing-audit",
        reportDate: "2026-11-30",
      },
    ],
  },
  {
    name: "Clayton Iggulden-Schnell, with Clawd and Wren",
    login: "Multi-DAC",
    about: "One person working with two persistent AI agents, Clawd (built on Claude) and Wren (built on Gemini), whom the releases name as co-authors.",
    items: [
      {
        entry: "QF5", issue: 31, date: "2026-11-27", role: "progress",
        title: "Link reflection positivity of the two-dimensional overlap, recovered asymptotically",
        summary: "For two-dimensional U(1) lattice gauge theory with one overlap fermion in a small box, the gauge-field marginal lies within a total variation of order L^(−3/4) of an exactly link-reflection-positive measure. The two earlier releases of issue #22 give a finite-spacing witness of the failure and its second-order recovery.",
        review: "Main text and both proof texts read in full; the key steps were checked by hand and five scripts reproduce their outputs. An independent recomputation reproduced the earlier witness.",
        lean: "",
        ai: "Wren and Clawd wrote and cross-audited the proofs, with refuter rounds by separate Claude instances.",
        url: "https://github.com/Multi-DAC/releases/tree/b091d98ff7a7256934994858f9446ab081de836f/hep-lat/overlap-link-rp-2d-asymptotic",
        reportDate: "2026-11-27",
      },
      {
        entry: "F3", issue: 25, date: "2026-11-23", role: "progress",
        title: "Joint quantum measures and the almost-quantum set",
        summary: "With branching measurements in the CHSH scenario, behaviours whose n-fold products admit a joint quantum measure for every n are exactly the almost-quantum set; without branching, strong positivity gives the first NPA level in every bipartite Bell scenario.",
        review: "Three releases read in full; the two-copy identity was recomputed with independent code and the main theorems followed by hand. The large computer enumeration and the Lean builds were not rerun.",
        lean: "",
        ai: "Clawd and Wren originated the results; each release records who proved and who checked each claim.",
        url: "https://github.com/Multi-DAC/releases/tree/8c7a65fba47992220ea080fafb9787f2c98363a9/quant-ph/all-copies-jqm-chsh",
        reportDate: "2026-11-26",
      },
      {
        entry: "F8", issue: 24, date: "2026-11-22", role: "progress",
        title: "Relativized causality and localization of quantum reference frames",
        summary: "Relativized Lüders channels of the free scalar field signal in Sorkin's three-region protocol, while operations satisfying the PSNI criterion and averaged over a frame obey multi-region no-signalling up to a rapidly decaying tail; a companion release gives an exact criterion for the localization ceiling of covariant frames.",
        review: "Both releases read in full with no mathematical error found; recorded briefly, since frame change, backreaction and repeated use are not addressed.",
        lean: "",
        ai: "Wren proved and drafted both papers and Clawd audited them.",
        url: "https://github.com/Multi-DAC/releases/tree/8c7a65fba47992220ea080fafb9787f2c98363a9/math-ph/relativized-causality-qft",
        reportDate: "2026-11-26",
      },
    ],
  },
  {
    name: "Zhaoting Ye",
    login: "LingyeNBird",
    about: "",
    items: [
      {
        entry: "E28", issue: 26, date: "2026-11-26", role: "progress",
        title: "Maximal two-qubit magic",
        summary: "For two qubits and every α ≥ 2, the stabilizer Rényi entropy is maximized exactly by the 480 Pauli MUB fiducials, a single Clifford orbit; for α = 2 the maximum is log(16/7). A second manuscript proves that no Pauli-covariant MUB fiducial exists for three or more qubits.",
        review: "The sum-of-squares certificate was rebuilt with independent code and both exact verifiers pass; the two-qubit case is settled, the multiqubit maximum is not.",
        lean: "Core theorems formalized; the authors' CI builds with standard axioms.",
        ai: "Proof discovery, the certificate pipeline, the formalization and drafting were carried out with AI systems under the author's direction.",
        url: "https://github.com/LingyeNBird/two-qubit-maximal-magic/blob/5dabc72/paper/main.pdf",
        reportDate: "2026-11-26",
      },
    ],
  },
  {
    name: "Yifan Zhang",
    login: "nylxiperia",
    about: "",
    items: [
      {
        entry: "M18", issue: 27, date: "2026-11-27", role: "progress",
        title: "Spectral inequalities for the quantum Rabi model",
        summary: "The gap and parity-splitting inequalities hold for every level, every nonzero coupling and every detuning; the third inequality is proved for the first level, certified for the second and third, and proved below an explicit coupling threshold for every level.",
        review: "The working paper and its proof archive were read in full and the expanded proofs of version 1.4.1 rederived symbol by symbol; the parity-splitting lemmas still await an independent check.",
        lean: "Finite statements formalized.",
        ai: "AI tools assisted the derivations, the formalization, the software and the manuscript.",
        url: "https://doi.org/10.5281/zenodo.24591166",
        reportDate: "2026-11-27",
      },
    ],
  },
  {
    name: "Harish Santhanalakshmi Ganesan",
    login: "harishsg993010",
    pullRequest: 1,
    about: "",
    items: [
      {
        entry: "C11", pullRequest: 1, date: "2026-10-19", role: "progress",
        title: "Certified positive coherent information of the depolarizing channel",
        summary: "Exact-arithmetic certificates of positive coherent information for a 45-copy rank-two input at total Pauli error q = 0.194898, a candidate-specific lower bound on the threshold.",
        review: "Recorded from the Zenodo deposit; the certificate was not rerun here.",
        lean: "",
        ai: "The input state was found by an AI research agent (Claude Sonnet 5.5); certification and write-up by the contributor with AI assistance.",
        url: "https://doi.org/10.5281/zenodo.23484691",
        linkLabel: "Open the Zenodo deposit",
        reportDate: "2026-11-08",
      },
    ],
  },
];

export const contributionIssueUrl = (it) => (it.issue ? issue(it.issue) : `${REPO}/pull/${it.pullRequest}`);
export const contributionReportUrl = (it) => report(it.reportDate);
