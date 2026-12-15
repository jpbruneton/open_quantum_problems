const r = String.raw;
// OpenAI Math Release, pinned to the commit reviewed on 17 October 2026.
const OAI = "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/";

export const MANYBODY = [
  { id: "B1", cat: "many-body", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-10-17",
    claimStanding: [
      ["Claim", "Full solution on finite induced subgraphs of the square lattice: the entropy of every site set is bounded by a constant times its boundary edges, given a unique ground state and a global gap (OpenAI Math Release manuscript, dated 24 September 2026)."],
      ["Publication", "GitHub release, not on arXiv; not peer reviewed."],
      ["Our reading", "Theorem 1.1 matched against the question on 17 October and 8 November 2026, within the square-lattice setting; the proof was not checked here."],
      ["Lean", "Not formalized; no formalization is listed for the area-law family."],
      ["Independent assessment", "None found. Kuwahara's Rényi volume-law examples are compatible with the claim and do not engage its proof."],
    ],
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed entropy area law for the unique ground state of any uniformly gapped finite-range Hamiltonian on any finite induced square-lattice subgraph, for every subset; OpenAI GitHub manuscript, pending assessment.", url: `${OAI}preprints/A-two-dimensional-area-law-from-a-global-spectral-gap-September-24-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Uniformly gapped, unique-ground-state examples with volume-law Rényi entropy below order one but a von Neumann area law; a comparison, not a counterexample to B1.", url: "https://arxiv.org/abs/2610.15199v1", date: "2026-10-10", version: "v1" },
    ],
    provenance: [
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. No Lean formalization is listed for the area-law family. This is OpenAI's account.", url: `${OAI}README.md` },
      { summary: "Kuwahara reports extensive ChatGPT use from GPT-5 through GPT-5.6 and GPT-6 Astra for proof exploration, derivations, consistency checks and alternative approaches; the optimal-scaling lower-bound construction began as a GPT-6 Astra proposal refined with the author, and the research programme and framework were developed by the author.", url: "https://arxiv.org/abs/2610.15199v1", version: "v1" },
    ],
    title: "Area law in two spatial dimensions",
    statement: r`For a family of finite-range 2D lattice Hamiltonians with fixed on-site dimension, uniformly bounded interaction strength, a unique ground state and a uniform spectral gap, prove $S(\rho_A)\le C|\partial A|$ for square regions $A$, with $C$ independent of system and region size.`,
    definition: r`**The area law** says that the entanglement entropy of a region $A$ in a gapped ground state scales with the size of its boundary $|\partial A|$ rather than its volume. It motivates tensor-network descriptions of gapped ground states, but a von Neumann entropy bound alone does not establish efficient global approximation in 2D (B2).

The one-dimensional law for unique gapped ground states is established; the two-dimensional unique-ground-state formulation stated above was a central open target. Standard review: Eisert, Cramer and Plenio, Rev. Mod. Phys. 82, 277 (2010), [arXiv:0808.3773](https://arxiv.org/abs/0808.3773).`,
    progress: r`- The one-dimensional unique-gapped-ground-state area law is established (Hastings, [arXiv:0705.2024](https://arxiv.org/abs/0705.2024)), with subsequently improved quantitative gap and local-dimension dependence (Arad, Kitaev, Landau and Vazirani, [arXiv:1301.1162](https://arxiv.org/abs/1301.1162)).
- In 2D there are important structured cases. The Anshu–Arad–Gosset frustration-free theorem bounds the entropy across a cut of length $n$ by $n^{1+o(1)}$, an area law up to a subpolynomial factor, and assumes a unique ground state, a local gap and a specified cut geometry ([arXiv:2103.02492](https://arxiv.org/abs/2103.02492)); it is not a theorem for every frustration-free Hamiltonian. Suitable stabilizer constructions and controlled deformations give other positive examples.
- Ground-space assumptions are essential: on-site projectors pinning one sublattice and leaving the other spins free produce a gap of one but allow volume-entangled ground states. Thus a gap alone cannot imply the law for every vector of an unrestricted degenerate ground space. Topologically degenerate models require their own explicit local-ground-space hypotheses.
- Comparison (10 October 2026): Kuwahara constructs uniformly gapped finite-range Hamiltonians with unique ground states whose Rényi-$\alpha$ entropies for $0<\alpha<1$ obey a volume law, while their von Neumann entropy obeys an area law ([arXiv:2610.15199](https://arxiv.org/abs/2610.15199v1)). This disproves the Rényi area-law conjecture below order one in dimensions at least two; it is compatible with the von Neumann statement above.`,
    claim: r`**OpenAI, [“A two-dimensional area law from a global spectral gap”](${OAI}preprints/A-two-dimensional-area-law-from-a-global-spectral-gap-September-24-2026/paper.pdf)** (OpenAI Math Release on GitHub, not on arXiv; dated 24 September 2026, public 6 October 2026).

What it claims:
- For a finite-range Hamiltonian on any finite induced subgraph of the square lattice with a unique ground state, a lower bound on the full-system gap and fixed bounds on local dimension, range and strength, the entanglement entropy of every site set is at most a constant times the number of boundary-crossing edges.
- This covers square regions with constants independent of system and region size.

Caveats:
- The theorem is stated for finite induced subgraphs of the square lattice (open boundaries, interaction range measured in the induced graph distance); periodic (torus) geometries and other lattices are not stated.
- It is a GitHub release, not peer reviewed, and no Lean formalization is listed for the area-law family.
- OpenAI states that an unreleased internal model produced the manuscript collection.
- Independent assessment is pending.`,
    residual: r`A theorem about entanglement is not itself a total algorithm for deciding whether the gap promise holds; U1 does not automatically preclude such a conditional theorem. Representation and efficient computation are distinct further questions (B2, B3).`,
    refs: [
      { label: "Hastings, 'An area law for one-dimensional quantum systems', J. Stat. Mech. (2007) P08024", url: "https://arxiv.org/abs/0705.2024" },
      { label: "Arad, Kitaev, Landau, Vazirani, 'An area law and sub-exponential algorithm for 1D systems' (2013)", url: "https://arxiv.org/abs/1301.1162" },
      { label: "Eisert, Cramer, Plenio, 'Colloquium: Area laws for the entanglement entropy', Rev. Mod. Phys. 82, 277 (2010)", url: "https://arxiv.org/abs/0808.3773" },
      { label: "Anshu, Arad & Gosset, 'An area law for 2D frustration-free spin systems', STOC 2022 (local-gap hypotheses)", url: "https://arxiv.org/abs/2103.02492" },
      { label: "OpenAI, 'A two-dimensional area law from a global spectral gap' (OpenAI Math Release manuscript, dated 24 September 2026; public 6 October 2026)", url: `${OAI}preprints/A-two-dimensional-area-law-from-a-global-spectral-gap-September-24-2026/paper.pdf` },
      { label: "Kuwahara, 'The Rényi area law conjecture is false below α=1 in high dimensions' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.15199v1" },
    ] },

  { id: "B2", cat: "many-body", horizon: "sharp", status: "improved",
    reviewedAt: "2026-10-17",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Claimed PEPS with bond dimension polynomial in $L$ and global vector error at most $L^{-1}$ for uniformly gapped nearest-neighbor ground states on open $L\\times L$ squares; not arbitrary accuracy $\\epsilon$ or general finite range. OpenAI GitHub manuscript.", url: `${OAI}preprints/Polynomial-PEPS-approximation-of-gapped-square-grid-ground-states-September-24-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
    ],
    provenance: [
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. No Lean formalization is listed for this family. This is OpenAI's account.", url: `${OAI}README.md` },
    ],
    title: "Efficient tensor-network approximation in 2D",
    statement: r`For every fixed-range, bounded-strength 2D Hamiltonian family with fixed on-site dimension, a unique ground state and a uniform gap, does there exist a normalized pure PEPS approximating the ground-state vector to norm error $\epsilon$ with bond dimension polynomial in the number of sites $N$ and $1/\epsilon$?`,
    definition: r`**Efficient PEPS approximation** asks whether the unique ground state of a uniformly gapped 2D local Hamiltonian can be approximated in global vector norm by a normalized pure PEPS whose bond dimension is polynomial in the number of sites and the inverse accuracy. This is an existence question about a pure-state representation, not an algorithm for discovering it or contracting it. The polynomial may depend on the fixed local dimension, range, interaction bound and gap lower bound, but not on system size. Global vector-norm error is deliberately stronger than reproducing bounded-region reduced states.

In one dimension the analogous statement for matrix product states is known; in two dimensions it is open. Standard review: Cirac, Pérez-García, Schuch and Verstraete, Rev. Mod. Phys. 93, 045003 (2021), [arXiv:2011.12127](https://arxiv.org/abs/2011.12127).`,
    progress: r`- In 1D, an area law plus a spectral gap yields an efficient MPS approximation, and the ground state can be found in polynomial time (Landau, Vazirani and Vidick, [arXiv:1307.5143](https://arxiv.org/abs/1307.5143)).
- In 2D the chain of implications breaks: bounded entropy across cuts does not obviously bound the bond dimension needed for a global PEPS, and contracting a general 2D PEPS is itself #P-hard (see B3), so even having a PEPS description need not make it useful.
- Gibbs-state PEPS approximations (Molnár, Schuch, Verstraete and Cirac, [arXiv:1406.2973](https://arxiv.org/abs/1406.2973)), which give only quasi-polynomial bond dimension $N^{O(\log N)}$ for gapped ground states whose density of states grows polynomially, and local-observable approximation theorems do not automatically establish the global pure-state statement. An area-law bound on von Neumann entropy alone is not a universal efficient-representation theorem.
- OpenAI, [“Polynomial PEPS approximation of gapped square-grid ground states”](${OAI}preprints/Polynomial-PEPS-approximation-of-gapped-square-grid-ground-states-September-24-2026/paper.pdf) (OpenAI Math Release on GitHub, not on arXiv; dated 24 September 2026, public 6 October 2026): for uniformly gapped nearest-neighbor Hamiltonians with unique ground states on open $L\times L$ squares, a PEPS with bond dimension polynomial in $L$ and normalized global vector error at most $L^{-1}$ is claimed, using only the full-system gap and the companion area law (B1). This is an existence theorem at one inverse-polynomial accuracy schedule.`,
    residual: r`The stated target asks for polynomial dependence on both $N$ and $1/\epsilon$ for every accuracy and for general fixed range, which the square-grid result above does not give.

A distinct weaker target asks for trace-distance error at most $\epsilon$ on every region of a fixed size. Its scaling must be stated separately; allowing mixed or purified tensor networks can also change the task.`,
    refs: [
      { label: "Cirac, Pérez-García, Schuch & Verstraete, 'Matrix product states and projected entangled pair states: Concepts, symmetries, and theorems', Rev. Mod. Phys. 93, 045003 (2021)", url: "https://arxiv.org/abs/2011.12127" },
      { label: "Landau, Vazirani, Vidick, 'A polynomial-time algorithm for the ground state of 1D gapped Hamiltonians', Nat. Phys. 11 (2015)", url: "https://arxiv.org/abs/1307.5143" },
      { label: "Molnár, Schuch, Verstraete & Cirac, 'Approximating Gibbs states of local Hamiltonians efficiently with PEPS', PRB 91, 045138 (2015)", url: "https://arxiv.org/abs/1406.2973" },
      { label: "OpenAI, 'Polynomial PEPS approximation of gapped square-grid ground states' (OpenAI Math Release manuscript, dated 24 September 2026; public 6 October 2026)", url: `${OAI}preprints/Polynomial-PEPS-approximation-of-gapped-square-grid-ground-states-September-24-2026/paper.pdf` },
    ] },

  { id: "B3", cat: "many-body", horizon: "incremental", status: "improved",
    reviewedAt: "2026-11-16",
    title: "Efficient contraction of physically restricted PEPS",
    statement: r`For injective 2D PEPS specified by finite-precision tensors, establish checkable boundary-mixing and conditioning promises that allow normalized bounded-support expectation values to be computed to additive error $\epsilon$ in time polynomial in input length and $1/\epsilon$. State whether a uniform parent gap suffices within the chosen class.`,
    definition: r`**PEPS contraction** is the task of extracting expectation values from a compact PEPS description of a state. Exact contraction, relative approximation of a norm, and additive approximation of a normalized observable are different computational tasks; a hardness result must specify which one and its precision promises.

Worst-case hardness results obstruct a general polynomial algorithm under the corresponding complexity assumptions (Schuch, Wolf, Verstraete and Cirac, PRL 98, 140506 (2007), [arXiv:quant-ph/0611050](https://arxiv.org/abs/quant-ph/0611050)), so the question is which physically restricted classes admit efficient contraction.`,
    progress: r`- Numerical boundary-MPS and corner-transfer methods often perform well, but injectivity or finite correlation length alone is not an unconditional polynomial-time certificate.
- Schwarz, Buerschaper and Eisert give a quasi-polynomial local-observable algorithm under explicit injectivity, gap and conditioning assumptions ([arXiv:1606.06301](https://arxiv.org/abs/1606.06301)). This is not a general polynomial contraction theorem.
- Harley, Witteveen and Malz (v2, November 2025) settle one promise family, indexed by an injectivity parameter ([arXiv:2509.19963](https://arxiv.org/abs/2509.19963v2)). Above a constant injectivity threshold, 2D PEPS of constant bond dimension have a uniform parent gap, and local observables can be estimated classically to additive error $\epsilon$ in time $\mathrm{poly}(1/\epsilon)$, independent of system size. The cost grows as $D^{O(\log 1/\epsilon)}$ in the bond dimension $D$. Below another constant threshold, evaluating local observables remains postBQP-complete. In this regime a uniform parent gap therefore suffices.`,
    residual: r`The residual is to close the window between the two injectivity thresholds, treat translation-invariant PEPS (left open by Harley, Witteveen and Malz), or close the algorithmic gap in another named promise family, or exhibit an obstruction preserving those promises. A target must specify accessible boundary data, tensor conditioning and bond-dimension scaling. This task is separate from existence of a representation (B2), certifying the parent gap (M7) and finding tensors from a Hamiltonian.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Above a constant injectivity threshold, local observables of 2D PEPS with constant bond dimension can be estimated classically to additive error ε in time poly(1/ε), independent of system size, via a uniform parent gap; below another constant threshold the task remains postBQP-complete. The intermediate injectivity window and translation-invariant PEPS remain open.", url: "https://arxiv.org/abs/2509.19963v2", date: "2025-11-12", version: "v2" },
    ],
    refs: [
      { label: "Schuch, Wolf, Verstraete, Cirac, 'Computational complexity of PEPS', PRL 98, 140506 (2007)", url: "https://arxiv.org/abs/quant-ph/0611050" },
      { label: "Cirac, Pérez-García, Schuch & Verstraete, 'Matrix product states and projected entangled pair states: Concepts, symmetries, and theorems', Rev. Mod. Phys. 93, 045003 (2021)", url: "https://arxiv.org/abs/2011.12127" },
      { label: "Schwarz, Buerschaper & Eisert, 'Approximating local observables on projected entangled pair states', PRA 95, 060102 (2017)", url: "https://arxiv.org/abs/1606.06301" },
      { label: "Harley, Witteveen & Malz, 'Computational complexity of injective projected entangled pair states' (2025 preprint, v2)", url: "https://arxiv.org/abs/2509.19963v2" },
    ] },

  { id: "B4", cat: "many-body", horizon: "incremental",
    title: "Eigenstate thermalization hypothesis",
    statement: r`For a specified deterministic nonintegrable local Hamiltonian, prove quantitative ETH estimates in a fixed symmetry sector and finite-energy-density window for a stated class of local observables. Distinguish all-eigenstate (strong) ETH, vanishing-fraction exceptions (weak ETH), and statistical off-diagonal estimates.`,
    definition: r`**The eigenstate thermalization hypothesis** (ETH) posits that matrix elements of local observables in the energy eigenbasis take the Srednicki form ([arXiv:cond-mat/9809360](https://arxiv.org/abs/cond-mat/9809360)), with smooth diagonal parts (equal to the microcanonical average) and pseudo-random, exponentially-small-in-entropy off-diagonal parts. ETH makes individual eigenstates locally thermal. Relating this to equilibration requires suitable energy concentration and dephasing assumptions; identifying microcanonical predictions with Gibbs values also requires the applicable equivalence of ensembles.

ETH, introduced by Deutsch and Srednicki, explains how isolated quantum systems thermalize. Standard review: D'Alessio, Kafri, Polkovnikov and Rigol, Adv. Phys. 65 (2016), [arXiv:1509.06411](https://arxiv.org/abs/1509.06411).`,
    progress: r`- Numerical evidence supports ETH in many nonintegrable chains, and controlled random-matrix/circuit or specially structured models admit rigorous results.
- Canonical typicality concerns typical vectors in a subspace, not automatically the actual eigenbasis of a deterministic Hamiltonian.
- Weak ETH theorems under specific assumptions do not imply strong ETH; some integrable models can satisfy weak local statements while failing the stronger thermalization picture. Rare scars can violate strong ETH without disproving weak ETH.`,
    residual: r`Deriving ETH from the structure of a concrete, non-random local Hamiltonian — checkable sufficient conditions guaranteeing the diagonal and off-diagonal ansatz for its actual eigenstates — is open. This is the incremental, rigorous heart of quantum thermalization. Related: B5, B7, M4, U3.`,
    refs: [
      { label: "Deutsch, 'Quantum statistical mechanics in a closed system', PRA 43, 2046 (1991)", url: "https://doi.org/10.1103/PhysRevA.43.2046" },
      { label: "Srednicki, 'Chaos and quantum thermalization', PRE 50, 888 (1994)", url: "https://doi.org/10.1103/PhysRevE.50.888" },
      { label: "Srednicki, 'The approach to thermal equilibrium in quantized chaotic systems', J. Phys. A 32 (1999)", url: "https://arxiv.org/abs/cond-mat/9809360" },
      { label: "D'Alessio, Kafri, Polkovnikov & Rigol, 'From quantum chaos and eigenstate thermalization to statistical mechanics and thermodynamics', Adv. Phys. 65 (2016)", url: "https://arxiv.org/abs/1509.06411" },
    ] },

  { id: "B5", cat: "many-body", horizon: "programme", status: "improved",
    provenance: [
      { summary: "The authors acknowledge GPT 5.5–6 and Claude Fable 5–5.1 for technical assistance in their proofs.", url: "https://arxiv.org/html/2609.35973v1", version: "v1" },
    ],
    evidence: [
      { kind: "preprint", role: "progress", summary: "Structural theory of dynamical steady states in translation-invariant spin systems: equilibrium steady states force conservation of specific energy, a dynamical Gibbs variational principle, and thermalization criteria conditional on restored locality and classification of local constants of motion; no model is proved to thermalize unconditionally.", url: "https://arxiv.org/abs/2610.21475v1", date: "2026-10-16", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Conservation of specific entropy, energy and relative entropy under stated interaction assumptions, with weak Gibbsianity preserved for short times in any dimension and all times in one dimension; the analytic input for the structural theory.", url: "https://arxiv.org/abs/2610.21489v1", date: "2026-10-15", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Conditional 1D local thermalization for specified initial ensembles and nondegenerate energy gaps; no general relaxation-time estimate.", url: "https://arxiv.org/abs/2609.35973v1", date: "2026-09-28", version: "v1" },
    ],
    reviewedAt: "2026-10-26",
    title: "Unitary derivation of thermalization",
    statement: r`For a specified translation-invariant nonintegrable local Hamiltonian and a stated low-correlation initial-state family with narrow energy density, prove local-observable convergence or time-fraction closeness to the appropriate thermal ensemble, with explicit relaxation times, finite-size errors and ordering of limits.`,
    definition: r`**Unitary derivation of thermalization** means proving from the microscopic unitary dynamics that a nonintegrable many-body system relaxes to thermal equilibrium, with explicit relaxation time scales, bounds on residual fluctuations, and control of finite-size effects. It goes beyond ETH as an ansatz (B4). Finite closed systems recur, so persistent global trace-norm convergence cannot be the unrestricted target.

Standard review: Gogolin and Eisert, Rep. Prog. Phys. 79 (2016), [arXiv:1503.07538](https://arxiv.org/abs/1503.07538).`,
    progress: r`- Equilibration-on-average theorems (for example Linden, Popescu, Short and Winter, [arXiv:0812.2385](https://arxiv.org/abs/0812.2385)) use effective-dimension and energy-gap assumptions (nondegenerate gaps in that paper, a bounded number of degenerate gaps in the refinements reviewed by Gogolin and Eisert) to bound fluctuations around a time-averaged state; these are not assumptions of a positive ground-state spectral gap. They do not alone identify that state with a Gibbs ensemble or give physically useful relaxation times.
- Controlled free and selected integrable quenches have generalized-ensemble results; this is not a universal relaxation theorem for every integrable model.
- Pilatowsky-Cameo and Choi proved that thermalization must occur in translation-invariant systems at high temperature (Nat. Commun. 17, 75, published online 16 December 2025, [arXiv:2409.07516](https://arxiv.org/abs/2409.07516)). Extending that result to every positive temperature in one dimension, Pilatowsky-Cameo, Styliaris, Bakshi and Malz (28 September 2026) derive local thermalization for translation-invariant spin chains with nondegenerate energy gaps and maximally entropic ensembles of low-complexity initial states at fixed positive temperature (Corollary 4) ([arXiv:2609.35973](https://arxiv.org/abs/2609.35973v1)). The result controls ensemble/time-averaged local deviations and finite-size errors. It supplies no general finite relaxation-time bound and does not cover arbitrary initial states.
- Jakšić, Pillet and Szczepanek (16 October 2026) continue their structural theory of approach to equilibrium in translation-invariant quantum spin systems ([arXiv:2610.21475](https://arxiv.org/abs/2610.21475v1)). Dynamical steady states are defined as weak-* limit points of time-averaged evolution; if such a state is an equilibrium state of a sufficiently regular interaction, the specific energy of that interaction must be a constant of the motion, and the asymptotic equilibrium states minimize the specific relative entropy from the initial state. Thermalization is reduced to two model-dependent questions: restoration of a local thermodynamic description at large times and classification of the local constants of motion; if finite-range locality is restored and energy is the only finite-range constant, every steady state is thermal at the energy-fixed temperature. A companion paper proves the finite-time conservation laws behind this, using Lieb–Robinson bounds in any dimension and Araki's bounds in one dimension ([arXiv:2610.21489](https://arxiv.org/abs/2610.21489v1)). This sharpens what must be proved for a concrete nonintegrable model; it proves thermalization for none, and gives no relaxation times.`,
    residual: r`The residual programme combines ensemble identification, local relaxation and quantitative rates for concrete interacting models. Conserved charges and symmetry sectors must be fixed; arbitrary initial states include deliberately stationary or atypical ones.

Non-Abelian subtarget: for a model with conserved noncommuting charges, derive the appropriate local equilibrium predictions and finite-size/rate bounds under a stated charge-preparation convention (see the quantum-thermodynamics roadmap of Campbell et al., [arXiv:2504.20145](https://arxiv.org/abs/2504.20145)). Noncommuting charges cannot simply be assigned simultaneous sharp values. This is an operational extension of thermalization, not a claim that no non-Abelian thermodynamic formalism exists. Related: B4, B6, O10.`,
    refs: [
      { label: "Jakšić, Pillet & Szczepanek, 'Approach to Equilibrium in Translation-Invariant Quantum Systems: Structural Results II' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.21475v1" },
      { label: "Jakšić, Pillet & Szczepanek, 'Dynamical Conservation Laws in Quantum Spin Systems' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.21489v1" },
      { label: "Saúl Pilatowsky-Cameo, Georgios Styliaris, Ainesh Bakshi, Daniel Malz, 'One-dimensional quantum Gibbs states in constant circuit depth' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.35973v1" },
      { label: "Pilatowsky-Cameo & Choi, 'Quantum thermalization must occur in translation-invariant systems at high temperature', Nat. Commun. 17, 75 (published online 16 December 2025)", url: "https://arxiv.org/abs/2409.07516" },
      { label: "Linden, Popescu, Short, Winter, 'Quantum mechanical evolution towards thermal equilibrium', PRE 79, 061103 (2009)", url: "https://arxiv.org/abs/0812.2385" },
      { label: "Gogolin & Eisert, 'Equilibration, thermalisation, and the emergence of statistical mechanics in closed quantum systems', Rep. Prog. Phys. 79 (2016)", url: "https://arxiv.org/abs/1503.07538" },
      { label: "Campbell et al., 'Roadmap on Quantum Thermodynamics', Quantum Sci. Technol. 11, 012501 (2026) — includes non-Abelian conservation-law questions", url: "https://arxiv.org/abs/2504.20145" },
    ] },

  { id: "B6", cat: "many-body", horizon: "programme",
    title: "Derivation of quantum hydrodynamics",
    statement: r`For a concrete deterministic nonintegrable quantum lattice model with a specified conserved density, derive a diffusive scaling limit with finite positive diffusion coefficient and controlled errors for smooth initial profiles. Treat ballistic Euler limits and nonlinear fluctuations as separate subtargets.`,
    definition: r`**Quantum hydrodynamics** is the effective large-scale description of conserved densities via diffusion or ballistic transport, expected to emerge from microscopic quantum dynamics. Deriving it rigorously is a longstanding challenge, the quantum analogue of Hilbert's sixth problem for classical mechanics.

Standard review: Bertini et al., Rev. Mod. Phys. 93, 025003 (2021), [arXiv:2003.03334](https://arxiv.org/abs/2003.03334).`,
    progress: r`- Generalized hydrodynamics provides a powerful Euler-scale theory for integrable systems, introduced in two papers of May 2016, by Castro-Alvaredo, Doyon and Yoshimura ([arXiv:1605.07331](https://arxiv.org/abs/1605.07331)) and by Bertini, Collura, De Nardis and Fagotti ([arXiv:1605.09790](https://arxiv.org/abs/1605.09790)), with rigorous results in controlled settings and extensive physical support. Its derivation and validity assumptions are model dependent; it is not a universal error-controlled diffusion theorem for nonintegrable lattices.
- KPZ-type behavior and ballistic transport require different scaling questions.
- Rigorous classical interacting-particle hydrodynamic limits supply methodology rather than an automatic quantum proof.`,
    residual: r`Deriving normal diffusion — a finite diffusion constant — from a genuinely interacting, non-integrable quantum lattice model, with quantitative error bounds in a diffusive scaling limit, remains open and is a central programme in mathematical statistical mechanics. Related: B5, B12.`,
    refs: [
      { label: "Castro-Alvaredo, Doyon, Yoshimura, 'Emergent hydrodynamics in integrable quantum systems out of equilibrium', PRX 6, 041065 (2016)", url: "https://arxiv.org/abs/1605.07331" },
      { label: "Bertini, Collura, De Nardis & Fagotti, 'Transport in out-of-equilibrium XXZ chains: exact profiles of charges and currents', PRL 117, 207201 (2016)", url: "https://arxiv.org/abs/1605.09790" },
      { label: "Bertini et al., 'Finite-temperature transport in one-dimensional quantum lattice models', Rev. Mod. Phys. 93, 025003 (2021)", url: "https://arxiv.org/abs/2003.03334" },
    ] },

  { id: "B7", cat: "many-body", horizon: "incremental",
    title: "Stability of fragmentation and many-body scars",
    statement: r`For a specified constrained spin model, determine which fragmentation or scar diagnostics survive bounded local perturbations preserving its stated exact symmetries, and bound the system-size and perturbation dependence of memory or revival lifetimes.`,
    definition: r`**Ergodicity-breaking mechanisms** let quantum systems evade the ETH paradigm: integrability (extensively many local conserved charges), many-body localization (emergent l-bits under disorder), Hilbert-space fragmentation (dynamical shattering of the state space into exponentially many disconnected sectors), quantum many-body scars (rare non-thermal eigenstates, as in the PXP/Rydberg model), and pseudolocal or non-Abelian conserved quantities. The question here is the stability of fragmentation and scars under perturbations.

Standard review: Serbyn, Abanin and Papić, Nat. Phys. 17, 675 (2021), [arXiv:2011.09486](https://arxiv.org/abs/2011.09486).`,
    progress: r`- Each mechanism has its own well-developed theory and diagnostic (level statistics, entanglement scaling, revivals, commutant algebras for fragmentation).
- Moudgalya and Motrunich characterize Hilbert-space fragmentation through commutant algebras, a promising unifying language ([arXiv:2108.10324](https://arxiv.org/abs/2108.10324)).
- Many important integrable families are described by Bethe-ansatz or Yang–Baxter structures; these are not a universal classification of integrability.`,
    residual: r`The useful frontier is a stability theorem or counterexample for a fixed mechanism and perturbation class, not the existence of one language for every failure of ETH. Exact fragmentation, long-lived approximate conservation and rare eigenstate scars are distinct. A finite-time revival is not by itself a stable phase; the order of infinite-volume, long-time and vanishing-perturbation limits matters. MBL is treated separately in M4.`,
    refs: [
      { label: "Serbyn, Abanin, Papić, 'Quantum many-body scars and weak breaking of ergodicity', Nat. Phys. 17, 675 (2021)", url: "https://arxiv.org/abs/2011.09486" },
      { label: "Moudgalya & Motrunich, 'Hilbert space fragmentation and commutant algebras', PRX 12, 011050 (2022)", url: "https://arxiv.org/abs/2108.10324" },
    ] },

  { id: "B8", cat: "many-body", horizon: "programme", status: "improved",
    reviewedAt: "2026-12-08",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Decomposition theorem for locally finite-dimensional fermionic QCA; QCA triviality does not mean all 2D gapped phases are trivial. v2 corrects the proofs of Proposition 3.43 and Lemma 5.21; the main theorem is unchanged.", url: "https://arxiv.org/abs/2609.09317v2", date: "2026-12-07", version: "v2" },
      { kind: "preprint", role: "progress", summary: "For every odd prime p, three-dimensional QCA obtained by pumping chiral $\\mathbb Z_p^{(k)}$ invertible subalgebras are not finite-depth circuits modulo ancillas and translations, against arbitrary circuits; the obstruction is a half-plane index in $\\mathbb Q_{>0}/\\mathbb Q_{>0}^2$. A statement about automorphisms, not about gapped ground-state phases.", url: "https://arxiv.org/abs/2610.40235v2", date: "2026-10-29", version: "v2" },
      { kind: "preprint", role: "progress", summary: "The qubit QCA on $\\mathbb Z^3$ that disentangles the three-fermion Walker–Wang model is not a finite-depth circuit composed with a shift, even with finite-dimensional ancillas: its boundary invertible subalgebra is not bounded-spread isomorphic to a tensor-product algebra. Uses the authors' two-dimensional fermionic QCA theorem (arXiv:2609.09317). A statement about automorphisms, not about gapped ground-state phases.", url: "https://arxiv.org/abs/2612.04519v1", date: "2026-12-02", version: "v1" },
    ],
    provenance: [
      { summary: "Kwan, Long and Haah state in v2 that they used Claude and ChatGPT to generate figure scripts and for literature search, proofreading and numerical constant adjustment, and that Claude and ChatGPT pointed out Remark 2.33 and assisted the proofs of Lemma 3.1 and Lemma 5.21. Their v1 statement mentioned only figure scripts and literature search.", url: "https://arxiv.org/abs/2609.09317v2", version: "v2" },
      { summary: "Yang states that the invariant is his, that the computations of Section 6 were carried out with the assistance of Claude Fable 5.1 and Claude Opus 5.5, which were also used in preparing the text, and that ChatGPT Astra was used to check the arguments.", url: "https://arxiv.org/html/2610.40235v2", version: "v2" },
      { summary: "Kwan, Long and Haah state that they used Claude Opus 5.5 to draw figures, for literature search (especially on their purification lemma and its proof), for overall proofreading and for the accompanying Mathematica script. The declaration does not attribute the main proof to the tool.", url: "https://arxiv.org/abs/2612.04519v1", version: "v1" },
    ],
    title: "Classification of gapped phases in d≥2",
    statement: r`Organize classification of uniformly gapped local Hamiltonian families in $d\ge2$ under gapped-path equivalence, fixing bosonic or fermionic degrees of freedom, symmetries, ground-space structure and stabilization conventions. Use explicit subproblems for intrinsic order, symmetry enrichment and boundaries.`,
    definition: r`**Gapped phases** are equivalence classes of uniformly gapped local Hamiltonian families under gapped paths. A uniformly gapped local path induces quasi-local spectral flow under the applicable hypotheses. This is not an unrestricted assertion of exact finite-depth-circuit equality: approximation accuracy, circuit range, ancillary product states and thermodynamic conventions matter. These choices form part of the equivalence relation, not an afterthought.

With on-site symmetry and no spontaneous symmetry breaking, one-dimensional bosonic SPT phases in the unique-ground-state setting are classified by projective representations. Group cohomology organizes symmetry-protected topological phases in higher dimensions (Chen, Gu, Liu and Wen, PRB 87, 155114 (2013), [arXiv:1106.4772](https://arxiv.org/abs/1106.4772)).`,
    progress: r`- The 1D bosonic unique-ground-state setting has a controlled classification (see Schuch, Pérez-García and Cirac, [arXiv:1010.3732](https://arxiv.org/abs/1010.3732)): without symmetry it is trivial under the stated phase conventions, and on-site symmetry yields the familiar projective-representation/SPT classification. Symmetry breaking, degenerate ground spaces and fermionic parity introduce additional cases. The phrase 'all 1D gapped phases are trivial' would erase them.
- In 2D, anyon categories, symmetry-fractionalization data and invertible phases provide substantial but not universally complete classifications.
- Kwan, Long and Haah (8 September 2026; v2 of 7 December 2026 corrects the proofs of Proposition 3.43 and Lemma 5.21) claim that every two-dimensional fermionic quantum cellular automaton on a locally finite-dimensional algebra, after stabilization by one Majorana algebra per site, decomposes into local automorphisms and a fermionic shift ([arXiv:2609.09317](https://arxiv.org/abs/2609.09317v2)). Their “triviality” concerns bounded-spread automorphisms and the stated stabilization conventions. It is not a theorem that every two-dimensional fermionic gapped Hamiltonian phase is trivial, or a complete classification with symmetry and intrinsic topological order.
- Yang (29 October 2026; v2, 3 November 2026) proves that for every odd prime $p$ the three-dimensional quantum cellular automata obtained by pumping the chiral $\mathbb Z_p^{(k)}$ invertible subalgebras of Sun, Yang, Wang, Tantivasadakarn and Chen are not finite-depth circuits, even after adding finite-dimensional ancillas and composing with translations, and against arbitrary rather than only Clifford circuits ([arXiv:2610.40235](https://arxiv.org/abs/2610.40235v2)). The obstruction is a half-plane index of the automorphism that swaps two copies of the subalgebra, with values in $\mathbb Q_{>0}/\mathbb Q_{>0}^2$; it also shows that three-dimensional automata modulo stabilized circuits and translations form a group that is not finitely generated. The theorem concerns automorphisms of the operator algebra. It does not show that any three-dimensional gapped Hamiltonian phase is nontrivial, and it does not cover the three-fermion automaton.
- Kwan, Long and Haah (2 December 2026, v1) prove that the three-dimensional qubit quantum cellular automaton that disentangles the three-fermion Walker–Wang model is not a finite-depth circuit composed with a shift, even after adding finite-dimensional ancillas ([arXiv:2612.04519](https://arxiv.org/abs/2612.04519v1)). Equivalently, its two-dimensional boundary algebra, generated by short hopping operators of the three-fermion anyon theory, is not bounded-spread isomorphic to a tensor-product algebra after any finite stabilization; on a periodic $L\times L\times L$ lattice every geometrically local circuit for this automaton has depth $\Omega(L)$. The proof assumes the contrary, fermionizes, disentangles the resulting state with a fermionic automaton through the authors' two-dimensional decomposition theorem above, and obtains an emergent boson in a model whose nontrivial anyons are all fermions. Like Yang's theorem, it concerns automorphisms: the authors note that the proposed classification of invertible $3+1$-dimensional states predicts the three-fermion Walker–Wang state itself to be trivial.`,
    residual: r`2D and 3D are a major, still-incomplete programme mixing physics with higher category theory and cobordism. Chiral phases (nonzero chiral central charge, no gapped boundary), the precise role of invertible/anomalous phases, fermionic and crystalline cases, and a fully rigorous equivalence relation are not settled. Related: B9.`,
    refs: [
      { label: "Kwan, Long & Haah, 'Fermionic quantum cellular automata in 2d are trivial' (2026 preprint, v2)", url: "https://arxiv.org/abs/2609.09317v2" },
      { label: "Yang, 'Three-dimensional quantum cellular automata that are not stably circuits' (2026 preprint, v2)", url: "https://arxiv.org/abs/2610.40235v2" },
      { label: "Kwan, Long & Haah, 'Nontriviality proof of the three-fermion QCA in 3d' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.04519v1" },
      { label: "Chen, Gu, Liu & Wen, 'Symmetry protected topological orders and the group cohomology of their symmetry group', PRB 87, 155114 (2013)", url: "https://arxiv.org/abs/1106.4772" },
      { label: "Kitaev, 'Anyons in an exactly solved model and beyond', Ann. Phys. 321 (2006)", url: "https://arxiv.org/abs/cond-mat/0506438" },
      { label: "Senthil, 'Symmetry-protected topological phases of quantum matter', Annu. Rev. Condens. Matter Phys. 6 (2015)", url: "https://arxiv.org/abs/1405.4015" },
      { label: "Schuch, Pérez-García & Cirac, 'Classifying quantum phases using matrix product states and projected entangled pair states', PRB 84, 165139 (2011)", url: "https://arxiv.org/abs/1010.3732" },
    ] },

  { id: "B9", cat: "many-body", horizon: "programme",
    title: "Completeness and realizability of 2D anyon data",
    statement: r`For two-dimensional bosonic gapped phases without imposed symmetry, determine whether a unitary modular tensor category together with the full chiral central charge completely determines the gapped-path phase. Separately, determine which compatible pairs are realizable by local Hamiltonians.`,
    definition: r`**Anyon data** — a unitary modular tensor category (UMTC) together with the chiral central charge $c_-$ — is the cluster of invariants used to label two-dimensional bosonic topologically ordered phases. The question is whether it forms a complete invariant (do two systems with identical data necessarily lie in the same phase?) and whether every consistent set of data arises from a physical Hamiltonian (realizability).

The working conjecture is that a UMTC together with $c_-$ completely classifies the phase. Kitaev states it in this form (a topological phase is characterized by a unitary modular category and a real number $c_-$) and notes that proving or disproving it requires a mathematical notion of equivalence between phases: Ann. Phys. 321, 2 (2006), Section 10, item 6, [arXiv:cond-mat/0506438](https://arxiv.org/abs/cond-mat/0506438). Reference for the categorical data and a realizability conjecture (Conjecture 6.4, for doubled modular categories): Rowell, Stong and Wang, 'On classification of modular tensor categories', Comm. Math. Phys. 292 (2009), [arXiv:0712.1377](https://arxiv.org/abs/0712.1377).`,
    progress: r`- Much structure (fusion, braiding, modular data) is understood, and the relation to conformal field theory boundaries is well developed.
- Rank-finiteness shows that only finitely many UMTCs exist at each rank (Bruillard, Ng, Rowell and Wang, [doi:10.1090/jams/842](https://doi.org/10.1090/jams/842)).
- Modular $S,T$ matrices alone do not determine a UMTC (Mignard and Schauenburg, [arXiv:1708.02796](https://arxiv.org/abs/1708.02796)); equality of those matrices is not equality of the full categorical input.
- Symmetry-enriched theories need additional symmetry action, fractionalization, defect and obstruction data; fractionalization alone is not a general classification.`,
    residual: r`Completeness and realizability are not proved in this generality. The full chiral central charge matters, not only its value modulo eight, because invertible bosonic layers can change it without adding anyons. Symmetry enrichment, fermionic systems and 3D loop excitations are separate branches of B8 rather than hidden assumptions of this target.`,
    relations: [{ id: "B8", type: "parent" }, { id: "B14", type: "benchmark" }, { id: "B15", type: "benchmark" }],
    refs: [
      { label: "Bruillard, Ng, Rowell & Wang, 'Rank-finiteness for modular categories', J. Amer. Math. Soc. 29, 857–881 (2016)", url: "https://doi.org/10.1090/jams/842" },
      { label: "Rowell, Stong, Wang, 'On classification of modular tensor categories', Comm. Math. Phys. 292 (2009)", url: "https://arxiv.org/abs/0712.1377" },
      { label: "Mignard & Schauenburg, 'Modular categories are not determined by their modular data', Lett. Math. Phys. 111, 60 (2021)", url: "https://arxiv.org/abs/1708.02796" },
      { label: "Kitaev, 'Anyons in an exactly solved model and beyond', Ann. Phys. 321, 2 (2006), Section 10", url: "https://arxiv.org/abs/cond-mat/0506438" },
    ] },

  { id: "B10", cat: "many-body", horizon: "programme", reviewedAt: "2026-12-15",
    title: "Two-dimensional Hubbard model",
    statement: r`For the nearest-neighbor repulsive square-lattice Hubbard model, determine thermodynamic ground-state order as a function of $U/t$ and hole doping. A concrete benchmark is whether long-range d-wave pair correlations survive at $U/t=8$ and doping $1/8$, allowing competition with stripes. Treat the finite-temperature pseudogap separately.`,
    definition: r`**The single-band Hubbard model** $H=-t\sum_{\langle ij\rangle\sigma}(c^\dagger_{i\sigma}c_{j\sigma}+c^\dagger_{j\sigma}c_{i\sigma})+U\sum_i n_{i\uparrow}n_{i\downarrow}$, with each unordered nearest-neighbor bond counted once, is the minimal square-lattice model of strongly correlated electrons and a prime candidate for capturing cuprate high-Tc superconductivity. Its zero-temperature phase diagram as a function of filling and $U/t$ is the target.

Standard review: Qin, Schäfer, Andergassen, Corboz and Gull, 'The Hubbard model: a computational perspective', Annu. Rev. Condens. Matter Phys. 13 (2022), [arXiv:2104.00064](https://arxiv.org/abs/2104.00064).`,
    progress: r`- Half-filled antiferromagnetic/Mott behavior has strong support, with rigorous results under particular lattice, coupling and limiting assumptions. These rigorous results do not prove long-range antiferromagnetic order at every coupling.
- Grover (December 2026) proves a Mott plateau at half filling on any finite graph: if $U/2+|B|>(1+\sqrt2)W$, where $W$ is the operator norm of the matrix of hopping magnitudes $|t_{ij}|$ and $B$ a Zeeman field, adding or removing each electron costs at least $\Delta=\sqrt{(U/2+|B|-W)^2-2W^2}$, uniformly in system size, so the model stays half filled and incompressible for $|\mu-U/2|<\Delta$ ([arXiv:2612.19847](https://arxiv.org/abs/2612.19847v1)). On the square lattice, $W=4t$, this requires $U>8(1+\sqrt2)t\approx19.3t$, far above the benchmark $U/t=8$. The bound assumes nothing about the spin sector and says nothing about doping.
- At finite doping, sign problems and finite-size/geometry effects complicate numerical extrapolation. Multi-method studies find closely competing stripe and pairing states in specific parameter regimes (for example Zheng et al., [arXiv:1701.00054](https://arxiv.org/abs/1701.00054)); these are not a rigorous full phase diagram.
- In the regime containing the benchmark, Qin et al. (2020) combine constrained-path AFQMC and DMRG and find a non-superconducting ground state of the pure nearest-neighbour model at moderate-to-strong coupling near optimal hole doping ([arXiv:1910.08931](https://arxiv.org/abs/1910.08931)).
- With an added next-nearest-neighbour hopping $t'$ — a different Hamiltonian — Xu et al. (2024) find superconductivity coexisting with partially filled stripes ([arXiv:2303.08376](https://arxiv.org/abs/2303.08376)). Both studies are numerical evidence with extrapolation and method assumptions, not proofs.`,
    residual: r`The full doped phase diagram — whether and where the model superconducts, the nature of the pseudogap, and the competition with stripe/charge order — is contested even numerically, and there is no rigorous determination. This is a grand programme, not a single conjecture. Related: B11.`,
    provenance: [
      { summary: "Grover states that Astra 6.0 (OpenAI) was used interactively to help develop the proof technique and find results in the prior literature, and that the author developed the proof through heuristics, pen-and-paper calculations, interactions with AI and analytical and numerical checks, sometimes with Codex and Mathematica.", url: "https://arxiv.org/abs/2612.19847v1", version: "v1" },
    ],
    refs: [
      { label: "Grover, 'Rigorous lower bound on the Mott gap in the Hubbard model on arbitrary graphs' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.19847v1" },
      { label: "Qin, Schäfer, Andergassen, Corboz, Gull, 'The Hubbard model: a computational perspective', Annu. Rev. Condens. Matter Phys. 13 (2022)", url: "https://arxiv.org/abs/2104.00064" },
      { label: "Zheng et al. (Simons Collaboration), 'Stripe order in the underdoped region of the two-dimensional Hubbard model', Science 358 (2017)", url: "https://arxiv.org/abs/1701.00054" },
      { label: "Qin et al., 'Absence of superconductivity in the pure two-dimensional Hubbard model', PRX 10, 031016 (2020)", url: "https://arxiv.org/abs/1910.08931" },
      { label: "Xu et al., 'Coexistence of superconductivity with partially filled stripes in the Hubbard model', Science 384, adh7691 (2024) — model with next-nearest-neighbour hopping", url: "https://arxiv.org/abs/2303.08376" },
    ],
    evidence: [
      { kind: "preprint", role: "progress", summary: "Rigorous half-filling charge plateau on arbitrary graphs: each added or removed electron costs at least $\\sqrt{(U/2+|B|-W)^2-2W^2}$ when $U/2+|B|>(1+\\sqrt2)W$ (square lattice: $U>19.3t$), by a Peierls-type bound on doublon–holon world lines; strong coupling and half filling only.", url: "https://arxiv.org/abs/2612.19847v1", date: "2026-12-12", version: "v1" },
      { kind: "numerical", role: "progress", summary: "AFQMC/DMRG study finds a non-superconducting ground state of the pure nearest-neighbour model at moderate-to-strong coupling near optimal doping; numerical extrapolation, not a proof.", url: "https://arxiv.org/abs/1910.08931" },
      { kind: "numerical", role: "progress", summary: "With next-nearest-neighbour hopping, superconductivity coexisting with stripes is reported; this is a different Hamiltonian from the benchmark.", url: "https://arxiv.org/abs/2303.08376" },
    ] },

  { id: "B11", cat: "many-body", horizon: "incremental", status: "improved",
    title: "Intrinsic sign problem",
    statement: r`For a specified class of local Hamiltonians and allowed local or quasilocal basis changes, characterize obstructions to stoquasticity. Separate finite-input basis-curing complexity from a phase-invariant obstruction under uniformly local transformations.`,
    definition: r`**The sign problem** is the exponential sampling obstruction caused by cancellations of signed weights in many fermionic and frustrated quantum Monte Carlo representations. A Hamiltonian is 'stoquastic' in a given basis if its off-diagonal matrix elements are real and nonpositive. This permits nonnegative weights in the corresponding standard representations, but does not guarantee rapid mixing or efficient simulation. The question is which systems can be made stoquastic by an allowed local basis change and which have an intrinsic obstruction.

Reference: Hastings, 'How quantum are non-negative wavefunctions?', J. Math. Phys. 57, 015210 (2016), [arXiv:1506.08883](https://arxiv.org/abs/1506.08883).`,
    progress: r`- Checking the signs of an explicitly listed matrix is easy; a succinct local-Hamiltonian representation and allowed transformations require separate complexity analysis.
- Hastings, Ringel–Kovrizhin ([arXiv:1704.03880](https://arxiv.org/abs/1704.03880)), Smith–Golan–Ringel ([arXiv:2005.05343](https://arxiv.org/abs/2005.05343)) and Golan–Smith–Ringel ([arXiv:2005.05566](https://arxiv.org/abs/2005.05566)) establish topological sign-problem obstructions under particular locality, phase and spectral assumptions. Their criteria do not say that every nonzero chiral central charge forbids every conceivable sign-free representation.
- Karakashian and Hen (21 July 2026) separated stoquastizability from vanishing geometric phase (VGP) ([arXiv:2607.18596](https://arxiv.org/abs/2607.18596v1)). They exhibit VGP 3-local Hamiltonians which are formally hard to stoquastize yet retain StoqMA-type complexity, give one-sided polynomial-time tests for VGP in several natural settings (general recognition is already coNP-hard for 2-local Hamiltonians), and prove general VGP recognition PSPACE-complete for geometrically local Hamiltonians. The result suggests that the tractable/sign-free boundary is not captured by the existence of a stoquastizing basis alone; it does not provide the sought necessary-and-sufficient quasilocal basis-change criterion.`,
    residual: r`A general characterization — necessary and sufficient conditions for a local Hamiltonian to be curable by a quasilocal basis change — is open and being extended phase by phase. Related: A9, B10.`,
    evidence: [{ kind: "preprint", role: "progress", summary: "VGP/stoquastizability and recognition-complexity results concern specified representations, not a complete phase-level sign criterion.", url: "https://arxiv.org/abs/2607.18596v1", date: "2026-07-21", version: "v1" }],
    refs: [
      { label: "Hastings, 'How quantum are non-negative wavefunctions?', J. Math. Phys. 57, 015210 (2016)", url: "https://arxiv.org/abs/1506.08883" },
      { label: "Smith, Golan & Ringel, 'Intrinsic sign problems in topological quantum field theories', Phys. Rev. Research 2, 033515 (2020)", url: "https://arxiv.org/abs/2005.05343" },
      { label: "Golan, Smith & Ringel, 'Intrinsic sign problem in fermionic and bosonic chiral topological matter', Phys. Rev. Research 2, 043032 (2020)", url: "https://arxiv.org/abs/2005.05566" },
      { label: "Ringel & Kovrizhin, 'Quantized gravitational responses, the sign problem, and quantum complexity', Sci. Adv. 3, e1701758 (2017)", url: "https://arxiv.org/abs/1704.03880" },
      { label: "Karakashian & Hen, 'Dismantling the Stoquastic Dichotomy' (2026 preprint, v1)", url: "https://arxiv.org/abs/2607.18596v1" },
    ] },

  { id: "B12", cat: "many-body", horizon: "incremental", status: "improved",
    reviewedAt: "2026-11-20",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Shou et al. determine the optimal normalized-Frobenius propagation exponent in every dimension for two-site power-law qubit interactions: for alpha > d, log T_2(R)/log R = min(alpha-d,1), up to subpolynomial factors. Endpoint logarithms and other norms remain separate questions; no Kac normalization is used.", url: "https://arxiv.org/abs/2611.18829v1", date: "2026-11-13", version: "v1" },
    ],
    provenance: [
      { summary: "Shou et al. acknowledge GPT-6 Astra for proof ideas, methods, checking and proofreading. The authors retain responsibility for the results.", url: "https://arxiv.org/abs/2611.18829v1", version: "v1" },
    ],
    title: "Optimal Lieb–Robinson bounds for long-range systems",
    statement: r`Close remaining upper/lower-bound gaps for information propagation under power-law interactions, after fixing dimension $d$, decay exponent $\alpha$, per-site strength normalization and the task/error norm. Focus on endpoints, logarithmic corrections or a specified regime not settled by the known $\alpha>2d$ exponents.`,
    definition: r`**Lieb–Robinson bounds** give an emergent light cone limiting how fast information and correlations spread under local Hamiltonian dynamics. For short-range interactions the cone is linear with a finite group velocity. For long-range interactions decaying as $1/r^\alpha$, the cone can broaden into a polynomial or logarithmic shape, and the sharp form depends intricately on $\alpha$ and dimension $d$.

Standard review: Chen, Lucas and Yin, 'Speed limits and locality in many-body quantum dynamics', Rep. Prog. Phys. 86 (2023), [arXiv:2303.07386](https://arxiv.org/abs/2303.07386).`,
    progress: r`- In the standard worst-case operator-norm setting, strictly linear cones are established for $\alpha>2d+1$, not merely $\alpha>2d$ (Kuwahara and Saito, [arXiv:1910.14477](https://arxiv.org/abs/1910.14477); Tran et al., [arXiv:2001.11509](https://arxiv.org/abs/2001.11509)).
- Tran et al. determine the principal optimal exponents above $2d$ ([arXiv:2103.15828](https://arxiv.org/abs/2103.15828)); the interval $2d<\alpha<2d+1$ has a different, polynomial propagation scale. Matching protocols and commutator estimates must be compared with the same allowed controls and accuracy criterion.
- Shou, Le, Upadhyaya, Mooney and Gorshkov (13 November 2026; announced 17 November) give matching propagation exponents in the normalized Frobenius norm for two-site power-law qubit Hamiltonians in every dimension ([arXiv:2611.18829v1](https://arxiv.org/abs/2611.18829v1)). For $\alpha>d$, the first fixed-threshold propagation time satisfies $\log T_2(R)/\log R=\min(\alpha-d,1)$ up to subpolynomial factors. This uses the infinite-temperature Hilbert–Schmidt normalization, permits time-dependent interactions and on-site controls, and does not Kac-normalize the couplings. The Frobenius threshold $d+1$ is different from the operator-norm threshold $2d+1$.`,
    residual: r`The Frobenius exponent theorem leaves endpoint and logarithmic questions, including the boundaries $\alpha=d$ and $\alpha=d/2$, and does not imply a strictly linear bound at $\alpha=d+1$. For $\alpha\le d$, Kac normalization and finite-size conventions change the question. Operator norm, state-dependent norms, entanglement generation and state transfer need not share the same bound. A residual target must specify the norm, controls and accuracy; the settled core exponents are excluded.`,
    refs: [
      { label: "Shou, Le, Upadhyaya, Mooney & Gorshkov, 'Optimal Frobenius light cones for power-law systems in any dimension' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.18829v1" },
      { label: "Chen, Lucas, Yin, 'Speed limits and locality in many-body quantum dynamics', Rep. Prog. Phys. 86 (2023)", url: "https://arxiv.org/abs/2303.07386" },
      { label: "Tran et al., 'Hierarchy of linear light cones with long-range interactions', PRX 10, 031009 (2020)", url: "https://arxiv.org/abs/2001.11509" },
      { label: "Kuwahara & Saito, 'Strictly linear light cones in long-range interacting systems of arbitrary dimensions', PRX 10, 031010 (2020)", url: "https://arxiv.org/abs/1910.14477" },
      { label: "Tran et al., 'The Lieb-Robinson light cone for power-law interactions', PRL 127, 160401 (2021)", url: "https://arxiv.org/abs/2103.15828" },
    ] },

  { id: "B13", cat: "many-body", horizon: "sharp", status: "improved",
    statusNote: "The announced results cover bounded radial potentials and hard spheres, not the full class of admissible singular radial potentials in the stated problem.",
    reviewedAt: "2026-10-17",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Claimed condensate fraction bounded below uniformly for small fixed density and $0\\le T\\le\\rho^2$, including the ground state, for bounded nonnegative radial finite-range potentials; OpenAI GitHub manuscript, pending assessment.", url: `${OAI}preprints/A-density-uniform-condensate-bound-for-dilute-Bose-gases-September-27-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Claimed ground-state condensation for the dilute hard-sphere gas with a fraction independent of the gas parameter; the main statement is reported as Lean-formalized.", url: `${OAI}preprints/Ground-state-condensation-in-the-dilute-hard-sphere-gas-September-24-2026/paper.pdf`, date: "2026-10-06", version: "v1", lean: true },
      { kind: "preprint", role: "progress", summary: "Claimed Bogoliubov depletion asymptotics for hard spheres and fixed bounded repulsive potentials, with the thermodynamic limit before the dilute limit; a further quantitative target.", url: `${OAI}preprints/Quantum-Depletion-for-Fixed-Bounded-Repulsive-Potentials-October-5-2026/fixed-repulsion-quantum-depletion.pdf`, date: "2026-10-06", version: "v1" },
    ],
    provenance: [
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. Its Lean formalization covers uniform ground-state condensation for hard spheres, not the bounded-potential theorem or the depletion asymptotics. This is OpenAI's account; the formalization was not rebuilt here.", url: `${OAI}lean/docs/267.md` },
    ],
    title: "Bose–Einstein condensation at fixed density",
    statement: r`For a homogeneous three-dimensional Bose gas with a fixed nonnegative radial finite-range two-body potential, allowing admissible singular interactions including hard cores, prove at zero temperature that the largest eigenvalue of the one-body density matrix is at least $cN$ in the thermodynamic limit $N/L^3=\rho$, for sufficiently small fixed gas parameter $\rho a^3>0$ and some $c>0$.`,
    definition: r`**Bose–Einstein condensation at fixed density** means that the largest eigenvalue of the one-body density matrix is of order $N$ in the homogeneous thermodynamic limit. Use periodic boxes, fixed kinetic-energy normalization and a potential with positive scattering length $a$. The density and potential stay fixed as the box grows: this is not a mean-field or Gross–Pitaevskii scaling limit.

Rigorous energy asymptotics and condensation theorems in other scaling regimes provide substantial progress but do not imply a macroscopic one-body eigenvalue in this homogeneous fixed-density limit. Solovej's account explicitly separates the energy expansion from this condensation question: Solovej, 'Mathematical physics of dilute Bose gases', C. R. Physique 26, 339–348 (2025), [sections 5 and 8](https://comptes-rendus.academie-sciences.fr/physique/item/10.5802/crphys.247.pdf).`,
    progress: r`**OpenAI, [“A density-uniform condensate bound for dilute Bose gases”](${OAI}preprints/A-density-uniform-condensate-bound-for-dilute-Bose-gases-September-27-2026/paper.pdf)** (OpenAI Math Release on GitHub, not on arXiv; dated 27 September 2026, public 6 October 2026).

**OpenAI, [“Ground-state condensation in the dilute hard-sphere gas”](${OAI}preprints/Ground-state-condensation-in-the-dilute-hard-sphere-gas-September-24-2026/paper.pdf)** (OpenAI Math Release on GitHub, not on arXiv; dated 24 September 2026, public 6 October 2026).

What it claims:
- For every bounded, measurable, nonnegative, radial finite-range potential that is not almost everywhere zero, the constant-orbital condensate fraction on periodic boxes is bounded below uniformly for all sufficiently small fixed densities and temperatures $0\le T\le\rho^2$, including the zero-temperature state.
- The hard-sphere manuscript claims ground-state condensation with a fraction independent of the gas parameter.
- Companion manuscripts claim positive-temperature condensation and Bogoliubov depletion asymptotics for hard spheres and fixed bounded repulsive potentials, with the thermodynamic limit taken before the dilute limit ([“Quantum Depletion for Fixed Bounded Repulsive Potentials”](${OAI}preprints/Quantum-Depletion-for-Fixed-Bounded-Repulsive-Potentials-October-5-2026/fixed-repulsion-quantum-depletion.pdf), dated 5 October 2026).

Caveats:
- These are GitHub releases, not peer reviewed; independent assessment is pending.
- OpenAI states that an unreleased internal model produced the manuscript collection. Its Lean formalization covers uniform ground-state condensation for hard spheres, not the bounded-potential theorem or the depletion asymptotics; the formalization was not rebuilt here.`,
    residual: r`The announced results cover bounded nonnegative radial potentials and the hard-sphere model. Solovej's formulation also allows singular radial interactions; these two classes of announcements do not establish the target for that entire class. The bounded-potential depletion manuscript also assumes radiality and boundedness. Positive-temperature condensation and quantitative depletion are further targets, not required for the zero-temperature existence benchmark.`,
    refs: [
      { label: "Solovej, 'Mathematical physics of dilute Bose gases', C. R. Physique 26, 339–348 (2025), sections 5 and 8", url: "https://comptes-rendus.academie-sciences.fr/physique/item/10.5802/crphys.247.pdf" },
      { label: "OpenAI, 'A density-uniform condensate bound for dilute Bose gases' (OpenAI Math Release manuscript, dated 27 September 2026; public 6 October 2026)", url: `${OAI}preprints/A-density-uniform-condensate-bound-for-dilute-Bose-gases-September-27-2026/paper.pdf` },
      { label: "OpenAI, 'Ground-state condensation in the dilute hard-sphere gas' (OpenAI Math Release manuscript, dated 24 September 2026; public 6 October 2026)", url: `${OAI}preprints/Ground-state-condensation-in-the-dilute-hard-sphere-gas-September-24-2026/paper.pdf` },
    ],
  },

  { id: "B14", cat: "many-body", horizon: "sharp", status: "claimed-solved",
    statusNote: "OpenAI announces a proof of the spherical conjecture and of the planar case $\\ell=3$ of Rougerie's Conjecture A.1, the formulation of the reference; the claim is not independently assessed. Two later claims, by Hou (October 2026) and from an unattributed submission (December 2026), extend the gap to large tori at filling $1/3$; neither has been independently assessed. The cylinder remains open.",
    lean: { url: `${OAI}lean/docs/269.md`, note: "The spherical gap inequality, the Fock-space inequality and the planar inequality are formalized in Lean according to OpenAI; the formalization was not rebuilt here." },
    reviewedAt: "2026-12-15",
    claimStanding: [
      ["Claim", "OpenAI claims a gap of at least $1/25$ on the sphere for all large systems and the planar case $\\ell=3$ of Rougerie's Conjecture A.1 (OpenAI Math Release manuscript, dated 24 September 2026); Scheer and Khalaf claim a spherical gap of at least $1/100$ by a separate exact-SDP route (arXiv:2610.18854v2). On the torus at $N_\\phi=3N$, Hou claims $H^2\\ge\\gamma H$ for every $\\gamma<0.04617$ once the shortest period is large (16 October 2026), and a separate submission claims a gap of at least $1/23$ for bounded aspect ratio and large $N$, conditional on Gao's planar bound (10 December 2026)."],
      ["Publication", "OpenAI: GitHub release, not on arXiv. Scheer and Khalaf: arXiv v2 of 27 October 2026. Hou: GitHub manuscript. The second torus manuscript is not linked here. None is peer reviewed."],
      ["Our reading", "Claimed scope compared with the question on 17 October 2026 and with Rougerie's formulation when it was restored on 10 November 2026; the spherical and planar proofs were not checked here. The two torus manuscripts were read in full on 11 December 2026; their proofs were read, not checked line by line."],
      ["Computation", "The exact SDP certificates of Scheer and Khalaf and of Gao were not rerun here. For the torus, the contact Hamiltonian in the second torus manuscript was checked to equal the projected periodized $V_1$ interaction to machine precision on sheared, twisted tori; exact diagonalization at $N_\\phi=3N$, $N\\le6$, gives three zero modes and a lowest positive eigenvalue between $0.36$ and $0.56$."],
      ["Lean", "Full OpenAI claim formalized (spherical gap, Fock-space and planar inequalities), according to OpenAI; build not rerun here. Scheer and Khalaf's route is not covered. The second manuscript formalizes the torus transfer with the planar inequality as an explicit hypothesis, and Hou reports a Lean endpoint for the fermionic torus inequality; neither was rebuilt here."],
      ["Independent assessment", "None found. Gao builds on the OpenAI argument and raises the spherical constant to $1/5$ (arXiv:2610.12700v1); this extends rather than checks it. The torus claims build on the OpenAI certificate (Hou) and on Gao's planar bound (unattributed submission)."],
    ],
    provenance: [
      { summary: "Lemm, Nachtergaele, Schraven, Warzel and Young acknowledge ChatGPT and Claude Opus. They state that ChatGPT 5.6 Sol found, on 6 August 2026, the idea of centring the stability argument on the auxiliary Hamiltonian, that the argument was then substantially simplified by extensive human input, and that they take full responsibility for the manuscript. A value $\\alpha_0=10$ suggested by Claude Opus is reported but not claimed.", url: "https://arxiv.org/abs/2612.19449v1", version: "v1" },
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. Its Lean formalization reports the spherical Fock-space gap inequality and a planar inequality; the torus statement is not among them. This is OpenAI's account; the formalization was not rebuilt here.", url: `${OAI}lean/docs/269.md` },
      { summary: "Gao states that Claude Opus 5.5 completed the proof of the improvement and the SDP search under the author's direction, and declares the accompanying code and data AI-generated.", url: "https://arxiv.org/abs/2610.12700v1", version: "v1" },
      { summary: "Scheer and Khalaf acknowledge ChatGPT 5.5, 5.6 Sol and 5.6 Astra, Claude Fable 5.1 and Opus 5.5 for literature search and further assistance.", url: "https://arxiv.org/abs/2610.18854v1", version: "v1" },
      { summary: "Hou's torus manuscript states that AI agents made substantive contributions to the proof, the Lean formalization, the certificates, the verification code and the writing, in OpenAI Codex; only the review roles of gpt-6.1-sol and gpt-6-astra are reliably recorded. It is described as prepared by Xiang-Jian Hou with advice from Ying-Hai Wu, without a claim of full human verification.", url: "https://github.com/certainpineapple/Laughlin-torus-gap/blob/22144aa114af547e6b9e17403346f372244bdfff/AI_CONTRIBUTIONS.md" },
    ],
    title: "Laughlin bulk spectral gap",
    statement: r`For the full (untruncated) fermionic Haldane $V_1$ pseudopotential in the lowest Landau level, the parent Hamiltonian of the $\nu=1/3$ Laughlin state, prove a positive spectral gap above the zero-energy ground space that is independent of the particle number $N$. In the planar formulation of the reference (Rougerie, Conjecture A.1, case $\ell=3$), the Hamiltonian is the sum over pairs of the projectors onto relative angular momentum one, restricted to total angular momentum at most $3N(N-1)/2$, that of the Laughlin state; versions on the sphere and on the cylinder are posed alongside it.`,
    definition: r`**The Laughlin bulk gap** question asks whether the Haldane $V_1$ pseudopotential, the parent Hamiltonian of the $\nu=1/3$ Laughlin state, keeps a positive spectral gap above its ground space as the system grows. The energy normalization is fixed as particle number grows. The target is the untruncated parent Hamiltonian in the two-dimensional thermodynamic limit, not a thin-cylinder approximation and not uniqueness of a topologically degenerate ground space.

The conjecture is folklore in the physics literature. Rougerie records it, as a major open mathematical problem of the field and not his own, in Appendix A of “On the Laughlin function and its perturbations”, Séminaire Laurent Schwartz 2018–2019, exp. II, [doi:10.5802/slsedp.131](https://doi.org/10.5802/slsedp.131), [arXiv:1906.11656](https://arxiv.org/abs/1906.11656): Conjecture A.1 is the planar statement for every Laughlin exponent $\ell$, and the appendix notes versions on a sphere or a cylinder. The torus is not among the geometries listed there.

Established baseline: Warzel and Young prove a gap for a thin-torus truncated model, J. Math. Phys. 63, 041901 (2022), [arXiv:2112.13764](https://arxiv.org/abs/2112.13764). Lemm, Nachtergaele, Schraven, Warzel and Young extend the thin-torus neutral gap to the untruncated pseudopotential for sufficiently thin tori ([arXiv:2612.19449](https://arxiv.org/abs/2612.19449v1)). Neither result establishes the full pseudopotential gap on bounded-aspect-ratio tori.`,
    progress: r`- Schraven and Warzel (2026) study thin-cylinder Laughlin correlations and an entanglement-spectrum gap ([arXiv:2601.12165](https://arxiv.org/abs/2601.12165)). An entanglement-spectrum gap is not the Hamiltonian excitation gap sought here.
- Lemm, Nachtergaele, Schraven, Warzel and Young (December 2026) prove a neutral gap for the untruncated $V_1$ pseudopotential on a long torus of fixed, sufficiently small circumference at filling $1/3$: once the thinness parameter $\alpha$ (magnetic length over cylinder radius) exceeds a constant $\alpha_0$ whose value is not computed, there are exactly three ground states and the neutral gap is at least $\tfrac45\alpha^2e^{-2\alpha^2}$ in their normalization, uniformly in the length ([arXiv:2612.19449](https://arxiv.org/abs/2612.19449v1)). A quasi-local, dipole-preserving unitary maps the three Tao–Thouless product states onto the three Laughlin ground states, so the Laughlin states are topologically trivial in this regime. This covers the fixed short period left out by the large-torus claims, but not the two-dimensional limit sought here.`,
    claim: r`**OpenAI, [“A Fock-space inequality and the Laughlin spectral gap”](${OAI}preprints/A-Fock-space-inequality-and-the-Laughlin-spectral-gap-September-24-2026/A-Fock-space-inequality-and-the-Laughlin-spectral-gap-September-24-2026.pdf)** (OpenAI Math Release on GitHub, not on arXiv; dated 24 September 2026, public 6 October 2026).

What it claims:
- A Knabe-type inequality $H_Q^2\ge\gamma H_Q$ for a fixed $\gamma>1/25$ on the whole lowest-Landau-level Fock space, for all sufficiently large flux $Q$ and independently of particle number. With coefficient one for each pair projector, the full fermionic $V_1$ Hamiltonian on the round sphere then has a gap of at least $1/25$ above the Laughlin state for all sufficiently large systems. The manuscript presents this as a proof of the spherical fermionic Laughlin spectral-gap conjecture.
- The same manuscript claims the corresponding bound for the untruncated planar $V_1$ Hamiltonian, uniformly in particle number and total angular momentum, which it identifies with the case $\ell=3$ of Rougerie's Conjecture A.1.
- A 5 October 2026 companion claims stability of the spherical gap under weak bounded projected one-body potentials.

Later work on the same question:
- Gao (8 October 2026) builds on the OpenAI argument and raises the certified constant by an exact-rational SDP search, giving a spherical gap of at least $1/5$ and the planar inequality with the improved constant ([arXiv:2610.12700](https://arxiv.org/abs/2610.12700v1)).
- Scheer and Khalaf (13 October 2026; v2 of 27 October 2026) give an exact-rational SDP hierarchy certifying a gap of at least $1/100$ on the sphere in the thermodynamic limit, and leave the torus to future work ([arXiv:2610.18854](https://arxiv.org/abs/2610.18854v1)). Their note added dates the numerical bound to 30 June 2026 and the exact certificate to 13 August 2026, before the OpenAI release.
- Hou (candidate proof on GitHub, 16 October 2026, prepared with advice from Ying-Hai Wu) periodizes OpenAI's seven-row finite certificate on a flat magnetic torus and claims $H^2\ge\gamma H$ on the whole fermionic Fock space for every $\gamma<0.04616733319001$ once the shortest lattice vector is large, uniformly in particle number and boundary twists; at $N_\phi=3N$ this is a gap above the threefold Laughlin space ([repository](https://github.com/certainpineapple/Laughlin-torus-gap/tree/22144aa114af547e6b9e17403346f372244bdfff)). The size threshold is not explicit. The same manuscript claims $H^2\ge H/3$ for the bosonic $V_0$ interaction once the shortest period is at least 20 in units of $\sqrt2$ magnetic lengths.
- An unattributed submission (December 2026) gives a shorter transfer from the plane: a uniform planar bound $H^2\ge\gamma H$ implies, on every torus with large enough shortest period, no spectrum in $(0,\delta)$ for every $\delta<1-(1-\gamma)\sqrt{3/2}$. Gao's planar constant gives a torus gap of at least $1/23$ above the whole zero-energy space at $N_\phi=3N$, uniformly in shear and twists for bounded aspect ratio. The proof compares first and second moments of one ensemble of localized planar states built with a strip window. The Lean development proves the transfer with the planar inequality as a hypothesis.

Caveats:
- The OpenAI manuscript is a GitHub release and the two follow-ups are arXiv preprints; none is peer reviewed, the certificates were not rerun here, and independent assessment is pending.
- The spherical bounds hold for all sufficiently large systems, not for every finite size.
- OpenAI states that an unreleased internal model produced the manuscript collection. Its Lean formalization reports the spherical gap inequality, the Fock-space inequality and the planar inequality; the stability companion's perturbed statements are outside it. The formalization was not rebuilt here.
- The torus claims are GitHub manuscripts, not peer reviewed. The second claim depends on Gao's claimed planar bound; Hou's depends on OpenAI's finite certificate. Both give gaps only above an existential size threshold and do not cover tori with a fixed short period.`,
    residual: r`On tori with fixed magnetic length at $N_\phi=3N$, where the ground space is topologically degenerate, the system-size-independent gap of the full $V_1$ pseudopotential rests on two unassessed claims (Hou and a separate submission), each valid once the shortest period is large enough, with no explicit threshold. An independent check of either, and an explicit finite-size threshold, would settle this case. The cylinder version, the bosonic and higher-exponent cases of Conjecture A.1, and sharp values of the gap also remain. Rigorous finite-size criteria or controlled approximation errors connecting a solved model to the full parent would be meaningful partial progress on these.`,
    relations: [{ id: "M6", type: "related" }, { id: "B9", type: "parent" }],
    evidence: [
      { kind: "preprint", role: "progress", summary: "Neutral gap of at least $\\tfrac45\\alpha^2e^{-2\\alpha^2}$ and exactly three ground states for the untruncated $V_1$ pseudopotential on a long torus of fixed small circumference ($\\alpha\\ge\\alpha_0$, not explicit), by gap stability around a chemical-potential-shifted Tao–Thouless Hamiltonian; quasi-local unitary to Tao–Thouless states (topological triviality) and Yrast bounds. Not the two-dimensional limit.", url: "https://arxiv.org/abs/2612.19449v1", date: "2026-12-11", version: "v1" },
      { kind: "preprint", role: "claimed-solution", summary: "Claimed uniform gap of at least $1/25$ above the Laughlin state for the full $V_1$ interaction on the round sphere, and the corresponding planar bound (case $\\ell=3$ of Rougerie's Conjecture A.1); no torus statement. OpenAI GitHub manuscript, pending assessment.", url: `${OAI}preprints/A-Fock-space-inequality-and-the-Laughlin-spectral-gap-September-24-2026/A-Fock-space-inequality-and-the-Laughlin-spectral-gap-September-24-2026.pdf`, date: "2026-10-06", version: "v1", lean: true },
      { kind: "preprint", role: "progress", summary: "Exact-rational SDP strengthening of the spherical Fock-space inequality to a gap of at least $1/5$, plus a planar spectral lower bound; builds on the OpenAI argument.", url: "https://arxiv.org/abs/2610.12700v1", date: "2026-10-08", version: "v1" },
      { kind: "preprint", role: "claimed-solution", summary: "Hierarchy of exact SDP lower bounds on the spherical Laughlin gap, certified at $1/100$ in the thermodynamic limit by a separate route; the torus is left open. Pending assessment.", url: "https://arxiv.org/abs/2610.18854v1", date: "2026-10-13", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Claimed torus extension: periodizing OpenAI's finite certificate gives $H^2\\ge\\gamma H$ for every $\\gamma<0.04617$ on the fermionic Fock space of any torus with large shortest period, hence a gap above the threefold Laughlin space at $N_\\phi=3N$; also a bosonic $V_0$ bound. GitHub candidate proof, pending assessment.", url: "https://github.com/certainpineapple/Laughlin-torus-gap/tree/22144aa114af547e6b9e17403346f372244bdfff", date: "2026-10-16" },
      { kind: "preprint", role: "progress", summary: "Thin-cylinder correlation decay and an entanglement-spectrum gap; not a proof of the full bulk energy gap.", url: "https://arxiv.org/abs/2601.12165" }],
    refs: [
      { label: "Lemm, Nachtergaele, Schraven, Warzel & Young, 'The neutral gap and topological triviality of the Laughlin state on a thin torus' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.19449v1" },
      { label: "OpenAI, 'A Fock-space inequality and the Laughlin spectral gap' (OpenAI Math Release manuscript, dated 24 September 2026; public 6 October 2026)", url: `${OAI}preprints/A-Fock-space-inequality-and-the-Laughlin-spectral-gap-September-24-2026/A-Fock-space-inequality-and-the-Laughlin-spectral-gap-September-24-2026.pdf` },
      { label: "Qiang Gao, 'Improving the lower bound on the Laughlin gap: An SDP search' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.12700v1" },
      { label: "Scheer & Khalaf, 'A hierarchy of exact lower bounds on the Laughlin spectral gap' (2026 preprint, v1 of 13 October; v2 of 27 October 2026)", url: "https://arxiv.org/abs/2610.18854v1" },
      { label: "Hou (prepared with advice from Ying-Hai Wu), 'Uniform Laughlin gaps on large flat tori from finite Fock-space certificates' (candidate proof on GitHub, 16 October 2026, commit 22144aa)", url: "https://github.com/certainpineapple/Laughlin-torus-gap/tree/22144aa114af547e6b9e17403346f372244bdfff" },
      { label: "Rougerie, 'On the Laughlin function and its perturbations', Séminaire Laurent Schwartz — EDP et applications (2018–2019), exp. II, Appendix A (spectral gap conjecture)", url: "https://arxiv.org/abs/1906.11656" },
      { label: "Warzel & Young, 'The spectral gap of a fractional quantum Hall system on a thin torus', J. Math. Phys. 63, 041901 (2022)", url: "https://arxiv.org/abs/2112.13764" },
      { label: "Young, 'On a bulk gap strategy for quantum lattice models', Rev. Math. Phys. 36, 2460007 (2024)", url: "https://arxiv.org/abs/2308.01405" },
      { label: "Schraven & Warzel, 'Fractional Quantum Hall States: Infinite Matrix Product Representation and its Implications' (2026 preprint) — thin-cylinder correlations and entanglement-spectrum gap", url: "https://arxiv.org/abs/2601.12165" },
    ] },

  { id: "B15", cat: "many-body", horizon: "incremental",
    title: "Ground-state phase of the kagome Heisenberg model",
    statement: r`Determine the thermodynamic ground-state phase and excitation gap of $H=\sum_{\langle ij\rangle}\vec S_i\cdot\vec S_j$ for spin $1/2$ on the uniform kagome lattice, with nearest-neighbor antiferromagnetic coupling one and no additional interactions.`,
    definition: r`**The spin-1/2 kagome Heisenberg antiferromagnet** with nearest-neighbour coupling is a concrete frustrated quantum magnet and a canonical spin-liquid benchmark. Competing interpretations of its ground state include a gapped $\mathbb Z_2$ spin liquid and a gapless Dirac spin liquid.

Reference: Yan, Huse and White, 'Spin-liquid ground state of the S = 1/2 kagome Heisenberg antiferromagnet', Science 332, 1173 (2011), [arXiv:1011.6114](https://arxiv.org/abs/1011.6114).`,
    progress: r`- In DMRG studies on cylinders, Yan, Huse and White reported a gapped spin liquid that appears to have $\mathbb Z_2$ topological order ([arXiv:1011.6114](https://arxiv.org/abs/1011.6114)); Depenbrock, McCulloch and Schollwöck confirmed a finite spin gap and measured a topological entanglement entropy consistent with $\mathbb Z_2$ order ([arXiv:1205.4858](https://arxiv.org/abs/1205.4858)).
- Later DMRG with flux insertion (He, Zaletel, Oshikawa and Pollmann, [arXiv:1611.06238](https://arxiv.org/abs/1611.06238)) and tensor-network (PESS) calculations (Liao et al., [arXiv:1610.04727](https://arxiv.org/abs/1610.04727)) instead report signatures of a gapless Dirac spin liquid.
- A 2026 DMRG study (Jiang et al., [npj Comput. Mater. 12, 91](https://www.nature.com/articles/s41524-026-01959-5)) maps the robustness of the spin-liquid phase to next-nearest-neighbour and Dzyaloshinskii–Moriya perturbations relevant to herbertsmithite and Zn-barlowite; it concerns those extended Hamiltonians and does not settle the gapped-versus-gapless question for the pure model.
- Sun, Roth, Chen and Heyl (3 November 2026) optimize neural-network quantum states on two-dimensional tori of up to 300 spins and report very low variational energies ([arXiv:2611.05174](https://arxiv.org/abs/2611.05174v1)). They find no magnetic or valence-bond long-range order. The dominant symmetry-resolved spin and dimer correlations share a common scaling consistent with the $SO(6)$ monopole multiplet of the Dirac spin liquid. As the system size grows, the overlap with Gutzwiller-projected states increasingly favors the Dirac state over $\mathbb Z_2$ candidates. This strengthens the numerical case for a gapless $U(1)$ Dirac spin liquid. It remains variational evidence on finite tori, not a controlled thermodynamic determination.
- Zhang, Haegeman and He (6 November 2026, v1) apply variational infinite-PEPS methods, scaled up by parallelization and randomized low-rank techniques, directly in the thermodynamic limit ([arXiv:2611.09881](https://arxiv.org/abs/2611.09881v1)). For the kagome model their data indicate a gapless state with linear dispersion, and scaling-dimension estimates from susceptibilities indicate a stable gapless spin liquid. This is independent support for gaplessness from a different method, still variational and limited by bond dimension.
- Raikos, Sinibaldi, Rende, Carleo, Becca and Viteritti (13 November 2026; announced 17 November) use time-reversal-symmetric transformer states on periodic kagome clusters ([arXiv:2611.18840v1](https://arxiv.org/abs/2611.18840v1)). Ground-state calculations reach 768 sites, while triplet-gap estimates reach 432 sites. A $1/L$ extrapolation gives $\Delta=-0.031(35)$, consistent with zero. Differences of independently optimized variational energies do not provide a certified enclosure of the true gap, so this strengthens the numerical case without settling the thermodynamic phase.`,
    residual: r`The target requires controlled thermodynamic extrapolation, certified numerical bounds or a proof. Finite-cylinder spectra, variational energies and finite bond dimensions are evidence with limitations, not an exact phase determination. Magnetic materials with further-neighbor or anisotropic interactions, square-kagome models and breathing-kagome variants are different Hamiltonians.`,
    reviewedAt: "2026-11-20",
    relations: [{ id: "B8", type: "parent" }, { id: "B9", type: "related" }],
    evidence: [
      { kind: "numerical", role: "progress", summary: "Raikos et al. use a time-reversal-symmetric transformer on periodic kagome clusters: ground-state calculations up to 768 sites, triplet-gap estimates up to 432 sites. A 1/L fit gives Delta = -0.031(35), consistent with zero. This is finite-size variational evidence, without a certified gap enclosure or exact phase determination.", url: "https://arxiv.org/abs/2611.18840v1", date: "2026-11-13", version: "v1" },
      { kind: "numerical", role: "progress", summary: "Variational infinite PEPS in the thermodynamic limit: linear-dispersion gapless state and scaling dimensions indicating a stable gapless spin liquid. Variational, bond-dimension-limited evidence.", url: "https://arxiv.org/abs/2611.09881v1", date: "2026-11-06", version: "v1" },
      { kind: "numerical", role: "progress", summary: "Neural-network quantum states on tori up to 300 spins: no long-range order, correlation scaling consistent with Dirac-spin-liquid monopoles, and growing preference for the Dirac Gutzwiller state over Z2 candidates. Finite-size variational evidence.", url: "https://arxiv.org/abs/2611.05174v1", date: "2026-11-03", version: "v1" },
      { kind: "numerical", role: "progress", summary: "Cylinder DMRG reports a spin liquid with a finite spin gap, consistent with a gapped Z2 phase; finite-circumference extrapolation, not a proof.", url: "https://arxiv.org/abs/1011.6114" },
      { kind: "numerical", role: "progress", summary: "DMRG flux insertion reports a much smaller spin gap and Dirac-cone signatures, favouring a gapless Dirac spin liquid; the thermodynamic phase remains unresolved.", url: "https://arxiv.org/abs/1611.06238" },
      { kind: "numerical", role: "progress", summary: "A 2026 DMRG study maps the spin-liquid phase under added J2 and Dzyaloshinskii–Moriya couplings; these extended Hamiltonians differ from the pure nearest-neighbour target.", url: "https://www.nature.com/articles/s41524-026-01959-5" },
    ],
    provenance: [
      { summary: "Zhang, Haegeman and He report using AI tools to help optimize the CUDA-NCCL deployment and the overlap of communication and computation in their parallelization on HPC systems.", url: "https://arxiv.org/abs/2611.09881v1", version: "v1" },
    ],
    refs: [
      { label: "Raikos, Sinibaldi, Rende, Carleo, Becca & Viteritti, 'Gapless Nature of Spin Liquid in the S=1/2 Kagome Heisenberg Antiferromagnet with Neural-Network Quantum States' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.18840v1" },
      { label: "Yan, Huse & White, 'Spin-liquid ground state of the S = 1/2 kagome Heisenberg antiferromagnet', Science 332, 1173 (2011)", url: "https://arxiv.org/abs/1011.6114" },
      { label: "Depenbrock, McCulloch & Schollwöck, 'Nature of the spin-liquid ground state of the S = 1/2 Heisenberg model on the kagome lattice', PRL 109, 067201 (2012)", url: "https://arxiv.org/abs/1205.4858" },
      { label: "He, Zaletel, Oshikawa & Pollmann, 'Signatures of Dirac cones in a DMRG study of the kagome Heisenberg model', PRX 7, 031020 (2017)", url: "https://arxiv.org/abs/1611.06238" },
      { label: "Liao et al., 'Gapless spin-liquid ground state in the S = 1/2 kagome antiferromagnet', PRL 118, 137202 (2017)", url: "https://arxiv.org/abs/1610.04727" },
      { label: "Sun, Roth, Chen & Heyl, 'Evidence for a Dirac Spin Liquid in the Kagome Heisenberg Antiferromagnet from High-Precision Neural-Network Quantum States' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.05174v1" },
      { label: "Zhang, Haegeman & He, 'Unraveling square and kagome lattice frustrated magnetism by scalable tensor networks' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.09881v1" },
      { label: "Jiang et al., 'Quantifying the phase diagram and Hamiltonian of S = 1/2 kagome antiferromagnets: bridging theory and experiment', npj Comput. Mater. 12, 91 (2026) — extended J2/DM Hamiltonians", url: "https://www.nature.com/articles/s41524-026-01959-5" },
    ],
  },

  { id: "B16", cat: "many-body", horizon: "sharp", status: "claimed-solved",
    statusNote: "The Balasubramanian–Davydova–Lin claim uses thermal syndrome encoding and a random embedding. Yuan later claims nearly optimal capacity, distance and log-lifetime in every fixed D>=3 at sufficiently low fixed temperature, also using thermal syndrome encoding; a ground-start lifetime lower bound is not established. Hayden's three-layer variant adds zero-temperature perturbative stability and reproves unperturbed thermal stability. Simultaneous positive-temperature perturbative stability is previewed in an unpublished companion, not established by Part I. Passive initialization and practical parameters remain open.",
    claim: r`Balasubramanian, Davydova and Lin ([arXiv:2605.10943v1](https://arxiv.org/abs/2605.10943v1), Theorems 1.1–1.2) claim a three-dimensional local stabilizer memory with lifetime exponential in a positive power of system size at fixed low temperature. The encoded logical state is tensored with a thermal syndrome state. The lifetime theorem uses the random embedding; efficient passive initialization, the full explicit-embedding lifetime proof and general perturbative stability are left open. Independent assessment is pending. Andrew C. Yuan (arXiv:2612.02133v1) additionally claims nearly optimal CSS memories in every fixed Euclidean dimension $D\ge3$, with thermal-syndrome initialization at sufficiently low fixed temperature.`,
    reviewedAt: "2026-12-03",
    claimStanding: [
      ["Claim", "Balasubramanian, Davydova and Lin claim a three-dimensional local stabilizer memory with lifetime exponential in a power of system size at fixed low temperature, for a thermal syndrome encoding and a random embedding (arXiv:2605.10943v1). Yuan subsequently claims near-optimal storage, distance and log-lifetime in every fixed D>=3, with decoder-defined thermal encoding at sufficiently low fixed temperature (arXiv:2612.02133v1)."],
      ["Publication", "Original claim: arXiv v1 of 11 May 2026. Yuan: arXiv v1 of 1 December 2026. Neither is peer reviewed."],
      ["Our reading", "Original claim: Theorem 1.1 and initialization discussion read for scope on 8 November 2026; its proof was not checked here. Yuan's complete manuscript and Appendices A–D were read collectively on 3 December; the stability, geometric and lifetime arguments were reconstructed without identifying a fatal gap, retaining their seed-code and noise-transfer theorem inputs."],
      ["Lean", "Not formalized. Hayden's Part I describes Lean certificates of standalone conclusions for its own variant; build not rerun here."],
      ["Independent assessment", "None found. Hayden reproves thermal self-correction for a three-layer variant (arXiv:2611.21749v1), and Yin, Li, Placke and Khemani's no-go is consistent with the construction (arXiv:2611.29689v1); neither checks the original proof."],
    ],
    title: "Self-correcting quantum memory in three dimensions",
    statement: r`Is there a family of geometrically local, bounded-strength Hamiltonians on finite-dimensional spins in $\mathbb R^3$ whose ground space encodes at least one qubit such that, under local thermal dynamics (e.g. Davies generators) at some fixed positive temperature with no active correction, the encoded qubit can be recovered after a time growing super-polynomially (ideally exponentially) in system size?`,
    definition: r`**A self-correcting quantum memory** stores quantum information passively, as a magnet stores a classical bit: under local thermal dynamics with no active correction, the encoded information survives for a time growing super-polynomially in system size. The 4D toric code is self-correcting; in 2D, no commuting stabilizer code is. Three dimensions remained open.

Standard review: Brown, Loss, Pachos, Self and Wootton, 'Quantum memories at finite temperature', Rev. Mod. Phys. 88 (2016), [arXiv:1411.6643](https://arxiv.org/abs/1411.6643).`,
    progress: r`- Haah's cubic code has no string logical operators ([arXiv:1101.1962](https://arxiv.org/abs/1101.1962)) and a logarithmic energy barrier (Bravyi–Haah, [arXiv:1105.4159](https://arxiv.org/abs/1105.4159)). Their memory-time theorem gives $T_{\rm mem}\ge L^{c\beta}$ for $L\lesssim e^{\beta/3}$ ([arXiv:1112.3252](https://arxiv.org/abs/1112.3252), published 2013); this lower bound does not establish asymptotic self-correction at fixed temperature.
- Layer codes show partial self-correction, with an exponential lifetime up to a temperature-dependent size cutoff (Williamson, October 2025, [arXiv:2510.09218](https://arxiv.org/abs/2510.09218)).
- Balasubramanian, Davydova and Lin (May 2026) build a 3D CSS stabilizer Hamiltonian by recursive transformations of a seed code and prove an exponential memory lifetime at low temperature with an explicit renormalization decoder ([arXiv:2605.10943](https://arxiv.org/abs/2605.10943v1)). Their theorem uses a thermal encoding, the logical state tensored with a Gibbs state of the syndromes. The authors present this as a resolution of 3D self-correction. Efficient passive initialization is untreated; the theorem covers their random embedding, while a full lifetime proof for the explicit embedding and stability under arbitrary local Hamiltonian perturbations remain open.
- Stengele, Caha, Capel and Warzel (30 September 2026) prove that Haah's cubic code thermalizes rapidly at every positive temperature, so it is not self-correcting ([arXiv:2609.39959](https://arxiv.org/abs/2609.39959v1)).
- Yin, Li, Placke and Khemani (22 November 2026, v1) prove that a local stabilizer Hamiltonian in finite dimension with no local redundancies, meaning no product of fewer than a polylogarithmic number of checks equals the identity, has a single-site heat-bath Glauber dynamics with a size-independent spectral gap at every positive temperature, hence mixing time $O(N)$ ([arXiv:2611.29689](https://arxiv.org/abs/2611.29689v1)). The proof goes through strong decay of correlations of the Gibbs state; the step from there to a gap is taken from a companion paper. If no small redundancies are induced in suitable regions, block heat-bath dynamics mixes in $O(\log N)$, which covers Haah's cubic code and its prime-qudit generalizations and three-dimensional layer codes. The authors conclude that a CSS self-correcting memory needs local redundancies in both its X and Z checks, at least a five-term chain complex, as in the Balasubramanian–Davydova–Lin construction.
- Hayden (16 November 2026), Part I, Theorem 7.5, modifies the welded hierarchy to three layers and claims both unperturbed low-temperature thermal self-correction and stability at zero temperature under weak superpolynomially decaying Hamiltonian perturbations ([arXiv:2611.21749v1](https://arxiv.org/abs/2611.21749v1)). The latter gives a uniform bulk gap, superpolynomially small ground-band splitting and superpolynomial closed-system memory for dressed logical observables. The thermal lifetime is a KMS-norm/autocorrelation bound for decoded observables near thermal equilibrium under bounded-rate Davies baths; it is not passive preparation from a product state. Appendix A describes author-reported Lean certificates of standalone existential conclusions, with specialized definitions and bounds, rather than a line-by-line formalization of the manuscript. The formalization was not rebuilt here.
- Andrew C. Yuan (1 December 2026, v1) claims near-optimal CSS memories in each fixed Euclidean dimension $D\ge3$, with $N=\Theta(L^D)$ qubits, $k=\widetilde\Theta(L^{D-2})$, $d=\widetilde\Theta(L^{D-1})$ and $\log T_{\rm mem}=\widetilde\Theta(L^{D-2})$ at a fixed sufficiently low temperature ([arXiv:2612.02133v1](https://arxiv.org/abs/2612.02133v1)). Iterated Cartesian layer constructions preserve decoder stability while amplifying distance and the rare-syndrome barrier. The lower lifetime theorem uses decoder-defined thermal encoding: the logical state is placed in a representative of a syndrome initially drawn from its Gibbs law. Appendix C bounds the lifetime from above for both this encoding and ground-space initialization; it does not supply a ground-start lower bound. The complete paper and Appendices A–D were read collectively and their main deductions checked without finding a fatal gap. The seed-code and earlier noise-transfer results remain explicit mathematical inputs, and neither an efficient thermal encoder nor general perturbative stability is proved ([review](https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-03-literature-update.md)).`,
    residual: r`Independent assessment remains pending. Part I treats the axes $V=0,T>0$ and $V\ne0,T=0$ separately. Its preview of a companion does not supply a published full-text proof of simultaneous positive-temperature perturbative stability. Efficient passive preparation, non-Markovian robustness, a lifetime theorem for the original economical deterministic embedding, positive active-qubit density and practical constants remain open. The stated construction has astronomical scale factor and extremely small critical temperature; these are existence results. Ground-space initialization is not imposed here as the definition of self-correction.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Near-optimal CSS storage, distance and log-lifetime in each fixed D>=3, at sufficiently low fixed temperature, for decoder-defined thermal syndrome encoding. The ground-start lower bound, efficient thermal initialization and general perturbative stability are not established.", url: "https://arxiv.org/abs/2612.02133v1", date: "2026-12-01", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Hayden's three-layer welded hierarchy: Theorem 7.5 reproves unperturbed thermal self-correction and adds zero-temperature stability under weak superpolynomially decaying perturbations, a uniform bulk gap, small ground-band splitting and dressed unitary memory. The positive-temperature perturbed interior is only previewed in a companion. Lean scope is described in Appendix A; no build was rerun here.", url: "https://arxiv.org/abs/2611.21749v1", date: "2026-11-16", version: "v1" },
      { kind: "preprint", role: "claimed-solution", summary: "Claimed 3D self-correcting stabilizer memory with exponential lifetime at low temperature under a thermal syndrome encoding and random embedding; passive initialization, explicit-embedding lifetime and general perturbative stability remain untreated.", url: "https://arxiv.org/abs/2605.10943v1", date: "2026-05-11", version: "v1" },
      { kind: "preprint", role: "progress", summary: "No-go: finite-dimensional stabilizer Hamiltonians without local redundancies have O(N) Glauber mixing at every positive temperature, and O(log N) block mixing for Haah's code, its generalizations and 3D layer codes; a CSS self-correcting memory needs local redundancies in both X and Z checks. Consistent with the claimed construction.", url: "https://arxiv.org/abs/2611.29689v1", date: "2026-11-22", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Haah's cubic code thermalizes rapidly at every positive temperature, ruling it out as a self-correcting memory.", url: "https://arxiv.org/abs/2609.39959v1", date: "2026-09-30", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Partial self-correction in layer codes: exponential lifetime up to a temperature-dependent size cutoff.", url: "https://arxiv.org/abs/2510.09218v1", date: "2025-10-10", version: "v1" },
    ],
    provenance: [
      { summary: "Hayden states that Gemini 4 Argon performed most detailed mathematical reasoning and proof construction, with Argon and Carbon assisting manuscript drafting. The direction, formulation and overall strategy were set by the author. Appendix A describes standalone Lean challenge certificates and their trust boundary; this is the author's account, not a local verification of the build.", url: "https://arxiv.org/abs/2611.21749v1", version: "v1" },
      { summary: "Balasubramanian, Davydova and Lin thank ChatGPT 5.5 for help improving the clarity of the manuscript.", url: "https://arxiv.org/abs/2605.10943v1", version: "v1" },
      { summary: "Stengele, Caha, Capel and Warzel acknowledge the use of LLMs for a proof of Lemma 4.1, for testing and refining proof ideas, for proofreading and for generating TikZ figures.", url: "https://arxiv.org/abs/2609.39959v1", version: "v1" },
      { summary: "Yin, Li, Placke and Khemani state that they conceived the project and formulated its key ideas and hypotheses, that ChatGPT assisted in developing the proofs and writing the manuscript, and that they take full responsibility for its correctness.", url: "https://arxiv.org/abs/2611.29689v1", version: "v1" },
    ],
    relations: [{ id: "B8", type: "related" }, { id: "A18", type: "related" }],
    refs: [
      { label: "Andrew C. Yuan, 'Almost optimal self-correcting quantum memories in D ≥ 3 dimensions' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.02133v1" },
      { label: "Brown, Loss, Pachos, Self & Wootton, 'Quantum memories at finite temperature', Rev. Mod. Phys. 88 (2016)", url: "https://arxiv.org/abs/1411.6643" },
      { label: "Haah, 'Local stabilizer codes in three dimensions without string logical operators', PRA 83 (2011)", url: "https://arxiv.org/abs/1101.1962" },
      { label: "Bravyi & Haah, 'On the energy landscape of 3D spin Hamiltonians with topological order', PRL 107, 150504 (2011)", url: "https://arxiv.org/abs/1105.4159" },
      { label: "Bravyi & Haah, 'Analytic and numerical demonstration of quantum self-correction in the 3D Cubic Code' (arXiv 2011; PRL 111, 200501 (2013))", url: "https://arxiv.org/abs/1112.3252" },
      { label: "Williamson, 'Partial Self-Correction in Layer Codes' (2025 preprint)", url: "https://arxiv.org/abs/2510.09218" },
      { label: "Balasubramanian, Davydova & Lin, 'A passive self-correcting quantum memory in three dimensions' (2026 preprint, v1)", url: "https://arxiv.org/abs/2605.10943v1" },
      { label: "Patrick Hayden, 'Robust Passive Quantum Memory in Three Dimensions, Part I: Thermal and Zero-Temperature Perturbative Stability' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.21749v1" },
      { label: "Stengele, Caha, Capel & Warzel, 'Haah's 3D cubic code thermalizes rapidly' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.39959v1" },
      { label: "Yin, Li, Placke & Khemani, 'Local redundancies are necessary for long-lived memories in finite spatial dimensions' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.29689v1" },
    ] },

  { id: "B17", cat: "many-body", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-11-08",
    claimStanding: [
      ["Claim", "Chadha, Wang, Nosov, Scheer and Khalaf claim a complete computer-assisted proof of Néel order at the isotropic point and at a discrete set of anisotropies (arXiv:2611.03241v1)."],
      ["Publication", "arXiv v1 of 2 November 2026, no later version; not peer reviewed."],
      ["Our reading", "Abstract, introduction and order-parameter definition matched against the question on 8 November 2026; the proof was not checked here."],
      ["Computation", "The exact rational certificates were not rerun here."],
      ["Lean", "Not formalized."],
      ["Independent assessment", "None found."],
    ],
    title: "Néel order in the 2D spin-1/2 Heisenberg antiferromagnet",
    statement: r`For the spin-$1/2$ nearest-neighbour Heisenberg antiferromagnet on $\mathbb Z^2$, prove Néel long-range order: on growing even square tori $\Lambda$, the ground-state expectation $\langle M_x^2\rangle_\Lambda/|\Lambda|^2$ has a strictly positive thermodynamic lower limit, where $M_x=\sum_{j\in\Lambda}(-1)^{j_1+j_2}S_j^x$.`,
    definition: r`**Néel order** in the spin-$1/2$ nearest-neighbour Heisenberg antiferromagnet on $\mathbb Z^2$ is detected by a nonzero thermodynamic limit of the squared staggered magnetization per squared volume. The finite-volume symmetric ground state can have zero mean staggered magnetization despite this long-range order; spontaneously magnetized states are an infinite-volume description. This model is a parent model of the cuprates; its long-range order has overwhelming numerical support but resisted proof.

As recorded in [Lieb's 1999 problem list](https://web.math.princeton.edu/~aizenman/OpenProblems_MathPhys/9901.HeisenbergFerr.html), Dyson, Lieb and Simon (1978) proved long-range order at positive temperature for the quantum antiferromagnet with large spin, using reflection positivity and infrared bounds.`,
    progress: r`- Neves and Perez proved ground-state Néel order in two dimensions for spin $S\ge1$ (Phys. Lett. A 114, 331–333 (1986)). Kennedy, Lieb and Shastry ([doi:10.1007/BF01023854](https://doi.org/10.1007/BF01023854)) proved it for spin $1/2$ on the cubic lattice, including weakly coupled layers with interlayer ratio $0.16\le r\le1$. For the two-dimensional spin-$1/2$ model they gave short-distance correlator inequalities, each sufficient for order but not then verified. This attribution is also explicit in [Lieb's 1999 problem list](https://web.math.princeton.edu/~aizenman/OpenProblems_MathPhys/9901.HeisenbergFerr.html), where Problem B asks for the two-dimensional spin-$1/2$ ground-state result.`,
    claim: r`**Chadha, Wang, Nosov, Scheer and Khalaf, [“Establishing Néel order in the square-lattice antiferromagnetic Heisenberg model: a bootstrap proof”](https://arxiv.org/abs/2611.03241v1)** (arXiv:2611.03241, v1, 2 November 2026).

What it claims:
- A bootstrap (semidefinite) method that generalizes the Kennedy–Lieb–Shastry inequalities gives a strictly positive lower bound on the Néel order parameter in the thermodynamic limit for a discrete set of anisotropies in $[0,2]$, including the isotropic point.
- The numerical bounds are converted into exact rational certificates, which the authors present as a complete computer-assisted proof.

Caveats:
- Not peer reviewed; the certificates were not rerun here, and independent assessment is pending.
- The authors report using Claude Opus 5.5, Fable 5.1 and ChatGPT 6.1 for literature search, and Claude Opus 5.5 and Fable 5.1 for coding assistance and algorithmic improvements, particularly the certification procedure.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed computer-assisted proof of Néel order in the 2D spin-1/2 XXZ model, including the Heisenberg point, via bootstrap bounds with exact rational certificates; pending assessment.", url: "https://arxiv.org/abs/2611.03241v1", date: "2026-11-02", version: "v1" },
    ],
    provenance: [
      { summary: "Chadha et al. report using Claude Opus 5.5, Fable 5.1 and ChatGPT 6.1 for literature search, and Claude Opus 5.5 and Fable 5.1 for coding assistance and algorithmic improvements, particularly the certification procedure.", url: "https://arxiv.org/abs/2611.03241v1", version: "v1" },
    ],
    relations: [{ id: "B10", type: "related" }, { id: "B18", type: "related" }],
    refs: [
      { label: "Lieb, 'Long Range Order for the Quantum Heisenberg Model', open problem in Aizenman's list of open problems in mathematical physics (27 January 1999)", url: "https://web.math.princeton.edu/~aizenman/OpenProblems_MathPhys/9901.HeisenbergFerr.html" },
      { label: "Chadha, Wang, Nosov, Scheer & Khalaf, 'Establishing Néel order in the square-lattice antiferromagnetic Heisenberg model: a bootstrap proof' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.03241v1" },
    ] },

  { id: "B18", cat: "many-body", horizon: "sharp", status: "claimed-solved",
    lean: { url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/lean/docs/271.md", note: "Author-reported formalization of a spontaneously magnetized infinite-volume KMS state for every d ≥ 3 and positive spin. The Lean build was not rerun here." },
    statusNote: "The pending claim concerns spontaneous magnetization in a KMS state. Equivalence to the volume-averaged finite-volume correlation formulation of long-range order is a separate scope question and is not asserted here.",
    reviewedAt: "2026-11-08",
    claimStanding: [
      ["Claim", "Full solution: for every $d\\ge3$ and every spin, a translation-invariant KMS state with magnetization at least $S/4$ at every sufficiently low positive temperature (OpenAI Math Release manuscript, dated 24 September 2026)."],
      ["Publication", "GitHub release, not on arXiv; not peer reviewed."],
      ["Our reading", "Theorem 1.1 matched against the question on 8 November 2026; the proof was not checked here."],
      ["Lean", "Main KMS magnetization theorem formalized, according to OpenAI; build not rerun here."],
      ["Independent assessment", "None found."],
    ],
    title: "Spontaneous magnetization of the 3D quantum Heisenberg ferromagnet",
    statement: r`For the nearest-neighbour isotropic quantum Heisenberg ferromagnet on $\mathbb Z^3$ (spin $S=1/2$ in particular), prove that at sufficiently low positive temperature there is a translation-invariant equilibrium (KMS) state with nonzero spontaneous magnetization.`,
    definition: r`**Spontaneous magnetization** of the quantum Heisenberg ferromagnet means a translation-invariant equilibrium (KMS) state with nonzero magnetization at low positive temperature. Lieb posed the long-range-order problem for $D>2$ and $T>0$ as Problem A of [Open Problems in Mathematical Physics (1999)](https://web.math.princeton.edu/~aizenman/OpenProblems_MathPhys/9901.HeisenbergFerr.html). This entry uses the spontaneously magnetized KMS-state formulation; a symmetric finite-volume two-point criterion requires its own connection to that formulation.

As Lieb's problem statement recalls, reflection positivity, which proves order for the classical Heisenberg model (Fröhlich, Simon and Spencer, 1976) and the quantum antiferromagnet (Dyson, Lieb and Simon, 1978), fails for the quantum ferromagnet.`,
    progress: r`- In three dimensions, for every spin $S\ge1/2$, the leading low-temperature free-energy correction agrees with spin-wave theory (Correggi, Giuliani and Seiringer, [arXiv:1312.7873](https://arxiv.org/abs/1312.7873)). This controls free energy rather than spontaneous magnetization.
- Random-loop representations give further partial results (Tóth; Ueltschi, [arXiv:1301.0811](https://arxiv.org/abs/1301.0811)).`,
    claim: r`**OpenAI, [“Spontaneous magnetization in the quantum Heisenberg ferromagnet”](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Spontaneous-magnetization-in-the-quantum-Heisenberg-ferromagnet-September-24-2026/paper.pdf)** (OpenAI Math Release on GitHub, not on arXiv; dated 24 September 2026, public 6 October 2026).

What it claims:
- For every $d\ge3$ and every spin $S$, the nearest-neighbour isotropic ferromagnet has a translation-invariant, spontaneously magnetized KMS state at every sufficiently low positive temperature, with magnetization at least $S/4$.
- Companion manuscripts in the same release claim Bloch's law and its first lattice correction. The main manuscript expressly separates its KMS-state theorem from the finite-volume correlation criterion. A companion, The spherical magnetization law (5 October 2026), addresses symmetric finite-volume magnetization on periodic three-dimensional cubes.

Caveats:
- It is a GitHub release, not peer reviewed; independent assessment is pending.
- OpenAI states that an unreleased internal model produced the manuscript collection and reports the main KMS magnetization theorem formalized in Lean; the build was not rerun here.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", lean: true, summary: "Claimed spontaneous magnetization (at least S/4) in a translation-invariant KMS state at low temperature for d>=3 and every spin; OpenAI GitHub manuscript, pending assessment.", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Spontaneous-magnetization-in-the-quantum-Heisenberg-ferromagnet-September-24-2026/paper.pdf", date: "2026-10-06", version: "v1" },
    ],
    provenance: [
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. It reports the main KMS magnetization theorem formalized in Lean; the build was not rerun here.", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Spontaneous-magnetization-in-the-quantum-Heisenberg-ferromagnet-September-24-2026/README.md" },
    ],
    relations: [{ id: "B17", type: "related" }],
    refs: [
      { label: "Correggi, Giuliani & Seiringer, 'Validity of the spin-wave approximation for the free energy of the Heisenberg ferromagnet', Comm. Math. Phys. 339 (2015)", url: "https://arxiv.org/abs/1312.7873" },
      { label: "Ueltschi, 'Random loop representations for quantum spin systems', J. Math. Phys. 54 (2013)", url: "https://arxiv.org/abs/1301.0811" },
      { label: "OpenAI, 'Spontaneous magnetization in the quantum Heisenberg ferromagnet' (OpenAI Math Release manuscript, dated 24 September 2026)", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Spontaneous-magnetization-in-the-quantum-Heisenberg-ferromagnet-September-24-2026/paper.pdf" },
    ] },

  { id: "B19", cat: "many-body", horizon: "sharp",
    reviewedAt: "2026-12-14",
    title: "Wigner crystallization of three-dimensional jellium",
    statement: r`Consider three-dimensional jellium at zero temperature: spin-1/2 fermions with kinetic energy $-\tfrac12\Delta$ and Coulomb repulsion in a uniform neutralizing background of density $\rho$. Take the thermodynamic limit at fixed density, starting for example from periodic cubes with $N/L^3\to\rho$ and the periodic (Ewald) Coulomb interaction.
(i) Prove spontaneous breaking of continuous translation symmetry at sufficiently low density, with a precise definition of the infinite-volume ground states and symmetry breaking.
(ii) Establish Wigner crystallization: the symmetry-broken ground-state phases have BCC periodic order, up to translations and rotations. This is the zero-temperature version of Lewin's Open Problems 4 and 5. A density-density Bragg pattern alone is not a definition of periodicity of all state correlations, and periodic order does not require the entire diffraction measure to be purely discrete.`,
    definition: r`**Jellium**, or the homogeneous electron gas, replaces the nuclei of a solid by a uniform positive background. At low density the Coulomb energy $\sim1/a$ of electrons spaced by $a$ dominates their kinetic energy $\sim1/a^2$, so they are expected to freeze into a lattice, as Wigner predicted in 1934; Lewin recalls this heuristic in Open Problem 5 (cited below). The BCC lattice has the lowest Coulomb lattice energy among the candidates, hence the expected structure. The thermodynamic limit of the energy exists, a 1975 result of Lieb and Narnhofer recalled by Lewin, Lieb and Seiringer ([arXiv:1905.09138](https://arxiv.org/abs/1905.09138)). Standard reference: Blanc and Lewin, “The crystallization conjecture: a review”, EMS Surv. Math. Sci. 2, 255–306 (2015), [arXiv:1504.01153](https://arxiv.org/abs/1504.01153).

The two stages are Open Problems 4 and 5 in Lewin, C. R. Physique 26, 369–380 (2025), [doi:10.5802/crphys.249](https://doi.org/10.5802/crphys.249). He calls the breaking of translations one of the most important open problems in mathematical physics, with no strategy of proof known. An infinite-volume ground state that is not translation invariant would establish symmetry breaking; defining such states is itself delicate because the Coulomb mean field diverges without screening. This is not a claim that every sequence of finite-volume ground states must select one broken-symmetry phase. Lewin also poses the variant with optimized classical point nuclei in place of the background. His Open Problem 6, tools for the whole phase diagram, is the surrounding programme rather than a separate target.`,
    progress: r`- One dimension is settled. Kunz proved crystallization for the classical one-dimensional jellium (1974) and Brascamp and Lieb proved quantum symmetry breaking at low density (1975), as recalled by Jansen and Jung, who proved it at all densities and temperatures, Comm. Math. Phys. 331, 1133–1154 (2014), [arXiv:1306.6906](https://arxiv.org/abs/1306.6906). Their proof relies on the special one-dimensional interaction $-|x-y|$, and outside one dimension nothing is known in the quantum case (Lewin 2025).
- Classical zero-temperature analogues are known in dimensions 8 and 24: universal optimality of $E_8$ and the Leech lattice (Cohn, Kumar, Miller, Radchenko and Viazovska, Ann. of Math. 196, 983–1082 (2022), [arXiv:1902.05438](https://arxiv.org/abs/1902.05438)) implies that they minimize the jellium and renormalized Coulomb energies there (Petrache and Serfaty, [arXiv:1908.09714](https://arxiv.org/abs/1908.09714)).
- In two dimensions, OpenAI's Math Release (public 6 October 2026, not on arXiv) claims universal optimality of the triangular lattice in the plane ([manuscript](${OAI}preprints/Universal-optimality-of-the-triangular-lattice-September-23-2026/paper.pdf)). A companion manuscript claims the Sandier–Serfaty conjecture that the triangular lattice minimizes the planar Coulomb renormalized energy ([manuscript](${OAI}preprints/Triangular-minimality-for-planar-Coulomb-renormalized-energy-September-23-2026/paper.pdf)). These are classical, two-dimensional and pending assessment.
- In three dimensions only lattice comparisons exist. On 22 October 2026 (v1), Muratov and Novaga gave a computer-assisted proof that BCC uniquely minimizes the renormalized Coulomb energy among Bravais lattices of fixed covolume ([arXiv:2610.29732](https://arxiv.org/abs/2610.29732v1)). This identifies the best lattice. It does not compare with non-lattice configurations and does not involve quantum states.
- Beyond lattices, a computer-assisted preprint by Chase Crawford (GitHub, dated 24 November 2026, [commit bb29dc9](https://github.com/ChaseCrawff/bcc-sharp/blob/bb29dc969700a8c2735aae22386a2dfa2f569429/paper/bcc-two-point-coulomb.pdf); submitted in [issue #127](https://github.com/jpbruneton/open_quantum_problems/issues/127); not peer reviewed) claims that BCC uniquely minimizes the classical jellium energy among all periodic configurations with at most two points per period cell, that is, lattices and unions of two translates of a lattice, including the hexagonal close-packed and diamond structures. It also claims the sharp stability inequality $e(X)-e_{\mathrm{BCC}}\ge(e_{\mathrm{FCC}}-e_{\mathrm{BCC}})\,D(X)$, where $D\in[0,1]$ is an explicit defect measuring the distance of the fourteen nearest neighbours from a rotated BCC star, with equality only for BCC and FCC. This is the two-point-basis comparison that Muratov and Novaga single out in their Section 7. The eight-parameter cover, about seventeen million boxes, is checked by a ball-arithmetic verifier; the lattice case, which reproves the Muratov–Novaga theorem with FCC as the only other equality case, is also proved in Lean, while the two-site cover is not formalized. For this catalogue the paper was read, the BCC, FCC, HCP and diamond energies were reproduced by an independent Ewald summation, the exact-rational coverage pass over all certificate files and the inequality checks of the last stage were replayed, and the Lean sources were inspected without rebuilding them. Pending independent assessment.
- Energies, not states: the different definitions of the jellium energy coincide classically (Lewin, Lieb and Seiringer, PRB 100, 035127 (2019), [arXiv:1905.09138](https://arxiv.org/abs/1905.09138); Cotar and Petrache, [arXiv:1707.07664](https://arxiv.org/abs/1707.07664)). On 14 October 2026 (v1), Csirik proved the quantum equality of the jellium and uniform-electron-gas energies ([arXiv:2610.20910](https://arxiv.org/abs/2610.20910v1)). None of these says anything about the structure of ground states.
- In Hartree–Fock theory the translation-invariant state is never a minimizer, at any density (Overhauser instability; Gontier, Hainzl and Lewin give an explicit lower bound on the energy gain at high density, PRA 99, 052501 (2019), [arXiv:1811.12461](https://arxiv.org/abs/1811.12461)). This is a mean-field effect: the many-body gas is expected to be a fluid at high density.
- Quantum Monte Carlo puts the transition from a paramagnetic fluid to a BCC crystal at $r_s=86.6(7)$, with no stable ferromagnetic fluid (Azadi and Drummond, PRB 105, 245135 (2022), [arXiv:2201.08743](https://arxiv.org/abs/2201.08743)). This is numerical evidence, not a proof.`,
    residual: r`Both stages are open for the quantum three-dimensional model; stage (i) alone would be a major advance. Stage (ii) is open even classically. Intermediate targets:
- classical jellium at zero temperature (point charges, no kinetic energy): prove that minimizers of the renormalized Coulomb energy are periodic, then BCC. Given the lattice-restricted comparison of Muratov and Novaga, and the claimed comparison with two-point-basis configurations (Crawford, issue #127), the missing steps are configurations with three or more points per cell and non-periodic configurations;
- conditional on the classical result, show that low-density quantum ground states are close to the classical crystal at scale $\rho^{-1/3}$, with controlled zero-point fluctuations;
- positive temperature: symmetry breaking for $0<T<T_c(\rho)$. This first requires infinite-volume equilibrium states, which for three-dimensional Coulomb systems have been constructed only for classical charges at zero temperature and at high temperature.

Spin order inside the crystal (ferromagnetic or antiferromagnetic) is outside the statement.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Computer-assisted proof that BCC uniquely minimizes the renormalized 3D Coulomb lattice energy among Bravais lattices of fixed covolume; no comparison with non-lattice configurations.", url: "https://arxiv.org/abs/2610.29732v1", date: "2026-10-22", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Claimed computer-assisted proof that BCC uniquely minimizes the classical 3D jellium energy among periodic configurations with at most two points per cell (including HCP and diamond), with a sharp stability inequality in an explicit defect; lattice case Lean-checked, two-site cover verified in ball arithmetic only. GitHub preprint, pending assessment.", url: "https://github.com/ChaseCrawff/bcc-sharp/blob/bb29dc969700a8c2735aae22386a2dfa2f569429/paper/bcc-two-point-coulomb.pdf", date: "2026-11-24" },
      { kind: "preprint", role: "progress", summary: "Claimed universal optimality of the triangular lattice in the plane, with planar Riesz and logarithmic jellium minima; classical, two-dimensional. OpenAI GitHub manuscript, pending assessment.", url: `${OAI}preprints/Universal-optimality-of-the-triangular-lattice-September-23-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Claimed Sandier–Serfaty conjecture: the triangular lattice minimizes the planar Coulomb renormalized energy; computer-assisted, classical, two-dimensional. OpenAI GitHub manuscript, pending assessment.", url: `${OAI}preprints/Triangular-minimality-for-planar-Coulomb-renormalized-energy-September-23-2026/paper.pdf`, date: "2026-10-06", version: "v1" },
      { kind: "published", role: "progress", summary: "Translation-symmetry breaking for the quantum one-dimensional jellium at all densities.", url: "https://arxiv.org/abs/1306.6906", date: "2014-04-08" },
      { kind: "numerical", role: "progress", summary: "Diffusion Monte Carlo: paramagnetic fluid to BCC crystal at r_s = 86.6(7), extrapolated to the thermodynamic limit.", url: "https://arxiv.org/abs/2201.08743" },
    ],
    provenance: [
      { summary: "Muratov and Novaga state that the code of the computer-assisted proof was built and executed using Claude Opus 5 and cross-validated by ChatGPT-6 Astra, and that they manually verified all arguments and code and redid the verifying runs.", url: "https://arxiv.org/html/2610.29732v1", version: "v1" },
      { summary: "Crawford states that the arguments, programs, certificates, formalization and text were produced with extensive use of Anthropic models (Claude, including Opus 5.5 and Fable 5.2) and OpenAI models (through Codex, recorded as Astra and Sol 6.1–6.2) under his direction, that the checks were made by separate instances of these systems, and that the catalogue submission was prepared with OpenAI assistance.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/127" },
      { summary: "Csirik states substantial use of ChatGPT and Claude, including in developing the proofs, writing and figures, and that he checked all proofs by hand. A Lean formalization produced with the same tools checks parts of the argument relative to stated hypotheses; cited results such as the Lieb–Narnhofer limit remain inputs.", url: "https://arxiv.org/html/2610.20910v1", version: "v1" },
      { summary: "OpenAI lists itself as author and states that an unreleased internal model produced the manuscript collection. Its Lean formalization is attached to the companion An atomic certificate for triangular-lattice universal optimality (26 September 2026), covering triangular-lattice universal energy minimality and Gaussian minorants, not the planar Coulomb renormalized-energy manuscript. This is OpenAI's account; the formalization was not rebuilt here.", url: `${OAI}lean/docs/090.md` },
    ],
    relations: [{ id: "B18", type: "related" }],
    refs: [
      { label: "Lewin, 'Some open mathematical problems concerning charged quantum particles', C. R. Physique 26, 369–380 (2025), Open Problems 4–6", url: "https://doi.org/10.5802/crphys.249" },
      { label: "Blanc & Lewin, 'The crystallization conjecture: a review', EMS Surv. Math. Sci. 2, 255–306 (2015)", url: "https://arxiv.org/abs/1504.01153" },
      { label: "Lewin, 'Coulomb and Riesz gases: The known and the unknown', J. Math. Phys. 63, 061101 (2022)", url: "https://arxiv.org/abs/2202.09240" },
      { label: "Jansen & Jung, 'Wigner crystallization in the quantum 1D jellium at all densities', Comm. Math. Phys. 331, 1133–1154 (2014)", url: "https://arxiv.org/abs/1306.6906" },
      { label: "Cohn, Kumar, Miller, Radchenko & Viazovska, 'Universal optimality of the E8 and Leech lattices and interpolation formulas', Ann. of Math. 196, 983–1082 (2022)", url: "https://arxiv.org/abs/1902.05438" },
      { label: "Petrache & Serfaty, 'Crystallization for Coulomb and Riesz interactions as a consequence of the Cohn-Kumar conjecture', Proc. Amer. Math. Soc. 148 (2020)", url: "https://arxiv.org/abs/1908.09714" },
      { label: "Muratov & Novaga, 'BCC optimality for the three-dimensional Coulomb lattice energy' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.29732v1" },
      { label: "Crawford, 'Optimality and sharp stability of the body-centred cubic lattice for the Coulomb energy among periodic configurations with two points per cell' (GitHub preprint, 24 November 2026, commit bb29dc9; not peer reviewed)", url: "https://github.com/ChaseCrawff/bcc-sharp/blob/bb29dc969700a8c2735aae22386a2dfa2f569429/paper/bcc-two-point-coulomb.pdf" },
      { label: "Csirik, 'Equality of the Jellium and the Uniform Electron Gas Energies' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.20910v1" },
      { label: "Lewin, Lieb & Seiringer, 'Floating Wigner crystal with no boundary charge fluctuations', PRB 100, 035127 (2019)", url: "https://arxiv.org/abs/1905.09138" },
      { label: "Cotar & Petrache, 'Equality of the Jellium and Uniform Electron Gas next-order asymptotic terms for Coulomb and Riesz potentials' (preprint, 2017)", url: "https://arxiv.org/abs/1707.07664" },
      { label: "Gontier, Hainzl & Lewin, 'Lower bound on the Hartree-Fock energy of the electron gas', PRA 99, 052501 (2019)", url: "https://arxiv.org/abs/1811.12461" },
      { label: "Azadi & Drummond, 'Low-density phase diagram of the three-dimensional electron gas', PRB 105, 245135 (2022)", url: "https://arxiv.org/abs/2201.08743" },
      { label: "OpenAI, 'Universal optimality of the triangular lattice' (OpenAI Math Release manuscript, dated 23 September 2026; public 6 October 2026)", url: `${OAI}preprints/Universal-optimality-of-the-triangular-lattice-September-23-2026/paper.pdf` },
      { label: "OpenAI, 'Triangular minimality for planar Coulomb renormalized energy' (OpenAI Math Release manuscript, dated 23 September 2026; public 6 October 2026)", url: `${OAI}preprints/Triangular-minimality-for-planar-Coulomb-renormalized-energy-September-23-2026/paper.pdf` },
    ] },

  // 16 November 2026: questions from the carte v2 map of the quant-ph corpus.
  { id: "B20",
    cat: "many-body",
    horizon: "sharp",
    reviewedAt: "2026-11-16",
    title: "Rigorous stability of the volume-law phase in monitored random circuits",
    statement: r`(Fisher, Khemani, Nahum and Vijay 2022, Outlook.) Take a chain of $L$ qudits of local dimension $d$, initialised in a product state. Each time step applies a brickwork layer of independent Haar-random two-qudit gates; then each qudit is measured in the computational basis independently with probability $p$, with Born-rule outcomes. Let $\overline{S}(t)$ be the half-chain von Neumann entropy averaged over gates, measurement locations and outcomes. Prove that for some finite $d$ (ideally $d=2$) there are $p_0(d)>0$ and $c>0$ with $\overline{S}(t)\ge cL$ for all $p<p_0$ and $t\ge L$. Equivalently, in the purification picture, show that an initially maximally mixed chain keeps entropy $\Omega(L)$ up to times $e^{\Omega(L)}$.`,
    definition: r`**Measurement-induced phase transition.** In hybrid circuits of random unitaries and local measurements, the late-time entanglement of typical trajectories is believed to obey a volume law for small $p$ and an area law for large $p$, with a transition at $p_c$ (about $0.17$ for qubit Haar circuits in numerics). This was found by Skinner, Ruhman and Nahum, PRX 9, 031009 (2019), [arXiv:1808.05953](https://arxiv.org/abs/1808.05953); Li, Chen and Fisher, PRB 98, 205136 (2018), [arXiv:1808.06134](https://arxiv.org/abs/1808.06134); and Chan, Nandkishore, Pretko and Smith, PRB 99, 224307 (2019), [arXiv:1808.05949](https://arxiv.org/abs/1808.05949).

The area-law side is rigorous at large $p$: the zeroth Rényi (Hartley) entropy $S_0$ equals a minimal cut in the circuit with measured bonds removed, a percolation problem, and $S_{\rm vN}\le S_0$. The open part is a lower bound on $S_{\rm vN}$ at finite $d$.

The question is posed in the Outlook of Fisher, Khemani, Nahum and Vijay, “Random Quantum Circuits”, Annu. Rev. Condens. Matter Phys. 14, 335 (2023), [arXiv:2207.14280](https://arxiv.org/abs/2207.14280): “it would also be interesting to have mathematically rigorous results for the phase diagram of the measurement problem, for example a rigorous proof of the stability of the volume-law phase.” Fava, Piroli, Bernard and Nahum repeat in 2024 that “there is a lack of mathematically rigorous results for the phase structure of monitored many-body systems” ([arXiv:2407.08045](https://arxiv.org/abs/2407.08045), Sec. VIII).`,
    progress: r`- Skinner, Ruhman and Nahum (2019) map $S_0$ to a minimal cut in a percolation problem. This gives a rigorous area law for $S_{\rm vN}$ above the percolation threshold, but no volume-law lower bound for $S_{\rm vN}$ ([arXiv:1808.05953](https://arxiv.org/abs/1808.05953)).
- Bao, Choi and Altman and Jian, You, Vasseur and Ludwig (2019–2020) obtain an exact statistical-mechanics mapping for $d\to\infty$. At finite $d$ the analysis uses the replica limit and is not rigorous ([arXiv:1908.04305](https://arxiv.org/abs/1908.04305), [arXiv:1908.08051](https://arxiv.org/abs/1908.08051)). Numerics place $p_c\approx0.17$ for qubit Haar circuits (Zabalo et al., [arXiv:1911.00008](https://arxiv.org/abs/1911.00008)).
- Choi, Bao, Qi and Altman (2020) and Gullans and Huse (2020) interpret the volume-law phase as a dynamically generated error-correcting code ([arXiv:1903.05124](https://arxiv.org/abs/1903.05124), [arXiv:1905.05195](https://arxiv.org/abs/1905.05195)).
- Rigorous results exist for other quantities. Suzuki, Haferkamp, Eisert and Faist prove a transition in exact state complexity for monitored random circuits by percolation arguments (Quantum 9, 1627 (2025), [arXiv:2305.15475](https://arxiv.org/abs/2305.15475)). McGinley, Ho and Malz prove a lower bound on measurement-induced entanglement in shallow 2D random circuits of large local dimension after a single round of measurements (PRX 15, 021059 (2025), [arXiv:2410.23248](https://arxiv.org/abs/2410.23248)). Neither addresses the repeated-measurement steady state of the statement.`,
    residual: r`No proof of $\overline{S}\ge cL$ is known for any finite-$d$ monitored Haar or Clifford circuit. Sub-targets: (i) monitored random Clifford circuits, where $S_{\rm vN}$ is an $\mathbb F_2$ rank; (ii) Haar qudits with $d\ge d_0$ finite and $p\le p_0(d)$; (iii) a linear lower bound on the Rényi-2 entropy, which suffices since $S_2\le S_{\rm vN}$; (iv) any rigorous bound $p_c^{\rm vN}\ge p_\ast>0$.`,
    evidence: [
      { kind: "published",
        role: "progress",
        summary: "The Hartley entropy S₀ of monitored random circuits equals a minimal cut with measured bonds removed, mapping its transition to percolation; this bounds S_vN from above only (PRX 9, 031009).",
        url: "https://arxiv.org/abs/1808.05953v4",
        date: "2019-07-26",
        version: "v4" },
      { kind: "published",
        role: "progress",
        summary: "Rigorous transition in exact state complexity of monitored random circuits: linear growth below a critical measurement rate, polynomial above it (Quantum 9, 1627). Not an entanglement-entropy statement.",
        url: "https://arxiv.org/abs/2305.15475v6",
        date: "2025-06-19",
        version: "v6" },
      { kind: "published",
        role: "progress",
        summary: "Rigorous lower bound on average measurement-induced von Neumann entanglement in shallow 2D random circuits of large local dimension (e.g. four-layer Haar brickwork with q ≥ 134), after one measurement round (PRX 15, 021059). Deeper circuits and qubits are treated only heuristically or numerically.",
        url: "https://arxiv.org/abs/2410.23248v2",
        date: "2025-05-19",
        version: "v2" },
    ],
    provenance: [],
    relations: [
      { id: "B21", type: "related" },
      { id: "A43", type: "related" },
    ],
    refs: [
      { label: "Fisher, Khemani, Nahum & Vijay, 'Random Quantum Circuits', Annu. Rev. Condens. Matter Phys. 14, 335 (2023), Outlook", url: "https://arxiv.org/abs/2207.14280" },
      { label: "Skinner, Ruhman & Nahum, 'Measurement-Induced Phase Transitions in the Dynamics of Entanglement', PRX 9, 031009 (2019)", url: "https://arxiv.org/abs/1808.05953" },
      { label: "Li, Chen & Fisher, 'Quantum Zeno Effect and the Many-body Entanglement Transition', PRB 98, 205136 (2018)", url: "https://arxiv.org/abs/1808.06134" },
      { label: "Gullans & Huse, 'Dynamical purification phase transitions induced by quantum measurements', PRX 10, 041020 (2020)", url: "https://arxiv.org/abs/1905.05195" },
      { label: "Bao, Choi & Altman, 'Theory of the phase transition in random unitary circuits with measurements', PRB 101, 104301 (2020)",
        url: "https://arxiv.org/abs/1908.04305" },
      { label: "Suzuki, Haferkamp, Eisert & Faist, 'Quantum complexity phase transitions in monitored random circuits', Quantum 9, 1627 (2025)",
        url: "https://arxiv.org/abs/2305.15475" },
    ] },

  { id: "B21",
    cat: "many-body",
    horizon: "sharp",
    reviewedAt: "2026-12-02",
    title: "Area law for monitored free fermions at every measurement rate",
    statement: r`(Fava, Piroli, Bernard and Nahum 2024, Sec. V.A.) Consider spinless complex fermions on a chain of $L$ sites with a number-conserving quadratic hopping Hamiltonian (nearest-neighbour hopping $J$, or white-noise random hopping). Each occupation $n_j=c_j^\dagger c_j$ is continuously monitored at rate $\gamma>0$, as a quantum-state-diffusion unravelling (variant: projective measurements at Poisson rate $\gamma$). Starting from a Gaussian state, every trajectory stays Gaussian. Prove that for every $\gamma/J>0$ there is $C(\gamma/J)<\infty$ with $\sup_L\limsup_{t\to\infty}\mathbb E\,S_{\rm vN}(\rho_{[1,L/2]}(t))\le C$, which would rule out a measurement-induced transition in one dimension. Or prove a Berezinskii–Kosterlitz–Thouless-type transition to a phase with $\log L$ entanglement at small $\gamma$.`,
    definition: r`**Monitored free fermions.** Gaussian states remain Gaussian under quadratic Hamiltonians and monitoring of occupations, so a trajectory is described by its correlation matrix $G_{ij}=\langle c_i^\dagger c_j\rangle$ and can be simulated for thousands of sites. Cao, Tilloy and De Luca found that entanglement does not grow extensively under continuous monitoring, SciPost Phys. 7, 024 (2019), [arXiv:1804.04638](https://arxiv.org/abs/1804.04638).

Whether a transition survives is disputed. Replica Keldysh field theory and numerics predicted a BKT transition to a critical $\log L$ phase (Buchhold, Minoguchi, Altland and Diehl, PRX 11, 041004 (2021), [arXiv:2102.08381](https://arxiv.org/abs/2102.08381)). Nonlinear sigma models predict an area law for every $\gamma>0$, beyond a correlation length exponential in $J/\gamma$ for static hopping and in $\sqrt{J/\gamma}$ for white-noise hopping (Poboiko, Pöpperl, Gornyi and Mirlin, PRX 13, 041046 (2023), [arXiv:2304.03138](https://arxiv.org/abs/2304.03138); Fava et al., [arXiv:2407.08045](https://arxiv.org/abs/2407.08045)).

Fava, Piroli, Bernard and Nahum write that “rigorous results are lacking in this subject, and it would be valuable to have a rigorous proof of the existence of a stable area law phase, for example by working with the lattice model in the opposite regime of $\Gamma\gg J$, $N_F=1$” (PRR 6, 043246 (2024), Sec. V.A). In Sec. VIII they add that even the stability of “trivial” disentangled phases is unproved. The review of Li, Zhong and Yu discusses the “controversies regarding the existence of MIET [measurement-induced entanglement transitions] in one dimension” (JPCM 37, 273002 (2025), [arXiv:2503.21427](https://arxiv.org/abs/2503.21427), abstract and Sec. 3).`,
    progress: r`- Alberton, Buchhold and Diehl (2021) report numerically a critical $\log L$ regime at weak monitoring and an area law at strong monitoring, with BKT-like finite-size corrections ([arXiv:2005.09722](https://arxiv.org/abs/2005.09722)).
- Poboiko, Pöpperl, Gornyi and Mirlin (2023) derive a nonlinear sigma model for projective measurements; one-loop renormalization predicts saturation of the entanglement at order $(J/\gamma)^2$, so an area law at every rate ([arXiv:2304.03138](https://arxiv.org/abs/2304.03138)).
- Fava, Piroli, Bernard and Nahum (2024) derive a controlled large-$N_F$ field theory for U(1)-conserving monitored fermions with random hopping; they find an area law for all monitoring rates, with an exponentially large correlation length when the bare coupling is small ([arXiv:2407.08045](https://arxiv.org/abs/2407.08045v3)).
- Niederegger, Vovk, Starchl and Sieberer (PRB 113, 144317 (2026)) extend the sigma-model analysis to all unravelling phases $0\le\phi<\pi/2$ and find no measurement- or unravelling-induced transition; numerics agree ([arXiv:2510.19459](https://arxiv.org/abs/2510.19459v2)).
- Yin, Fan and García-García (2026) simulate up to about 18,000 sites with disordered or quasiperiodic potentials and find a critical monitoring strength consistent with zero ([arXiv:2605.10758](https://arxiv.org/abs/2605.10758v3)).
- None of these is a mathematical proof. Without U(1) symmetry the picture differs: monitored Majorana chains have a genuine transition out of a $(\log L)^2$ phase (Fava et al., PRX 13, 041045 (2023), [arXiv:2302.12820](https://arxiv.org/abs/2302.12820)).`,
    residual: r`No rigorous bound uniform in $L$ is known at any rate. The sub-target named by Fava et al. is strong monitoring, $\gamma\gg J$, with one flavour: prove exponential decay of $\mathbb E|G_{ij}|^2$ in $|i-j|$ for the random product of Gaussian maps, which bounds the entropy. The full statement for small $\gamma$ is non-perturbative, since the predicted correlation length grows like $\exp(cJ/\gamma)$ for nearest-neighbour hopping (and like $\exp(c\sqrt{J/\gamma})$ for white-noise hopping).`,
    evidence: [
      { kind: "published",
        role: "progress",
        summary: "Controlled large-N_F field theory for monitored U(1) fermions with random hopping: area law at every monitoring rate, with an exponentially large correlation length at weak monitoring (PRR 6, 043246). Field theory and numerics, not a proof.",
        url: "https://arxiv.org/abs/2407.08045v3",
        date: "2024-12-11",
        version: "v3" },
      { kind: "published",
        role: "progress",
        summary: "Nonlinear sigma model for free fermions under random projective measurements; one-loop RG predicts saturation of entanglement, so no transition (PRX 13, 041046).",
        url: "https://arxiv.org/abs/2304.03138v3",
        date: "2023-12-03",
        version: "v3" },
      { kind: "published",
        role: "progress",
        summary: "Sigma-model analysis and numerics find neither measurement- nor unravelling-induced transitions for continuously monitored 1D free fermions; area law beyond an exponentially large scale (PRB 113, 144317).",
        url: "https://arxiv.org/abs/2510.19459v2",
        date: "2026-05-11",
        version: "v2" },
      { kind: "numerical",
        role: "progress",
        summary: "GPU simulations up to about 18,000 sites with disordered or quasiperiodic potentials: critical monitoring strength consistent with zero.",
        url: "https://arxiv.org/abs/2605.10758v3",
        date: "2026-08-18",
        version: "v3" },
    ],
    provenance: [],
    relations: [
      { id: "B20", type: "related" },
    ],
    refs: [
      { label: "Fava, Piroli, Bernard & Nahum, 'Monitored fermions with conserved U(1) charge', PRR 6, 043246 (2024), Sec. V.A and VIII", url: "https://arxiv.org/abs/2407.08045" },
      { label: "Li, Zhong & Yu, 'Measurement-Induced Entanglement Phase Transition in Free Fermion Systems', JPCM 37, 273002 (2025)", url: "https://arxiv.org/abs/2503.21427" },
      { label: "Cao, Tilloy & De Luca, 'Entanglement in a fermion chain under continuous monitoring', SciPost Phys. 7, 024 (2019)", url: "https://arxiv.org/abs/1804.04638" },
      { label: "Buchhold, Minoguchi, Altland & Diehl, 'Effective Theory for the Measurement-Induced Phase Transition of Dirac Fermions', PRX 11, 041004 (2021)",
        url: "https://arxiv.org/abs/2102.08381" },
      { label: "Poboiko, Pöpperl, Gornyi & Mirlin, 'Theory of free fermions under random projective measurements', PRX 13, 041046 (2023)",
        url: "https://arxiv.org/abs/2304.03138" },
      { label: "Niederegger, Vovk, Starchl & Sieberer, 'Absence of measurement- and unraveling-induced entanglement transitions in continuously monitored one-dimensional free fermions', PRB 113, 144317 (2026)",
        url: "https://arxiv.org/abs/2510.19459" },
    ] },

  { id: "B22",
    cat: "many-body",
    horizon: "sharp",
    reviewedAt: "2026-11-16",
    title: "Exponential-in-N lifetime of the many-body-localized time crystal",
    statement: r`(Huang 2023, Conjecture 2.) Consider the Floquet chain of $N$ qubits with period 1, $H(t)=\sum_l h^z_lZ_l+\sum_lJ_lZ_lZ_{l+1}$ for $t\in[0,\tfrac12)$ and $H(t)=\sum_lh^x_lX_l$ for $t\in[\tfrac12,1)$, with parameters $(\mathbf h,\mathbf J)\in\mathbb R^{3N-1}$. An extensive perturbation is a sum of $\Theta(1)$ terms per site, each supported in a ball of constant radius around its site and of operator norm at most a sufficiently small constant. Prove or refute: there is $(\mathbf h,\mathbf J)\in[-20,20]^{\times(3N-1)}$ at which discrete-time-crystal behaviour is stable up to time $e^{\Omega(N)}$ under extensive perturbations periodic with period 1. Huang does not fix the order parameter; the standard reading is that, for $Z$-basis product initial states, $(-1)^n\langle Z_j(n)\rangle$ stays within a fixed error of $\langle Z_j(0)\rangle$ for all integers $n\le e^{cN}$, uniformly in $N$.`,
    definition: r`**A discrete time crystal** (DTC) is a periodically driven many-body system in which some property is only approximately periodic with a multiple $m>1$ of the drive period. In the many-body-localized (MBL) scenario, disorder protects period doubling near a $\pi$ spin flip, and the order should persist up to times exponential in system size. Khemani, Lazarides, Moessner and Sondhi, “Phase Structure of Driven Quantum Systems”, PRL 116, 250401 (2016), [arXiv:1508.03344](https://arxiv.org/abs/1508.03344); Else, Bauer and Nayak, “Floquet Time Crystals”, PRL 117, 090402 (2016), [arXiv:1603.08001](https://arxiv.org/abs/1603.08001); Yao, Potter, Potirniche and Vishwanath, PRL 118, 030401 (2017), [arXiv:1608.02589](https://arxiv.org/abs/1608.02589).

Huang states the conjecture in Section 5 of [arXiv:2309.05641](https://arxiv.org/abs/2309.05641v2) (New J. Phys. 26, 072001 (2024)), attributing it to the MBL–DTC literature. He writes that “Proving or disproving this conjecture is a remarkable achievement” and calls the stability of MBL at all time scales under extensive perturbations “the most important open question about MBL”.`,
    progress: r`- Rigorous Floquet prethermalization gives heating times exponential in the drive frequency, independent of $N$ (Abanin, De Roeck, Ho and Huveneers, CMP 354, 809 (2017), [arXiv:1509.05386](https://arxiv.org/abs/1509.05386); Else, Bauer and Nayak, PRX 7, 011026 (2017), [arXiv:1607.05277](https://arxiv.org/abs/1607.05277); review by Ho, Mori, Abanin and Dalla Torre, [arXiv:2212.00041](https://arxiv.org/abs/2212.00041)). Prethermal time crystals are a different mechanism from the one targeted here.
- Imbrie's proof of MBL for a static disordered chain rests on an unproven limited-level-attraction assumption ([arXiv:1403.7837](https://arxiv.org/abs/1403.7837)); see M4.
- Huang (September 2023, v2 July 2024) proves that for almost every $(\mathbf h,\mathbf J)$ at finite $N$, long-time expectation values from a random product state are $e^{-\Omega(N)}$-close to periodic with the drive period, with probability $1-e^{-\Omega(N)}$. DTC order therefore has a finite lifetime at every finite $N$; the open point is its scaling with $N$ ([arXiv:2309.05641](https://arxiv.org/abs/2309.05641v2)).
- Yu and Wei (2024; PRB 111, 174311 (2025)) give a robustness framework based on a quasi-energy gap. Their exponential-in-size heating time for “subspace-thermal” DTCs relies on an additional condition, that local perturbations do not mix states whose symmetry charges are globally distant, which the authors do not prove for generic disordered systems; this is conditional ([arXiv:2409.02848](https://arxiv.org/abs/2409.02848v6)).
- Numerical finite-size scaling gives lifetimes growing only linearly in $N$ for clean integrable DTCs, with exponential growth left to future non-integrable perturbations (Chandra et al., v2 April 2026, [arXiv:2510.04326](https://arxiv.org/abs/2510.04326v2); their abstract says exponential, but Section IV and the conclusion fit $\delta\Omega\sim N^{-1}$), and lifetimes exponential in $N$ for DTCs stabilized by Floquet strong Hilbert-space fragmentation (Tang, Li, Wang and Zhang, v2 May 2026, [arXiv:2512.14182](https://arxiv.org/abs/2512.14182v2)). These are other mechanisms and give no proof.`,
    residual: r`The conjecture is open. Sub-targets: a stability time super-polynomial in $N$, or a time $\epsilon^{-p}$ for every $p$ uniformly in $N$, for a single typical disorder realization; or the conjecture for perturbations that commute with $\prod_jX_j$ and with every $Z_j$, removing one symmetry assumption at a time. The question contains the Floquet analogue of MBL stability (M4), so a full answer is expected to be very hard.`,
    evidence: [
      { kind: "published",
        role: "progress",
        summary: "For almost every parameter of the binary Floquet chain at finite N, long-time properties are e^{−Ω(N)}-close to period 1, so DTC order has finite lifetime; Conjecture 2 asks for stability up to e^{Ω(N)} (New J. Phys. 26, 072001).",
        url: "https://arxiv.org/abs/2309.05641v2",
        date: "2024-07-17",
        version: "v2" },
      { kind: "published",
        role: "progress",
        summary: "Robustness condition for disordered DTCs from a quasi-energy gap; exponential-in-size heating time for subspace-thermal DTCs conditional on an unproven condition (PRB 111, 174311).",
        url: "https://arxiv.org/abs/2409.02848v6",
        date: "2025-06-07",
        version: "v6" },
      { kind: "numerical",
        role: "progress",
        summary: "Finite-size scaling of the quasienergy splitting gives DTC lifetimes growing linearly in system size in integrable one-dimensional Floquet chains (the abstract's exponential claim is contradicted by Section IV and the conclusion); numerical only.",
        url: "https://arxiv.org/abs/2510.04326v2",
        date: "2026-04-19",
        version: "v2" },
    ],
    provenance: [],
    relations: [
      { id: "M4", type: "parent" },
      { id: "B7", type: "related" },
      { id: "O11", type: "related" },
    ],
    refs: [
      { label: "Huang, 'Long-time properties of generic Floquet systems are approximately periodic with the driving period', New J. Phys. 26, 072001 (2024)",
        url: "https://arxiv.org/abs/2309.05641" },
      { label: "Khemani, Lazarides, Moessner & Sondhi, 'Phase Structure of Driven Quantum Systems', PRL 116, 250401 (2016)", url: "https://arxiv.org/abs/1508.03344" },
      { label: "Else, Bauer & Nayak, 'Floquet Time Crystals', PRL 117, 090402 (2016)", url: "https://arxiv.org/abs/1603.08001" },
      { label: "Yao, Potter, Potirniche & Vishwanath, 'Discrete time crystals: rigidity, criticality, and realizations', PRL 118, 030401 (2017)",
        url: "https://arxiv.org/abs/1608.02589" },
      { label: "Abanin, De Roeck, Ho & Huveneers, 'A Rigorous Theory of Many-Body Prethermalization for Periodically Driven and Closed Quantum Systems', CMP 354, 809 (2017)",
        url: "https://arxiv.org/abs/1509.05386" },
      { label: "Yu & Wei, 'The robustness condition for general disordered discrete time crystals…', PRB 111, 174311 (2025)", url: "https://arxiv.org/abs/2409.02848" },
    ] },
  { id: "B23", cat: "many-body", horizon: "sharp", status: "claimed-solved", reviewedAt: "2026-11-30",
    lean: { url: "https://zenodo.org/records/24695837", note: "The main theorem is formalized in Lean 4.19.0 with Mathlib (B23.main : B23.B23Target, file B23_Lean4_v1.1.0.zip): for every v, the distribution function of −X₁(t)/t converges to the limit law, given as the exponential of the trace series of the kernel k on [0, ℓ(v)], which is continuous, strictly increasing on (√3, 2) and strictly between 0 and 1 there. The chain enters through the Taylor series of the evolution, with coefficients counted on the domain-wall configurations, together with a proved thermodynamic limit; the identification of that series with the operator exponential and the endpoint exponents 5/48 and 1/2 are outside the formal statement. The author's axiom report lists only the standard axioms; the sources contain no sorry, axiom or native_decide. The build was not rerun here." },
    claimStanding: [
      ["Claim", "Full solution: $-X_1(t)/t$ converges to a random velocity on $[\\sqrt3,2]$ with an explicit Fredholm-determinant distribution, so the fluctuations are ballistic (Han, Zenodo preprint v1.0.0, 30 November 2026; v1.1.0 of the same day adds a Lean formalization, mathematics unchanged)."],
      ["Publication", "Zenodo preprint, not on arXiv; not peer reviewed."],
      ["Our reading", "Read in full on 30 November 2026. The asymptotic part was rederived without finding a gap; two compressed algebraic lemmas of the exact finite-time part were not rederived, and the identity they yield was tested instead against an exact evolution of the chain."],
      ["Computation", "An independent evaluation here reproduces the manuscript's finite-time values to ten digits up to $t=640$."],
      ["Lean", "The main limit theorem is formalized by the author in v1.1.0 (B23.main); its statement was compared with the claim and the sources inspected, but the build was not rerun here. The endpoint exponents, and the identification of the formal series model with the operator exponential, are outside the formal statement."],
      ["Independent assessment", "None found."],
    ],
    title: "Fluctuations of the leftmost up-spin in the XXZ chain",
    statement: r`In the infinite spin-$1/2$ XXZ chain at anisotropy $\Delta=1/2$, start with all spins down to the left of a sharp domain wall and all spins up to its right. What is the long-time probability law of the leftmost up-spin, and on what spatial scale does it fluctuate?`,
    definition: r`Put the wall between sites $0$ and $1$ of $\mathbb Z$. In units with $\hbar=1$, take $H=\tfrac12\sum_j[X_jX_{j+1}+Y_jY_{j+1}+\Delta(Z_jZ_{j+1}-I)]$, with $X,Y,Z$ the Pauli matrices. After evolution for time $t$, measure all spins along $z$. If $X_1(t)$ is the smallest site found up, then $\Pr[X_1(t)\geq x]$ is the probability that every site below $x$ is down. Equivalently, start with up-spins at sites $1,\ldots,N$ and take $N\to\infty$ at fixed $t$ before the long-time limit. [Saenz, Tracy and Widom](https://arxiv.org/abs/2202.07695).`,
    progress: r`Saenz, Tracy and Widom obtained exact finite-time formulas. At the free point $\Delta=0$, the reflected position $(-X_1(t)-2t)/t^{1/3}$ converges to the Tracy–Widom law for the Gaussian unitary ensemble. At nonzero anisotropy their Conjecture 8.1 leaves interaction-dependent terms to control. [Sections 5 and 8](https://arxiv.org/abs/2202.07695v2).

At $\Delta=1/2$, Stéphan's simulations of the reflected wall resolve a peak near the hydrodynamic front and a tail extending to the faster edge. This makes the distinction between a typical position and the far tail important for a limiting law. [Section 3.3, Figure 8](https://arxiv.org/abs/1901.02770v3).

Fujimoto and Sasamoto proved a Tracy–Widom law for the folded XXZ Hamiltonian with an alternating initial wall. Both the Hamiltonian and the occupied sites differ from those fixed here. [PRL 136, 087102 (2026)](https://arxiv.org/abs/2412.20147).

Stéphan also observed that the number of particles beyond the hydrodynamic front grows with time, consistent with a logarithmic divergence, and anticipated that the law of the extremal particle should eventually be supported on an interval of velocities below the free edge, with a variance growing possibly as fast as $t^2$; he concluded that numerics alone were unlikely to settle the question. [Section 3.4](https://arxiv.org/abs/1901.02770v3).

On 30 November 2026 Han deposited a proof that the law is ballistic, with an explicit Fredholm-determinant limit; see the claimed solution below.`,
    claim: r`**Jing-Hong Han, “A ballistic limiting law for the leftmost up-spin in the XXZ chain at Δ = 1/2”** (Zenodo preprint v1.0.0, [doi:10.5281/zenodo.24677289](https://doi.org/10.5281/zenodo.24677289), 30 November 2026, with LaTeX source and verification scripts; submitted in [issue #42](https://github.com/jpbruneton/open_quantum_problems/issues/42); not peer reviewed). Version 1.1.0 of the same day ([doi:10.5281/zenodo.24695837](https://doi.org/10.5281/zenodo.24695837)) leaves the mathematics unchanged and adds a Lean 4 formalization of the main theorem.

What it claims:
- With $a(t)=0$ and $b(t)=t$, $-X_1(t)/t$ converges in distribution to a random velocity $Y$ supported on $[\sqrt3,2]$, between the hydrodynamic front $2\sqrt{1-\Delta^2}=\sqrt3$ and the one-magnon speed $2$. Its distribution function is the Fredholm determinant $F_*(v)=\det(I-K)$ on $L^2[0,\ell(v)]$ with kernel $k(s-s')$, $k(s)=\sqrt3/\big(\pi(3+4\sinh^2 s)\big)$ and $\ell(v)=\operatorname{artanh}\big(\sqrt{3(4-v^2)}/v\big)$.
- At the edges, $F_*(v)\sim C\,(v-\sqrt3)^{5/48}$ and $1-F_*(v)\sim\sqrt{2-v}/\pi$. The fluctuations are therefore on the ballistic scale $t$, and the $t^{1/3}$ edge scaling of the free point does not survive for the leftmost particle.
- The proof first turns the Saenz–Tracy–Widom formula at $\Delta=1/2$ into an exact finite-time Fredholm determinant, then takes the limit $t\to\infty$ with a uniform column bound on an explicit contour and a reduction of the limiting block kernel to the scalar kernel $k$.

Caveats:
- The manuscript is a Zenodo preprint, neither on arXiv nor peer reviewed. Hence “Claimed solved” rather than “Solved”.
- For this catalogue the asymptotic part was rederived (contour geometry and column bound, strong convergence to the indicator of the arc, the kernel sums, the scalar reduction, positivity and the squeeze at the endpoints), and the edge constants were checked numerically. Two algebraic steps of the exact finite-time part, the Pfaffian coefficient formula (Lemma 3) and the paired block determinant (Lemma 5), are written as compressed sketches and were not rederived line by line; the resulting identity was instead confirmed against an independent exact evolution of the chain at $t=2,\dots,6$ to about $10^{-14}$. The use made of Saenz, Tracy and Widom's formulas was checked against their paper.
- An independent evaluation of the finite-time determinant reproduces the manuscript's values to ten digits up to $t=640$, and at $t=1280$ approaches the limit law with a gap decreasing roughly like $1/t$.
- The Lean formalization of v1.1.0 (Lean 4.19.0, Mathlib) proves, as B23.main, that for every $v$ the distribution function $\Pr[-X_1(t)\le vt]$ converges to $F_*(v)$, and that $F_*$ is continuous, strictly increasing on $(\sqrt3,2)$ and strictly between $0$ and $1$ there. The formal proof covers the exact finite-time identity, including the Pfaffian and Schur steps written as sketches in the manuscript, and the thermodynamic limit at fixed $t$. In the formal statement $F_*(v)$ is the exponential of the trace series $-\sum_{n\ge1}\operatorname{tr}K^n/n$, and the chain enters through the Taylor series of $e^{-itH}$ with coefficients computed on the domain-wall configurations; the identification of that series with the operator exponential and the endpoint exponents $5/48$ and $1/2$ lie outside it. For this catalogue the statement was compared with the claim and the sources were inspected (no sorry, no added axiom, no native_decide); the build was not rerun, and the author's axiom report lists only the three standard axioms.`,
    residual: r`Determine a centering $a(t)$ and scale $b(t)>0$ for which $(X_1(t)-a(t))/b(t)$ has a nondegenerate limiting distribution, and identify that distribution. A formula for the average magnetization or for the far tail alone leaves the probability law undetermined.

If Han's claim holds, $a(t)=0$ and $b(t)=t$, and $X_1(t)/t$ converges to $-Y$, where $Y$ has distribution function $F_*$; what remains is independent expert assessment, a complete written proof of the two compressed algebraic lemmas (whose content the author's Lean formalization covers), a proof of the endpoint exponents beyond the written one, and the extension to other anisotropies $|\Delta|<1$, where no exact reduction of this kind is available.`,
    evidence: [{ kind: "preprint", role: "claimed-solution", summary: "Ballistic limit law: −X₁(t)/t converges to a velocity supported on [√3, 2] with an explicit Fredholm-determinant distribution function, edge exponents 5/48 and 1/2. Zenodo preprint v1.1.0 (mathematics as in v1.0.0), with a Lean 4 formalization of the main limit theorem, edge exponents excluded; not peer reviewed.", lean: true, url: "https://doi.org/10.5281/zenodo.24695837", date: "2026-11-30" },
      { kind: "preprint", role: "progress", summary: "Exact finite-time distribution and free-point limit. Conjecture 8.1 gives a proposed asymptotic expansion in the interacting chain.", url: "https://arxiv.org/abs/2202.07695v2", date: "2022-03-10", version: "v2" }],
    provenance: [{ summary: "Han states, in the issue and the manuscript, that ChatGPT assisted with the derivations, the code and the preparation of the manuscript; a Lean formalization is described as in progress.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/42" },
      { summary: "Version 1.1.0 states that OpenAI's ChatGPT (GPT-6.2) assisted with the mathematical derivations, the Lean formalization, the code and the manuscript.", url: "https://doi.org/10.5281/zenodo.24695837" }],
    relations: [{ id: "B6", type: "related" }],
    refs: [
      { label: "Han, 'A ballistic limiting law for the leftmost up-spin in the XXZ chain at Δ = 1/2' (Zenodo preprint v1.0.0, 30 November 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.24677289" },
      { label: "Han, same title, Zenodo preprint v1.1.0 with Lean 4 formalization (30 November 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.24695837" },
      { label: "Saenz, Tracy & Widom, 'Domain Walls in the Heisenberg-Ising Spin-1/2 Chain' (2022 preprint, v2)", url: "https://arxiv.org/abs/2202.07695v2" },
      { label: "Stéphan, 'Free fermions at the edge of interacting systems', SciPost Physics 6, 057 (2019)", url: "https://arxiv.org/abs/1901.02770v3" },
      { label: "Fujimoto & Sasamoto, 'Quantum Transport in Interacting Spin Chains: Exact Derivation of the GUE Tracy-Widom Distribution' (2024 preprint, published in 2026)", url: "https://arxiv.org/abs/2412.20147" },
    ] },
  { id: "B24", cat: "many-body", horizon: "incremental", status: "open", reviewedAt: "2026-11-30",
    title: "Leakage from the forward-scattering subspace and the fate of PXP revivals",
    statement: r`(Pandey and Bar Lev 2026, pp. 4–5; Turner et al. 2018, Sec. VI.) In the open PXP chain of even length $L$ started from the Néel state, the forward-scattering approximation (FSA) predicts revivals that become perfect as $L\to\infty$. How does leakage out of the FSA subspace change this in the full chain? Determine the large-$L$ behaviour of the residual norms $\|r_n\|^2$ at $n=\nu L$ with $0<\nu<1$, and bound the Néel return probability $F(t)=|\langle v_0|e^{-iHt}|v_0\rangle|^2$ of the full chain at its revival times $t_j$; in particular, decide whether $-L^{-1}\ln F(t_j)$ converges for each fixed revival index $j$, and identify the limit.`,
    definition: r`**The model.** On sites $1,\dots,L$ with $L$ even, take $H=\sum_{i=1}^LP_{i-1}X_iP_{i+1}$, where $X_i$ flips site $i$, $P_i$ projects it onto the empty state and $P_0=P_{L+1}=1$. This is the Rydberg-blockade (PXP) chain: a site flips only when both neighbours are empty. From the Néel state $|v_0\rangle=|1010\cdots10\rangle$, split $H=H^++H^-$, where $H^+$ collects the flips that increase the Hamming distance from $|v_0\rangle$ and $H^-=(H^+)^\dagger$. The FSA basis is $|v_n\rangle\propto(H^+)^n|v_0\rangle$ for $n=0,\dots,L$; projecting $H$ onto it gives a hopping chain with amplitudes $\beta_n=\|H^+v_n\|$, whose eigenstates approximate the scarred eigenstates of the chain well at accessible sizes. The approximation fails on the way back: $H^-|v_{n+1}\rangle=\beta_n|v_n\rangle+|r_n\rangle$, where the residual $|r_n\rangle$ is orthogonal to the FSA subspace and measures the leakage out of it. Here $t_j$ is the $j$-th local maximum of $F$ near $jT$, with $T$ the revival period.

**The open question.** Turner, Michailidis, Abanin, Serbyn and Papić introduced the FSA ([arXiv:1711.03528](https://arxiv.org/abs/1711.03528v2), Nat. Phys. 14, 745 (2018)). In the companion paper they showed that the step error obeys $\|r_n\|^2=\langle v_{n+1}|[H^+,H^-]|v_{n+1}\rangle+\beta_{n+1}^2-\beta_n^2$, with a diagonal commutator whose last term "measures the imbalance of forward-holes and backward-holes" (App. B, Eqs. (B1)–(B2)), and wrote that "quantifying the final error in the FSA remains an open problem" and that a better understanding of these errors "would allow to obtain more rigorous understanding of quantum-scarred eigenstates in the thermodynamic limit" (Sec. VI of [arXiv:1806.10933](https://arxiv.org/abs/1806.10933v2), Phys. Rev. B 98, 155134 (2018)). After solving the FSA chain exactly, Pandey and Bar Lev conclude that, with the FSA revivals becoming asymptotically perfect, "it is the leakage that must ultimately decide their fate in the full PXP model" and ask whether their hard-rod picture gives access to it ([arXiv:2611.36263](https://arxiv.org/abs/2611.36263v1), pp. 4–5). The return probability is posed per site because the overlap of two extensive many-body states generically decays exponentially with system size, as Choi et al. note when they analyse $F^{1/N}$ ([arXiv:1812.05561](https://arxiv.org/abs/1812.05561v1), Supplemental Material Sec. S5).`,
    progress: r`- Turner et al. found a per-step FSA error of about $0.2\%$ at $L=32$ with periodic boundaries, decreasing with $L$ ([arXiv:1711.03528](https://arxiv.org/abs/1711.03528v2)). In the companion paper the FSA is exact for the first two steps from the Néel state and fails from the third. With periodic boundaries the squared normalized step errors are consistent with $O(j^2/L^3)$, and at $L=32$ the weight retained in the FSA subspace tracks the Néel fidelity, from which they conclude that leakage "is the main cause of fidelity decay"; their App. C computes the $\beta_n$ by loop-counting recurrences at a cost of about $L^5$ operations ([arXiv:1806.10933](https://arxiv.org/abs/1806.10933v2), App. B, Figs. 11–12, and App. C).
- Ho, Choi, Pichler and Lukin describe the revivals by an unstable periodic orbit of the time-dependent variational principle on bond-dimension-two matrix product states. The rate at which the exact state leaves their variational manifold grows like $\sqrt L$, which makes the integrated norm bound uninformative for a many-body system, so they use the leakage rate per site, whose integral around the orbit is about $0.17$ ([arXiv:1807.01815](https://arxiv.org/abs/1807.01815v2), main text and Supplemental Material Sec. II).
- Choi et al. construct a quasi-local deformation of the Hamiltonian that reduces the FSA error and makes the revivals nearly perfect, with $1-F\approx10^{-6}$ at the first revival for $N=32$; this concerns the deformed model, not the PXP chain itself. Their subspace variance $\operatorname{tr}(P_{\rm FSA}[H^+,H^-]P_{\rm FSA})$, with $P_{\rm FSA}$ the projector onto the FSA subspace, equals $\sum_n\|r_n\|^2$ by the identity above ([arXiv:1812.05561](https://arxiv.org/abs/1812.05561v1), Supplemental Material Sec. S2).
- Pandey and Bar Lev (26 November 2026) solve the FSA chain exactly. The squared norms of $(H^+)^n|v_0\rangle$ are partition functions of a one-dimensional gas of hard rods weighted by alternating permutations, computed for all $n$ in $O(L^3)$ operations. Within the FSA the spectrum stays globally anharmonic, yet the Néel revival peaks collapse onto a function of $j/\sqrt L$ and become perfect as $L\to\infty$, with period $T=4.81193$. They stress that "these results, however, hold only within the FSA" ([arXiv:2611.36263](https://arxiv.org/abs/2611.36263v1)).`,
    residual: r`No large-$L$ statement about the leakage is proved. First, the profile $\ell(\nu)=\lim_{L\to\infty}L^{-1}\|r_{\nu L}\|^2$: neither its existence nor its value has been derived. Second, if the residuals grow like $L$, the leakage of an FSA wave packet grows like $\sqrt L$ and state-norm bounds become vacuous at fixed time; controlling the revivals needs a per-site statement, for instance on $-L^{-1}\ln F(t_j)$ or on local observables, which must also account for amplitude that leaves the FSA subspace and returns to it. Third, the scaling of the revival lifetime with $L$ in the full chain, which Turner et al. and Choi et al. both leave open. Stability of the revivals under perturbations of the Hamiltonian is a different question (B7).`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Exact solution of the FSA chain by a hard-rod gas weighted by alternating permutations; within the FSA the Néel revivals become perfect as L→∞. Poses the leakage out of the FSA subspace as what decides their fate in the full chain (pp. 4–5).", url: "https://arxiv.org/abs/2611.36263v1", date: "2026-11-26", version: "v1" },
      { kind: "published", role: "progress", summary: "Step-error identity of the FSA with a diagonal commutator counting forward and backward holes (App. B); numerical step errors O(j²/L³) and leakage as the main cause of fidelity decay at L=32; quantifying the final FSA error called open (PRB 98, 155134).", url: "https://arxiv.org/abs/1806.10933v2", date: "2018-07-16", version: "v2" },
      { kind: "published", role: "progress", summary: "Variational periodic-orbit description of the revivals; the norm leakage rate grows like √L, so the leakage rate per site is used (PRL 122, 040603).", url: "https://arxiv.org/abs/1807.01815v2", date: "2019-01-30", version: "v2" },
      { kind: "published", role: "progress", summary: "Deformed PXP Hamiltonian with near-perfect Néel revivals; return probability analysed per spin; subspace variance equal to the sum of the FSA residual norms (PRL 122, 220603).", url: "https://arxiv.org/abs/1812.05561v1", date: "2018-12-13", version: "v1" },
    ],
    provenance: [
      { summary: "Pandey and Bar Lev state that S.P. used Claude Opus 5.5 (Anthropic) as a research and writing assistant and to develop and debug numerical code, and that all AI-assisted material was verified by S.P.", url: "https://arxiv.org/abs/2611.36263v1", version: "v1" },
    ],
    relations: [{ id: "B7", type: "related" }],
    refs: [
      { label: "Pandey & Bar Lev, 'Exact solution of the forward-scattering approximation for the PXP model' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.36263v1" },
      { label: "Turner, Michailidis, Abanin, Serbyn & Papić, 'Quantum scarred eigenstates in a Rydberg atom chain: entanglement, breakdown of thermalization, and stability to perturbations', PRB 98, 155134 (2018)", url: "https://arxiv.org/abs/1806.10933v2" },
      { label: "Turner, Michailidis, Abanin, Serbyn & Papić, 'Weak ergodicity breaking from quantum many-body scars', Nat. Phys. 14, 745 (2018)", url: "https://arxiv.org/abs/1711.03528v2" },
      { label: "Ho, Choi, Pichler & Lukin, 'Periodic orbits, entanglement, and quantum many-body scars in constrained models: matrix product state approach', PRL 122, 040603 (2019)", url: "https://arxiv.org/abs/1807.01815v2" },
      { label: "Choi, Turner, Pichler, Ho, Michailidis, Papić, Serbyn, Lukin & Abanin, 'Emergent SU(2) dynamics and perfect quantum many-body scars', PRL 122, 220603 (2019)", url: "https://arxiv.org/abs/1812.05561v1" },
    ] },
];
