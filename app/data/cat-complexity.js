const r = String.raw;

export const COMPLEXITY = [
  { id: "A1", cat: "complexity", horizon: "sharp",
    title: "BPP versus BQP",
    statement: r`Determine whether $\mathsf{BPP}=\mathsf{BQP}$, or prove that efficient bounded-error quantum computation is strictly more powerful than efficient randomized classical computation.`,
    definition: r`**BPP versus BQP** asks whether efficient bounded-error quantum computation is strictly more powerful than efficient randomized classical computation. Since $\mathsf{P}\subseteq\mathsf{BPP}\subseteq\mathsf{BQP}\subseteq\mathsf{PSPACE}$, proving $\mathsf{BPP}\ne\mathsf{BQP}$ would also prove $\mathsf{P}\ne\mathsf{PSPACE}$.

This is a sharp equality question, even though an unconditional separation is a long-horizon challenge. It compares the same finite-input, bounded-error computation model; alternative data-access or output conventions belong in the methods discussion A16. Standard reference: Bernstein and Vazirani, “Quantum complexity theory”, SIAM J. Comput. 26 (1997), [doi:10.1137/S0097539796300921](https://doi.org/10.1137/S0097539796300921).`,
    progress: r`- Bernstein–Vazirani's recursive Fourier sampling and Simon's problem give oracle/query-model evidence.
- Shor's polynomial-time factoring algorithm is further evidence of quantum advantage ([arXiv:quant-ph/9508027](https://arxiv.org/abs/quant-ph/9508027)), but an exponential advantage for factoring is not proved: no superpolynomial classical lower bound is known.
- For promise classes the question is now equivalent to its random-oracle version: $\mathsf{PromiseBPP}=\mathsf{PromiseBQP}$ if and only if $\mathsf{PromiseBPP}^O=\mathsf{PromiseBQP}^O$ with probability 1 for a uniformly random oracle $O$. Blanc, Docter, Strassle and Tan derived this from their strong query-weight conjecture ([arXiv:2608.19158](https://arxiv.org/abs/2608.19158v1)). Cakan, Khurana and Tomer proved that conjecture from Turturean's claimed Aaronson–Ambainis bound and stated the equivalence (3 December 2026, v1) ([arXiv:2612.06198](https://arxiv.org/abs/2612.06198v1)); Bansal, Lovett and Sinha obtained it independently as their Corollary 1.5 (7 December 2026, v1) ([arXiv:2612.10644](https://arxiv.org/abs/2612.10644v1)). Both rest on parts of Turturean's unrefereed proof (A11), and the equivalence transfers the question without resolving it.`,
    residual: r`Oracle and query separations, including recursive Fourier sampling and Simon's problem, hold relative to an oracle and do not settle $\mathsf{BPP}$ versus $\mathsf{BQP}$ in the unrelativized model. A resolution requires either a polynomial-time classical randomized simulation of every polynomial-time bounded-error quantum computation, or an unconditional superpolynomial classical lower bound for an explicit problem in $\mathsf{BQP}$; the latter would also prove $\mathsf{P}\ne\mathsf{PSPACE}$.`,
    reviewedAt: "2026-12-08",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Corollary 1.5: PromiseBPP = PromiseBQP if and only if the equality holds relative to a uniformly random oracle with probability 1; obtained independently of Cakan, Khurana and Tomer, and resting on Turturean's quantitative butterfly lemma (A11).", url: "https://arxiv.org/abs/2612.10644v1", date: "2026-12-07", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Proves the Blanc–Docter–Strassle–Tan strong query-weight conjecture from Turturean's claimed influence bound and states the random-oracle equivalence for PromiseBPP versus PromiseBQP.", url: "https://arxiv.org/abs/2612.06198v1", date: "2026-12-03", version: "v1" },
    ],
    relations: [{ id: "A2", type: "related" }, { id: "A11", type: "related" }],
    refs: [
      { label: "Bernstein & Vazirani, 'Quantum complexity theory', SIAM J. Comput. 26 (1997)", url: "https://doi.org/10.1137/S0097539796300921" },
      { label: "Blanc, Docter, Strassle & Tan, 'Quantum Speedups Require Structure or Depth' (2026 preprint; FOCS 2026)", url: "https://arxiv.org/abs/2608.19158v1" },
      { label: "Cakan, Khurana & Tomer, 'Impossibility of PKE from Quantum Random Oracles via a Strong Aaronson-Ambainis Simulation Theorem' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.06198v1" },
      { label: "Bansal, Lovett & Sinha, 'An Average-Case Talagrand Inequality with Applications to Quantum Speedups' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.10644v1" },
    ] },

  { id: "A2", cat: "complexity", horizon: "sharp",
    title: "NP versus BQP",
    statement: r`Determine whether $\mathsf{NP}\subseteq\mathsf{BQP}$; equivalently, whether an NP-complete decision problem has a polynomial-time bounded-error quantum algorithm.`,
    definition: r`**NP versus BQP** asks whether every NP problem, equivalently some NP-complete problem, has a polynomial-time bounded-error quantum algorithm. No NP-complete problem is known to be in BQP, and none is proved to lie outside it. The conjectural answer is that quantum computers cannot efficiently solve every NP problem, but this is an unrelativized containment question, not a theorem about generic search alone.

A resolution would distinguish quantum speedups for structured problems from efficient solution of all efficiently checkable search problems. Standard reference: Bennett, Bernstein, Brassard and Vazirani, SIAM J. Comput. 26 (1997), [arXiv:quant-ph/9701001](https://arxiv.org/abs/quant-ph/9701001).`,
    progress: r`- Bennett–Bernstein–Brassard–Vazirani establish black-box lower bounds, including the $\Omega(\sqrt{M})$ quantum-query cost of searching $M$ unstructured possibilities, matching Grover's algorithm. Their oracle results give evidence against the containment.`,
    residual: r`The oracle lower bounds do not rule out algorithms exploiting the structure of SAT or other NP-complete problems; an oracle-query lower bound is not an ordinary running-time lower bound.`,
    relations: [{ id: "A1", type: "related" }, { id: "A15", type: "related" }],
    refs: [
      { label: "Bennett, Bernstein, Brassard & Vazirani, 'Strengths and weaknesses of quantum computing', SIAM J. Comput. 26 (1997)", url: "https://arxiv.org/abs/quant-ph/9701001" },
    ] },

  { id: "A3", cat: "complexity", horizon: "sharp", status: "improved",
    provenance: [
      { summary: "Cakan attributes the results to himself and reports ChatGPT-6 Astra assistance with preliminary drafts, transcription, parameter choices and checking. He takes responsibility for the paper.", url: "https://arxiv.org/html/2610.03648v1", version: "v1" },
      { summary: "Cakan states that ChatGPT-6 Astra Ultra was used interactively for the classical-oracle state-preparation construction and its statistical analysis (Section 11), and afterwards for some parameter choices, correctness checks, and drafting and editing outside the abstract and Sections 1–2. He states that he verified everything and takes full responsibility.", url: "https://arxiv.org/abs/2611.26574v1", version: "v1" },
    ],
    reviewedAt: "2026-11-23",
    title: "QMA versus QCMA",
    statement: r`Determine whether quantum witnesses increase the power of polynomial-time quantum verification: $\mathsf{QMA}\stackrel{?}{=}\mathsf{QCMA}$, without an oracle.`,
    definition: r`**QMA versus QCMA**: QMA allows a polynomial-size quantum witness; QCMA restricts the witness to a classical string while retaining a quantum verifier. The question is whether some efficiently verifiable evidence fundamentally requires quantum information, without an oracle.

Aaronson and Kuperberg gave a quantum-oracle separation of the two classes, Theory of Computing 3 (2007), [theoryofcomputing.org/articles/v003a007](https://theoryofcomputing.org/articles/v003a007/).`,
    progress: r`- Bostanci, Huang and Vaikuntanathan give a simpler classical-oracle QMA/QCMA separation and extend it to quantum versus classical advice ([arXiv:2602.09385](https://arxiv.org/abs/2602.09385), February 2026, revised April 2026).
- Natarajan–Nirkhe's distribution-testing separation uses a randomized classical oracle ([Quantum 8, 1377 (2024)](https://quantum-journal.org/papers/q-2024-06-17-1377/)); Ben-David–Kundu's 2024 classical-oracle result restricts adaptivity ([arXiv:2402.00298](https://arxiv.org/abs/2402.00298)). These are important intermediate models, not the unrestricted classical-oracle theorem.
- The first standard classical-oracle separation is due to Bostanci, Haferkamp, Nirkhe and Zhandry: first posted in November 2025, revised in January 2026 and published at STOC 2026 ([arXiv:2511.09551](https://arxiv.org/abs/2511.09551v2)). It strengthens relativized evidence but does not settle the unrelativized question.
- On 2 October 2026 (v1), Cakan constructed a classical oracle relative to which QMA is not contained in QCIP, where a quantum verifier exchanges polynomially many classical messages with an unbounded prover ([arXiv:2610.03648](https://arxiv.org/abs/2610.03648v1)). This strengthens the earlier oracle separation from QCMA to classical interaction.
- On 5 October 2026 (v1), Cakan, Chung, Hung and Yang constructed a classical oracle relative to which $\mathsf{QCMA}\ne\mathsf{ClonableQMA}$ ([arXiv:2610.06740](https://arxiv.org/abs/2610.06740v1)). Even clonable quantum witnesses can therefore beat classical ones relative to a classical oracle, answering a question of Nehoran and Zhandry. The result concerns the mechanism behind relativized separations.
- On 19 November 2026 (v1; posted on the STOC 2027 submission site since 3 November), Cakan constructed a standard classical oracle, with fully adaptive unitary query access, relative to which $\mathsf{P}=\mathsf{BQP}=\mathsf{QCMA}=\mathsf{QCMAH}\subsetneq\mathsf{QMA}$, where $\mathsf{QCMAH}$ is the constant-depth hierarchy of QCMA oracles ([arXiv:2611.26574](https://arxiv.org/abs/2611.26574v1), Theorem 11). The query problem adds noise to codeword–hash pairs; the paper notes that the QMA languages of the earlier QMA/QCMA oracle separations lie in $\mathsf{AM}\subseteq\mathsf{QCMA}^{\mathsf{QCMA}}$. Relative to a further random oracle, several quantum cryptographic primitives exist although $\mathsf{P}=\mathsf{QCMA}$. Quantum proofs can thus help relative to a classical oracle even when classically verifiable quantum computation collapses to $\mathsf{P}$.`,
    residual: r`All these separations are relativized. The unrelativized QMA versus QCMA question remains open.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Classical oracle relative to which P = BQP = QCMA = QCMAH while QMA is not in the constant-depth QCMA hierarchy; relativized, not an unrelativized class separation.", url: "https://arxiv.org/abs/2611.26574v1", date: "2026-11-19", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Classical-oracle separation of ClonableQMA from QCMA; relativized, not an unrelativized class separation.", url: "https://arxiv.org/abs/2610.06740v1", date: "2026-10-05", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Classical-oracle separation of QMA from polynomial-round QCIP; does not separate the unrelativized classes.", url: "https://arxiv.org/abs/2610.03648v1", date: "2026-10-02", version: "v1" },
      { kind: "published", role: "progress", summary: "A standard classical oracle separates QMA from QCMA; the unrelativized equality remains open.", url: "https://arxiv.org/abs/2511.09551v2", version: "v2" }],
    relations: [{ id: "A4", type: "related" }, { id: "A5", type: "related" }, { id: "A10", type: "related" }],
    refs: [
      { label: "Alper Cakan, 'Classical Oracle Separation of QMA from the QCMA Hierarchy and Quantum Cryptography Even When P = QCMA' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.26574v1" },
      { label: "Bostanci, Huang & Vaikuntanathan, 'Separating Quantum and Classical Advice with Good Codes' (2026 preprint)", url: "https://arxiv.org/abs/2602.09385" },
      { label: "Cakan, Chung, Hung & Yang, 'Separating ClonableQMA and QCMA Relative to a Classical Oracle' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.06740v1" },
      { label: "Alper Cakan, 'Separating QMA from QCIP with a Classical Oracle, or, the Power of Quantum Proofs over Classical Interaction for Quantum Verifiers' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.03648v1" },
      { label: "Aaronson & Kuperberg, 'Quantum versus classical proofs and advice', Theory of Computing 3 (2007)", url: "https://theoryofcomputing.org/articles/v003a007/" },
      { label: "Natarajan & Nirkhe, 'A distribution testing oracle separation between QMA and QCMA', Quantum 8, 1377 (2024)", url: "https://quantum-journal.org/papers/q-2024-06-17-1377/" },
      { label: "Ben-David & Kundu, 'Oracle separation of QMA and QCMA with bounded adaptivity' (2024)", url: "https://arxiv.org/abs/2402.00298" },
      { label: "Bostanci, Haferkamp, Nirkhe & Zhandry, 'Separating QMA from QCMA with a classical oracle', STOC 2026", url: "https://arxiv.org/abs/2511.09551v2" },
    ] },

  { id: "A4", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-11-30",
    claimStanding: [
      ["Claim", "Two claimed full solutions of $\\mathsf{QMA}=\\mathsf{QMA}_1$ with finite registers and exact gates. Grewal and Rudolph (arXiv:2609.13032, v1, 11 September 2026) state the Clifford+$T$ corollary. Liu and Vidick (arXiv:2609.15926, v3 of 9 October 2026; v1 posted one day after Grewal–Rudolph) independently prove it over the exact gate set $\\{H,X,\\text{Toffoli},S\\}$ by a different mechanism; the transfer to Clifford+$T$ is a standard step that their paper does not state."],
      ["Publication", "Two arXiv preprints (Grewal–Rudolph at v1, Liu–Vidick at v3); neither is peer reviewed."],
      ["Our reading", "Grewal–Rudolph's main theorem and Clifford+$T$ corollary matched against the question on 8 November 2026. Liu–Vidick v3 read in full on 30 November 2026: Theorem 1.3 gives completeness exactly one and constant soundness over $\\{H,X,\\text{Toffoli},S\\}$. Each of these gates is an exact Clifford+$T$ circuit and bounded-error QMA does not depend on the universal gate set, which gives the statement's model. Neither proof was checked line by line here."],
      ["Lean", "Not formalized."],
      ["Independent assessment", "None found. The two proofs are concurrent and use different mechanisms; each is a separate route, not an assessment of the other."],
    ],
    provenance: [
      { summary: "The authors credit generative AI with the core proof idea and extensive proof and drafting assistance; no model is named. They report subsequent verification, simplification and responsibility.", url: "https://arxiv.org/html/2609.13032v1", version: "v1" },
      { summary: "Liu and Vidick state that large language model tools were used interactively at all stages, from the earliest exploratory research to the final exposition and writing, and that the manuscript was substantially revised by the authors, who remain solely responsible for all claims, proofs and references. Their acknowledgments also record access to OpenAI models through the ChatGPT for Academic Researchers program; no model is named.", url: "https://arxiv.org/abs/2609.15926v3", version: "v3" },
    ],
    title: "Perfect completeness for finite-register QMA",
    statement: r`In the finite-register circuit model with Hadamard, $T$ and CNOT gates and computational-basis initialization/measurement, determine whether $\mathsf{QMA}_1=\mathsf{QMA}$. Here $\mathsf{QMA}_1$ requires acceptance probability exactly one for some witness on every yes-instance.`,
    definition: r`**Perfect completeness** for QMA asks whether every QMA verifier can be replaced by one that accepts some witness with probability exactly one on yes-instances ($\mathsf{QMA}_1$). Ordinary QMA permits completeness error; $\mathsf{QMA}_1$ does not. Exact acceptance is sensitive to the gate convention, so approximate universality alone cannot be used to transfer a perfect-completeness theorem between models.

Aaronson constructed a quantum oracle relative to which $\mathsf{QMA}_1\ne\mathsf{QMA}$, Quantum Inf. Comput. 9 (2009), [arXiv:0806.0450](https://arxiv.org/abs/0806.0450). This is a quantum-oracle obstruction, not a classical-oracle separation and not an equality theorem.`,
    progress: r`- Jeffery and Witteveen prove $\mathsf{QMA}=\mathsf{QMA}^{\infty}=\mathsf{QMA}_1^{\infty}$ when the verifier has their specified infinite-dimensional counter with an efficient shift operation ([arXiv:2506.15551](https://arxiv.org/abs/2506.15551)). The result, posted in June 2025, removes completeness error using an additional infinite register. Truncation also gives stronger finite-dimensional completeness amplification, but not exactly perfect completeness in ordinary finite-register QMA, so this theorem does not answer the finite-register question.`,
    claim: r`**Grewal and Rudolph, [“QMA has perfect completeness”](https://arxiv.org/abs/2609.13032v1)** (arXiv:2609.13032, v1, 11 September 2026).

What it claims:
- $\mathsf{QMA}=\mathsf{QMA}_1$ using finite registers and Hadamard, Toffoli and $X$ gates; no infinite counter is needed.
- An exact-gate corollary covers Clifford+$T$, hence the convention in the statement.
- Quantum 3-SAT consequently becomes QMA-complete.
- The construction relativizes to classical oracles, not arbitrary quantum oracles, so it does not contradict Aaronson's quantum-oracle obstruction.

**Liu and Vidick, [“Achieving perfect completeness for one- and two-message quantum proof systems”](https://arxiv.org/abs/2609.15926v3)** (arXiv:2609.15926, v1 of 14 September 2026, v3 of 9 October 2026), an independent second proof.

What it claims:
- $\mathsf{QMA}=\mathsf{QMA}_1$ for verifiers over the exact gate set $\{H,X,\text{Toffoli},S\}$, with $S=\operatorname{diag}(1,i)$ (Theorem 1.3), together with $\mathsf{QIP}(2)=\mathsf{QIP}(2)_1$ and the corresponding results for two-message Arthur–Merlin systems.
- The v3 proof for QMA uses no clock register. The prover sends a classical label, an exact integer and a quantum state; the verifier builds an exact block encoding of a matrix whose kernel contains the honest witness on yes-instances and whose smallest singular value is at least $1/16$ on no-instances, so soundness is at most $1-1/256$.
- The authors describe the work as concurrent with Grewal–Rudolph, which appeared on arXiv one day earlier: both start from the same unnormalized history vector, but the mechanisms that produce perfect completeness differ.

Caveats:
- Neither preprint is peer reviewed, and no independent assessment of either was found. Hence “Claimed solved” rather than “Solved”.
- Liu and Vidick never mention Clifford+$T$. Their result reaches the statement's model through two standard facts they do not spell out: $H$, $X=HT^4H$, $S=T^2$ and Toffoli are exact Clifford+$T$ circuits, and bounded-error QMA is the same class for every universal gate set.
- Grewal and Rudolph credit generative AI with the core proof idea and extensive proof and drafting assistance, without naming a model; they report subsequent verification and simplification. Liu and Vidick report interactive use of language-model tools at all stages and a substantial revision by the authors.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed finite-register QMA perfect completeness with exact gates, including Clifford+T; addresses A4 directly, pending assessment.", url: "https://arxiv.org/abs/2609.13032v1", date: "2026-09-11", version: "v1" },
      { kind: "preprint", role: "claimed-solution", summary: "Independent second claim, concurrent with Grewal–Rudolph and by a different mechanism: QMA = QMA_1 over the exact gate set {H, X, Toffoli, S} (Theorem 1.3), which gives the Clifford+T model through standard exact synthesis and gate-set independence of bounded-error QMA, a step the paper does not state. Read in full (v3); not peer reviewed.", url: "https://arxiv.org/abs/2609.15926v3", date: "2026-10-09", version: "v3" },
      { kind: "preprint", role: "progress", summary: "Perfect completeness is achievable with a specified infinite counter; this does not settle the ordinary finite-register problem.", url: "https://arxiv.org/abs/2506.15551", date: "2025-06-18", version: "v1" }],
    relations: [{ id: "A3", type: "related" }, { id: "A8", type: "related" }],
    refs: [
      { label: "Grewal & Rudolph, 'QMA has perfect completeness' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.13032v1" },
      { label: "Liu & Vidick, 'Achieving perfect completeness for one- and two-message quantum proof systems' (2026 preprint, v3)", url: "https://arxiv.org/abs/2609.15926v3" },
      { label: "Aaronson, 'On perfect completeness for QMA', Quantum Inf. Comput. 9 (2009)", url: "https://arxiv.org/abs/0806.0450" },
      { label: "Jeffery & Witteveen, 'QMA = QMA1 with an infinite counter' (2025 preprint)", url: "https://arxiv.org/abs/2506.15551" },
    ] },

  { id: "A5", cat: "complexity", horizon: "sharp", status: "improved",
    reviewedAt: "2026-12-15",
    title: "Multiple unentangled quantum proofs",
    statement: r`Determine whether $\mathsf{QMA}(2)=\mathsf{QMA}$, or whether two polynomial-size witnesses promised to be unentangled increase verification power.`,
    definition: r`**QMA(2)** is the class of problems verifiable with two polynomial-size quantum witnesses promised to be unentangled. The verifier may jointly process the two witnesses, but the honest and cheating witnesses must be product across the two prover registers. The product-state optimization underlying this model connects it to separability and tensor optimization.

Harrow and Montanaro showed that polynomially many unentangled witnesses collapse to two, with the usual constant completeness–soundness gap, J. ACM 60 (2013), [arXiv:1001.0017](https://arxiv.org/abs/1001.0017).`,
    progress: r`- Very short proofs require attention to the gap: logarithmic-size protocols with inverse-polynomial gap are not the same claim as the $\widetilde O(\sqrt n)$-size, constant-gap two-witness protocols for NP problems.
- In July 2026, Beckey, Jeronimo and Wu determined the exact worst-case product-test acceptance curve over all product overlaps and finite local dimensions ([arXiv:2607.21477](https://arxiv.org/abs/2607.21477v1)). This settles the low-overlap analysis and strengthens one-shot soundness of a key reduction, without settling the class comparison. Google DeepMind's AI-generated Lean 4 formalization of v1 of this paper, a third-party work, is complete according to its README; it was not rebuilt here ([formal-papers-2026, commit 74af66e](https://github.com/google-deepmind/formal-papers-2026/tree/74af66e0efa81b88015ad1a417c9749fe05e2636/arxiv/2607.21477)).
- In September 2026, Bostanci et al. constructed a quantum oracle separating QMA(2) from QMA ([arXiv:2609.02865](https://arxiv.org/abs/2609.02865v1)). They also prove Watrous's geometric no-disentanglers conjecture (the stronger quantitative Aaronson-et-al. version was refuted) at constant errors $\varepsilon+\delta<1$: an approximate disentangler needs exponentially many input qubits in the number of output qubits. The class separation is relativized; the geometric theorem is not. Neither proves an unrelativized separation.
- On 30 September 2026 (v1), Della Schiava and Mataraarachchi claimed $\mathsf{QMA}(2;h)=\mathsf{QMA}(2)$ for $h=O(\log n)$ shared EPR pairs ([arXiv:2609.39668](https://arxiv.org/abs/2609.39668v3)). The resource is a bounded shared-entanglement budget during witness preparation, not arbitrary entangled witnesses. Larger budgets and the comparison with ordinary QMA remain unresolved.
- On 5 October 2026 (revised 4 November 2026), Grewal, Mutreja and Tomer constructed a classical oracle relative to which $\mathsf{QMA}\ne\mathsf{QMA(2)}$ ([arXiv:2610.06760](https://arxiv.org/abs/2610.06760v2)). Their separable-Hamiltonian problem uses signed edge constraints on a graph. YES instances have zero-energy product states, while NO instances have entangled zero-energy states built from the antisymmetric subspace but no low-energy product states. Compressed-oracle techniques bound QMA verifiers. This answers the classical-oracle version of the question.
- On 14 December 2026 (v1), Jeronimo, Wu and Xu proved a de Finetti theorem in the norm of fully interactive LOCC measurements, which may use any number of rounds and quantum memory. Every $N$-extendible state is within $O(\sqrt{\log d_A/N})$ of a separable state, and the same bounds hold for separable measurements and for measurements with positive partial transpose (PPT) ([arXiv:2612.22902](https://arxiv.org/abs/2612.22902v1)). As a consequence, $\mathsf{QMA}^{\mathsf{LOCC}}(k)=\mathsf{QMA}^{\mathsf{SEP}}(k)=\mathsf{QMA}^{\mathsf{PPT}}(k)=\mathsf{QMA}$ for every polynomially bounded $k\ge2$. Here the condition holds for both the accepting and the rejecting effect of the verifier. Earlier collapses covered only one-way LOCC verifiers. Harrow and Montanaro's verifiers, whose accepting effect alone is separable, already capture $\mathsf{QMA}(2)$, so any advantage of unentangled proofs needs a rejecting effect that is not PPT. The general question is untouched.`,
    residual: r`The unrelativized comparison of QMA(2) with QMA remains open. The general upper bound is $\mathsf{QMA}(2)\subseteq\mathsf{NEXP}$; the intermediate target $\mathsf{QMA(2)}\subseteq\mathsf{EXP}$ is also open.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "De Finetti theorem for fully interactive LOCC, separable and PPT measurements, with the same bound as the one-way case; implies QMA^LOCC(k) = QMA^SEP(k) = QMA^PPT(k) = QMA for polynomial k, with the two-sided condition on the verifier's effects. Restricted verifiers only; not QMA(2) = QMA.", url: "https://arxiv.org/abs/2612.22902v1", date: "2026-12-14", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Classical-oracle separation of QMA from QMA(2) via a signed-edge separable-Hamiltonian problem; relativized, not an unrelativized class separation.", url: "https://arxiv.org/abs/2610.06760v2", date: "2026-11-04", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Logarithmically many shared EPR pairs do not increase QMA(2) in the specified model; not QMA(2)=QMA. Current version v3, 14 October 2026.", url: "https://arxiv.org/abs/2609.39668v3", date: "2026-10-14", version: "v3" },
      { kind: "preprint", role: "progress", summary: "Exact product-test acceptance curve, including the previously open low-overlap regime.", url: "https://arxiv.org/abs/2607.21477v1", date: "2026-07-23", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Quantum-oracle QMA(2)/QMA separation and an unrelativized no-disentanglers theorem at constant errors with epsilon + delta < 1.", url: "https://arxiv.org/abs/2609.02865v1", date: "2026-09-02", version: "v1" },
    ],
    provenance: [
      { summary: "Jeronimo, Wu and Xu report that GPT-6.3 provided a first proof of the LOCC de Finetti theorem. They iterated on it, reorganized it into its modular form, rewrote the manuscript and polished it with Claude. They state that all its de Finetti theorems are formalized in Lean at github.com/Granha/locc_lean; that repository was not public on 15 December 2026.", url: "https://arxiv.org/abs/2612.22902v1", version: "v1" },
      { summary: "Grewal, Mutreja and Tomer report that the original proof was obtained in about ten rounds of interaction with ChatGPT 6 Astra; they verified the arguments independently, revised the proofs and link the original AI-generated manuscript.", url: "https://arxiv.org/abs/2610.06760v1", version: "v1" },
      { summary: "Della Schiava and Mataraarachchi's v3 states that GPT-5.6 Sol, GPT-6 Astra and Claude 5.0 Opus contributed substantially to the research and the manuscript, comparably to a primary human contributor: GPT-5.6 Sol generated the four-witness simulation behind Result 3 from the authors' notes, GPT-6 Astra later found a direct two-witness simulation, interactions with the models led to Results 1 and 2, and GPT-6 Astra's treatment of logarithmic-size witnesses led to Result 4. The authors revised the manuscript in full and take responsibility for the claims. (The v1 statement was shorter.)", url: "https://arxiv.org/abs/2609.39668v3", version: "v3" },
      { summary: "Product-test authors report ChatGPT 5.5 Pro assistance with analysis, ChatGPT/Claude assistance with writing and exploratory Codex-supported Lean work; they report human verification and responsibility for the manuscript.", url: "https://arxiv.org/abs/2607.21477v1", version: "v1" },
      { summary: "The September authors report that ChatGPT 5.6 Sol suggested the central proof idea after prompts about She–Yuen, and that they verified, simplified and developed it. This records their disclosure, not an independent provenance audit.", url: "https://arxiv.org/abs/2609.02865v1", version: "v1" },
    ],
    relations: [{ id: "A3", type: "related" }, { id: "E3", type: "related" }],
    refs: [
      { label: "Jeronimo, Wu & Xu, 'A Quantum de Finetti Theorem for Full LOCC' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.22902v1" },
      { label: "Grewal, Mutreja & Tomer, 'A classical oracle separation between QMA and QMA(2)' (2026 preprint, v2)", url: "https://arxiv.org/abs/2610.06760v2" },
      { label: "Alex Della Schiava, Ranitha Mataraarachchi, 'QMA(2) with Limited Shared Entanglement' (2026 preprint, v3)", url: "https://arxiv.org/abs/2609.39668v3" },
      { label: "Harrow & Montanaro, 'Testing product states, quantum Merlin-Arthur games and tensor optimization', J. ACM 60 (2013)", url: "https://arxiv.org/abs/1001.0017" },
      { label: "Aaronson, Beigi, Drucker, Fefferman & Shor, 'The power of unentanglement', Theory of Computing 5 (2009)", url: "https://theoryofcomputing.org/articles/v005a001/" },
      { label: "Beckey, Jeronimo & Wu, 'An Optimal Analysis of the Product Test' (2026 preprint)", url: "https://arxiv.org/abs/2607.21477v1" },
      { label: "Bostanci et al., 'A quantum oracle separation between QMA(2) and QMA' (2026 preprint)", url: "https://arxiv.org/abs/2609.02865v1" },
    ] },

  { id: "A6", cat: "complexity", horizon: "sharp",
    reviewedAt: "2026-12-10",
    provenance: [
      { summary: "Bafna, Nguyen and Zhang state that none of the ideas were generated by AI and that ChatGPT 5.4 and Claude Opus 4.6 assisted with elementary calculations and parameter choices in several lemmas.", url: "https://arxiv.org/html/2610.04952v1", version: "v1" },
      { summary: "Guo, Cheng, Rebentrost and Pan state that they originated the Gram-trace approach and the idea of combining it with tensor crossing, that Gemini Carbon and OpenAI Astra were used only to assist with the theorem proofs, and that they reviewed and verified all AI-assisted derivations.", url: "https://arxiv.org/abs/2612.15446v1", version: "v1" },
    ],
    title: "Quantum PCP conjecture",
    statement: r`For $H=m^{-1}\sum_{i=1}^{m}h_i$, with fixed locality and local dimension and $0\le h_i\le I$, prove or disprove that distinguishing $\lambda_{\min}(H)\le a$ from $\lambda_{\min}(H)\ge b$ is $\mathsf{QMA}$-hard for some constant promise gap $b-a>0$.`,
    definition: r`**The quantum PCP conjecture**, in its Hamiltonian form, asserts that approximating the ground energy of local Hamiltonians to a constant promise gap in energy density is QMA-hard. The normalization in the statement makes this a constant energy-density approximation problem, or equivalently a constant extensive error for the unnormalized sum. The local terms have finite efficiently specified descriptions. Variants of probabilistically checkable quantum proofs require care about the verifier and reduction model.

The ordinary local-Hamiltonian promise problem is QMA-complete at inverse-polynomial precision, not for exact real-valued energy output. Survey: Aharonov, Arad and Vidick, “The quantum PCP conjecture”, SIGACT News (2013), [arXiv:1309.7495](https://arxiv.org/abs/1309.7495).`,
    progress: r`- Anshu, Breuckmann and Nirkhe proved NLTS: there are bounded-locality Hamiltonian families whose sufficiently low-energy states cannot be prepared by constant-depth local circuits ([arXiv:2206.13228](https://arxiv.org/abs/2206.13228)). Good quantum codes enable that result, but NLTS is weaker than quantum PCP and does not exclude every succinct classical description of a low-energy state.
- Published 2025 work clarifies quantum-PCP definitions (Buhrman, Helsen and Weggemans, [Quantum 9, 1791 (2025)](https://quantum-journal.org/papers/q-2025-07-11-1791/)).
- In October 2025, Bergamaschi, Metger, Vidick and Zhang developed derandomized tensor-product gap amplification under their stated hypotheses ([arXiv:2510.01333](https://arxiv.org/abs/2510.01333)). Neither this nor the 2025 definitional work supplies the complete constant-gap QMA-hardness reduction.
- Gay and Jeronimo proposed a good qLTC construction in September 2026, retained with a rewritten proof in v2 of 2 December, recorded in A7 ([arXiv:2609.20780](https://arxiv.org/abs/2609.20780v2)). Constant local-test soundness for a code Hamiltonian is not a reduction proving QMA-hardness of constant-gap ground-energy approximation, so the claimed A7 resolution is not a proof of quantum PCP.
- On 4 October 2026 (v1; accepted to FOCS 2026), Bafna, Nguyen and Zhang gave a template for locality-preserving gap amplification of local Hamiltonians ([arXiv:2610.04952](https://arxiv.org/abs/2610.04952v1)), modelled on fault-tolerant distributed computation, the high-dimensional-expander classical PCP of Bafna–Minzer–Vyas and the Anshu–Breuckmann–Nguyen circuit-to-Hamiltonian construction. They prove amplification of the combinatorial gap at fixed locality with a moderate increase in local dimension. This is a tool rather than a reduction.
- Guo, Cheng, Rebentrost and Pan (9 December 2026, v1) claim a deterministic classical algorithm that estimates the ground energy of any $k$-local Hamiltonian on $n$ qubits, or on fermions with parity-preserving terms, to additive error $\varepsilon M$ with $\sum_j\|h_j\|\le M<3\sum_j\|h_j\|$, in time $2^{O(n/\sqrt{\log n})}$ and polynomial space at fixed $k$ and $\varepsilon$, with no assumption on degree or geometry ([arXiv:2612.15446](https://arxiv.org/abs/2612.15446v1)). With $0\le h_i\le I$ this is the constant energy-density accuracy of the statement. The result refutes the quantum gap exponential-time hypothesis of Buhrman et al., which asks for time $2^{\Omega(n)}$ even on a quantum computer. The authors do not claim to refute quantum PCP; they deduce that, under a $2^{\Omega(n_0)}$ hardness assumption, no quantum PCP reduction can output $o(n_0\sqrt{\log n_0})$ spins. The quantity is written as a trace of paired products of local filters, a network of $O(kn/\varepsilon^2)$ wires contracted by signed tensor crossing. That contraction theorem, the only source of the subexponential factor, is imported without proof from OpenAI's manuscript refuting the Exponential Time Hypothesis (openai/math, Theorem D.1), from Wu and Wang and from a Hexagon preprint, and its recursion only branches for astronomically large networks ($\lceil\log s\rceil\ge131072$). The paper was read in full; the crossing identity, the second-moment and error estimates were rederived, but the imported contraction theorem was not checked.`,
    residual: r`The complete constant-gap QMA-hardness reduction is still missing. In particular, amplifying the energy gap of the statement above, and alphabet reduction, are not established. If the subexponential ground-energy algorithm of December 2026 holds, a reduction proving the conjecture cannot have linear size under an exponential-time hardness assumption for QMA.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Claimed deterministic classical algorithm estimating the ground energy of any k-local qubit or parity-preserving fermion Hamiltonian to additive error ε times the total interaction strength in time 2^{O(n/√log n)} and polynomial space, refuting the quantum gap exponential-time hypothesis; the subexponential step rests on a tensor-contraction theorem imported from AI-laboratory and AI-authored manuscripts, not reproved. Does not decide quantum PCP. Not peer reviewed.", url: "https://arxiv.org/abs/2612.15446v1", date: "2026-12-09", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Locality-preserving amplification of the combinatorial gap of local Hamiltonians at fixed locality; energy-gap amplification and alphabet reduction are not established, so quantum PCP remains open.", url: "https://arxiv.org/abs/2610.04952v1", date: "2026-10-04", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Related good-qLTC claim, unchanged in scope in v2, supplies no constant-gap QMA-hardness reduction; quantum PCP remains open.", url: "https://arxiv.org/abs/2609.20780v2", date: "2026-12-02", version: "v2" },
      { kind: "published", role: "progress", summary: "NLTS is proved; excluding constant-depth circuit preparation is not the full quantum PCP conjecture.", url: "https://arxiv.org/abs/2206.13228" },
      { kind: "preprint", role: "progress", summary: "Derandomized tensor-product gap amplification advances the amplification toolkit without resolving quantum PCP.", url: "https://arxiv.org/abs/2510.01333" },
    ],
    relations: [{ id: "A7", type: "related" }, { id: "A8", type: "related" }],
    refs: [
      { label: "Bafna, Nguyen & Zhang, 'Gap Amplification for Local Hamiltonians with Combinatorial Soundness' (2026 preprint, v1; accepted to FOCS 2026)", url: "https://arxiv.org/abs/2610.04952v1" },
      { label: "Gay & Jeronimo, 'Asymptotically Good Quantum Locally Testable Codes' (2026 preprint, v2)", url: "https://arxiv.org/abs/2609.20780v2" },
      { label: "Anshu, Breuckmann & Nirkhe, 'NLTS Hamiltonians from good quantum codes', STOC 2023", url: "https://arxiv.org/abs/2206.13228" },
      { label: "Buhrman, Helsen & Weggemans, 'Quantum PCPs: on Adaptivity, Multiple Provers and Reductions to Local Hamiltonians', Quantum 9, 1791 (2025)", url: "https://quantum-journal.org/papers/q-2025-07-11-1791/" },
      { label: "Bergamaschi, Metger, Vidick & Zhang, 'Derandomised tensor product gap amplification for quantum Hamiltonians' (2025 preprint)", url: "https://arxiv.org/abs/2510.01333" },
      { label: "Guo, Cheng, Rebentrost & Pan, 'Classical algorithms for quantum many-body systems in equilibrium' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.15446v1" },
    ] },

  { id: "A7", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-12-03",
    claimStanding: [
      ["Claim", "Two independent claimed full solutions: explicit, unconditional good binary CSS qLTCs with all parameters constant. Gay and Jeronimo (arXiv:2609.20780, v2, 2 December 2026, Theorem 4.14); Chen, Huang, Liu and Tang (arXiv:2609.28028, v1, 23 September 2026, Theorems 1.2 and 6.2), by a Reed–Solomon product-expansion theorem on norm-one evaluation sets."],
      ["Publication", "Two arXiv preprints: Gay–Jeronimo v2 and Chen–Huang–Liu–Tang v1; neither is peer reviewed."],
      ["Our reading", "Gay–Jeronimo v2 read in full on 3 December 2026: Theorem 4.14 retains the unconditional binary CSS claim, and the central local-to-global, interpolation, duality and equivariance implications were reconstructed. The external number-theoretic inputs were not re-proved here. Chen–Huang–Liu–Tang v1 read in full on 30 November 2026: Theorem 1.2 gives bounded row and column weights, constant rate, linear distance and constant soundness on both sides, which implies the statement's soundness condition up to a constant factor; no conjecture is assumed. Neither proof was checked line by line here."],
      ["Lean", "Not formalized."],
      ["Independent assessment", "None found. The two constructions are separate routes, not verifications of each other; the conditional constructions of Bafna–Li–Nguyen and Cohen et al. are further routes."],
    ],
    evidence: [
      { kind: "preprint", role: "progress", summary: "Almost-good qLDPC and quantum locally testable codes with transversal multi-controlled-Z gates; polylogarithmic losses in distance and soundness.", url: "https://arxiv.org/abs/2604.01874v2", date: "2026-07-02", version: "v2" },

      { kind: "preprint", role: "progress", summary: "Good qLTCs conditional on the required lossless cubical complexes; their existence is not established in this manuscript.", url: "https://arxiv.org/abs/2610.00525v2", date: "2026-10-05", version: "v2" },
      { kind: "preprint", role: "claimed-solution", summary: "Claimed explicit polynomial-time good binary CSS qLTCs with constant rate, relative distance, check weight, qubit degree and all-state soundness (v2, Theorem 4.14). Substantial interpolation-proof rewrite and explicit construction algorithm; unconditional scope retained. Full v2 read and central implications reconstructed; no independent certification.", url: "https://arxiv.org/abs/2609.20780v2", date: "2026-12-02", version: "v2" },
      { kind: "preprint", role: "claimed-solution", summary: "Independent second claim: explicit polynomial-time good binary CSS qLTCs (constant rate, linear distance, bounded check weight and qubit degree, constant soundness on both sides) from cubical sheaf complexes on arithmetic quotients of products of Bruhat–Tits trees, via a length-uniform Reed–Solomon product-expansion theorem on norm-one sets. Read in full; proofs not checked line by line; not peer reviewed.", url: "https://arxiv.org/abs/2609.28028v1", date: "2026-09-23", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Separate good-qLTC construction conditional on a Reed–Solomon product-expansion conjecture; Chen, Huang, Liu and Tang claim to prove the required expansion for its parameter family.", url: "https://arxiv.org/abs/2609.26735v1", date: "2026-09-22", version: "v1" },
    ],
    provenance: [
      { summary: "The authors report ChatGPT and Codex assistance with exposition and calculations, including a preliminary Lemma 4.3 developed in a guided GPT-5.5 conversation. They attribute the main ideas to humans and report reviewing the assisted material.", url: "https://arxiv.org/html/2610.00525v1", version: "v1" },
      { summary: "In v2, Gay and Jeronimo attribute the general direction to humans and the primary AI contribution to Sections 11–14: arithmetic realization, norm-one interpolation, Reed–Solomon product expansion and equivariant cosheaves. ChatGPT Pro versions 5–6 were used, with 5.6 and 6 Pro materially helping, also with editing. They state that they verified correctness and take responsibility; Sections 4–10 are based on human ideas following Dinur–Lin–Vidick.", url: "https://arxiv.org/html/2609.20780v2", version: "v2" },
      { summary: "The v1 disclosure also said the paper was released earlier in light of rumours that OpenAI had solved major TCS problems. That release-timing paragraph is absent from v2; this records the earlier disclosure rather than a current mathematical premise.", url: "https://arxiv.org/html/2609.20780v1", version: "v1" },
      { summary: "Bafna, Li and Nguyen state that they prompted GPT 6 to construct quantum LTCs in the Dinur–Lin–Vidick framework assuming the Reed–Solomon product-expansion conjecture; the model's construction uses a variant of that conjecture, which they then studied and traced to the literature. GPT 6 also offered a proof of the conjecture, which the authors did not verify and did not include.", url: "https://arxiv.org/abs/2609.26735v1", version: "v1" },
      { summary: "Chen, Huang, Liu and Tang state that the main construction and technical ideas were generated with GPT-6 Astra on 7 September 2026 and that earlier models (GPT-5.6 Pro and Opus 5) helped rule out edge cases. They link the original AI-generated write-up, and report spending substantial time internalizing, checking and rewriting the proofs.", url: "https://arxiv.org/abs/2609.28028v1", version: "v1" },
    ],
    title: "Good quantum locally testable codes",
    statement: r`Construct stabilizer quantum locally testable codes with constant rate, linear distance, constant check weight and degree, and constant soundness $s>0$. For $m$ checks on $n$ qubits, require $|\operatorname{syn}(E)|/m\ge s\,\min_{F:\operatorname{syn}(F)=0}\operatorname{wt}(EF)/n$ for every Pauli error $E$.`,
    definition: r`**A good quantum locally testable code** (qLTC) is a stabilizer code with constant rate, linear distance, constant check weight and degree, whose checks detect every error in proportion to its distance from the code space (constant soundness). The syndrome counts violated checks. Distance in the soundness inequality is distance to the code space: errors are considered modulo zero-syndrome operators, including logical operators, not just modulo stabilizers. This distinguishes local testability from ordinary error-correction distance.

Panteleev and Kalachev constructed asymptotically good quantum LDPC codes, with constant rate and linear distance, STOC 2022, [doi:10.1145/3519935.3520017](https://doi.org/10.1145/3519935.3520017). Good qLDPC codes and NLTS do not by themselves establish constant local-test soundness, and quantum PCP should not be identified with this particular stabilizer-code construction problem.`,
    progress: r`- Later quantum Tanner constructions provide another route to good qLDPC codes. Earlier fibre-bundle and balanced-product breakthroughs had different parameters and should not all be credited with the full good-code theorem.
- Dinur, Lin and Vidick construct almost-good qLTCs with constant rate, bounded-size checks and inverse-polylogarithmic relative distance and soundness ([arXiv:2402.07476](https://arxiv.org/abs/2402.07476)). This does not reach the simultaneous constant-parameter target.
- Li, Li and Liu (v1 of April 2026; v2 of 2 July 2026) constructed qLDPC and quantum locally testable codes with parameters $[[N,\Theta(N),\tilde\Theta(N)]]$ and soundness $\tilde\Theta(1)$, supporting transversal logical multi-controlled-$Z$ gates ([arXiv:2604.01874](https://arxiv.org/abs/2604.01874v2)). The v2 replaces a cap-product argument the authors found invalid in v1. These are almost good: distance and soundness are polylogarithmically below optimal.
- On 22 September 2026, Bafna, Li and Nguyen obtained good qLTCs conditional on a variant of the Reed–Solomon product-expansion conjecture ([arXiv:2609.26735](https://arxiv.org/abs/2609.26735v1)). This conditional construction is distinct from Gay–Jeronimo's unconditional claim. Chen, Huang, Liu and Tang (below) claim to prove the required product expansion for the norm-one parameter family used in this construction, which would make it unconditional; they describe this as a partial resolution of the general conjecture.
- On 30 September 2026 (v2 of 5 October 2026), Cohen, Leigh, Reiner, Ta-Shma and Tzalik derived good qLTCs from sufficiently imbalanced, two-sided lossless four-dimensional cubical complexes ([arXiv:2610.00525](https://arxiv.org/abs/2610.00525v2)). They explicitly do not construct the required complexes. Their local-to-global expansion theorem supplies another conditional route; it is not an independent verification of Gay–Jeronimo's claim or a proof of quantum PCP.`,
    claim: r`**Gay and Jeronimo, [“Asymptotically Good Quantum Locally Testable Codes”](https://arxiv.org/abs/2609.20780v2)** (v1, 17 September 2026; v2, 2 December 2026).

What it claims:
- Explicit polynomial-time binary CSS families with constant rate, linear distance, bounded check weight and qubit incidence, and constant soundness on all quantum states (v2, Theorem 4.14, formerly Theorem 2.4.3).
- The product-expansion argument is supplied within the manuscript, so the construction is unconditional. V2 replaces the earlier weighted-incidence and regularity route by affine interior interpolation with restriction-rank bounds, and explicitly proves polynomial-time generation in blocklength for fixed local data (Lemma 14.2). The scope is unchanged.
- The full v2 was read and its central proof chain reconstructed in the [3 December review](https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-03-literature-update.md). No decisive gap was identified; this is not independent certification of every proof or its external number-theoretic inputs.

**Chen, Huang, Liu and Tang, [“Cubical Sheaf Complexes with Constant Expansion with Applications to Asymptotically Good qLTCs”](https://arxiv.org/abs/2609.28028v1)** (arXiv:2609.28028, v1, 23 September 2026), an independent second construction.

What it claims:
- Explicit, polynomial-time binary CSS families with constant rate, linear distance, check matrices of bounded row and column weight, and constant soundness for each check matrix (Theorem 1.2, the case $r=4$, $k=2$ of Theorem 6.2, which covers every dimension $r\ge4$ and degree $2\le k\le r-2$). The block lengths form a sparse infinite sequence.
- The main new ingredient is a product-expansion theorem for Reed–Solomon codes evaluated on norm-one subsets of finite fields of characteristic two, with a constant independent of the code lengths (Theorem 5.4, proved in Appendix B). These codes are placed on arithmetic quotients of products of Bruhat–Tits trees, within the local-to-global framework of Dinur, Lin and Vidick, which removes that framework's polylogarithmic losses.
- The theorem covers the parameter family of the Bafna–Li–Nguyen construction, which it would make unconditional. The authors describe their work as concurrent with and independent of Gay and Jeronimo's.

Caveats:
- Neither construction is peer reviewed, and no independent assessment of either was found. Hence “Claimed solved” rather than “Solved”.
- Several proofs of Chen, Huang, Liu and Tang are compressed adaptations of Dinur–Lin–Vidick, and the argument uses as a theorem the sheaf-duality result of another preprint. Their paper was read in full here; its proofs were not checked line by line.
- Chen, Huang, Liu and Tang state that the main construction and technical ideas were generated with GPT-6 Astra, with edge cases from GPT-5.6 Pro and Opus 5, and that they checked and rewrote the proofs.
- The conditional constructions of Bafna–Li–Nguyen and Cohen et al. are separate routes, not verifications.
- Gay and Jeronimo v2 specifically attribute the main AI contribution to the arithmetic, interpolation, product-expansion and equivariance sections, state that they verified correctness and take responsibility, and retain human attribution for the general direction and local-to-global framework. Their current disclosure is recorded below.
- Neither this nor any other code construction alone supplies the constant-gap QMA-hardness reduction required by A6.`,
    relations: [{ id: "A6", type: "related" }, { id: "A18", type: "related" }],
    refs: [
      { label: "Li, Li & Liu, 'Transversal non-Clifford gates on almost-good quantum LDPC and quantum locally testable codes' (2026 preprint, v2)", url: "https://arxiv.org/abs/2604.01874v2" },
      { label: "Itay Cohen, Itai Leigh, Assaf Reiner, Amnon Ta-Shma, Elad Tzalik, 'Good Quantum Locally Testable Codes from Lossless Cubical Complexes' (2026 preprint, v2)", url: "https://arxiv.org/abs/2610.00525v2" },
      { label: "Gay & Jeronimo, 'Asymptotically Good Quantum Locally Testable Codes' (2026 preprint, v2)", url: "https://arxiv.org/abs/2609.20780v2" },
      { label: "Chen, Huang, Liu & Tang, 'Cubical Sheaf Complexes with Constant Expansion with Applications to Asymptotically Good qLTCs' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.28028v1" },
      { label: "Bafna, Li & Nguyen, 'Good Quantum Locally Testable Codes from Product Expansion' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.26735v1" },
      { label: "Panteleev & Kalachev, 'Asymptotically good quantum and locally testable classical LDPC codes', STOC 2022", url: "https://doi.org/10.1145/3519935.3520017" },
      { label: "Dinur, Lin & Vidick, 'Expansion of higher-dimensional cubical complexes with application to quantum locally testable codes', FOCS 2024 (almost-good qLTCs)", url: "https://arxiv.org/abs/2402.07476" },
    ] },

  { id: "A8", cat: "complexity", horizon: "sharp",
    title: "Classical witnesses for commuting local Hamiltonians",
    statement: r`For every fixed locality $k$ and local dimension $d$, is the commuting-projector local-Hamiltonian promise problem in $\mathsf{NP}$? The input has polynomially many commuting $k$-local projectors with finite rational/algebraic descriptions and inverse-polynomially separated ground-energy thresholds; no interaction geometry is assumed.`,
    definition: r`**The commuting local Hamiltonian problem** is the local-Hamiltonian ground-energy problem restricted to pairwise commuting terms. Commuting terms have a common eigenbasis, but a useful eigenstate need not have an obvious efficiently verifiable classical description. Topological order can occur even in frustration-free commuting models, such as the toric code; it does not require frustration.

Bravyi and Vyalyi proved that two-local commuting Hamiltonians are in NP at every fixed local dimension, Quantum Inf. Comput. 5 (2005), [arXiv:quant-ph/0308021](https://arxiv.org/abs/quant-ph/0308021).`,
    progress: r`- Three-local qubit instances are also in NP. Results for four-local qubits, including Schuch's square-lattice case, have geometric hypotheses; they are not blanket theorems for arbitrary four-local interactions.
- Irani and Jiang treat the two-dimensional qutrit setting and factorized two-dimensional interactions ([doi:10.1007/s00220-025-05462-8](https://doi.org/10.1007/s00220-025-05462-8)).
- Bostanci and Hwang (ITCS 2026) prove NP membership for the rank-one two-dimensional case without a local-dimension restriction, and for a specified rank-one three-dimensional family with qudits on edges ([arXiv:2410.10495](https://arxiv.org/abs/2410.10495)).`,
    residual: r`Rank, geometry and local dimension are essential parts of these theorems. General fixed-locality NP membership remains open.`,
    evidence: [{ kind: "published", role: "progress", summary: "ITCS 2026 proves NP membership for specified rank-one 2D and 3D commuting Hamiltonians, not arbitrary commuting local Hamiltonians.", url: "https://drops.dagstuhl.de/storage/00lipics/lipics-vol362-itcs2026/html/LIPIcs.ITCS.2026.25/LIPIcs.ITCS.2026.25.html" }],
    relations: [{ id: "A4", type: "related" }, { id: "A6", type: "related" }],
    refs: [
      { label: "Bravyi & Vyalyi, 'Commutative version of the local Hamiltonian problem and common eigenspace problem', Quantum Inf. Comput. 5 (2005)", url: "https://arxiv.org/abs/quant-ph/0308021" },
      { label: "Irani & Jiang, 'Commuting local Hamiltonian problem on 2D beyond qubits', Commun. Math. Phys. (2025)", url: "https://doi.org/10.1007/s00220-025-05462-8" },
      { label: "Bostanci & Hwang, 'Commuting Local Hamiltonians Beyond 2D', ITCS 2026", url: "https://arxiv.org/abs/2410.10495" },
    ] },

  { id: "A9", cat: "complexity", horizon: "sharp", status: "improved",
    title: "StoqMA versus MA and error amplification",
    statement: r`Determine whether $\mathsf{StoqMA}=\mathsf{MA}$. A central route is to establish general completeness-and-soundness error amplification for StoqMA while preserving the verifier model.`,
    definition: r`**StoqMA** is the Merlin–Arthur class associated with stoquastic Hamiltonians, which have nonpositive off-diagonal matrix elements in a specified basis. Their ground-energy complexity motivates StoqMA, introduced by Bravyi, Bessen and Terhal following the earlier stoquastic-Hamiltonian work of Bravyi, DiVincenzo, Oliveira and Terhal. The known containments include $\mathsf{MA}\subseteq\mathsf{StoqMA}\subseteq\mathsf{QMA}\cap\mathsf{SBP}$ and $\mathsf{SBP}\subseteq\mathsf{AM}$. Absence of a sign problem is not a general efficient-simulation theorem.

This is a sharp class-comparison question. Standard reference: Bravyi, Bessen and Terhal, “Merlin-Arthur games and stoquastic complexity” (2006), [arXiv:quant-ph/0611021](https://arxiv.org/abs/quant-ph/0611021).`,
    progress: r`- Aharonov, Grilo and Liu show that suitable general StoqMA error reduction would imply equality with MA ([Quantum 9, 1853 (2025)](https://quantum-journal.org/papers/q-2025-09-11-1853/)).
- Liu proves soundness-reduction and other restricted results ([arXiv:2011.05733](https://arxiv.org/abs/2011.05733v3)), but the general completeness-amplification obstacle remains.
- In July 2026, Karakashian and Hen proposed vanishing geometric phase (VGP) as a wider Hamiltonian class ([arXiv:2607.18596](https://arxiv.org/abs/2607.18596v1)). They establish StoqMA-completeness of the VGP local-Hamiltonian problem, MA membership of its frustration-free variant, hard-to-stoquastize examples, and PSPACE-completeness of recognizing VGP in their general geometrically local setting. These results refine the landscape without settling StoqMA = MA or general error amplification.
- On 6 November 2026 (v1), Hamoudi, Le Borgne and Teganahally Sridhara proved $\mathsf{MA}\subsetneq\mathsf{StoqMA}$ relative to a classical oracle ([arXiv:2611.08180](https://arxiv.org/abs/2611.08180v1)). The separating problem asks whether a sparse high-girth graph, given by an adjacency-list oracle, has a large or small Perron–Frobenius eigenvalue, a stoquastic ground-energy task. As with any oracle separation, it follows that relativizing techniques cannot prove StoqMA = MA; an error-amplification route to equality would therefore need a non-relativizing step.`,
    residual: r`The unrelativized StoqMA versus MA question, and general error amplification for StoqMA, remain open.`,
    reviewedAt: "2026-11-08",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Classical-oracle separation $\\mathsf{MA}\\subsetneq\\mathsf{StoqMA}$ via a Perron–Frobenius eigenvalue problem on oracle-given sparse high-girth graphs. Relativized; it does not decide the unrelativized equality.", url: "https://arxiv.org/abs/2611.08180v1", date: "2026-11-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "VGP Hamiltonian complexity and recognition results; no resolution of StoqMA versus MA.", url: "https://arxiv.org/abs/2607.18596v1", date: "2026-07-21", version: "v1" }],
    provenance: [
      { summary: "Hamoudi, Le Borgne and Teganahally Sridhara report using ChatGPT 5.6 while searching for a suitable NO-instance construction; it helped identify an NP protocol for an earlier construction.", url: "https://arxiv.org/abs/2611.08180v1", version: "v1" },
    ],
    relations: [{ id: "B11", type: "related" }],
    refs: [
      { label: "Hamoudi, Le Borgne & Teganahally Sridhara, 'Quantum Advantage with Sign-Free Proofs: An Oracle Separation between StoqMA and MA' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.08180v1" },
      { label: "Bravyi, Bessen & Terhal, 'Merlin-Arthur Games and Stoquastic Complexity' (2006)", url: "https://arxiv.org/abs/quant-ph/0611021" },
      { label: "Bravyi, DiVincenzo, Oliveira & Terhal, 'The complexity of stoquastic local Hamiltonian problems', Quantum Inf. Comput. 8 (2008)", url: "https://arxiv.org/abs/quant-ph/0606140" },
      { label: "Aharonov, Grilo & Liu, 'StoqMA vs. MA: the power of error reduction', Quantum 9, 1853 (2025)", url: "https://quantum-journal.org/papers/q-2025-09-11-1853/" },
      { label: "Liu, 'StoqMA meets distribution testing', TQC 2021", url: "https://arxiv.org/abs/2011.05733v3" },
      { label: "Karakashian & Hen, 'Dismantling the Stoquastic Dichotomy' (2026 preprint)", url: "https://arxiv.org/abs/2607.18596v1" },
    ] },

  { id: "A10", cat: "complexity", horizon: "sharp",
    title: "Quantum search-to-decision reductions",
    statement: r`Can a polynomial-time quantum algorithm, with polynomially many coherent queries to a QMA-complete decision oracle, prepare an accepting witness for every yes-instance of a given QMA verifier? Require bounded overall failure probability and inverse-polynomial accuracy, under the standard promise-oracle convention.`,
    definition: r`**A search-to-decision reduction** for QMA would prepare an accepting quantum witness using only an oracle for the corresponding decision problem. Search reduces to decision for SAT by fixing bits of a satisfying assignment. A quantum witness is a state; learning or fixing its amplitudes is not an analogous polynomial-length self-reduction. Oracle access, output accuracy and the underlying verification promise must therefore be stated.

Standard reference: Irani, Natarajan, Nirkhe, Rao and Yuen, “Quantum search-to-decision reductions and the state synthesis problem”, CCC 2022, [arXiv:2111.02999](https://arxiv.org/abs/2111.02999).`,
    progress: r`- Irani, Natarajan, Nirkhe, Rao and Yuen prove that one coherent query to a suitable PP oracle suffices for witness synthesis to inverse-polynomial accuracy, with efficient quantum post-processing.
- They also exhibit a quantum oracle relative to which QMA search does not reduce to QMA decision. The stronger PP upper bound and the relativized QMA obstruction are compatible.`,
    residual: r`The unrelativized QMA-decision-oracle question remains open. It concerns producing a usable accepting state, not returning a classical description of all its amplitudes, and is one precise part of the broader state-synthesis programme.`,
    relations: [{ id: "A3", type: "related" }, { id: "A5", type: "related" }],
    refs: [
      { label: "Irani, Natarajan, Nirkhe, Rao & Yuen, 'Quantum search-to-decision reductions and the state synthesis problem', CCC 2022", url: "https://arxiv.org/abs/2111.02999" },
    ] },

  { id: "A11", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    lean: { url: "https://github.com/physical-superintelligence/aaronson-ambainis", note: "The full conjecture, in Aaronson and Ambainis's normalisation, is formalized in Lean 4 according to PSI; the build was not rerun here." },
    reviewedAt: "2026-12-09",
    claimStanding: [
      ["Claim", "Full solution, with influence at least $\\tfrac{8\\sqrt{15}}{125\\pi^4}\\,\\varepsilon^{5/2}/d^6$ in Aaronson and Ambainis's normalization (Turturean, PSI, announced 6 November 2026)."],
      ["Publication", "GitHub paper with code, then arXiv:2611.09773, still at v1; not peer reviewed."],
      ["Our reading", "Theorem 1.1 and Corollary 1.2 matched against the question on 8 November 2026, including the factor-four change of normalization; the proof was not checked here."],
      ["Lean", "Full claimed solution formalized by PSI, according to the authors; build not rerun here."],
      ["Independent assessment", "No refereed assessment. Blanc, Docter, Strassle and Tan publish an exposition of the proof (arXiv:2611.11626), and Huffstutler, Miloschewsky and Podder a short proof that reproves the ingredient it uses (arXiv:2611.12795); both are unrefereed preprints."],
    ],
    title: "Aaronson–Ambainis influential-variable conjecture",
    statement: r`Do universal constants $c,C>0$ exist such that every multilinear $p:\{-1,1\}^{n}\to[0,1]$ of degree $d\ge1$ and positive variance has some variable $i$ with $\operatorname{Inf}_i(p)\ge c(\operatorname{Var}(p)/d)^C$? Use the uniform measure and $\operatorname{Inf}_i(p)=\mathbb E[(p(x)-p(x^{\oplus i}))^2]/4$.`,
    definition: r`**The Aaronson–Ambainis conjecture** states that every bounded low-degree polynomial on the Boolean cube has a variable whose influence is polynomially related to its variance. Here $x^{\oplus i}$ flips the $i$th sign. The conjecture is an exact analytic statement, independent of implementation costs.

Aaronson and Ambainis show it would imply that a $T$-query quantum algorithm's acceptance probability can be approximated within additive $\varepsilon$ on a $1-\delta$ fraction of uniformly random Boolean inputs using $\operatorname{poly}(T,1/\varepsilon,1/\delta)$ classical queries, Theory of Computing 10 (2014), [theoryofcomputing.org/articles/v010a006](https://theoryofcomputing.org/articles/v010a006/). This simulation consequence concerns acceptance probabilities on most inputs; it is not a worst-case simulation theorem for every promise problem, nor a theorem that a classical algorithm samples the full quantum output distribution.`,
    progress: r`- In August 2026, Blanc, Docter, Strassle and Tan proved an analogous acceptance-probability simulation for $t$ queries in $d$ parallel query rounds, with $t^{O(d^2)}$ classical queries at fixed approximation and failure parameters ([arXiv:2608.19158](https://arxiv.org/abs/2608.19158v1)). The result is accepted at FOCS 2026 (8–11 November 2026). Google DeepMind's AI-generated Lean 4 formalization of v1 of this paper, a third-party work, is complete according to its README; it was not rebuilt here ([formal-papers-2026, commit 74af66e](https://github.com/google-deepmind/formal-papers-2026/tree/74af66e0efa81b88015ad1a417c9749fe05e2636/arxiv/2608.19158)).
- Liu and Mutreja independently established parallel-query simulations with bounded-prefix and constant-round extensions, with different quantitative bounds, already in v1 of 20 August 2026 ([arXiv:2608.20297](https://arxiv.org/abs/2608.20297v2), revised 20 October 2026). Their proof couples uniform oracles and dense oracle distributions; these extensions are not new to v2.
- Constantly many oracle-query rounds are thus a positive restricted case; physical gate depth, unrestricted adaptive queries and sampling advantage are separate notions. These bounded-round results were moved here from A16.
- On 4 September 2026 (v1), Escudero Gutiérrez, Saucedo and Palazuelos proved optimal inequalities for completely bounded polynomials, including an optimal root-influence bound for block-multilinear forms, with improved limitations on quantum query algorithms ([arXiv:2609.05201](https://arxiv.org/abs/2609.05201v1)). The added completely bounded structure does not cover every bounded low-degree polynomial, and the paper restates the general conjecture as open. Google DeepMind's AI-generated Lean 4 formalization of v1 of this paper, a third-party work, is complete according to its README; it was not rebuilt here ([formal-papers-2026, commit 74af66e](https://github.com/google-deepmind/formal-papers-2026/tree/74af66e0efa81b88015ad1a417c9749fe05e2636/arxiv/2609.05201)).
- On 28 September 2026 (v1), Girish, Mittal, Nehoran and Raz proved equivalence of the influential-variable conjecture under the uniform measure, fixed-bias product measures and fixed-density Hamming slices ([arXiv:2609.35327](https://arxiv.org/abs/2609.35327v1)). They separately establish analogous equivalences for the weaker average-input query-simulation conjecture. These reductions transfer the open questions between distributions; they prove neither conjecture.`,
    claim: r`**David Turturean (PSI), [“A proof of the Aaronson–Ambainis conjecture”](https://github.com/physical-superintelligence/aaronson-ambainis/blob/main/paper/aaronson_ambainis_paper.pdf)** (paper and Lean 4 formalization on [GitHub](https://github.com/physical-superintelligence/aaronson-ambainis), announced by Physical Superintelligence on [6 November 2026](https://psi.inc/research/aaronson-ambainis/); posted on arXiv the same day as [arXiv:2611.09773](https://arxiv.org/abs/2611.09773v1), v1 announced 9 November 2026).

What it claims:
- For every real polynomial $p$ of degree at most $d$ with $0\le p\le1$ on $\{0,1\}^N$ and variance at least $\varepsilon>0$, some variable has influence at least $\tfrac{8\sqrt{15}}{125\pi^4}\,\varepsilon^{5/2}/d^6\ge(\varepsilon/d)^7$ in the original Aaronson–Ambainis normalization, $\mathbb E[(p(X)-p(X^{\oplus i}))^2]$. In the statement's normalization with a factor $1/4$, both lower bounds are divided by four. This still gives the conjecture's universal polynomial bound with explicit exponents.
- A Lean 4 formalization (Mathlib) whose top-level statement, defined in a file that imports only Mathlib, is the conjecture in Aaronson and Ambainis's normalisation.
- By Aaronson and Ambainis's reduction, the claim implies that quantum query algorithms can be classically simulated, up to polynomial overhead, on most uniformly random inputs.

Caveats:
- Not peer reviewed, and the Lean build was not rerun here. Hence “Claimed solved” rather than “Solved”.
- PSI states that the proof was found by an internal research system running a non-public Anthropic model; the arXiv version carries the same disclosure.
- Independent engagement (November 2026). Blanc, Docter, Strassle and Tan posted an exposition of the proof, organized in four steps, with weaker exponents than the original (10 November 2026, v1) ([arXiv:2611.11626](https://arxiv.org/abs/2611.11626v1)). Huffstutler, Miloschewsky and Podder give a short proof through their completion framework. Its only input from Turturean's paper is a special case of Turturean's certificate inequality, which they reprove; they also derive the bounded-polynomial influence form (10 November 2026, v1) ([arXiv:2611.12795](https://arxiv.org/abs/2611.12795v1)). Both are preprints by experts outside PSI, not refereed assessments.
- Cakan, Khurana and Tomer (3 December 2026, v1) take Turturean's influence bound with exponents $(5/2,6)$ as an input and prove the strong query-weight conjecture of Blanc, Docter, Strassle and Tan: if every address has small expected query weight, a $q$-query algorithm's acceptance probability is within $\varepsilon$ of its mean except on a $\delta$ fraction of uniform inputs, with only $\log(1/\delta)$ dependence on $\delta$ ([arXiv:2612.06198](https://arxiv.org/abs/2612.06198v1)). As a result, a deterministic classical algorithm estimates the acceptance probability within $\varepsilon$ on all but a $\delta$ fraction of uniform inputs with $O(q^{18}\varepsilon^{-10}\log^{7/2}(1/\delta))$ classical queries, against polynomial dependence on $1/\delta$ before. They apply it to rule out public-key encryption with classical keys in the quantum random oracle model, even with imperfect correctness and quantum ciphertexts. The improvement concerns the simulation; it uses the $(5/2,6)$ influence exponents and does not improve them.
- Bansal, Lovett and Sinha (7 December 2026, v1) prove a Talagrand-type concentration inequality for functions with two-sided certificates of bounded $\ell_1$ norm, governed by averaged certificates ([arXiv:2612.10644](https://arxiv.org/abs/2612.10644v1)). It gives a deterministic decision tree of depth $O(q^6\varepsilon^{-3}\log^2(2/\delta))$ that computes a $q$-query algorithm's acceptance probability within $\varepsilon$ on all but a $\delta$ fraction of uniform inputs, better in every exponent than Cakan, Khurana and Tomer's bound, with corollaries for inputs of high min-entropy or Shannon entropy. The proof imports Turturean's quantitative analogue of Reimer's butterfly lemma without reproving it, so it depends on that lemma but not on the rest of Turturean's argument. It proves the decision-tree simulation form of the conjecture, not an influence bound.`,
    residual: r`If the claim holds, both the influential-variable conjecture and its average-case query-simulation consequence are settled, the latter with polylogarithmic dependence on $1/\delta$. The optimal exponents remain open: averaging dictator functions shows that an exponent of at least 2 on the variance is necessary, and the PSI paper asks whether 2 is achievable. A16 retains the input/output/data-access comparison methods and the historical record; it is not counted as a second conjecture.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed proof of the Aaronson–Ambainis conjecture with influence at least (8√15/(125π⁴))·ε^(5/2)/d⁶, formalized in Lean 4; first released as a GitHub paper with code, then on arXiv; not peer reviewed.", lean: true, url: "https://arxiv.org/abs/2611.09773v1", date: "2026-11-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Talagrand-type concentration from averaged certificates: a deterministic decision tree of depth O(q^6 ε^-3 log²(2/δ)) approximates a q-query acceptance probability on all but a δ fraction of uniform inputs; also the PromiseBPP/PromiseBQP random-oracle equivalence. Imports Turturean's quantitative butterfly lemma without reproving it.", url: "https://arxiv.org/abs/2612.10644v1", date: "2026-12-07", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Proves the Blanc–Docter–Strassle–Tan strong query-weight conjecture from Turturean's (5/2,6) influence bound: deterministic simulation on all but a δ fraction of uniform inputs with O(q^18 ε^-10 log^{7/2}(1/δ)) classical queries; applied to public-key encryption in the quantum random oracle model. Does not change the influence exponents.", url: "https://arxiv.org/abs/2612.06198v1", date: "2026-12-03", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Short independent proof via the completion framework, reproving the special case of Turturean's certificate inequality it uses; also derives the bounded-polynomial influence form.", url: "https://arxiv.org/abs/2611.12795v1", date: "2026-11-10", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Exposition of Turturean's proof by Blanc, Docter, Strassle and Tan, with weaker exponents; an expert reading, not a refereed assessment.", url: "https://arxiv.org/abs/2611.11626v1", date: "2026-11-10", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Optimal completely bounded polynomial inequalities and resulting limits on quantum query algorithms; the general Aaronson–Ambainis conjecture is restated as open.", url: "https://arxiv.org/abs/2609.05201v1", date: "2026-09-04", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Equivalence of uniform, fixed-bias and fixed-density-slice variants, separately for influence and query simulation; the original conjectures remain open.", url: "https://arxiv.org/abs/2609.35327v1", date: "2026-09-28", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Bounded-round acceptance-probability simulation on most uniform inputs, with t^{O(d^2)} classical queries at fixed error parameters; accepted to FOCS 2026.", url: "https://arxiv.org/abs/2608.19158v1", date: "2026-08-19", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Parallel-query simulations with constant-round and bounded-prefix extensions already in v1 (20 August 2026); v2 revised 20 October. Sampling and unrestricted adaptivity are different targets.", url: "https://arxiv.org/abs/2608.20297v2", date: "2026-10-20", version: "v2" },
    ],
    provenance: [
      { summary: "PSI states that a research system developed internally, running instances of a non-public Anthropic model, found the proof and its Lean formalization; the paper is credited to David Turturean (PSI). This is PSI's account.", url: "https://psi.inc/research/aaronson-ambainis/" },
      { summary: "The arXiv version states that its mathematical statements were produced by AI models, instances of a non-public Anthropic model running in a harness that Turturean built at PSI, and that the author prompted such a model to draft the paper, then reviewed and edited it and takes responsibility for its correctness.", url: "https://arxiv.org/abs/2611.09773v1", version: "v1" },
      { summary: "Blanc, Docter, Strassle and Tan state that the proof was shared with them by its discoverer, that Anthropic's public models were used while preparing the exposition, and that they received no compensation from Anthropic or PSI.", url: "https://arxiv.org/abs/2611.11626v1", version: "v1" },
      { summary: "Huffstutler, Miloschewsky and Podder report exploring the completion-framework route with ChatGPT 5.6 and 6 in the preceding months; Turturean's certificate inequality supplied the ingredient they had been missing.", url: "https://arxiv.org/abs/2611.12795v1", version: "v1" },
      { summary: "Escudero Gutiérrez, Saucedo and Palazuelos acknowledge ChatGPT Pro in the proof of Theorem 1.4, obtained in conversations about deriving a junta theorem.", url: "https://arxiv.org/abs/2609.05201v1", version: "v1" },
      { summary: "The authors credit Gemini with the inner-gadget idea in Lemma 3.7 and ChatGPT with other proofs and exposition, reporting material assistance across the technical results and author verification of the content.", url: "https://arxiv.org/html/2609.35327v1", version: "v1" },
      { summary: "Cakan, Khurana and Tomer state that ChatGPT 6-Astra helped reduce the impossibility of public-key encryption in the quantum random oracle model to a strong Aaronson–Ambainis simulation statement, that ChatGPT 6.2-Astra then proved that theorem, and that the paper gives a different, significantly simpler proof, also developed interactively with ChatGPT.", url: "https://arxiv.org/abs/2612.06198v1", version: "v1" },
      { summary: "Bansal, Lovett and Sinha, following the Simons Institute AI+TCS guidelines and without naming the tools, report LLM use in prototyping proofs of some lemmas from the authors' ideas (later simplified by them) and in finding counterexamples and tight examples, and supporting use for wording, LaTeX, figures, bibliography search and proofreading; they state that they verified all arguments and citations.", url: "https://arxiv.org/abs/2612.10644v1", version: "v1" },
      { summary: "Blanc et al. report ChatGPT 5.4 use for literature search, note transcription, proof checking and copyediting; this is an author disclosure, not independent verification of the workflow.", url: "https://arxiv.org/abs/2608.19158v1", version: "v1" },
      { summary: "Liu–Mutreja report that ChatGPT 5.5 Pro, prompted on their Theorem 1.6, suggested key ideas for the proof of their adaptivity extension (Theorem 1.8); they describe the prompting and take responsibility for the proofs.", url: "https://arxiv.org/html/2608.20297v2", version: "v2" },
    ],
    relations: [{ id: "A1", type: "related" }, { id: "A16", type: "related" }],
    refs: [
      { label: "Escudero Gutiérrez, Saucedo & Palazuelos, 'Optimal inequalities for completely bounded polynomials and the limitations of quantum query algorithms' (2026 preprint, v1) (found via the QIQCOP Zoo)", url: "https://arxiv.org/abs/2609.05201v1" },
      { label: "Uma Girish, Kunal Mittal, Barak Nehoran, Ran Raz, 'Distributional Variants of the Aaronson-Ambainis Conjecture' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.35327v1" },
      { label: "Aaronson & Ambainis, 'The need for structure in quantum speedups', Theory of Computing 10 (2014)", url: "https://theoryofcomputing.org/articles/v010a006/" },
      { label: "Turturean (PSI), 'A proof of the Aaronson–Ambainis conjecture' (GitHub paper and Lean 4 formalization, November 2026)", url: "https://github.com/physical-superintelligence/aaronson-ambainis" },
      { label: "Physical Superintelligence, 'A proof of the Aaronson-Ambainis conjecture' (announcement, 6 November 2026)", url: "https://psi.inc/research/aaronson-ambainis/" },
      { label: "Turturean, 'A proof of the Aaronson-Ambainis conjecture' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.09773v1" },
      { label: "Blanc, Docter, Strassle & Tan, 'Proof of the Aaronson-Ambainis Conjecture: An Exposition' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.11626v1" },
      { label: "Huffstutler, Miloschewsky & Podder, 'A short proof of the Aaronson-Ambainis Conjecture via the completion framework' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.12795v1" },
      { label: "Blanc, Docter, Strassle & Tan, 'Quantum Speedups Require Structure or Depth' (2026 preprint; FOCS 2026)", url: "https://arxiv.org/abs/2608.19158v1" },
      { label: "Liu & Mutreja, 'Parallel Quantum Advantage with Limited Adaptivity Requires Structure' (2026 preprint, v2)", url: "https://arxiv.org/abs/2608.20297v2" },
      { label: "Cakan, Khurana & Tomer, 'Impossibility of PKE from Quantum Random Oracles via a Strong Aaronson-Ambainis Simulation Theorem' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.06198v1" },
      { label: "Bansal, Lovett & Sinha, 'An Average-Case Talagrand Inequality with Applications to Quantum Speedups' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.10644v1" },
    ] },

  { id: "A12", cat: "complexity", horizon: "sharp", status: "improved",
    title: "Approximate average-case hardness for BosonSampling",
    statement: r`Prove average-case approximate hardness for complex-Gaussian permanents, together with a robust reduction strong enough to rule out polynomial-time classical sampling within inverse-polynomial total-variation error for standard BosonSampling under standard worst-case complexity assumptions.`,
    definition: r`**BosonSampling** asks to sample the photon-detection pattern of identical photons sent through a random linear-optical interferometer. Its output probabilities involve squared permanents of interferometer submatrices, and appropriate submatrices approach Gaussian matrices in the relevant hiding regime.

The Aaronson–Arkhipov route to approximate-sampling hardness needs average-case approximate permanent hardness and anticoncentration, not merely worst-case hardness or exact probability evaluation. Standard reference: Aaronson and Arkhipov, “The computational complexity of linear optics”, Theory of Computing 9 (2013), [arXiv:1011.3245](https://arxiv.org/abs/1011.3245).`,
    progress: r`- In July 2026, Koehler and Leung claimed the full permanent anticoncentration conjecture via a complex-Gaussian small-ball estimate ([arXiv:2607.20329](https://arxiv.org/abs/2607.20329v1)). This closes that ingredient at preprint level. Exact-sampling consequences under noncollapse assumptions should not be substituted for the approximate target.
- In August 2026, Shou, Gorshkov, Galitski and Miller proved the Gaussian-BosonSampling hiding conjecture with $K$ equally squeezed inputs in the regime $N=o(\sqrt K)$, where $N$ is the detected-photon number ([arXiv:2608.19314](https://arxiv.org/abs/2608.19314v1)). Go, Jeong and Oh established average-case hardness of probability estimation for threshold and parity BosonSampling in a linear-mode regime ([arXiv:2608.24008](https://arxiv.org/abs/2608.24008v1)). Neither proves the stated approximate-sampling theorem for standard BosonSampling.
- In September 2026, Zhao proved quantitative hiding bounds and anticoncentration for hafnians of Gaussian transpose-Gram and independent complex symmetric Gaussian matrices, the Gaussian-BosonSampling counterpart of the permanent anticoncentration step, with parts formalized in Lean ([arXiv:2609.01008](https://arxiv.org/abs/2609.01008v2), [arXiv:2610.00112](https://arxiv.org/abs/2610.00112v1)).
- On 21 October 2026 (v1), Go and Jeong gave a polynomial-time classical sampler for lossy BosonSampling whenever a constant fraction of the $N$ input photons survives, in the fixed-loss model with uniformly random loss and in the uniform-transmission model at any fixed transmission rate, within total-variation error $\varepsilon$ with high probability over Haar-random interferometers ([arXiv:2610.27065](https://arxiv.org/abs/2610.27065v1)). This extends the provably simulable regime from $O(\sqrt{\varepsilon N})$ surviving photons to linear survival.
- Between 3 and 6 November 2026 (v1), two further preprints extended this picture. Lim covers any fixed nonzero uniform loss rate, for Fock-state and equally squeezed Gaussian inputs ([arXiv:2611.01434](https://arxiv.org/abs/2611.01434v1)). Angrisani and Mhiri cover fixed thermal or pure loss, and also fermion sampling with magic inputs ([arXiv:2611.08444](https://arxiv.org/abs/2611.08444v1)).`,
    residual: r`Approximate average-case permanent hardness, with a reduction robust enough for the sampling statement, remains open for ideal, noiseless BosonSampling. Additive average-case hardness of squared hafnians, the Gaussian-BosonSampling analogue, also remains open.

The loss results concern lossy experiments, not the ideal problem. They bound where noisy experiments can claim hardness and narrow the robustness that any hardness reduction for noisy BosonSampling could offer.`,
    reviewedAt: "2026-11-08",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Explicit total-variation hiding bound for Gaussian BosonSampling uniformly over the number of squeezed inputs, and relative-accuracy routes via local hafnian bounds.", url: "https://arxiv.org/abs/2609.01008v2", date: "2026-09-11", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Center-uniform small-ball bounds for Gaussian hafnians, giving anticoncentration for the independent complex symmetric Gaussian ensemble; an ingredient, not a hardness theorem.", url: "https://arxiv.org/abs/2610.00112v1", date: "2026-09-09", version: "v1" },

      { kind: "preprint", role: "progress", summary: "Polynomial-time classical simulation of lossy BosonSampling at any constant surviving fraction over Haar-random interferometers; a simulability result for lossy experiments, not a hardness theorem for the ideal problem.", url: "https://arxiv.org/abs/2610.27065v1", date: "2026-10-21", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Efficient average-case classical sampling for Fock and equally squeezed Gaussian BosonSampling at any fixed nonzero uniform loss rate. A noisy regime.", url: "https://arxiv.org/abs/2611.01434v1", date: "2026-11-03", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Unified polynomial-time simulation of boson and fermion sampling under fixed thermal or pure loss, at inverse-polynomial total-variation error over Haar-random interferometers. A noisy regime.", url: "https://arxiv.org/abs/2611.08444v1", date: "2026-11-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Claims the complex-Gaussian permanent anticoncentration conjecture; approximate average-case hardness is still missing.", url: "https://arxiv.org/abs/2607.20329v1", date: "2026-07-22", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Hiding theorem for Gaussian BosonSampling with equally squeezed inputs in the stated N = o(sqrt K) regime.", url: "https://arxiv.org/abs/2608.19314v1", date: "2026-08-19", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Average-case probability-estimation hardness for threshold/parity variants, not a general approximate-sampling theorem.", url: "https://arxiv.org/abs/2608.24008v1", date: "2026-08-25", version: "v1" },
    ],
    provenance: [
      { summary: "Zhao states responsibility for the mathematical content and reports GPT-5.6 Sol and GPT-6 Astra Ultra assistance with literature search, restructuring, algebraic checks, figures and LaTeX and Lean preparation.", url: "https://arxiv.org/abs/2610.00112v1", version: "v1" },
{ summary: "Shou et al. report GPT-5.5 Thinking/Pro and GPT-5.6 Sol use for proof ideas, methods, checking and proofreading, and say they wrote the paper and checked every result and proof.", url: "https://arxiv.org/abs/2608.19314v1", version: "v1" },
      { summary: "Go and Jeong state that generative AI assisted with analytical cross-checks and editing, and that they reviewed all outputs and take responsibility.", url: "https://arxiv.org/html/2610.27065v1", version: "v1" },
      { summary: "Lim reports obtaining the main results personally, with GPT-6 and Fable 5.1 used under the author's direction to explore and sharpen arguments, check calculations and edit text.", url: "https://arxiv.org/abs/2611.01434v1", version: "v1" },
      { summary: "Angrisani and Mhiri report using ChatGPT (GPT-5.2 through 6 Astra) to identify the polynomial basis and literature, prove technical results and draft parts of the manuscript.", url: "https://arxiv.org/abs/2611.08444v1", version: "v1" }],
    relations: [{ id: "A13", type: "related" }],
    refs: [
      { label: "Zhao, 'Uniform Hiding and Two Routes to Relative Accuracy in Gaussian Boson Sampling' (2026 preprint, v2)", url: "https://arxiv.org/abs/2609.01008v2" },
      { label: "Zhao, 'Local Anticoncentration for Gaussian Boson Sampling via Conditional Wishart Geometry' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.00112v1" },
      { label: "Lim, 'Boson sampling is fragile to loss' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.01434v1" },
      { label: "Angrisani & Mhiri, 'Polynomial-time classical simulation of boson and fermion sampling under thermal loss' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.08444v1" },
      { label: "Aaronson & Arkhipov, 'The computational complexity of linear optics', Theory of Computing 9 (2013)", url: "https://arxiv.org/abs/1011.3245" },
      { label: "Koehler & Leung, 'Anticoncentration of the Permanent in Ginibre Ensembles' (2026 preprint)", url: "https://arxiv.org/abs/2607.20329v1" },
      { label: "Shou et al., 'Proof of the hiding conjecture for Gaussian boson sampling with an arbitrary number of squeezed input modes' (2026 preprint)", url: "https://arxiv.org/abs/2608.19314v1" },
      { label: "Go, Jeong & Oh, 'Threshold and Parity BosonSampling in the Linear-Mode Regime' (2026 preprint)", url: "https://arxiv.org/abs/2608.24008v1" },
      { label: "Go & Jeong, 'Polynomial-Time Classical Simulation of BosonSampling under Any Constant-Fraction Photon Loss' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.27065v1" },
    ] },

  { id: "A13", cat: "complexity", horizon: "sharp",
    evidence: [
      { kind: "preprint", role: "progress", summary: "Hardness transition for noisy random circuit sampling, conditional on the ideal average-case hardness conjecture.", url: "https://arxiv.org/abs/2607.20804v1", date: "2026-07-23", version: "v1" },
    ],
    reviewedAt: "2026-11-08",
    title: "Approximate hardness of random-circuit sampling",
    statement: r`Consider $n$ qubits on a square grid, with $n^3$ layers cycling through the four horizontal/vertical even/odd matchings and independent Haar-random two-qubit gates. Prove that a polynomial-time classical sampler within total-variation distance $1/n$ of the ideal output on at least a $1-1/n$ fraction of these circuits would collapse the polynomial hierarchy, using only standard worst-case complexity assumptions.`,
    definition: r`**Random-circuit sampling** asks to sample the computational-basis output of a random quantum circuit applied to the all-zero state. For finite input, each sampled gate in the statement is specified to operator-norm precision $2^{-n^3}$ using polynomially many bits. This deliberately deep benchmark fixes the ensemble, precision, error and success fraction; a shallower depth or a constant-error theorem is a distinct stronger target.

Standard reference: Bouland, Fefferman, Nirkhe and Vazirani, “On the complexity and verification of quantum random circuit sampling”, Nat. Phys. 15 (2019), [arXiv:1803.04402](https://arxiv.org/abs/1803.04402).`,
    progress: r`- Bouland, Fefferman, Nirkhe and Vazirani give worst-to-average reductions for exact output probabilities.
- Movassagh's Cayley-path approach strengthens robustness at high precision ([arXiv:1909.06210](https://arxiv.org/abs/1909.06210)).
- Anticoncentration is available for suitable sufficiently deep ensembles.
- On 23 July 2026 (v1), Go, Oh and Jeong showed, assuming average-case $\#\mathsf P$-hardness for ideal output probabilities, an architecture-general hardness bound on noisy random-circuit sampling ([arXiv:2607.20804](https://arxiv.org/abs/2607.20804v1)). That conjecture is a missing ingredient for the sampling-hardness statement here, rather than the statement itself.`,
    residual: r`The missing ingredient is hardness at an approximation scale strong enough for the total-variation sampling reduction, not exact arithmetic alone.

Noisy experimental output distributions are separate targets. Classical simulation results at constant noise strength have assumptions on the noise, depth, circuit ensemble and approximation criterion; they are not a universal theorem for every noisy quantum circuit. The question above is for ideal circuits.`,
    relations: [{ id: "A12", type: "related" }, { id: "A11", type: "related" }],
    refs: [
      { label: "Go, Oh & Jeong, 'Hardness and Complexity Transition of Noisy Random Circuit Sampling' (2026 preprint, v1)", url: "https://arxiv.org/abs/2607.20804v1" },
      { label: "Bouland, Fefferman, Nirkhe & Vazirani, 'On the complexity and verification of quantum random circuit sampling', Nat. Phys. 15 (2019)", url: "https://arxiv.org/abs/1803.04402" },
      { label: "Movassagh, 'Quantum supremacy and random circuits' (2019 preprint, v4 2020)", url: "https://arxiv.org/abs/1909.06210" },
    ] },

  { id: "A14", cat: "complexity", horizon: "sharp",
    title: "Graph isomorphism in BQP",
    statement: r`Does graph isomorphism on $n$-vertex graphs admit a uniform polynomial-time bounded-error quantum algorithm?`,
    definition: r`**Graph isomorphism** asks whether two graphs are related by a vertex relabelling. It is in NP, with neither a polynomial-time classical algorithm nor NP-completeness known.

Babai's quasipolynomial-time classical algorithm is the comparison baseline, not a proof that a polynomial-time quantum algorithm is unnecessary or impossible: Babai, “Graph isomorphism in quasipolynomial time”, STOC 2016, [arXiv:1512.03547](https://arxiv.org/abs/1512.03547).`,
    progress: r`- The hidden-subgroup route uses permutation groups. Hallgren, Moore, Rötteler, Russell and Sen show that extracting useful information from the relevant coset states requires joint measurements on $\Omega(n\log n)$ states, matching an information-theoretic upper bound ([J. ACM 57 (2010)](https://www.cse.psu.edu/~sjh26/multireg.pdf)). This excludes single- and few-register approaches in that model. It does not prove that every sufficiently joint measurement has superpolynomial implementation complexity, or that all quantum approaches fail.`,
    residual: r`The target is a uniform bounded-error quantum algorithm whose running time is polynomial in the number $n$ of vertices on all pairs of $n$-vertex graphs. Babai's quasipolynomial-time classical algorithm does not provide it, and neither do polynomial-time algorithms, classical or quantum, restricted to special graph families.`,
    relations: [{ id: "A15", type: "related" }],
    refs: [
      { label: "Hallgren, Moore, Rötteler, Russell & Sen, 'Limitations of quantum coset states for graph isomorphism', J. ACM 57 (2010)", url: "https://www.cse.psu.edu/~sjh26/multireg.pdf" },
      { label: "Babai, 'Graph isomorphism in quasipolynomial time', STOC 2016", url: "https://arxiv.org/abs/1512.03547" },
    ] },

  { id: "A15", cat: "complexity", horizon: "programme", status: "improved",
    reviewedAt: "2026-12-08",
    title: "Quantum complexity of specified lattice regimes",
    statement: r`Determine the quantum running-time frontier for search and decision LWE with explicitly specified dimension $n$, modulus $q$, error distribution and sample access, and for SVP/CVP with stated approximation factor. A focal LWE regime has polynomial modulus and inverse-polynomial relative Gaussian error; hardness must be assessed for each concrete parameter family.`,
    definition: r`**Learning With Errors** (LWE) samples have the form $(a,\langle a,s\rangle+e\bmod q)$; decision LWE distinguishes these from uniform, while search LWE recovers the secret. The noise width, modulus, number of samples and algebraic structure are part of the problem. Plain LWE, module/ring variants, and worst-case approximate lattice problems should not be treated as interchangeable.

Regev's reduction relates suitable LWE regimes to worst-case approximate lattice problems using quantum computation, J. ACM 56 (2009), [arXiv:2401.03703](https://arxiv.org/abs/2401.03703). It is a conditional hardness reduction, not a quantum algorithm breaking LWE.`,
    progress: r`- Known quantum techniques can improve exponential running-time constants, so “no quantum improvement” would be too strong; such improvements are different from a polynomial-time algorithm.
- Anthropic's paper “Galactic quasi-polynomial quantum algorithms for integral and module lattices” (GitHub release of 30 November 2026, not peer reviewed) gives quantum algorithms over $\mathbb{Z}[x]/(x^n+1)$, $n$ a power of two, with running time quasi-polynomial in $n$ for module rank $k\le\log^{O(1)}n$: SVP, SIVP and CVP within $O(kn)$ on module lattices, and search Module-LWE with a short secret for a uniform matrix, prime moduli of polynomial size and noise ratios $\sigma/q<n^{-1/2}$ (Theorem 9.1; time $2^{C(k^2\log n+k^4)^2}$). It also approximates SVP on cyclotomic ideals within a polynomial factor. Earlier quantum algorithms for ideals reached only $\exp(\tilde O(\sqrt n))$ factors (Biasse–Song; Cramer, Ducas and Wesolowski). The authors state that the algorithms are not practical for ML-KEM or ML-DSA, and that for lattices without module structure they give no sub-exponential bound for LWE or SIS. The main theorems are formalized in Lean 4.`,
    residual: r`The running-time frontier must be determined for each concrete parameter family. Security conclusions require the exact parameter family and reduction; the safety or failure of deployed cryptographic schemes does not follow from the unresolved broad programme.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Quasi-polynomial-time quantum algorithms for module lattices of polylogarithmic rank over power-of-two cyclotomic rings: SVP, SIVP and CVP within O(kn), and random search Module-LWE with short secret, polynomial prime modulus and noise ratio below n^-1/2. Main theorems formalized in Lean 4 on a quantum word-RAM model; no bound for plain LWE or arbitrary lattices. GitHub release, not peer reviewed.", url: "https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/lattices", date: "2026-11-30" },
    ],
    provenance: [
      { summary: "The lattices release states that the results were discovered by an internal research Claude model and that the Lean formalization was written by AI models; the papers carry no named human authors. Its main statements (132, of which 81 for the galactic-algorithms paper) are checked by Comparator from the three standard axioms over the release's own quantum word-RAM model; the build was not replayed here. The release is not maintained and does not accept contributions.", url: "https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/lattices" },
    ],
    relations: [{ id: "A2", type: "related" }, { id: "A14", type: "related" }, { id: "A22", type: "related" }],
    refs: [
      { label: "Regev, 'On lattices, learning with errors, random linear codes, and cryptography', J. ACM 56 (2009; arXiv deposit 2024)", url: "https://arxiv.org/abs/2401.03703" },
      { label: "Anthropic, 'Galactic quasi-polynomial quantum algorithms for integral and module lattices' (GitHub release, November 2026)", url: "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf" },
    ] },

  { id: "A16", cat: "complexity", horizon: "programme", status: "improved",
    archive: { kind: "merged", targets: ["A11"], reason: "The precise query-simulation conjecture and bounded-round advances are consolidated in A11. The remaining model-comparison discussion is retained as methods background, not a second independently counted problem." },
    title: "Comparing quantum speedups: models and query structure",
    statement: r`Methods background: compare algorithms only after fixing input preparation, data access, allowed oracle queries, output format, accuracy, success probability and computational resources. The concrete open influential-variable question is A11.`,
    definition: r`**Comparing quantum speedups** requires fixing input preparation, data access, allowed oracle queries, output format, accuracy, success probability and computational resources before comparing algorithms.

Aaronson's “Read the fine print” explains the role of state preparation, condition numbers and readout in proposed linear-algebra speedups, Nat. Phys. 11 (2015), [doi:10.1038/nphys3272](https://doi.org/10.1038/nphys3272). Such examples motivate explicit resource accounting, not a universal test for all future quantum algorithms.`,
    progress: r`- Tang's classical recommendation algorithm shows how granting analogous classical sampling access can remove a claimed exponential advantage in that specific model ([arXiv:1807.04271](https://arxiv.org/abs/1807.04271)).
- In August 2026, Blanc, Docter, Strassle and Tan simulated acceptance probabilities of $t$-query, $d$-round quantum algorithms on most uniformly random inputs using $t^{O(d^2)}$ classical queries at fixed errors ([arXiv:2608.19158](https://arxiv.org/abs/2608.19158v1)). Liu and Mutreja independently established constant-round and limited-adaptivity results ([arXiv:2608.20297](https://arxiv.org/abs/2608.20297v2)). Here “round” means parallel oracle-query round, not arbitrary physical gate depth. The results do not simulate every output distribution or every worst-case input.`,
    residual: r`The full statements, the open influential-variable conjecture and the author-reported disclosures are recorded under A11.`,
    relations: [{ id: "A11", type: "parent" }, { id: "A1", type: "related" }, { id: "N10", type: "related" }],
    refs: [
      { label: "Tang, 'A quantum-inspired classical algorithm for recommendation systems', STOC 2019", url: "https://arxiv.org/abs/1807.04271" },
      { label: "Aaronson, 'Read the fine print', Nat. Phys. 11 (2015)", url: "https://doi.org/10.1038/nphys3272" },
      { label: "Blanc, Docter, Strassle & Tan, 'Quantum Speedups Require Structure or Depth' (2026 preprint, v1)", url: "https://arxiv.org/abs/2608.19158v1" },
      { label: "Liu & Mutreja, 'Parallel Quantum Advantage with Limited Adaptivity Requires Structure' (2026 preprint, v2)", url: "https://arxiv.org/abs/2608.20297v2" },
    ] },

  { id: "A17", cat: "complexity", horizon: "incremental", status: "improved",
    reviewedAt: "2026-12-09",
    title: "Quantum state certification with local measurements",
    statement: r`Given a full classical description of an arbitrary reference state $\sigma$ and copies of an unknown $N$-qubit state $\rho$, determine the optimal copy complexity of testing $\rho=\sigma$ versus $\|\rho-\sigma\|_1\ge\varepsilon$, with success at least $2/3$, using adaptive single-qubit Pauli measurements and no entangling measurements within or across copies. Seek matching instance-dependent bounds and the accompanying classical running time.`,
    definition: r`**Quantum state certification** asks to test whether copies of an unknown state equal a known reference state or are far from it in trace distance. A full reference-state description can itself be exponentially long in $N$; computational costs must count its input length. Rank, spectrum and the reference eigenbasis relative to the allowed local measurements can matter. This concrete certification target is distinct from estimating an unknown state's spectral functional or learning many observable expectations.

Haah, Harrow, Ji, Wu and Yu establish sample-optimal tomography bounds in their collective-measurement model, IEEE Trans. Inf. Theory 63 (2017), [arXiv:1508.01797](https://arxiv.org/abs/1508.01797).`,
    progress: r`- In August 2026, Wang gave a framework with nearly tight lower bounds for entropy, closeness and spectrum estimation and for rank testing ([arXiv:2608.02600](https://arxiv.org/abs/2608.02600v3)); its 8 September 2026 v3 adds Schmidt-rank and MPS testing and is retitled as a unified complexity framework for quantum property testing; v4 appeared on 29 October 2026.
- In August 2026, Acharya, Dharmavarapu, Liu and Yu nearly determined mixedness testing under single-qubit Pauli measurements, with $\widetilde\Theta((\sqrt{10})^N/\varepsilon^2)$ copies ([arXiv:2608.18839](https://arxiv.org/abs/2608.18839v1)); their 21 September 2026 v2 adds fixed-Pauli-protocol bounds; v4 (4 November 2026) adds deterministic-protocol results. The maximally mixed reference is a benchmark, not a solution for every reference state or measurement trade-off.
- In August 2026, Stempin, Llorens and Huber disproved the fractional-colouring conjecture proposed as a route to universal triply efficient Pauli shadow tomography ([arXiv:2608.20113](https://arxiv.org/abs/2608.20113v1)). This rules out that route, not every possible algorithm. Google DeepMind's AI-generated Lean 4 formalization of v1 of this paper, a third-party work, is complete according to its README; it was not rebuilt here ([formal-papers-2026, commit 74af66e](https://github.com/google-deepmind/formal-papers-2026/tree/74af66e0efa81b88015ad1a417c9749fe05e2636/arxiv/2608.20113)).
- Between 4 and 9 September 2026 (v1), two adjacent tomography benchmarks appeared. Keskin, Luo, Majid and Radzihovsky claim a lower bound which, with the earlier upper bound, gives tight arbitrary-state copy complexity $\Theta(\max\{d^3/(\sqrt{k}\varepsilon^2),d^2/\varepsilon^2\})$ for every $k$ and sufficiently small $\varepsilon$, when measurements act on at most $k$ fresh copies, with classical adaptivity but no quantum memory between blocks ([arXiv:2609.05718](https://arxiv.org/abs/2609.05718v1)). Nayak and Zhou claim the rank-$r$ refinement $\Theta((dr/\varepsilon^2)\max\{1,r/\sqrt{t}\})$ with at most $t$ jointly measured copies, for sufficiently small error and constant success probability ([arXiv:2609.10514](https://arxiv.org/abs/2609.10514v1)). These permit entangling measurements and reconstruct an unknown state; neither settles arbitrary-reference certification with single-qubit Pauli measurements.
- On 9 September 2026, Zhang et al. gave shallow phase shadows for stabilizer-state fidelity estimation ([arXiv:2609.10408](https://arxiv.org/abs/2609.10408v1)). The constant-depth implementation assumes all-to-all connectivity, mid-circuit measurements and classical feedforward; without auxiliary systems the stated depth is logarithmic. Its entangling readout and restricted observables do not remove the measurement restrictions of the statement or the earlier obstruction to a universal Pauli-shadow route.`,
    residual: r`Under adaptive single-qubit Pauli measurements without entangling measurements, matching upper and lower bounds are known only for the maximally mixed reference, at $\widetilde\Theta((\sqrt{10})^N/\varepsilon^2)$ copies up to logarithmic factors. Still missing are, first, the dependence on the reference state $\sigma$: matching instance-dependent bounds in terms of its rank, spectrum and eigenbasis relative to the Pauli measurements, including pure and stabilizer references; second, the exact dependence on $\varepsilon$ and on $N$ for every reference, without hidden logarithmic factors; and third, the classical running time, counted against the possibly exponential input length of $\sigma$. The tight tomography rates with entangled multi-copy blocks and the stabilizer-fidelity protocols with entangling readout use stronger measurement models and do not transfer.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Matching tomography lower bound for adaptive fresh-copy blocks with no quantum memory between blocks; entangling block measurements are allowed.", url: "https://arxiv.org/abs/2609.05718v1", date: "2026-09-04", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Claimed optimal rank-dependent tomography rate with bounded-copy joint measurements; not single-qubit Pauli certification.", url: "https://arxiv.org/abs/2609.10514v1", date: "2026-09-09", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Stabilizer-fidelity estimation with entangling readout; constant depth uses all-to-all connectivity, auxiliary resources, mid-circuit measurements and feedforward.", url: "https://arxiv.org/abs/2609.10408v1", date: "2026-09-09", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Unified lower-bound framework for spectral-functional estimation and rank/Schmidt-rank/MPS testing (v3); task-specific hypotheses still apply.", url: "https://arxiv.org/abs/2608.02600v3", date: "2026-09-08", version: "v3" },
      { kind: "preprint", role: "progress", summary: "Nearly tight single-qubit Pauli mixedness-testing copy complexity; arbitrary-reference certification remains a separate target.", url: "https://arxiv.org/abs/2608.18839v1", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Counterexamples close the proposed universal fractional-colouring route to triply efficient Pauli shadow tomography.", url: "https://arxiv.org/abs/2608.20113v1", version: "v1" },
    ],
    provenance: [
      { summary: "Keskin and coauthors report GPT-5.6 Sol through OpenAI Codex assistance with the main ideas and proof strategies. They state that they refined and verified the material and take responsibility for claims, proofs and citations.", url: "https://arxiv.org/html/2609.05718v1", version: "v1" },
      { summary: "Nayak and Zhou report GPT-5.5 and GPT-5.6 Sol assistance with crucial Fisher-information lemmas and a Gaussian reformulation of earlier upper-bound algorithms. They attribute the rank-dependent analysis to themselves and state that they independently verified all arguments and references.", url: "https://arxiv.org/html/2609.10514v1", version: "v1" },
      { summary: "Wang's v3 reports large language models used throughout as research and writing tools, to brainstorm ideas and explore proof strategies, with portions of the text redrafted with AI assistance in all sections; the author reviewed and validated all claims, proofs and citations and takes responsibility. (v2 named ChatGPT 5.5/5.6 for proof strategies and calculations.)", url: "https://arxiv.org/html/2608.02600v3", version: "v3" },
      { summary: "Stempin, Llorens and Huber state that GPT Sol 5.6 was used to derive their main results, Theorems A and B, and that they verified and contextualized all results.", url: "https://arxiv.org/html/2608.20113v1", version: "v1" },
    ],
    relations: [{ id: "E3", type: "related" }, { id: "A11", type: "related" }],
    refs: [
      { label: "Keskin, Luo, Majid & Radzihovsky, 'Tight Lower Bounds for State Tomography with Limited Entanglement' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.05718v1" },
      { label: "Nayak & Zhou, 'Optimal Low-Rank Quantum State Tomography with Bounded-Sample Joint Measurements' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.10514v1" },
      { label: "Zhang, You, Qin, Li, Eisert & Zhou, 'Constant-depth global shadow estimation' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.10408v1" },
      { label: "Haah, Harrow, Ji, Wu & Yu, 'Sample-optimal tomography of quantum states', IEEE Trans. Inf. Theory 63 (2017)", url: "https://arxiv.org/abs/1508.01797" },
      { label: "Wang, 'A Unified Complexity Framework for Quantum Property Testing' (2026 preprint, v3; v2 titled 'A Lower Bound Framework for Quantum Functional Estimation')", url: "https://arxiv.org/abs/2608.02600v3" },
      { label: "Acharya, Dharmavarapu, Liu & Yu, 'Near-Optimal Mixedness Testing with Pauli Measurements' (2026 preprint, v1 reviewed; v2 of 21 September 2026 adds fixed-Pauli-protocol bounds; v4 of 4 November 2026 adds deterministic protocols)", url: "https://arxiv.org/abs/2608.18839v1" },
      { label: "Stempin, Llorens & Huber, 'Counterexamples to the fractional coloring conjecture for triply efficient shadow tomography' (2026 preprint)", url: "https://arxiv.org/abs/2608.20113v1" },
    ] },

  { id: "A18", cat: "complexity", horizon: "programme", status: "improved",
    reviewedAt: "2026-10-26",
    title: "Fault tolerance with budgeted correlated noise",
    statement: r`For explicitly budgeted spatially/temporally correlated or adversarial noise, establish fault-tolerance thresholds and space-time overhead bounds for two- or three-dimensional local architectures. Specify local dimension, strength/correlation or per-step corruption budget, logical width and depth, total failure probability $\varepsilon$, and classical decoding time; aim for qubit implementations with useful constants.`,
    definition: r`**Fault-tolerance threshold theorems** show that quantum computation can be made reliable when physical noise is weak enough. They cover local stochastic noise and several non-Markovian models with quantitative locality or norm bounds; unrestricted adversarial noise is not correctable. The open programme is to identify which bounded correlations remain tolerable while keeping geometry, decoding and total overhead implementable.

Standard reference for correlated noise: Aharonov, Kitaev and Preskill, “Fault-tolerant quantum computation with long-range correlated noise”, PRL 96 (2006), [arXiv:quant-ph/0510231](https://arxiv.org/abs/quant-ph/0510231).`,
    progress: r`- In August 2026, Breuckmann, Golowich and Vazirani allowed a globally correlated adversary to corrupt up to $N^{1-o(1)}$ physical qudits per time step ([arXiv:2608.16857](https://arxiv.org/abs/2608.16857v2)). Their construction uses polynomial space, subpolynomial multiplicative depth overhead and, after recursive composition, constant local dimension. Reducing an unbounded alphabet is therefore not the remaining generic problem. The theorem (v2 of 30 September 2026, with minor expository edits) is accepted at FOCS 2026 (8–11 November 2026), together with its classical companion by Anshu, Breuckmann, Golowich, Nguyen and Vazirani, which tolerates almost-linearly many adversarially corrupted bits per time step and yields PCPs for NP from a detect-only variant ([arXiv:2608.16860](https://arxiv.org/abs/2608.16860v1)). Acceptance records peer review of the stated theorems.
- Bharti, Haug and Tanggara give a logarithmic reliability contribution to memory space-time cost ([arXiv:2608.26272](https://arxiv.org/abs/2608.26272v1)): fixed small logical registers and sufficiently wide amortized computations have different relative-overhead conclusions.
- Gong and Hu's self-calibration theorem applies to their structured control-error and local-convexity setting, not all correlated noise ([arXiv:2608.05686](https://arxiv.org/abs/2608.05686v2)).
- Decoding milestones also need model labels. Bazzi and Khater prove, assuming $\mathsf P\ne\mathsf{NP}$, polynomial additive inapproximability gaps for minimum-weight Pauli decoding of surface/toric codes under depolarizing noise, and separate X/Z decoding for their colour-code setting ([arXiv:2608.17109](https://arxiv.org/abs/2608.17109v3)); this does not make the usual independent-error surface-code matching problem NP-hard. Krishnamoorthy et al. express CSS degenerate maximum-likelihood decoding through partition functions and give statistical certificates, or exact certificates when suitable estimators are available ([arXiv:2608.25545](https://arxiv.org/abs/2608.25545v1)). Neither supplies an unconditional efficient optimal decoder for every CSS code.`,
    residual: r`Small-qubit architectures, quantitative constants and space overhead remain the open part of the programme.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Adversarial fault tolerance with per-step corruption budget, polynomial space and constant alphabet after recursion; v2 (30 September 2026) makes minor expository edits; accepted to FOCS 2026.", url: "https://arxiv.org/abs/2608.16857v2", date: "2026-09-30", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Classical compiler tolerating almost-linearly many adversarially corrupted bits per time step, with PCPs for NP from a detect-only variant; a classical result accepted to FOCS 2026.", url: "https://arxiv.org/abs/2608.16860v1", date: "2026-08-17", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Memory reliability lower bound; fixed-width overhead and wide-register amortization must be distinguished.", url: "https://arxiv.org/abs/2608.26272v1", date: "2026-08-26", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Efficient syndrome-based calibration in the stated control-error model and local-convexity regime.", url: "https://arxiv.org/abs/2608.05686v2", date: "2026-08-20", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Minimum-weight decoding inapproximability for specific code/noise models; not a hardness result for independent-X/Z surface-code matching.", url: "https://arxiv.org/abs/2608.17109v3", date: "2026-08-25", version: "v3" },
      { kind: "preprint", role: "progress", summary: "Statistical decoding certification and estimator-dependent exact certificates; no universal fast optimal-decoding theorem.", url: "https://arxiv.org/abs/2608.25545v1", date: "2026-08-26", version: "v1" },
    ],
    provenance: [
      { summary: "Breuckmann et al. report that proofs and writing are their own, with ChatGPT used for final-draft typographical and presentation checks.", url: "https://arxiv.org/html/2608.16857v2", version: "v2" },
      { summary: "Bharti et al. disclose generative-AI assistance with ideation, editing, organization and preparation of parts of the manuscript.", url: "https://arxiv.org/abs/2608.26272v1", version: "v1" },
      { summary: "Gong–Hu acknowledge ChatGPT/Claude for proof-idea discussions and presentation, retaining responsibility for the proofs and results.", url: "https://arxiv.org/abs/2608.05686v2", version: "v2" },
      { summary: "Bazzi–Khater report reviewed ChatGPT assistance with editing, notation and literature search.", url: "https://arxiv.org/abs/2608.17109v3", version: "v3" },
      { summary: "Krishnamoorthy et al. disclose large-language-model use for text optimization.", url: "https://arxiv.org/abs/2608.25545v1", version: "v1" },
    ],
    relations: [{ id: "A6", type: "related" }, { id: "A7", type: "related" }, { id: "O5", type: "related" }],
    refs: [
      { label: "Aharonov & Ben-Or, 'Fault-tolerant quantum computation with constant error', STOC 1997", url: "https://arxiv.org/abs/quant-ph/9611025" },
      { label: "Aharonov, Kitaev & Preskill, 'Fault-tolerant quantum computation with long-range correlated noise', PRL 96 (2006)", url: "https://arxiv.org/abs/quant-ph/0510231" },
      { label: "Terhal, 'Quantum error correction for quantum memories', Rev. Mod. Phys. 87 (2015)", url: "https://arxiv.org/abs/1302.3428" },
      { label: "Breuckmann, Golowich & Vazirani, 'Fault-Tolerant Quantum Computation with Adversarial Errors' (2026 preprint, v2; accepted to FOCS 2026)", url: "https://arxiv.org/abs/2608.16857v2" },
      { label: "Anshu, Breuckmann, Golowich, Nguyen & Vazirani, 'Classical Adversarial Fault-Tolerance and PCPs' (2026 preprint, v1; accepted to FOCS 2026)", url: "https://arxiv.org/abs/2608.16860v1" },
      { label: "Bharti, Haug & Tanggara, 'Fault-tolerant quantum computation cannot be achieved with constant spacetime overhead' (2026 preprint)", url: "https://arxiv.org/abs/2608.26272v1" },
      { label: "Gong & Hu, 'Provably Efficient Self-Calibrating Quantum Fault Tolerance' (2026 preprint)", url: "https://arxiv.org/abs/2608.05686v2" },
      { label: "Bazzi & Khater, 'Hardness of approximation for minimum-weight decoding of two-dimensional topological quantum codes' (2026 preprint)", url: "https://arxiv.org/abs/2608.17109v3" },
      { label: "Krishnamoorthy et al., 'Certified decoding of quantum LDPC codes' (2026 preprint)", url: "https://arxiv.org/abs/2608.25545v1" },
    ] },

  { id: "A19", cat: "complexity", horizon: "sharp", status: "improved",
    reviewedAt: "2026-11-08",
    provenance: [
      { summary: "Mantri reports that discussions with GPT-6.1 Sol and GPT-6 Astra contributed substantially to developing the proof of Theorem 1.7 and assisted with the Appendix B argument, and that Claude Opus helped draft and revise the exposition.", url: "https://arxiv.org/abs/2610.37635v1", version: "v1" },
      { summary: "Holler and Natarajan report ChatGPT assistance with representation analysis and Claude assistance with circuits, several proof ideas, review and writing; they take responsibility for all content.", url: "https://arxiv.org/html/2609.38060v1", version: "v1" },
      { summary: "Bouland, Huang, Natarajan, Shalit and Tal credit ChatGPT 6 Astra with an initial one-sided proof idea; interactions and their own discussions led to the two-sided Forrelation argument. They report verification, simplification and responsibility.", url: "https://arxiv.org/html/2609.25680v1", version: "v1" },
      { summary: "Aaronson, Natarajan, Tal and Villanyi report using Claude (Opus 4.6 Extended) and ChatGPT (Extended Thinking) to assist with preparing figures and understanding prior work.", url: "https://arxiv.org/abs/2604.11952v1", version: "v1" },
    ],
    title: "Noncryptographic classical verification of BQP",
    statement: r`Does every BQP decision problem admit an interactive proof with one polynomial-time honest quantum prover and a probabilistic polynomial-time classical verifier, using polynomially many rounds of classical messages, completeness at least $2/3$ and soundness at most $1/3$ against an unrestricted cheating prover? Require no computational hardness assumption, trusted quantum setup or additional noncommunicating prover.`,
    definition: r`**Classical verification of quantum computation** asks whether a classical verifier can check, through classical interaction, the BQP computation of an efficient quantum prover. The verifier must be genuinely classical and the honest prover efficient. The inclusion $\mathsf{BQP}\subseteq\mathsf{IP}=\mathsf{PSPACE}$ alone does not provide an efficient honest prover. Conversely, a protocol sound only against efficient quantum cheats does not meet the information-theoretic soundness target stated here.

Mahadev's classical-verification protocol is a landmark positive result with computational soundness under a quantum-hard lattice assumption, FOCS 2018, [arXiv:1804.01082](https://arxiv.org/abs/1804.01082). Protocols with a small trusted quantum verifier or multiple separated provers solve different resource models.`,
    progress: r`- In April 2026, Aaronson, Natarajan, Tal and Villanyi proved $\mathsf{BQP}^{O}\subseteq\mathsf{MIP}^{O}$ for every classical oracle $O$ ([arXiv:2604.11952](https://arxiv.org/abs/2604.11952v1)). This is progress in a relativized multi-prover model and explicitly motivates noncryptographic verification, but does not construct the single efficient prover protocol sought here.
- On 22 September 2026 (v1), Bouland, Huang, Natarajan, Shalit and Tal constructed an oracle relative to which $\mathsf{BQP}\not\subseteq\mathsf{IP}$, using Forrelation ([arXiv:2609.25680](https://arxiv.org/abs/2609.25680v1)). In that oracle model, polynomial-query classical verification with polynomial communication fails even with an unbounded prover. This rules out fully relativizing approaches, not unrelativized classical verification.
- On 29 September 2026 (v1), Holler and Natarajan obtained single-prover classical verification with total resources quasilinear in the delegated circuit size, up to security-parameter and logarithmic factors ([arXiv:2609.38060](https://arxiv.org/abs/2609.38060v1)). Their main theorem assumes subexponential LWE hardness against nonuniform quantum adversaries and gives computational soundness. It improves the cryptographic benchmark without meeting the unrestricted-cheater, assumption-free target.
- On 27 October 2026 (v1), Mantri gave a public-coin interactive proof with a classical polynomial-time verifier, an efficient quantum honest prover, perfect completeness and soundness error at most $1/4$ ([arXiv:2610.37635](https://arxiv.org/abs/2610.37635v1)). It applies, relative to a classical oracle, to a recursive Fourier-sampling variant that is decided exactly in quantum polynomial time and lies outside the polynomial hierarchy. This shows that oracle barriers like the one above do not block every hard quantum language. It is still relativized and covers one language rather than all of BQP.`,
    residual: r`The unrelativized question remains open; a non-relativizing construction remains possible.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Relative to a classical oracle, classical verification with an efficient quantum prover and unconditional soundness for one BQP language outside the polynomial hierarchy. Not all of BQP; relativized.", url: "https://arxiv.org/abs/2610.37635v1", date: "2026-10-27", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Quasilinear-resource classical verification under subexponential quantum LWE hardness, with computational soundness.", url: "https://arxiv.org/abs/2609.38060v1", date: "2026-09-29", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Oracle separation BQP not contained in IP gives a barrier to relativizing verification protocols, not an unrelativized impossibility theorem.", url: "https://arxiv.org/abs/2609.25680v1", date: "2026-09-22", version: "v1" },
      { kind: "published", role: "progress", summary: "Mahadev achieves classical verification with computational soundness under a lattice hardness assumption; the assumption-free target is stronger.", url: "https://arxiv.org/abs/1804.01082" },
      { kind: "preprint", role: "progress", summary: "Relativizing multi-prover containment for BQP with classical oracles, not efficient single-prover noncryptographic verification.", url: "https://arxiv.org/abs/2604.11952v1", date: "2026-04-13", version: "v1" },
    ],
    relations: [{ id: "A1", type: "related" }, { id: "A3", type: "related" }, { id: "A10", type: "related" }],
    refs: [
      { label: "Mantri, 'Classical Verification of Quantum Computation Beyond the Polynomial Hierarchy' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.37635v1" },
      { label: "Finn Holler, Anand Natarajan, 'Classical Verification of Quantum Computation with Quasilinear Resources, from Compiled Nonlocal Games' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.38060v1" },
      { label: "Bouland, Huang, Natarajan, Shalit & Tal, 'BQP ⊆ IP Does Not Relativize' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.25680v1" },
      { label: "Mahadev, 'Classical Verification of Quantum Computations', FOCS 2018", url: "https://arxiv.org/abs/1804.01082" },
      { label: "Aaronson, Natarajan, Tal & Villanyi, 'A Relativizing MIP for BQP' (2026 preprint, v1; v2 of 5 October 2026)", url: "https://arxiv.org/abs/2604.11952v1" },
    ] },

  { id: "A20", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    lean: { url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/lean/docs/274.md", note: "OpenAI reports a Lean formalization of the main bounded-error parity lower bound with zero-initialized ancillary qubits. The build was not rerun here." },
    reviewedAt: "2026-12-09",
    claimStanding: [
      ["Claim", "Full solution, in a stronger bounded-error form: no $\\mathsf{QAC}^0$ circuit beats random guessing on parity by a fixed margin (OpenAI Math Release manuscript, dated 24 September 2026). Gao, Ji and Liu, Kintali, Grier, Morris and Vasconcelos, and Gretta and Joshi give self-contained proofs of the same theorem."],
      ["Publication", "OpenAI's GitHub release (unchanged since 6 October 2026), ECCC TR26-258 (18 October 2026) and Kintali's web page (version of 20 October 2026); none is on arXiv or peer reviewed."],
      ["Our reading", "Kintali's simplification read in full and checked step by step on 26 November 2026, with no gap found. On 9 December 2026 the exposition of Grier, Morris and Vasconcelos was read in full and its proof of the localization theorem checked step by step, with no gap found; Gretta and Joshi's rewrite was read in full without re-verifying every exponent. The OpenAI and Gao–Ji–Liu proofs were not checked here."],
      ["Lean", "Main bounded-error lower bound, with zero-initialized ancillas, formalized by OpenAI, according to OpenAI; build not rerun here."],
      ["Independent assessment", "No refereed assessment. Four self-contained re-derivations by authors outside OpenAI: Gao–Ji–Liu and Kintali, and on arXiv (8 December 2026) Grier–Morris–Vasconcelos and Gretta–Joshi; Sun and Wang (arXiv:2611.34803) use the localization theorem as a black box."],
    ],
    title: "Parity is not in QAC0",
    statement: r`Prove that no family of polynomial-size, constant-depth $\mathsf{QAC}^0$ circuits (arbitrary single-qubit gates and generalized Toffoli gates, with polynomially many ancillas initialized to $|0\rangle$) outputs $\mathrm{PARITY}_n(x)=x_1\oplus\cdots\oplus x_n$ with certainty on every input $x\in\{0,1\}^n$.`,
    definition: r`**The class** $\mathsf{QAC}^0$ is the class of polynomial-size, constant-depth quantum circuits built from arbitrary single-qubit gates and generalized Toffoli gates, the quantum analogue of $\mathsf{AC}^0$. Classically, parity is famously outside $\mathsf{AC}^0$.

Moore showed that parity and fanout are equivalent up to constant-depth reductions, so the question is equally whether constant-depth quantum circuits can implement fanout: Moore, “Quantum circuits: fanout, parity, and counting” (1999), [arXiv:quant-ph/9903046](https://arxiv.org/abs/quant-ph/9903046).`,
    progress: r`- Circuits with two layers of multi-qubit gates cannot even approximate parity, while depth-three circuits cannot compute it exactly, regardless of size (Rosenthal, [arXiv:2008.07470](https://arxiv.org/abs/2008.07470); Joshi, Tal, Vasconcelos and Wright, STOC 2026, [arXiv:2512.14643](https://arxiv.org/abs/2512.14643)).
- Strong lower bounds hold when ancillas are restricted (Nadimpalli, Parham, Vasconcelos and Yuen, [arXiv:2311.09631](https://arxiv.org/abs/2311.09631); Anshu, Dong, Ou and Yao, [arXiv:2410.06499](https://arxiv.org/abs/2410.06499)).
- Gretta, Gupta and Joshi (FOCS 2026) proved that parity $\notin\mathsf{QAC}^0$ is equivalent to a Fourier-concentration property of $\mathsf{QAC}^0$, and that inverse-polynomial correlation with parity can be amplified to exact computation ([arXiv:2604.02793](https://arxiv.org/abs/2604.02793v2)).
- Sun and Wang (25 November 2026, v1) use the localization theorem of the claimed proof as a black box ([arXiv:2611.34803](https://arxiv.org/abs/2611.34803v1)). With Pauli twirling and backward layer peeling they approximate the acceptance operator of any polynomial-width $\mathsf{QAC}^0$ circuit, in operator norm, by an advice-independent operator of sublinear Pauli degree on a designated register. Combined with Sherstov's approximate-degree lower bound, this gives explicit linear-size monotone depth-2 CNFs on which every $\mathsf{QAC}^0$ circuit with arbitrary quantum advice has only inverse-polynomial advantage, so $\mathsf{AC}^0\not\subseteq\mathsf{BQAC}^0/\mathsf{qpoly}$ in the single-copy, single-output model. They also note that the localization bound extends the parity lower bound to arbitrary quantum advice. These results depend on the claimed proof and do not assess it.
- Two expositions posted on 8 December 2026 re-derive OpenAI's proof and extend it. Grier, Morris and Vasconcelos give a self-contained proof of the localization theorem and deduce that parity stays hard with polynomial-size quantum advice and with coherent indexing gates, and that $\mathsf{QAC}^0$ cannot implement strong pseudorandom unitaries ([arXiv:2612.13040](https://arxiv.org/abs/2612.13040v1)). Gretta and Joshi show that a depth-$d$ circuit with $s$ multi-qubit gates and any ancilla state can be compressed, preserving its channel on the target qubits, to depth $O(d)$ with $\mathrm{poly}(d)(1+s/d)^d$ ancillas, so that, with OpenAI's theorem, parity remains out of reach with polynomially many multi-qubit gates and arbitrarily large quantum advice. They also make OpenAI's bound explicit: at depth $d$, exact parity needs $n^{C_d(\log n/\log\log n)^{1/(2^{d+1}-2)}}$ qubits, so polynomially many qubits require depth $\Omega(\log\log\log n)$ ([arXiv:2612.13584](https://arxiv.org/abs/2612.13584v1)). Both rest on the claimed proof, which each re-proves.`,
    claim: r`**OpenAI, [“Product-projection localization and the QAC0 parity lower bound”](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Product-projection-localization-and-the-QAC0-parity-lower-bound-September-24-2026/paper.pdf)** (OpenAI Math Release on GitHub, public 6 October 2026, not on arXiv).

**Gao, Ji and Liu, [“A simplified proof of PARITY ∉ QAC0”](https://eccc.weizmann.ac.il/report/2026/258/)** (ECCC TR26-258, 18 October 2026).

**Kintali, [“PARITY ∉ QAC0 (via Polarization and Direct Induction)”](https://github.com/shivakintali/shivakintali.github.io/blob/55042dd8e6b118d5bbd390ededb8a0d4ebc832ee/papers/Parity.pdf)** (note dated 17 October 2026, posted on the author's web page; version of 20 October 2026).

What it claims:
- For every fixed depth and polynomially many qubits, no $\mathsf{QAC}^0$ circuit achieves success probability $1/2+\varepsilon$ on every input, for any fixed $\varepsilon>0$ and all large $n$. This implies the exact statement above.
- Gao, Ji and Liu give a self-contained simplified proof of the same theorem, a self-contained simplification of OpenAI's proof by independent authors.
- Kintali gives a second self-contained simplification (13 pages): polarization writes each conjugated product projection as a combination of product projections with total weight at most $18^k$, so the lower-depth localization bound applies term by term and OpenAI's low-count propagation step is not needed. OpenAI's localization statement, Chebyshev filter and inverse-circuit bootstrap are retained.

Caveats:
- The original proof and two simplified self-contained versions by independent authors; none is peer reviewed. Hence “Claimed solved” rather than “Solved”. Kintali's version was read in full and checked step by step for the 26 November 2026 review without finding a gap; this is an internal check, not peer review.
- OpenAI lists itself as author and states that an internal OpenAI model produced the manuscript collection. Its scope note reports the main positive-advantage parity lower bound formalized in Lean; the build was not rerun here.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", lean: true, summary: "Claimed proof that PARITY is not in QAC0, in the strong form that no constant-depth polynomial-size circuit beats random guessing by a fixed margin on all inputs; OpenAI GitHub manuscript, pending assessment.", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Product-projection-localization-and-the-QAC0-parity-lower-bound-September-24-2026/paper.pdf", date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "claimed-solution", summary: "Self-contained simplified proof of the OpenAI theorem; independent engagement, not peer reviewed.", url: "https://eccc.weizmann.ac.il/report/2026/258/", date: "2026-10-18" },
      { kind: "preprint", role: "claimed-solution", summary: "Second self-contained simplification of the OpenAI proof, replacing the low-count propagation step by a polarization expansion of the one-layer conjugation; note on the author's web page, not peer reviewed.", url: "https://github.com/shivakintali/shivakintali.github.io/blob/55042dd8e6b118d5bbd390ededb8a0d4ebc832ee/papers/Parity.pdf", date: "2026-10-17" },
      { kind: "preprint", role: "claimed-solution", summary: "Self-contained exposition and re-derivation of OpenAI's localization theorem and parity lower bound by independent authors; new consequences with quantum advice and coherent indexing gates, and no strong pseudorandom unitaries in QAC0. Not peer reviewed.", url: "https://arxiv.org/abs/2612.13040v1", date: "2026-12-08", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Ancilla compression to depth O(d) with poly(d)(1+s/d)^d ancillas for s multi-qubit gates; with OpenAI's theorem, parity stays out of QAC0 with polynomially many multi-qubit gates and arbitrary quantum advice. Explicit size rate for exact parity (depth Ω(log log log n) with poly(n) qubits); depends on the claimed proof, which it re-proves.", url: "https://arxiv.org/abs/2612.13584v1", date: "2026-12-08", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Downstream use of the claimed localization theorem: advice-independent sublinear-degree operator approximation of QAC0 acceptance operators, giving AC0 ⊄ BQAC0/qpoly (single copy, single output); depends on the claimed proof.", url: "https://arxiv.org/abs/2611.34803v1", date: "2026-11-25", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Equivalence of PARITY not in QAC0 with Fourier concentration of QAC0, and amplification of weak correlation to exact computation (FOCS 2026).", url: "https://arxiv.org/abs/2604.02793v2", date: "2026-08-25", version: "v2" },
    ],
    provenance: [
      { summary: "OpenAI lists itself as author and states that an internal OpenAI model produced the manuscript collection. Its Lean scope note reports a formalization of the main parity lower bound; this is the author's account, not an independently rerun build.", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/README.md" },
      { summary: "Kintali states that his contribution is the use of polarization in the reflection expansion, and that he prompted Claude and ChatGPT to apply this idea to simplify OpenAI's proof, worked out details interactively and verified them manually.", url: "https://github.com/shivakintali/shivakintali.github.io/blob/55042dd8e6b118d5bbd390ededb8a0d4ebc832ee/papers/Parity.pdf" },
      { summary: "Sun and Wang state that their proofs took shape through discussions with ChatGPT, in which they explored and refined approaches, and that ChatGPT and Gemini helped draft and revise the manuscript; they take responsibility for the claims, proofs and text.", url: "https://arxiv.org/abs/2611.34803v1", version: "v1" },
      { summary: "Grier, Morris and Vasconcelos acknowledge the use of GPT 6 in understanding the OpenAI proof, writing the exposition and developing the proofs of the new results of their Section 7.", url: "https://arxiv.org/abs/2612.13040v1", version: "v1" },
      { summary: "Gretta and Joshi state that the insights and text are theirs; they used GPT models (Sol, Astra) to solve recurrences, check their rewrite of the OpenAI proof and formalize definitions, and one counterexample construction (Example 4) was generated and verified by GPT Astra Pro.", url: "https://arxiv.org/abs/2612.13584v1", version: "v1" },
    ],
    relations: [{ id: "A16", type: "related" }],
    refs: [
      { label: "Joshi, Tal, Vasconcelos & Wright, 'Improved Lower Bounds for QAC0', STOC 2026 (found via the QIQCOP Zoo)", url: "https://arxiv.org/abs/2512.14643" },
      { label: "Moore, 'Quantum Circuits: Fanout, Parity, and Counting' (1999)", url: "https://arxiv.org/abs/quant-ph/9903046" },
      { label: "Rosenthal, 'Bounds on the QAC0 Complexity of Approximating Parity', ITCS 2021", url: "https://arxiv.org/abs/2008.07470" },
      { label: "Nadimpalli, Parham, Vasconcelos & Yuen, 'On the Pauli Spectrum of QAC0', STOC 2024", url: "https://arxiv.org/abs/2311.09631" },
      { label: "Gretta, Gupta & Joshi, 'Parity ∉ QAC0 ⟺ QAC0 is Fourier-Concentrated' (FOCS 2026; preprint v2)", url: "https://arxiv.org/abs/2604.02793v2" },
      { label: "OpenAI, 'Product-projection localization and the QAC0 parity lower bound' (OpenAI Math Release manuscript, dated 24 September 2026; public 6 October 2026)", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Product-projection-localization-and-the-QAC0-parity-lower-bound-September-24-2026/paper.pdf" },
      { label: "Gao, Ji & Liu, 'A simplified proof of PARITY ∉ QAC0', ECCC TR26-258 (18 October 2026)", url: "https://eccc.weizmann.ac.il/report/2026/258/" },
      { label: "Grier, Morris & Vasconcelos, 'How OpenAI Proved Parity ∉ QAC0 and the State of Quantum Circuit Complexity' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.13040v1" },
      { label: "Gretta & Joshi, 'The Source of the Power and Limitations of QAC0' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.13584v1" },
      { label: "Kintali, 'PARITY ∉ QAC0 (via Polarization and Direct Induction)' (note dated 17 October 2026, author's web page; version of 20 October 2026)", url: "https://github.com/shivakintali/shivakintali.github.io/blob/55042dd8e6b118d5bbd390ededb8a0d4ebc832ee/papers/Parity.pdf" },
      { label: "Sun & Wang, 'AC0 ⊄ BQAC0/qpoly via Sublinear-Degree Pauli Approximation' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.34803v1" },
    ] },

  { id: "A21", cat: "complexity", horizon: "sharp",
    reviewedAt: "2026-11-08",
    title: "Dihedral hidden subgroup problem in polynomial time",
    statement: r`For the dihedral group $D_N=\langle r,s\mid r^N=s^2=1,\ srs=r^{-1}\rangle$ and an oracle $f$ hiding a reflection subgroup $\{1,sr^a\}$, is there a bounded-error quantum algorithm that recovers $a$ using $\mathrm{poly}(\log N)$ elementary operations and oracle queries?`,
    definition: r`**The dihedral hidden subgroup problem** asks to recover a hidden reflection subgroup $\{1,sr^a\}$ of $D_N$ from an oracle constant on its cosets. The abelian hidden subgroup problem underlies Shor's algorithms; the non-abelian cases are where quantum speedups become uncertain.

The dihedral case is central because Regev reduced unique-SVP-type lattice problems to a dihedral coset problem, so an efficient algorithm would bear on lattice cryptography (see A22): Regev, “Quantum computation and lattice problems”, SIAM J. Comput. 33 (2004), [arXiv:cs/0304005](https://arxiv.org/abs/cs/0304005).`,
    progress: r`- Kuperberg's sieve solves the problem in time $2^{O(\sqrt{\log N})}$ ([arXiv:quant-ph/0302112](https://arxiv.org/abs/quant-ph/0302112)), and Regev gave a polynomial-space variant ([arXiv:quant-ph/0406151](https://arxiv.org/abs/quant-ph/0406151)). Kuperberg's later collimation sieve improves the subexponential algorithm ([arXiv:1112.3333](https://arxiv.org/abs/1112.3333)).
- A polynomial-time algorithm for the dihedral coset problem was claimed by Simon in August 2026 ([IACR ePrint 2026/1591](https://eprint.iacr.org/2026/1591)). Gupte, Ragavan and Zhandry argue that it cannot recover the least-significant secret bit with non-negligible advantage, with a broader no-go for related templates ([IACR ePrint 2026/1693](https://eprint.iacr.org/2026/1693)). Simon maintains the paper with a response note. The dispute is unresolved here; neither preprint is peer reviewed.`,
    residual: r`The sharp target is whether a polynomial-time algorithm exists in the standard oracle model. A lower bound excluding a natural class of algorithms would count as progress, but would not exclude algorithms outside that class.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Argues that Simon's algorithm does not solve DCP, with a no-go for related templates; Simon has posted a response. The dispute is not assessed here.", url: "https://eprint.iacr.org/2026/1693", date: "2026-08-15" },
      { kind: "challenged", summary: "Claimed polynomial-time DCP algorithm, challenged by ePrint 2026/1693 and maintained by its author with a response.", url: "https://eprint.iacr.org/2026/1591", date: "2026-08-03" },
      { kind: "preprint", role: "progress", summary: "Kuperberg's collimation sieve: an improved subexponential-time algorithm; the general regime remains subexponential.", url: "https://arxiv.org/abs/1112.3333v1", date: "2011-12-14", version: "v1" },
    ],
    relations: [{ id: "A22", type: "related" }, { id: "A14", type: "related" }],
    refs: [
      { label: "Gupte, Ragavan & Zhandry, 'The ePrint:2026/1591 Quantum Algorithm Does Not Solve DCP' (IACR ePrint 2026/1693) (found via the QIQCOP Zoo)", url: "https://eprint.iacr.org/2026/1693" },
      { label: "Simon, 'A Polynomial-Time Quantum Algorithm for the Dihedral Coset Problem' (IACR ePrint 2026/1591; challenged, with author response)", url: "https://eprint.iacr.org/2026/1591" },
      { label: "Kuperberg, 'A subexponential-time quantum algorithm for the dihedral hidden subgroup problem', SIAM J. Comput. 35 (2005)", url: "https://arxiv.org/abs/quant-ph/0302112" },
      { label: "Regev, 'A Subexponential Time Algorithm for the Dihedral Hidden Subgroup Problem with Polynomial Space' (2004)", url: "https://arxiv.org/abs/quant-ph/0406151" },
      { label: "Kuperberg, 'Another subexponential-time quantum algorithm for the dihedral hidden subgroup problem', TQC 2013", url: "https://arxiv.org/abs/1112.3333" },
      { label: "Regev, 'Quantum Computation and Lattice Problems', SIAM J. Comput. 33 (2004)", url: "https://arxiv.org/abs/cs/0304005" },
    ] },

  { id: "A22", cat: "complexity", horizon: "sharp",
    reviewedAt: "2026-12-08",
    title: "Polynomial-time quantum algorithms for lattice problems",
    statement: r`Does search-LWE, in a standard parameter regime with worst-case lattice-hardness guarantees (polynomial modulus-to-noise ratio), admit a bounded-error quantum algorithm running in time $\mathrm{poly}(n,\log q)$? Separately: does $\gamma$-approximate SVP with $\gamma(n)=n^c$ admit a polynomial-time quantum algorithm on arbitrary lattices?`,
    definition: r`**Learning With Errors and approximate SVP** underlie most post-quantum cryptography. Regev's reduction is quantum: an efficient LWE algorithm would give efficient quantum algorithms for worst-case approximate GapSVP and SIVP. Hence the question of whether quantum computers can solve these problems is a direct test of post-quantum security. Approximate SVP, unique SVP and LWE are related but logically distinct.

Standard reference: Regev, “On lattices, learning with errors, random linear codes, and cryptography”, J. ACM 56 (2009), [doi:10.1145/1568318.1568324](https://doi.org/10.1145/1568318.1568324).`,
    progress: r`- Quantum sieving and enumeration give only exponential-time improvements for SVP.
- Chen, Liu and Zhandry solve LWE-like variants when samples are supplied as quantum states, outside the hard regime ([arXiv:2108.11015](https://arxiv.org/abs/2108.11015)).
- Reductions to extrapolated dihedral coset problems connect LWE with A21. The Chen–Liu–Zhandry algorithms apply only in their specified EDCP parameter regimes; no general standard-LWE algorithm follows.
- Simon's DCP announcement also claims lattice consequences, including SVP and LWE, and is challenged by Gupte–Ragavan–Zhandry; see A21 for the dispute and the author's response.
- In November 2026 Anthropic released quasi-polynomial-time quantum algorithms for structured lattices: module lattices of polylogarithmic rank over $\mathbb{Z}[x]/(x^n+1)$, ideals of cyclotomic fields, and random search Module-LWE in a short-secret, small-noise regime (see A15). The authors state that these algorithms give no sub-exponential bound for plain LWE or for lattices without module structure. Neither question here is answered: the running time is quasi-polynomial, and the lattices are structured.`,
    residual: r`The target is whether a polynomial-time quantum algorithm exists in the stated regime. A barrier for natural algorithm classes would be evidence and partial progress, not a negative answer for all quantum algorithms.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Polynomial-time quantum algorithms for average-case lattice variants with quantum-state inputs; the standard hard regime is not reached.", url: "https://arxiv.org/abs/2108.11015v2", date: "2021-10-06", version: "v2" },
    ],
    relations: [{ id: "A21", type: "related" }, { id: "A2", type: "related" }, { id: "A15", type: "related" }],
    refs: [
      { label: "Regev, 'On lattices, learning with errors, random linear codes, and cryptography', J. ACM 56 (2009)", url: "https://doi.org/10.1145/1568318.1568324" },
      { label: "Regev, 'Quantum Computation and Lattice Problems', SIAM J. Comput. 33 (2004)", url: "https://arxiv.org/abs/cs/0304005" },
      { label: "Chen, Liu & Zhandry, 'Quantum Algorithms for Variants of Average-Case Lattice Problems via Filtering', EUROCRYPT 2022", url: "https://arxiv.org/abs/2108.11015" },
    ] },

  { id: "A23", cat: "complexity", horizon: "incremental", status: "claimed-solved",
    reviewedAt: "2026-12-15",
    claimStanding: [
      ["Claim", "Meets the question's second target: triangle finding needs $\\Omega(n^{13/12})$ bounded-error queries (Cornelissen, Gilani and Zhou, arXiv:2611.06751, v1, 4 November 2026, Theorem 1.1). The exact exponent stays open."],
      ["Publication", "arXiv preprint, still at v1; not peer reviewed."],
      ["Our reading", "Theorem 1.1 matched against the question on 16 November 2026; the proof was not checked here."],
      ["Lean", "Not formalized."],
      ["Independent assessment", "None found."],
    ],
    title: "Breaking the known bounds for quantum triangle finding",
    statement: r`Let $Q_\triangle(n)$ be the bounded-error quantum query complexity of deciding whether an $n$-vertex graph, given by its adjacency-matrix oracle, contains a triangle (and finding one). The known bounds were $\Omega(n)\le Q_\triangle(n)\le O(n^{5/4})$. Improve either bound polynomially: give an $O(n^{5/4-\varepsilon})$ algorithm or an $\Omega(n^{1+\varepsilon})$ lower bound for some $\varepsilon>0$. Determining the exact exponent of $Q_\triangle(n)$ is the broader question; it is recorded in the residual and is not part of this target.`,
    definition: r`**Triangle finding** asks whether a graph given by its adjacency-matrix oracle contains a triangle. It is a benchmark for quantum-walk and learning-graph methods.

Standard reference: Magniez, Santha and Szegedy, “Quantum algorithms for the triangle problem”, SIAM J. Comput. 37 (2007), [arXiv:quant-ph/0310134](https://arxiv.org/abs/quant-ph/0310134).`,
    progress: r`- Magniez, Santha and Szegedy obtained $\tilde O(n^{13/10})$.
- Belovs's learning graphs gave $O(n^{35/27})$.
- Le Gall reached $\tilde O(n^{5/4})$ ([arXiv:1407.0085](https://arxiv.org/abs/1407.0085)), and Carette, Laurière and Magniez removed the logarithmic factors ([arXiv:1609.07786](https://arxiv.org/abs/1609.07786)).
- Until November 2026, the only general lower bound was the trivial $\Omega(n)$ from unstructured search.
- For the edge-weighted triangle-sum variant, Belovs and Rosmanis proved $\Omega(n^{9/7}/\sqrt{\log n})$, which also limits non-adaptive learning-graph algorithms for unweighted triangle finding to $\Omega(n^{9/7}/\sqrt{\log n})$ queries ([arXiv:1210.3279](https://arxiv.org/abs/1210.3279)).`,
    claim: r`**Cornelissen, Gilani and Zhou, [“A Quantum Lower Bound for Triangle Finding”](https://arxiv.org/abs/2611.06751v1)** (arXiv:2611.06751, v1, 4 November 2026).

What it claims:
- The first superlinear lower bound: triangle finding needs $\Omega(n^{13/12})$ bounded-error quantum queries in the adjacency-matrix model (Theorem 1.1). This meets the statement's second target, an $\Omega(n^{1+\varepsilon})$ lower bound, with $\varepsilon=1/12$.
- The same bound holds for triangle detection, and for detecting every fixed connected non-bipartite graph (Corollary 1.2).
- The proof combines Zhandry's compressed oracle with Belovs's transfer approach. It compares graphs with a planted triangle to random graphs conditioned to be triangle-free, using conditional resampling.

Caveats:
- A single preprint, not peer reviewed and not yet independently assessed. Hence “Claimed solved” rather than “Solved”.`,
    residual: r`The exact exponent of $Q_\triangle(n)$ remains open between $13/12$ and $5/4$; any polynomial improvement of either bound counts. Time complexity, sparse-graph regimes and the weighted variant are distinct benchmarks.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "First superlinear quantum query lower bound, Ω(n^{13/12}), for triangle finding and detection in the adjacency-matrix model, also for every fixed connected non-bipartite subgraph; meets the Ω(n^{1+ε}) target. The exponent gap to 5/4 remains. Pending assessment.", url: "https://arxiv.org/abs/2611.06751v1", date: "2026-11-04", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Extended learning graphs remove the logarithmic overhead, giving the best general upper bound O(n^{5/4}).", url: "https://arxiv.org/abs/1609.07786v2", date: "2016-10-11", version: "v2" },
    ],
    provenance: [
      { summary: "The authors report that, starting from their own Ω(n√log n) proof, GPT 6 Astra developed the entire argument yielding the Ω(n^{13/12}) bound; GPT 6 Astra and Anthropic Opus 5.5 also helped with literature search, writing, and developing and checking proofs. The authors take responsibility for the content.", url: "https://arxiv.org/abs/2611.06751v1", version: "v1" },
    ],
    relations: [{ id: "A16", type: "related" }],
    refs: [
      { label: "Magniez, Santha & Szegedy, 'Quantum Algorithms for the Triangle Problem', SIAM J. Comput. 37 (2007)", url: "https://arxiv.org/abs/quant-ph/0310134" },
      { label: "Le Gall, 'Improved Quantum Algorithm for Triangle Finding via Combinatorial Arguments', FOCS 2014", url: "https://arxiv.org/abs/1407.0085" },
      { label: "Carette, Laurière & Magniez, 'Extended Learning Graphs for Triangle Finding', STACS 2017", url: "https://arxiv.org/abs/1609.07786" },
      { label: "Belovs & Rosmanis, 'On the Power of Non-Adaptive Learning Graphs', Comput. Complexity 23 (2014)", url: "https://arxiv.org/abs/1210.3279" },
      { label: "Cornelissen, Gilani & Zhou, 'A Quantum Lower Bound for Triangle Finding' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.06751v1" },
    ] },

  { id: "A24", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-12-15",
    claimStanding: [
      ["Claim", "Resolution claimed for the exact-rank lower-bound subtarget: chi(T^n) >= 2^(n/384), strengthened to more than 2^(n/16) for products of pure non-stabilizer states. The optimal exact exponent remains open. Exponential fixed-error approximate-rank bounds are claimed separately (Lu and Ding, and Liu and Zhou, 13 December 2026; Labib and Russo, 14 December 2026), all conditional on OpenAI's planar correlation theorem."],
      ["Publication", "Liu and Zhou, arXiv:2612.02236, v1, 1 December 2026; not peer reviewed."],
      ["Our reading", "Full paper and Appendix A read on 3 December 2026. The stabilizer normal-form reduction, controlled-SWAP witness and stronger product-state reduction were reconstructed; their recent spectral-point and matrix-multiplication theorem inputs were not independently re-proved here."],
      ["Lean", "No full formalization supplied for this claim. The paper describes a separate concurrent formalization with the spectral-point theorem as an input; it was not audited here and does not justify a badge."],
      ["Independent assessment", "No independent human assessment found. This is a claimed exact-rank result, not an approximate-rank theorem."],
    ],
    title: "Stabilizer rank of magic-state tensor powers",
    statement: r`For $|T\rangle=(|0\rangle+e^{i\pi/4}|1\rangle)/\sqrt2$, prove a super-polynomial lower bound on the exact stabilizer rank $\chi(|T\rangle^{\otimes n})$, or a sub-exponential upper bound. The rank is the least number of stabilizer states whose linear span contains $|T\rangle^{\otimes n}$.`,
    definition: r`**The stabilizer rank** of a state is the least number of stabilizer states whose linear span contains it. Stabilizer-rank simulators run in time roughly linear in the rank, so exponential growth for magic-state tensor powers is expected if universal quantum computation is not classically simulable. That conditional argument is not an unconditional bound.

Standard reference: Bravyi, Smith and Smolin, “Trading classical and quantum computational resources”, PRX 6 (2016), [arXiv:1506.01396](https://arxiv.org/abs/1506.01396).`,
    progress: r`- The best upper bound is $O(2^{\alpha n})$ with $\alpha\approx0.396$ (Qassim, Pashayan and Gosset, [arXiv:2106.07740](https://arxiv.org/abs/2106.07740)), improving the exponent $\log_2(7)/6\approx0.468$ of Bravyi, Smith and Smolin and later numerical bounds; Bravyi et al. give small-block decompositions and simulators whose cost is linear in the number of stabilizer terms ([arXiv:1808.00128](https://arxiv.org/abs/1808.00128)). Google DeepMind's AI-generated Lean 4 formalization of v2 of the paper of Qassim, Pashayan and Gosset, a third-party work, is complete according to its README; it was not rebuilt here ([formal-papers-2021, commit 004978f](https://github.com/google-deepmind/formal-papers-2021/tree/004978f6b3c53f11d0c073f7d55999ab54f90b82/arxiv/2106.07740)).
- For seven copies, the partial decomposition of Kissinger, van de Wetering and Vilmart reduces five copies to three terms with one magic state each. Applying it to five of the seven copies and using the three-term decomposition for the three remaining magic states gives $\chi(|T\rangle^{\otimes7})\leq 9$ ([Section 4.2](https://arxiv.org/abs/2202.09202)). Ganesan gives a separate, explicit ten-term identity whose coefficients reproduce all 128 amplitudes in exact arithmetic ([Appendix A.5](https://arxiv.org/pdf/2610.35579v1#page=32), [certificate](https://doi.org/10.5281/zenodo.23525753)). The exact seven-copy rank remains open.
- Earlier unconditional exact-rank lower bounds reached $\Omega(n)$ (Peleg, Shpilka and Volk, [arXiv:2106.03214](https://arxiv.org/abs/2106.03214); also Labib, and Lovitz–Steffan).
- For approximate rank, Mehraban and Tahmasbi prove $\chi_\delta(|T\rangle^{\otimes m})=\Omega\big((1-\delta^2)^2m^2/\log^4 m\big)$ for every fixed Euclidean error $0<\delta<1$, for $|T\rangle$ and its Clifford equivalents ([arXiv:2305.10277](https://arxiv.org/abs/2305.10277v4), Theorem 3.1 and Section 3.4). This also lower-bounds the exact rank, since every exact decomposition is an admissible approximate one.
- Sinha and Lovitz (5 October 2026, v1) bound the stabilizer extent of every vector of stabilizer rank $k$ by $2^{O(\sqrt{k\log(k+1)})}$ times its squared norm, and deduce $\chi_\delta(|\phi\rangle^{\otimes n})=\Omega_{\phi,\delta}(n^2/\log n)$ for every fixed non-stabilizer one-qubit state $|\phi\rangle$ and every fixed Euclidean error $0\le\delta<1$, the exact rank included at $\delta=0$ ([arXiv:2610.06819](https://arxiv.org/abs/2610.06819v1), Corollary 6.4). For $|T\rangle$ this reduces the logarithmic loss of Mehraban and Tahmasbi from $\log^4$ to $\log$, and the approximate bound now covers every non-stabilizer qubit state rather than only $|T\rangle$ and its Clifford equivalents. The bound remains polynomial; the authors note that an extent bound polynomial in the rank would give exponential lower bounds.
- Exponential lower bounds at every fixed error were claimed on 13 and 14 December 2026, all conditional on the planar correlation and stability theorems of OpenAI's AI-generated preprint “Arithmetic tensor geometry” ([openai/math, commit 0a7d702](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)), which none of the authors re-proves and which was not checked here. Lu and Ding prove that every nonzero vector of stabilizer rank $r$ has squared fidelity at most $r\,2^{-561n/162500}$ with $|T\rangle^{\otimes n}$, hence $\chi_\delta(|T\rangle^{\otimes n})\ge(1-\delta^2)\,2^{561n/162500}$, with $561/162500\approx0.003452$, for every $n\ge1$ and $0\le\delta<1$ ([Hexagon 2612.01599v1](https://hexagonmath.org/abs/2612.01599v1)). Liu and Zhou prove the same form with exponent $1/384\approx0.002604$, carrying their exact-rank construction over to approximate decompositions through eight-qubit Reed–Muller blocks ([Hexagon 2612.01733v1](https://hexagonmath.org/abs/2612.01733v1)). Labib and Russo, a day later, obtain exponent $0.003403$ for $|T\rangle^{\otimes m}$ and $0.013612$ for $(\mathrm{CCZ}|{+}{+}{+}\rangle)^{\otimes m}$ from a partial-swap projector identity, and formalize the final bounds in Lean 4 with the geometric estimates as hypotheses ([arXiv:2612.22763](https://arxiv.org/abs/2612.22763v1)). The three papers were read in full for this catalogue, their reductions followed and their numerical constants rechecked; at $\delta=0$ the $|T\rangle$ bounds stay below the exact exponent $0.065626\ldots$ of the claimed solution's Appendix A. Hexagon is a moderated, non-refereed repository for mathematics with permanent versioned identifiers.
- Qudits: Ximing Wang (GitHub manuscript, [commit c6233e7](https://github.com/vexpaer/justsomepaper/blob/c6233e7a3e7321b65db1b711220fd1955abb6b11/papers/composite-qudit-exact-stabilizer-rank/paper.tex), December 2026; submitted in [issue #126](https://github.com/jpbruneton/open_quantum_problems/issues/126); not peer reviewed) extends the Liu–Zhou method to every local dimension $d\ge2$, composite dimensions included. A controlled-SWAP witness built from $d$ blocks has exact rank at least $d^{\Delta(d,8)n}$ with $\Delta(d,8)\ge0.1401$, which gives $d^{\Delta(d,8)n/(8d)}$ for the six-qudit Choi state of the zero-controlled SWAP gate; any product of $n$ pure single-qudit non-stabilizer states has exact rank at least $3^{0.0384n}$ for $d=3$ and $d=6$ and $2^{0.0656n}$ for $d=4$. The proofs reuse the external theorem inputs of Liu and Zhou; for non-squarefree $d$ they also use the prime-power tripartite normal form of Wong and Jiang ([arXiv:2507.09416](https://arxiv.org/abs/2507.09416v2), Corollary 1), and Clifford transitivity, which fails there, is replaced by a bound over Pauli cosets. For this catalogue the reductions were rederived and the projection step for two ququarts checked exhaustively; the external inputs were not re-proved. For prime dimensions, Gemini 4 Hydrogen and Rajvardhan had earlier claimed exponential exact-rank bounds $p^{\Omega(m)}$, with an unspecified constant, for the three-qubit W state and the four qutrit Clifford-orbit representatives ([repository, commit 196b531](https://github.com/rajvardhan270/qudit-stabilizer-rank/tree/196b5314ca274c8240afba81e77c3255455433bd), 28 November 2026), conditional on OpenAI's Euclidean-price theorems and on a Zariski-density hypothesis for postselected Clifford gadgets; Wang's qutrit bound covers these orbits without the density hypothesis and with an explicit exponent.`,
    claim: r`**Liu and Zhou, [“Exponential lower bounds on exact stabilizer rank of magic states”](https://arxiv.org/abs/2612.02236v1)** (v1, 1 December 2026), claim the exact-rank lower-bound subtarget.

For every $n\ge1$, Theorem 1 gives $\chi(|T\rangle^{\otimes n})\ge2^{n/384}$ using the compatible spectral-point theorem of OpenAI's November 2026 preprint. Appendix A uses recent semidirect-sum and rectangular matrix-multiplication results to strengthen this to $2^{0.065626\ldots n}>2^{n/16}$ for any product of $n$ pure non-stabilizer states. The proof combines tripartite stabilizer normal forms with tensor spectral points; its named recent theorem inputs remain part of the proof's assessment burden.

The full paper was read and its central reductions reconstructed in the [3 December review](https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-03-literature-update.md). No gap was identified in those reductions, but the external recent inputs were not independently re-proved. No full Lean formalization or peer review is recorded. These bounds concern exact linear decompositions.`,
    residual: r`The claimed exponential exact lower bound resolves the super-polynomial-lower-bound subtarget if correct. Determine the optimal exact exponent and finite-copy ranks, including the seven-copy case. Exponential approximate-rank bounds at every fixed error are now claimed, but only conditionally on OpenAI's unrefereed planar correlation theorem; an independent assessment of that input and the optimal approximate exponent, between $561/162500\approx0.003452$ and the Bravyi–Gosset upper exponent $-\log_2\cos^2(\pi/8)\approx0.2284$, remain open.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Exponential exact stabilizer-rank lower bounds: chi(T^n) >= 2^(n/384), strengthened to 2^(0.065626… n) > 2^(n/16) for products of pure non-stabilizers, using recent tensor spectral-point and matrix-multiplication theorems. Resolves the exact lower-bound subtarget if correct; approximate rank untouched.", url: "https://arxiv.org/abs/2612.02236v1", date: "2026-12-01", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Conditional on OpenAI's 'Arithmetic tensor geometry' (planar spectral and correlation theorems, stated as assumptions): squared fidelity ≤ r·2^{-561n/162500} for any rank-r vector with T^n, hence χ_δ(T^n) ≥ (1−δ²)2^{0.003452n} for every fixed δ<1 and every n. Hexagon preprint; read in full, constants rechecked; external input not checked. Not peer reviewed.", url: "https://hexagonmath.org/abs/2612.01599v1", date: "2026-12-13", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Conditional on OpenAI's planar correlation theorem: squared fidelity ≤ r·2^{-n/384} with T^n, hence χ_δ(T^n) ≥ (1−δ²)2^{n/384} at every fixed δ<1, via multi-control swap witnesses from eight-qubit Reed–Muller blocks. Hexagon preprint; read in full, constants rechecked; external input not checked. Not peer reviewed.", url: "https://hexagonmath.org/abs/2612.01733v1", date: "2026-12-13", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Exponential approximate stabilizer rank at every fixed Euclidean error δ<1: (1−δ²)2^{0.003403m} for T^m and (1−δ²)2^{0.013612m} for CCZ^m, via a partial-swap projector and OpenAI's planar stability theorem (external input, not re-proved here); reconstruction and constants rechecked. Not peer reviewed; Lean formalization with the geometric estimates as hypotheses.", url: "https://arxiv.org/abs/2612.22763v1", date: "2026-12-14", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Stabilizer extent at most 2^{O(√(k log k))} for rank-k states; hence Ω(n²/log n) approximate and exact stabilizer rank for tensor powers of any non-stabilizer qubit state, at every fixed Euclidean error δ < 1, improving the log⁴ loss of Mehraban–Tahmasbi for |T⟩. This earlier bound is polynomial.", url: "https://arxiv.org/abs/2610.06819v1", date: "2026-10-05", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Quadratic lower bound, up to polylogarithmic factors, on approximate stabilizer rank of magic-state tensor powers (STOC 2024).", url: "https://arxiv.org/abs/2305.10277v4", date: "2024-03-29", version: "v4" },
      { kind: "preprint", role: "progress", summary: "Qudit extension: exact stabilizer-rank lower bounds in every local dimension d ≥ 2, composite included: d^{0.14n} for a controlled-SWAP witness; 3^{0.0384n} (d = 3, 6) and 2^{0.0656n} (d = 4) for any product of non-stabilizer qudit states. Same external inputs as Liu–Zhou plus Wong–Jiang's prime-power normal form; reductions rederived here; GitHub manuscript, not peer reviewed.", url: "https://github.com/vexpaer/justsomepaper/blob/c6233e7a3e7321b65db1b711220fd1955abb6b11/papers/composite-qudit-exact-stabilizer-rank/paper.tex", date: "2026-12-13" },
    ],
    provenance: [
      { summary: "Lu and Ding's Hexagon provenance statement: “We have been actively investigating this problem for an extended period, with a sustained focus on applying spectral methods to study and bound the approximate tensor rank of magic states. While the overarching problem formulation, spectral framework, and research direction stem from our long-term human-led investigation, we utilized AI tools to accelerate the exploration and formalization of the arguments in this manuscript.” Tool listed: OpenAI Codex 6.3 Astra. Hexagon labels the work “Primarily AI-generated text” with human understanding of “some parts”.", url: "https://hexagonmath.org/abs/2612.01599v1", version: "v1" },
      { summary: "Liu and Zhou state: “After ChatGPT pointed out that OpenAI's December 11, 2026 preprint Arithmetic tensor geometry provides a correlation version of that framework, we prompted ChatGPT (GPT-6.3 Astra) to extend our approach to approximate stabilizer rank and obtained an initial proof. We also used ChatGPT for simplifying parts of the argument, literature search, and drafting text. We revised the manuscript, verified all proofs and citations, and take full responsibility for the paper.” Hexagon labels the work “A mix of human-written and AI-generated text” with human understanding of “all parts”.", url: "https://hexagonmath.org/abs/2612.01733v1", version: "v1" },
      { summary: "Labib and Russo state that they proposed applying the December 2026 tensor-geometry results and that Codex (GPT-6), starting from the partial-swap construction, developed the reduction to crossing identity wires, the paired-product test and the projection argument, adapted Clifford averaging, checked the numerical constants and drafted the manuscript. The bounds are formalized in Lean 4 with the geometric estimates as hypotheses; the formalization does not prove the equivalence of its stabilizer-state definition with the Clifford-orbit one.", url: "https://arxiv.org/abs/2612.22763v1", version: "v1" },
      { summary: "OpenAI states that the openai/math manuscripts, including 'Arithmetic tensor geometry', were “produced by an unnamed internal OpenAI model”; its Lean statements for this family do not cover the general tensor bounds used here.", url: "https://github.com/openai/math/tree/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026" },
      { summary: "Liu and Zhou state that ChatGPT Astra 6.2 obtained Theorem 1's exponential lower bound by applying the OpenAI spectral-point result; ChatGPT and Gemini 4 Neon assisted with Appendix A, proof simplification, literature review and writing. They state that they verified all arguments and citations and take responsibility.", url: "https://arxiv.org/abs/2612.02236v1", version: "v1" },
      { summary: "Ganesan reports that Infinity Machine found the ten-term decomposition and that the author checked the amplitude identity in exact arithmetic.", url: "https://doi.org/10.5281/zenodo.23525753" },
      { summary: "Sinha and Lovitz state that GPT-6 Astra and GPT 5.6-Sol were used extensively, including to generate mathematical arguments and to draft and revise the manuscript, and that the authors verified all generated claims.", url: "https://arxiv.org/abs/2610.06819v1", version: "v1" },
      { summary: "Wang states in issue #126 that the manuscript acknowledges AI assistance in proof exploration, verification scripting and manuscript preparation, and that the issue was prepared with ChatGPT on the author's behalf.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/126" },
      { summary: "The Rajvardhan repository lists 'Gemini 4 Hydrogen and Rajvardhan' as co-authors of the formalization and verification release; it does not describe the AI's role further.", url: "https://github.com/rajvardhan270/qudit-stabilizer-rank/tree/196b5314ca274c8240afba81e77c3255455433bd" },
    ],
    relations: [{ id: "A1", type: "related" }],
    refs: [
      { label: "Liu & Zhou, 'Exponential lower bounds on exact stabilizer rank of magic states' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.02236v1" },
      { label: "Lu & Ding, 'An exponential lower bound on the approximate stabilizer rank of T-state powers' (Hexagon preprint, v1, 13 December 2026)", url: "https://hexagonmath.org/abs/2612.01599v1" },
      { label: "Liu & Zhou, 'Exponential lower bounds on approximate stabilizer rank of T states' (Hexagon preprint, v1, 13 December 2026)", url: "https://hexagonmath.org/abs/2612.01733v1" },
      { label: "Labib & Russo, 'Exponential lower bounds on approximate stabilizer rank from planar tensor stability' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.22763v1" },
      { label: "OpenAI, 'Arithmetic tensor geometry' (OpenAI Math Release preprint, 11 December 2026 edition, commit 0a7d702)", url: "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf" },
      { label: "Wang, 'Exponential Lower Bounds on Exact Stabilizer Rank in Composite-Dimension Qudits via Euclidean Tensor Geometry and Pauli-Coset Lifting' (GitHub manuscript, commit c6233e7, 13 December 2026; not peer reviewed)", url: "https://github.com/vexpaer/justsomepaper/blob/c6233e7a3e7321b65db1b711220fd1955abb6b11/papers/composite-qudit-exact-stabilizer-rank/paper.tex" },
      { label: "Gemini 4 Hydrogen & Rajvardhan, 'Exponential Exact Stabilizer Rank Lower Bounds for Prime-Dimensional Qudits and All Four Qutrit Magic Orbits' (GitHub, commit 196b531, November 2026)", url: "https://github.com/rajvardhan270/qudit-stabilizer-rank/tree/196b5314ca274c8240afba81e77c3255455433bd" },
      { label: "Wong & Jiang, 'Local unitary decomposition of tripartite arbitrary leveled qudit stabilizer states into p-level-qudit EPR and GHZ state' (2025 preprint, v2)", url: "https://arxiv.org/abs/2507.09416v2" },
      { label: "Bravyi, Smith & Smolin, 'Trading classical and quantum computational resources', PRX 6 (2016)", url: "https://arxiv.org/abs/1506.01396" },
      { label: "Kissinger, van de Wetering & Vilmart, 'Classical Simulation of Quantum Circuits with Partial and Graphical Stabiliser Decompositions', TQC (2022), Section 4.2", url: "https://arxiv.org/abs/2202.09202" },
      { label: "Ganesan, 'Infinity Machine: a self-improving AI agent for research' (2026), Appendix A.5", url: "https://arxiv.org/abs/2610.35579v1" },
      { label: "Bravyi, Browne, Calpin, Campbell, Gosset & Howard, 'Simulation of quantum circuits by low-rank stabilizer decompositions', Quantum 3 (2019)", url: "https://arxiv.org/abs/1808.00128" },
      { label: "Qassim, Pashayan & Gosset, 'Improved upper bounds on the stabilizer rank of magic states', Quantum 5 (2021)", url: "https://arxiv.org/abs/2106.07740" },
      { label: "Peleg, Shpilka & Volk, 'Lower Bounds on Stabilizer Rank', Quantum 6 (2022)", url: "https://arxiv.org/abs/2106.03214" },
      { label: "Mehraban & Tahmasbi, 'Quadratic Lower bounds on the Approximate Stabilizer Rank: A Probabilistic Approach', STOC 2024", url: "https://arxiv.org/abs/2305.10277" },
      { label: "Sinha & Lovitz, 'Improved bounds on stabilizer extent and Clifford rank' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.06819v1" },
    ] },

  { id: "A25", cat: "complexity", horizon: "incremental",
    reviewedAt: "2026-11-08",
    title: "Optimal copy complexity of shadow tomography",
    statement: r`Given a known list of $M$ effects $0\le E_j\le I$ on $\mathbb C^d$ and copies of an unknown state $\rho$, can every $\mathrm{Tr}(\rho E_j)$ be estimated to additive error $\varepsilon$ with probability $2/3$ using $O(\log M/\varepsilon^2)$ copies, independently of $d$? Close the gap between the known lower bound and the best upper bound.`,
    definition: r`**Shadow tomography** asks for many expectation values of an unknown state with far fewer copies than full tomography. Aaronson's lower bound is $\Omega(\min\{d^2,\log M\}/\varepsilon^2)$; classical estimation of commuting effects achieves $O(\log M/\varepsilon^2)$.

Standard reference: Aaronson, “Shadow tomography of quantum states”, STOC 2018, [arXiv:1711.01053](https://arxiv.org/abs/1711.01053).`,
    progress: r`- Bădescu and O'Donnell gave $\tilde O(\log^2 M\log d/\varepsilon^4)$ ([arXiv:2011.10908](https://arxiv.org/abs/2011.10908)).
- Chen, Li and Liu attained the optimal logarithmic rate in a high-precision regime ([arXiv:2407.13874](https://arxiv.org/abs/2407.13874)).
- Jeronimo, Huang and Liu (August 2026, revised) report dimension-free polylogarithmic copy complexity, $O(\log M\log(M/\delta)/\varepsilon^2)$, settling whether a dimension-free bound polylogarithmic in $M$ exists ([arXiv:2608.06345](https://arxiv.org/abs/2608.06345v3)).`,
    residual: r`At constant failure probability the worst-case gap is between $\log M$ and $\log^2 M$. Computational efficiency is a separate target.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Dimension-free polylogarithmic shadow tomography from repeated pretty-good and recovery-label measurements; a log M factor separates it from the lower bound.", url: "https://arxiv.org/abs/2608.06345v3", date: "2026-09-30", version: "v3" },
    ],
    relations: [{ id: "A17", type: "related" }],
    refs: [
      { label: "Aaronson, 'Shadow Tomography of Quantum States', STOC 2018", url: "https://arxiv.org/abs/1711.01053" },
      { label: "Bădescu & O'Donnell, 'Improved quantum data analysis', STOC 2021", url: "https://arxiv.org/abs/2011.10908" },
      { label: "Chen, Li & Liu, 'Optimal high-precision shadow estimation' (2024)", url: "https://arxiv.org/abs/2407.13874" },
      { label: "Jeronimo, Huang & Liu, 'Dimension-Free Polylogarithmic Quantum Shadow Tomography' (2026 preprint, v3)", url: "https://arxiv.org/abs/2608.06345v3" },
    ] },

  { id: "A26", cat: "complexity", horizon: "incremental", status: "improved",
    reviewedAt: "2026-11-16",
    title: "Approximating Quantum Max-Cut",
    statement: r`For Quantum Max-Cut on a graph with nonnegative, finitely encoded weights, $H_G=\sum_{\{i,j\}\in E}w_{ij}\,\frac{1}{4}(I-X_iX_j-Y_iY_j-Z_iZ_j)$, determine the best ratio $\alpha^*$ such that a classical polynomial-time algorithm outputs a value within factor $\alpha^*$ of $\lambda_{\max}(H_G)$ on every graph. Separately: is estimation of $\lambda_{\max}(H_G)$ for bipartite graphs to inverse-polynomial additive precision in $\mathsf{BPP}$?`,
    definition: r`**Quantum Max-Cut** is the quantum analogue of Max-Cut and a main testbed for approximation algorithms for local Hamiltonians. Maximizing the positive singlet-projector sum $H_G$ is equivalent to finding the ground energy of the antiferromagnetic Hamiltonian $H_{\mathrm{AF}}=-H_G$, up to an optional additive constant. The associated energy-threshold promise problem with an inverse-polynomial gap is QMA-complete on general graphs; this is not a claim about outputting an exact real-valued energy.

Standard reference: Gharibian and Parekh, “Almost optimal classical approximation algorithms for a quantum generalization of Max-Cut”, APPROX 2019, [arXiv:1909.08846](https://arxiv.org/abs/1909.08846).`,
    progress: r`- Product-state rounding of an SDP gives $0.498$ (Gharibian and Parekh).
- Entangled-state algorithms beat the product-state limit (Anshu, Gosset and Morenz, [arXiv:2003.14394](https://arxiv.org/abs/2003.14394)), followed by $0.582$ on triangle-free graphs (King, [arXiv:2209.02589](https://arxiv.org/abs/2209.02589)), $0.595$ on general graphs via matchings (Lee and Parekh, [arXiv:2401.03616](https://arxiv.org/abs/2401.03616)) and $0.603$ on general graphs, $0.614$ on triangle-free and $0.816$ on bipartite graphs (Gribling, Sinjorgo and Sotirov, [arXiv:2504.11120](https://arxiv.org/abs/2504.11120v1)).
- On the hardness side, Hwang, Neeman, Parekh, Thompson and Wright show that beating about $0.956$ is Unique-Games-hard, assuming a vector-valued Borell conjecture ([arXiv:2111.01254](https://arxiv.org/abs/2111.01254)). Heilman (July 2026) proves the needed $k=3$ case of that inequality, with a computer-assisted spectral certificate, so the $0.956$ barrier now rests on the Unique Games Conjecture alone ([arXiv:2608.00333](https://arxiv.org/abs/2608.00333v1)).
- Without the Unique Games Conjecture, Piddock proves that approximating Quantum Max-Cut within some constant factor $\alpha<1$ is NP-hard, even on unweighted bounded-degree graphs, so there is no PTAS unless P = NP; the constant is not explicit ([arXiv:2510.07995](https://arxiv.org/abs/2510.07995v1)).
- A June 2026 hybrid algorithm with a Rydberg annealer reports a conditional $0.651$ ([arXiv:2606.27224](https://arxiv.org/abs/2606.27224v1)).
- For bipartite graphs, the antiferromagnetic Hamiltonian $H_{\mathrm{AF}}$ is stoquastic after a local basis change. In July 2026, Rayudu and Takahashi ([arXiv:2607.10765](https://arxiv.org/abs/2607.10765v1)) and Bravyi, Gosset, Liu and Wong ([arXiv:2607.14401](https://arxiv.org/abs/2607.14401v1)) independently gave efficient quantum (BQP) algorithms for its ground energy via Lee–Yang spectral-gap bounds, equivalently for $\lambda_{\max}(H_G)$.
- Classically, Wayland, Jorquera and Kolla (October 2026) estimate the bipartite ground energy in randomized polynomial time on dense balanced bipartite expanders, a class that contains $G(n,n,p)$ with high probability ([arXiv:2610.03670](https://arxiv.org/abs/2610.03670v1)). They state that the general bipartite case remains open.`,
    residual: r`For general bipartite graphs, whether a classical randomized algorithm suffices is open. The exact $\alpha^*$ lies between $0.603$ and about $0.956$ (the upper end under the Unique Games Conjecture); any improved ratio with proof, or tighter hardness, counts as progress.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Proves the k = 3 vector-valued Borell inequality in the needed correlation range, so approximating Quantum Max-Cut beyond about 0.956 is Unique-Games-hard without the Borell conjecture; computer-assisted spectral certificate.", url: "https://arxiv.org/abs/2608.00333v1", date: "2026-07-31", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Unconditional NP-hardness of approximating Quantum Max-Cut within some non-explicit constant factor, even on unweighted bounded-degree graphs; no PTAS unless P = NP.", url: "https://arxiv.org/abs/2510.07995v1", date: "2025-10-09", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Classical randomized polynomial-time estimation of the bipartite ground energy on dense balanced bipartite expanders, including G(n,n,p) with high probability; the general bipartite case remains open.", url: "https://arxiv.org/abs/2610.03670v1", date: "2026-10-02", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Best proven classical ratios: 0.603 on general graphs, 0.614 on triangle-free and 0.816 on bipartite graphs.", url: "https://arxiv.org/abs/2504.11120v1", date: "2025-04-15", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Lee–Yang spectral-gap bound giving an efficient quantum adiabatic algorithm for the ground energy of bipartite Heisenberg antiferromagnets; classical complexity open.", url: "https://arxiv.org/abs/2607.14401v1", date: "2026-07-15", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Independent Lee–Yang spectral-gap result for the same family, establishing BQP membership of bipartite ground-energy estimation.", url: "https://arxiv.org/abs/2607.10765v1", date: "2026-07-12", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Hybrid Rydberg-annealer plus SDP rounding with a conditional ratio 0.651; conditional on the quantum subroutine.", url: "https://arxiv.org/abs/2606.27224v1", date: "2026-06-25", version: "v1" },
    ],
    provenance: [
      { summary: "Bravyi, Gosset, Liu and Wong acknowledge the use of AI tools to develop proof strategies.", url: "https://arxiv.org/abs/2607.14401v1", version: "v1" },
      { summary: "Rayudu and Takahashi report using Claude Opus 4.8, Fable 5 and ChatGPT 5.5 to suggest proof ideas, obtain technical inequalities and improve presentation, with all proofs independently checked.", url: "https://arxiv.org/abs/2607.10765v1", version: "v1" },
      { summary: "Heilman reports that ChatGPT 5.6 assisted in preparing the manuscript, including producing the spectral certificates in Propositions 4.1 and 4.4 and Lemmas 9.3 and A.4.", url: "https://arxiv.org/abs/2608.00333v1", version: "v1" },
      { summary: "Wayland, Jorquera and Kolla report using AI tools to find the original proof strategy; the connection to the Bogoliubov transformation was made by Claude. All authors verified the results.", url: "https://arxiv.org/abs/2610.03670v1", version: "v1" },
    ],
    relations: [{ id: "A9", type: "related" }, { id: "B11", type: "related" }],
    refs: [
      { label: "Gharibian & Parekh, 'Almost optimal classical approximation algorithms for a quantum generalization of Max-Cut', APPROX 2019", url: "https://arxiv.org/abs/1909.08846" },
      { label: "Anshu, Gosset & Morenz, 'Beyond product state approximations for a quantum analogue of Max Cut', TQC 2020", url: "https://arxiv.org/abs/2003.14394" },
      { label: "King, 'An Improved Approximation Algorithm for Quantum Max-Cut', Quantum 7 (2023)", url: "https://arxiv.org/abs/2209.02589" },
      { label: "Lee & Parekh, 'An improved Quantum Max Cut approximation via matching' (2024)", url: "https://arxiv.org/abs/2401.03616" },
      { label: "Gribling, Sinjorgo & Sotirov, 'Improved approximation ratios for the Quantum Max-Cut problem on general, triangle-free and bipartite graphs' (2025 preprint, v1)", url: "https://arxiv.org/abs/2504.11120v1" },
      { label: "Hwang, Neeman, Parekh, Thompson & Wright, 'Unique Games hardness of Quantum Max-Cut, and a conjectured vector-valued Borell's inequality', SODA 2023", url: "https://arxiv.org/abs/2111.01254" },
      { label: "Bravyi, Gosset, Liu & Wong, 'Efficient quantum algorithm for Heisenberg spin systems' (2026 preprint, v1)", url: "https://arxiv.org/abs/2607.14401v1" },
      { label: "Rayudu & Takahashi, 'Spectral gap of Lee-Yang Hamiltonians' (2026 preprint, v1)", url: "https://arxiv.org/abs/2607.10765v1" },
      { label: "Piddock, 'Quantum Max-Cut is NP hard to approximate' (2025 preprint, v1)", url: "https://arxiv.org/abs/2510.07995v1" },
      { label: "Heilman, 'Sharp Hardness for MAX-3-CUT and Quantum MAX-CUT' (2026 preprint, v1)", url: "https://arxiv.org/abs/2608.00333v1" },
      { label: "Wayland, Jorquera & Kolla, 'Classical Algorithms for Bipartite Quantum Max-Cut on Dense Expanders' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.03670v1" },
    ] },

  { id: "A27", cat: "complexity", horizon: "sharp",
    reviewedAt: "2026-11-08",
    title: "Random circuits as pseudorandom unitaries",
    statement: r`Fix a finite universal two-qubit gate set. Does a random circuit of some fixed polynomial size $m(n)=\lceil Cn^c\rceil$, built by applying independently and uniformly chosen gates to uniformly chosen qubit pairs, form a pseudorandom unitary ensemble: indistinguishable from Haar-random unitaries by every polynomial-time quantum algorithm with forward oracle access?`,
    definition: r`**A pseudorandom unitary ensemble** (PRU) is an efficiently implementable family of unitaries that no polynomial-time quantum algorithm can distinguish from Haar-random unitaries. Random circuits are the physicists' model of scrambling and the cryptographers' natural candidate for PRUs.

Pseudorandom states and unitaries were introduced by Ji, Liu and Song, CRYPTO 2018, [arXiv:1711.00385](https://arxiv.org/abs/1711.00385).`,
    progress: r`- Approximate $t$-designs are known: random circuits of depth $O(nt^{5+o(1)})$ (Haferkamp, [arXiv:2203.16571](https://arxiv.org/abs/2203.16571); Brandão, Harrow and Horodecki, [arXiv:1208.0692](https://arxiv.org/abs/1208.0692)) and multiplicative-error designs with $\tilde O(n^2t)$ gates (Chen, Haah, Haferkamp, Liu, Metger and Tan, [arXiv:2406.07478](https://arxiv.org/abs/2406.07478)).
- PRUs exist assuming quantum-secure one-way functions (Ma and Huang, [arXiv:2410.10116](https://arxiv.org/abs/2410.10116)), and specially assembled constructions reach very low depth (Schuster, Haferkamp and Huang, [arXiv:2407.07754](https://arxiv.org/abs/2407.07754)).
- Dujmovic, Haferkamp and Poremba (October 2026) show that approximate designs are not enough: for every fixed $t$, an efficiently samplable ensemble of one- and two-qubit gates is an approximate unitary $t$-design with negligible error after $O_t(n^2\log^2 n)$ steps, yet an efficient algorithm distinguishes it from Haar with $O_t(\log^2 n)$ forward queries. This refutes a quantum analogue of the Hoory–Magen–Myers–Rackoff conjecture; they conjecture instead that local random gates forming approximate $t$-designs for $t=\Theta(n)$ are pseudorandom ([arXiv:2610.02100](https://arxiv.org/abs/2610.02100v1), also IACR ePrint 2026/2303).
- Raza, Eisert and Fefferman (September 2026) study a distinctness threshold for dedicated PRU constructions, rather than proving a result about the plain random-circuit ensemble in this entry ([arXiv:2609.03065](https://arxiv.org/abs/2609.03065v1)).`,
    residual: r`The gap is the order of quantifiers. A design for every fixed $t$ does not imply that one fixed polynomial-size ensemble defeats every polynomial-time adversary.

A proof would make the simplest physical model of chaos a cryptographic object; an efficient distinguisher for a natural random-circuit family would be equally decisive.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Pseudorandom unitaries exist assuming quantum-secure one-way functions, by a dedicated construction rather than plain random circuits.", url: "https://arxiv.org/abs/2410.10116v3", date: "2025-05-21", version: "v3" },
    ],
    provenance: [
      { summary: "Raza, Eisert and Fefferman report that ChatGPT 5.5 and 5.6 Pro were used to devise proof strategies for all main results and that one counterexample (Theorem III.5) was proposed by ChatGPT 5.6 Sol.", url: "https://arxiv.org/abs/2609.03065v1", version: "v1" },
      { summary: "Dujmovic, Haferkamp and Poremba state that preliminary versions of Theorems 1.3 and 1.4 predate their use of ChatGPT Astra, which they then used to improve and simplify the constructions and bounds, assist the technical write-up, figures and literature review, and credit for its contribution to the formulation and proof of Lemma 4.3; the authors checked the results.", url: "https://arxiv.org/abs/2610.02100v1", version: "v1" },
    ],
    relations: [{ id: "A13", type: "related" }, { id: "A31", type: "related" }],
    refs: [
      { label: "Brandão, Harrow & Horodecki, 'Local random quantum circuits are approximate polynomial-designs', Comm. Math. Phys. 346 (2016)", url: "https://arxiv.org/abs/1208.0692" },
      { label: "Haferkamp, 'Random quantum circuits are approximate unitary t-designs in depth O(nt^{5+o(1)})', Quantum 6 (2022)", url: "https://arxiv.org/abs/2203.16571" },
      { label: "Chen, Haah, Haferkamp, Liu, Metger & Tan, 'Incompressibility and spectral gaps of random circuits', FOCS 2025, 1304–1312", url: "https://arxiv.org/abs/2406.07478" },
      { label: "Ji, Liu & Song, 'Pseudorandom States, Non-Cloning Theorems and Quantum Money', CRYPTO 2018", url: "https://arxiv.org/abs/1711.00385" },
      { label: "Ma & Huang, 'How to Construct Random Unitaries', STOC 2025", url: "https://arxiv.org/abs/2410.10116" },
      { label: "Schuster, Haferkamp & Huang, 'Random unitaries in extremely low depth', Science 389 (2025)", url: "https://arxiv.org/abs/2407.07754" },
      { label: "Dujmovic, Haferkamp & Poremba, 'On the pseudorandomness of simple quantum processes' (2026 preprint, v1; also IACR ePrint 2026/2303)", url: "https://arxiv.org/abs/2610.02100v1" },
      { label: "Raza, Eisert & Fefferman, 'Distinctness threshold for pseudorandom unitaries' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.03065v1" },
    ] },

  { id: "A28", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-11-30",
    claimStanding: [
      ["Claim", "Full solution: Matthew Liston (Zenodo preprint v1.0, 22 October 2026, Theorem 1.1), total coefficient error at most $\\varepsilon$ and support inside the true support, for every fixed locality, degree and inverse temperature."],
      ["Publication", "Zenodo preprint (doi:10.5281/zenodo.23579855), not on arXiv; not peer reviewed."],
      ["Our reading", "Manuscript read in full on 30 November 2026; the theorem matches the statement's quantifiers. The proof was read but not checked step by step."],
      ["Lean", "Partial: one refinement certificate, formalized conditionally on analytic inputs. The learner is not formalized, so there is no Lean verified badge. Build not rerun here."],
      ["Independent assessment", "None found. The proof is disclosed as AI-generated, with no human proof verification recorded."],
    ],
    title: "Learning Hamiltonian structure from Gibbs states at any temperature",
    statement: r`Fix locality $k$, degree $g$ and inverse temperature $\beta>0$. For an $n$-qubit Hamiltonian $H=\sum_{P\ne I}a_PP$ with real coefficients $|a_P|\le1$, nonidentity Pauli terms of weight at most $k$, each qubit in at most $g$ terms, and unknown support, can the coefficients be learned to accuracy $\varepsilon$ from $\mathrm{poly}(n,1/\varepsilon)$ copies of $e^{-\beta H}/\mathrm{Tr}\,e^{-\beta H}$ in polynomial classical time, for every fixed $\beta$? The identity coefficient is excluded because a constant energy shift leaves the Gibbs state unchanged.`,
    definition: r`**Hamiltonian learning from Gibbs states** asks to recover the coefficients of a local Hamiltonian from copies of its thermal state; in structure learning the set of interaction terms is unknown. This is the basic inverse problem of quantum many-body physics and a benchmark for quantum learning theory.

Anshu, Arunachalam, Kuwahara and Soleimanifar gave sample-efficient learning, Nat. Phys. 17 (2021), [arXiv:2004.07266](https://arxiv.org/abs/2004.07266).`,
    progress: r`- Haah, Kothari and Tang gave optimal high-temperature algorithms ([arXiv:2108.04842](https://arxiv.org/abs/2108.04842)).
- Bakshi, Liu, Moitra and Tang learn the coefficients at any constant temperature in polynomial time, when the interaction structure is known ([arXiv:2310.02243](https://arxiv.org/abs/2310.02243)).
- For general bounded-degree interaction graphs, structure learning is solved only at high temperature: Lewis, Tang and Wright (June 2026; v2 of 2 October 2026) give an efficient algorithm below an explicit inverse-temperature threshold, and explicitly leave the all-temperature case open ([arXiv:2606.30358](https://arxiv.org/abs/2606.30358v2)).
- For lattice-like Hamiltonians, Bergamaschi (1 October 2026, v1) gives the first structure-learning algorithm at every fixed $\beta$ ([arXiv:2610.01074](https://arxiv.org/abs/2610.01074v1)). The unknown interaction graph must have bounded degree and polynomial volume growth, but no embedding is given to the learner. The algorithm uses $e^{\mathrm{poly}(\beta)}\log n$ copies, up to accuracy factors, and $n^{\mathrm{poly}(\beta)}$ time. Its "stationarity test" measures the rate of change of local observables under the detailed-balanced Gibbs-sampler Lindbladian of a guessed Hamiltonian.
- Supplying all candidate Pauli terms to the known-structure algorithms breaks their bounded-degree assumption, which is why general bounded-degree graphs without polynomial volume growth, such as expanders, remained open after these works. An AI-generated claimed solution now covers them (below).`,
    claim: r`**Matthew Liston, [“Learning an unknown bounded-degree quantum Hamiltonian from one thermal state”](https://doi.org/10.5281/zenodo.23579855)** (Zenodo preprint, v1.0, 22 October 2026), Theorem 1.1.

What it claims:
- For fixed locality, interaction degree and positive rational inverse temperature and coefficient bound, with unknown support and no assumption on geometry, gap, correlation decay or minimum coupling, an algorithm using only product single-qubit Pauli measurements on independent Gibbs copies outputs rational coefficients with total error at most $\varepsilon$ and support inside the true support, with polynomial copies, time and bit complexity. This answers the statement, since the maximum error is at most the total error.
- The method combines a thermal Gram floor for fixed-weight operators, a measured stationarity certificate, local selectors of the interaction stars, and a coarse sum-of-squares stage followed by refinement stages built on the flat-polynomial certificate of Bakshi, Liu, Moitra and Tang.
- The claim was reported to the QIQCOP catalogue on 23 October 2026 ([issue #148](https://github.com/Naixu-Guo/quantum-open-problems/issues/148), open, no response as of 30 November 2026).

Caveats:
- The manuscript is not on arXiv or peer reviewed, and is disclosed as AI-generated without human proof verification. Hence “Claimed solved” rather than “Solved”.
- The result is asymptotic. The polynomial degrees depend on $k$, the coupling bound and $\beta$ through astronomically large constants, with exponents involving doubly exponential constants. This is an existence result for polynomial resources, not a practical algorithm.
- The proof was read here but not checked step by step; this is not an expert certification.
- Lean coverage is partial (one refinement certificate, conditional on analytic inputs), so there is no Lean verified badge.`,
    residual: r`If the claim holds, coefficients of bounded-degree Hamiltonians with unknown structure can be learned from Gibbs states at every fixed $\beta$ with polynomial resources. What remains is an independent verification of the proof, copy counts closer to the near-logarithmic dependence on $n$ known for lattice-like graphs, now with polynomial time on bounded-degree expanders, and resource exponents that do not depend on the temperature; the present exponents are astronomically large.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed full solution: polynomial-resource learner with product Pauli measurements for unknown bounded-degree Hamiltonians at every fixed inverse temperature, with total coefficient error at most ε and no false positives. AI-generated, with astronomically large exponents; partial conditional Lean; read in full, not peer reviewed.", url: "https://doi.org/10.5281/zenodo.23579855", date: "2026-10-22", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Structure learning at every fixed inverse temperature for k-local Hamiltonians whose unknown interaction graph has bounded degree and polynomial volume growth, with e^{poly(β)} log n samples and n^{poly(β)} time; general bounded-degree interaction graphs remain open.", url: "https://arxiv.org/abs/2610.01074v1", date: "2026-10-01", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Efficient structure learning from high-temperature Gibbs states; the all-temperature case is explicitly left open.", url: "https://arxiv.org/abs/2606.30358v2", date: "2026-10-02", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Polynomial-time learning of Hamiltonian coefficients from Gibbs states at any constant temperature, with known interaction structure (STOC 2024).", url: "https://arxiv.org/abs/2310.02243v2", date: "2026-05-08", version: "v2" },
    ],
    provenance: [
      { summary: "Lewis, Tang and Wright state that the main technical proofs, except the lower bound, were written without AI, checked with ChatGPT 5.6 Sol (which found issues they repaired), and that the lower-bound proof was generated with ChatGPT 6 Astra; the final proofs were written and verified by the authors.", url: "https://arxiv.org/abs/2606.30358v2", version: "v2" },
      { summary: "Bergamaschi thanks ChatGPT 5.5–6 and Gemini Argon for help with writing proofs, checking them and producing figures, and reports that ChatGPT 5.6 helped remove a log n factor in a shadow-tomography argument and simplify Lipschitz-estimate proofs.", url: "https://arxiv.org/abs/2610.01074v1", version: "v1" },
      { summary: "Liston describes the work as AI-generated research that he directed and curated: the mathematics, proofs, formalization and manuscript substantially involve AI systems (the paper names OpenAI Astra for the internal audit and manuscript, OpenAI Sol for the conditional Lean certificate and Claude Opus for editorial revision). No independent human proof verification, external endorsement or peer review is claimed.", url: "https://doi.org/10.5281/zenodo.23579855", version: "v1" },
    ],
    relations: [{ id: "O9", type: "related" }, { id: "A17", type: "related" }],
    refs: [
      { label: "Anshu, Arunachalam, Kuwahara & Soleimanifar, 'Sample-efficient learning of interacting quantum systems', Nat. Phys. 17 (2021)", url: "https://arxiv.org/abs/2004.07266" },
      { label: "Haah, Kothari & Tang, 'Optimal learning of quantum Hamiltonians from high-temperature Gibbs states', FOCS 2022", url: "https://arxiv.org/abs/2108.04842" },
      { label: "Bakshi, Liu, Moitra & Tang, 'Learning quantum Hamiltonians at any temperature in polynomial time', STOC 2024", url: "https://arxiv.org/abs/2310.02243" },
      { label: "Narayanan, 'Improved algorithms for learning quantum Hamiltonians, via flat polynomials', COLT 2025", url: "https://arxiv.org/abs/2407.04540" },
      { label: "Lewis, Tang & Wright, 'Learning the structure of open quantum systems' (2026 preprint, v2)", url: "https://arxiv.org/abs/2606.30358v2" },
      { label: "Bergamaschi, 'The stationarity test: a framework for learning quantum many-body systems from their thermal states' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.01074v1" },
      { label: "Liston, 'Learning an unknown bounded-degree quantum Hamiltonian from one thermal state' (Zenodo preprint, v1.0, 2026)", url: "https://doi.org/10.5281/zenodo.23579855" },
    ] },

  { id: "A29", cat: "complexity", horizon: "sharp",
    reviewedAt: "2026-11-08",
    title: "Public-key quantum money from standard assumptions",
    statement: r`Construct a public-key quantum money scheme (efficiently verifiable by anyone, unforgeable by any polynomial-time quantum adversary) whose security reduces to a standard, well-studied post-quantum assumption such as Learning With Errors, without indistinguishability obfuscation or idealized oracles; or show that such a reduction is impossible for natural classes of constructions.`,
    definition: r`**Public-key quantum money** uses no-cloning to make unforgeable banknotes that anyone can verify. Quantum money goes back to Wiesner; private-key schemes are well understood, and public verification is the hard part.

Standard reference: Aaronson and Christiano, “Quantum money from hidden subspaces”, STOC 2012, [arXiv:1203.4740](https://arxiv.org/abs/1203.4740).`,
    progress: r`- Aaronson and Christiano gave a scheme relative to an oracle and a hidden-subspace candidate; some concrete candidates, including a lattice-based scheme, were later broken; knots and group-action constructions require their own security assessments.
- Zhandry introduced quantum lightning, which implies public-key money, and showed that any collision-resistant hash function that is not collapsing yields it, with infinitely-often security; the same paper builds public-key money from post-quantum indistinguishability obfuscation (iO) ([arXiv:1711.02276](https://arxiv.org/abs/1711.02276)).
- In 2025, Shmueli and Zhandry built one-shot signatures, which imply public-key quantum money, from sub-exponentially secure post-quantum iO plus LWE, or unconditionally relative to a classical oracle ([arXiv:2507.12456](https://arxiv.org/abs/2507.12456)); Huang and Vaikuntanathan simplified the scheme ([arXiv:2510.10899](https://arxiv.org/abs/2510.10899v2)). These rely on iO, whose post-quantum security is itself not based on a standard assumption.`,
    residual: r`A scheme from LWE alone, or another standard assumption, would resolve the construction question. A black-box separation would establish a barrier for the specified class of reductions, without excluding non-black-box constructions.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "One-shot signatures, implying public-key quantum money, from sub-exponentially secure post-quantum iO plus LWE, or relative to a classical oracle (CRYPTO 2025); not from LWE alone.", url: "https://arxiv.org/abs/2507.12456v1", date: "2025-07-16", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Simpler one-shot signature scheme with perfect correctness; plain-model security still uses obfuscation.", url: "https://arxiv.org/abs/2510.10899v2", date: "2026-07-27", version: "v2" },
    ],
    relations: [{ id: "A22", type: "related" }],
    refs: [
      { label: "Aaronson & Christiano, 'Quantum Money from Hidden Subspaces', STOC 2012", url: "https://arxiv.org/abs/1203.4740" },
      { label: "Zhandry, 'Quantum Lightning Never Strikes the Same State Twice', EUROCRYPT 2019", url: "https://arxiv.org/abs/1711.02276" },
      { label: "Shmueli & Zhandry, 'On One-Shot Signatures, Quantum vs Classical Binding, and Obfuscating Permutations', CRYPTO 2025", url: "https://arxiv.org/abs/2507.12456" },
      { label: "Huang & Vaikuntanathan, 'A Simple and Efficient One-Shot Signature Scheme' (2025 preprint, v2)", url: "https://arxiv.org/abs/2510.10899v2" },
    ] },

  { id: "A30", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-11-30",
    claimStanding: [
      ["Claim", "Two full solutions: Zhang and Chen for every exact qubit code with $K>1$ (arXiv:2606.15558, v1, June 2026); Grishin and Zabokritskiy, by a different route, for every integer local dimension $p\\ge2$ through the stronger Yu–Lai–Oh bounds (arXiv:2610.30088, v2, October 2026)."],
      ["Publication", "Both arXiv preprints (v1 and v2 respectively); not peer reviewed. Grishin and Zabokritskiy's certificates are archived on Zenodo."],
      ["Our reading", "Grishin and Zabokritskiy's 180-page paper read in full on 30 November 2026, with no error found. Zhang and Chen's qubit proof was matched against the question on 8 November 2026 but not checked here."],
      ["Computation", "For Grishin and Zabokritskiy, the interval-arithmetic run on 16,699 rectangles and the regeneration of 35,476 coefficient arrays were replayed here with the authors' code and passed; the package for Appendices A–I was not replayed."],
      ["Lean", "Partial: mariyaholic formalizes the overlap inequality and the qubit bound from weight-enumerator identities and Rains's length bound taken as hypotheses (build replayed here under Lean 4.36.0); the reduction from a physical code is not formalized."],
      ["Independent assessment", "None found. The two proofs are independent of each other, which is not a verification of either."],
    ],
    title: "Degenerate quantum codes and the quantum Hamming bound",
    statement: r`Can an exact qubit quantum code $((n,K,d))$ with $K>1$ violate the quantum Hamming bound $K\sum_{j=0}^{t}\binom{n}{j}3^j\le 2^n$, $t=\lfloor(d-1)/2\rfloor$? The bound is proved for nondegenerate codes; the question is whether degeneracy can beat it.`,
    definition: r`**The quantum Hamming bound** (sphere-packing bound) follows from a counting argument when distinct correctable errors map the code to orthogonal subspaces. Degenerate codes, where different errors act identically on the code space, escape the argument.

Whether degenerate codes can beat the bound has been open since Gottesman's thesis, “Stabilizer codes and quantum error correction” (1997), [arXiv:quant-ph/9705052](https://arxiv.org/abs/quant-ph/9705052).`,
    progress: r`- CSS codes over large alphabets obey the bound (Sarvepalli and Klappenecker, [arXiv:0812.2674](https://arxiv.org/abs/0812.2674)).
- No code with $d<127$ violates it (Dallas, Andreadakis and Lidar, [arXiv:2208.11800](https://arxiv.org/abs/2208.11800)), assuming their numerically checked conjecture on the Li–Xing threshold length $N(d)$.
- Some subsystem codes (Bacon–Shor) do violate the subsystem analogue, which is a different question.
- Zhang and Chen extend their claim to every local dimension $q\ge3$ ([arXiv:2606.22538](https://arxiv.org/abs/2606.22538v2), v2, October 2026): with the squared Lloyd polynomial in the Li–Xing linear program, a uniform margin covers $q\ge4$, and qutrits need a quadratically filtered Lloyd square on an intermediate window of lengths. The finite steps are exact computer certificates printed in the Supplemental Material. Not peer reviewed and not independently assessed.`,
    claim: r`**Zhang and Chen, [“Degeneracy Cannot Violate the Quantum Hamming Bound”](https://arxiv.org/abs/2606.15558v1)** (arXiv:2606.15558, v1, June 2026).

What it claims:
- Every exact binary quantum subspace code with $K>1$ obeys the quantum Hamming bound, degenerate or not and additive or not.
- The proof turns the Li–Xing linear-programming polynomial into an exact intersection count for quaternary Hamming balls.

Caveats:
- A single preprint, not peer reviewed and not yet independently assessed. Hence “Claimed solved” rather than “Solved”, for the qubit statement above.
- A partial Lean formalization by mariyaholic proves the all-radius combinatorial overlap inequality and derives the qubit Hamming bound from weight-enumerator identities and Rains's length bound, both supplied as hypotheses ([pinned source](https://github.com/mariyaholic/lean-fc-proofs/blob/9a643f2b87f370281c84333e764d6b6edcaa968b/lean/qhb-qubit-certify/QhbQubitCertify.lean)). The package builds with warnings treated as errors under Lean 4.36.0; the three public theorem axiom reports contain only standard Lean foundations. The reduction from a physical quantum code to those hypotheses is outside the formalization, so there is no Lean verified badge.

**Grishin and Zabokritskiy, [“The strengthened quantum Hamming bound of Yu, Lai, and Oh”](https://arxiv.org/abs/2610.30088v2)** (arXiv:2610.30088, v2, October 2026) give a second proof that does not use the Zhang–Chen results.

What it claims:
- Every exact code of dimension $K>1$, in every integer local dimension $p\ge2$ and for both distance parities, obeys the strengthened Hamming-type bounds conjectured by Yu, Lai and Oh. The member of the family with interpolation parameter $e=0$ is at least as strong as the quantum Hamming bound, so the qubit statement above follows.
- More generally, $Kf(0)\le p^n\,\mathbb E f(X)$ with $X\sim\mathrm{Bin}(n,1-p^{-2})$ for every real polynomial $f$ of degree below the distance that is nonnegative on $\{0,\dots,n\}$ and positive at zero.
- For qubits the proof uses Rains's shadow length bound; for $p\ge3$ it bounds the remaining lengths by direct dimension estimates.

Caveats:
- Computer-assisted (180 pages): exact rational and outward-rounded interval certificates are archived on [Zenodo](https://doi.org/10.5281/zenodo.23552688); no formalization. Not peer reviewed and not independently assessed, so the entry stays “Claimed solved”.
- For this catalogue the paper was read in full; the interval-arithmetic run on the 16,699 rectangles and the regeneration of the 35,476 coefficient arrays were replayed with the authors' code and passed, and several other finite certificates were regenerated independently from the paper's specifications. The package for Appendices A–I was not replayed.`,
    residual: r`The qubit statement has two independent claimed proofs, and the qudit analogue $K\sum_{j=0}^{t}\binom{n}{j}(q^2-1)^j\le q^n$ has two as well: Zhang and Chen for $q\ge3$, Grishin and Zabokritskiy for every integer $q\ge2$. None has been independently assessed.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Partial Lean formalization: all-radius overlap inequality and the qubit Hamming bound conditional on WeightEnumerators and RainsLengthBound. Build replayed under Lean 4.36.0; physical-code reduction is outside scope; no badge.", url: "https://github.com/mariyaholic/lean-fc-proofs/blob/9a643f2b87f370281c84333e764d6b6edcaa968b/lean/qhb-qubit-certify/QhbQubitCertify.lean", date: "2026-11-30" },
      { kind: "preprint", role: "claimed-solution", summary: "Claimed proof that every exact binary subspace code with K>1 obeys the quantum Hamming bound, including degenerate codes; pending assessment.", url: "https://arxiv.org/abs/2606.15558v1", date: "2026-06-14", version: "v1" },
      { kind: "preprint", role: "claimed-solution", summary: "Second, independent claimed proof: every exact code with K>1 in every integer local dimension p≥2 obeys the rounded Yu–Lai–Oh bounds, which contain the quantum Hamming bound. Computer-assisted, certificates on Zenodo; pending assessment.", url: "https://arxiv.org/abs/2610.30088v2", date: "2026-10-22", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Claimed extension of the quantum Hamming bound to every local dimension q≥3, degenerate and nonadditive codes included; exact certificates in the Supplemental Material. Pending assessment.", url: "https://arxiv.org/abs/2606.22538v2", date: "2026-10-05", version: "v2" },
      { kind: "preprint", role: "progress", summary: "No ((n,K,d)) code with d<127 can violate the quantum Hamming bound, assuming a numerically checked conjecture on the Li–Xing threshold length N(d).", url: "https://arxiv.org/abs/2208.11800v2", date: "2022-12-13", version: "v2" },
    ],
    provenance: [
      { summary: "In Formal Conjectures pull request #8751, mariyaholic states that AI assistance was used in drafting the formalization and that all statements and linked proofs were reviewed and kernel-verified locally. This is the contributor’s own account.", url: "https://github.com/google-deepmind/formal-conjectures/pull/8751" },
    ],
    relations: [{ id: "A7", type: "related" }],
    refs: [
      { label: "mariyaholic, partial Lean certification of the qubit Hamming bound, conditional on code-enumerator and Rains hypotheses (30 November 2026)", url: "https://github.com/mariyaholic/lean-fc-proofs/blob/9a643f2b87f370281c84333e764d6b6edcaa968b/lean/qhb-qubit-certify/QhbQubitCertify.lean" },
      { label: "Gottesman, 'Stabilizer Codes and Quantum Error Correction' (PhD thesis, 1997)", url: "https://arxiv.org/abs/quant-ph/9705052" },
      { label: "Sarvepalli & Klappenecker, 'Degenerate quantum codes and the quantum Hamming bound', PRA 81 (2010)", url: "https://arxiv.org/abs/0812.2674" },
      { label: "Dallas, Andreadakis & Lidar, 'No ((n,K,d<127)) code can violate the quantum Hamming bound', IEEE BITS 2, 33–38 (2022)", url: "https://arxiv.org/abs/2208.11800" },
      { label: "Zhang & Chen, 'Degeneracy Cannot Violate the Quantum Hamming Bound' (2026 preprint, v1)", url: "https://arxiv.org/abs/2606.15558v1" },
      { label: "Zhang & Chen, 'The Quantum Hamming Bound in Arbitrary Local Dimension' (2026 preprint, v2)", url: "https://arxiv.org/abs/2606.22538v2" },
      { label: "Grishin & Zabokritskiy, 'The strengthened quantum Hamming bound of Yu, Lai, and Oh' (2026 preprint, v2)", url: "https://arxiv.org/abs/2610.30088v2" },
    ] },

  { id: "A31", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-12-15",
    lean: { url: "https://github.com/DominicWB/LinearQuerySynthesis/tree/b0e3495edad5ba021fe341f3e5e31b5c4ae3665f", note: "Berry and Rawat report a Lean 4 formalization of Theorem A.1 of Berry, Rawat, Simon and Low (declaration refined_wire_gen_D), with an axiom audit limited to the standard axioms. It covers this second claim, not OpenAI's. Lean code developed with Opus 5.5; the build was not rerun here, and the formal circuit and diamond-norm model was not audited." },
    claimStanding: [
      ["Claim", "Full positive answer at diamond-norm error at most $1/2$, with a nonconstructive Boolean oracle (OpenAI Math Release manuscript, 5 October 2026, Theorem 1.1). Stronger claim by Berry, Rawat, Simon and Low (arXiv:2612.20543v1, Theorem A.1): any error $\\varepsilon\\le1/2$, $O(n)$ queries, $O(n^2\\log(n/\\varepsilon))$ qubits, and an oracle computed deterministically in $O(N^3n^4)$ bit operations at fixed accuracy."],
      ["Publication", "OpenAI: GitHub release, unchanged since 6 October 2026, not on arXiv. Berry et al.: arXiv v1, 13 December 2026. Neither peer reviewed."],
      ["Our reading", "OpenAI's Theorem 1.1 was matched against the question on 8 November 2026; its proof was not checked. Berry et al. was read in full on 15 December 2026. Theorem A.1 matches the question (the circuit depends only on $n$ and $\\varepsilon$). The row-selection lemma, the recovery lemma and the query recursion were re-derived, and the recovery bound was checked numerically on random unitaries of dimension 3 to 5."],
      ["Lean", "OpenAI: none listed. Berry et al.: Lean 4 formalization of Theorem A.1 reported by Berry and Rawat (commit b0e3495), axiom audit reported limited to propext, Classical.choice and Quot.sound; not rebuilt here."],
      ["Independent assessment", "No refereed assessment. He, Ou and Zhao (arXiv:2611.02819) re-expose OpenAI's construction and use it. Berry et al. build on its reduction and recount its parameters, but give no verdict on its proof."],
    ],
    title: "The unitary synthesis problem",
    statement: r`(Aaronson–Kuperberg.) Is there a polynomial-size quantum oracle circuit family $\{A_n\}$, depending only on $n$, such that for every $n$-qubit unitary $U$ some Boolean oracle $f$ makes $A_n^f$ implement $U$ to constant error in diamond norm?`,
    definition: r`**The unitary synthesis problem** asks whether every unitary can be implemented efficiently given a suitable classical oracle, the unitary analogue of the fact that any Boolean function is computable with an oracle for it. A positive answer means classical oracles suffice for quantum transformations; a negative one would separate quantum from classical advice in a strong sense.

The question is due to Aaronson and Kuperberg, “Quantum versus classical proofs and advice”, Theory of Computing 3 (2007), [arXiv:quant-ph/0604056](https://arxiv.org/abs/quant-ph/0604056).`,
    progress: r`- Lombardi, Ma and Wright proved that one oracle query does not suffice in general ([IACR ePrint 2023/1602](https://eprint.iacr.org/2023/1602)), and Dong, Lombardi and Ma gave explicit unitaries needing two queries ([arXiv:2607.26478](https://arxiv.org/abs/2607.26478v1)).
- Rosenthal gave the best algorithm known before the claim, with about $2^{n/2}$ oracle queries, as recalled by Brakerski and Yuen ([arXiv:2605.09957](https://arxiv.org/abs/2605.09957)).
- Brakerski and Yuen connected the problem to scalable pseudorandom unitaries ([arXiv:2605.09957](https://arxiv.org/abs/2605.09957)).`,
    claim: r`**OpenAI, [“Polynomial-Time Unitary Synthesis from a Boolean Oracle”](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Polynomial-Time-Unitary-Synthesis-from-a-Boolean-Oracle-October-5-2026/paper.pdf)** (OpenAI Math Release on GitHub, public 6 October 2026, not on arXiv).

What it claims:
- A positive answer with diamond-norm error at most $1/2$ (without dividing the norm by two). No efficient classical procedure to construct the Boolean oracle from a description of $U$ is asserted (OpenAI; supplied by Berry et al., below).
- A polynomial-time classical algorithm outputs, for each $n$, a circuit with polynomially many gates and Boolean-oracle calls that implements any $n$-qubit unitary for a suitable oracle.

**Berry, Rawat, Simon & Low, [“Linear-query unitary synthesis with a classically computable Boolean oracle”](https://arxiv.org/abs/2612.20543v1)** (arXiv, 13 December 2026, v1).

What it claims (Theorem A.1):
- For every $n$ and every $0<\varepsilon\le1/2$, a circuit generated in time polynomial in $n+\log(1/\varepsilon)$, independent of $U$, implements every $n$-qubit unitary to diamond-norm error $\varepsilon$ (without the factor $1/2$) with $O(n)$ Boolean queries, $O(n^2\log(n/\varepsilon))$ qubits including the oracle registers, and Clifford+$T$ gates outside the oracle.
- A deterministic classical compiler builds a Boolean circuit for the oracle from fixed-point entries of $U$, in $O(N^3n^4)$ bit operations at fixed accuracy, where $N=2^n$.
- The construction builds on OpenAI's recursive reduction. A row selection that makes the feedback block contracting gives $O(n)$ levels, and each level makes a constant number of queries. The paper computes that OpenAI's published parameters give $O(n^{52})$ queries and $O(n^{10})$ qubits.

Caveats:
- Not peer reviewed, and no independent assessment was found. Hence “Claimed solved” rather than “Solved”.
- He, Ou and Zhao (3 November 2026) use this claim to prove unitaryQIP = unitaryPSPACE ([arXiv:2611.02819](https://arxiv.org/abs/2611.02819v1)). Their Theorem 4.6 restates the synthesis result with error below $2^{-\beta-1}$ and polynomial size, attributed to OpenAI. Appendix B gives a self-contained exposition of the construction. This is independent engagement and downstream use, not a refereed assessment.
- OpenAI lists itself as author and states that an internal OpenAI model produced the manuscript collection. No Lean formalization is listed for this family at the cited commit.
- Berry et al. is a v1 preprint, not peer reviewed. It gives a self-contained proof of its own theorem but does not check OpenAI's proof. Berry and Rawat report a Lean 4 formalization of Theorem A.1 (declaration refined_wire_gen_D, [commit b0e3495](https://github.com/DominicWB/LinearQuerySynthesis/tree/b0e3495edad5ba021fe341f3e5e31b5c4ae3665f)), whose axiom audit they report as limited to the standard axioms. It was not rebuilt here. No $\Omega(n)$ query lower bound is known with polynomially many qubits.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", lean: true, summary: "Second, stronger claimed solution building on OpenAI's reduction: O(n) Boolean queries, O(n^2 log(n/eps)) qubits, arbitrary diamond-norm error, and an explicit deterministic oracle compiler in O(N^3 n^4) bit operations at fixed accuracy; authors' Lean formalization of Theorem A.1 (commit b0e3495), not rebuilt.", url: "https://arxiv.org/abs/2612.20543v1", date: "2026-12-13", version: "v1" },
      { kind: "preprint", role: "claimed-solution", summary: "Claimed positive answer to the constant-error unitary synthesis problem with a polynomial-size circuit and one Boolean oracle; OpenAI GitHub manuscript, pending assessment.", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Polynomial-Time-Unitary-Synthesis-from-a-Boolean-Oracle-October-5-2026/paper.pdf", date: "2026-10-06", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Re-exposes the synthesis construction in Appendix B and uses it for unitaryQIP = unitaryPSPACE; its exponentially precise Theorem 4.6 is attributed to OpenAI. Not a refereed assessment.", url: "https://arxiv.org/abs/2611.02819v1", date: "2026-11-03", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Explicit unitaries requiring two oracle queries, sharpening the one-query lower bound.", url: "https://arxiv.org/abs/2607.26478v1", date: "2026-07-29", version: "v1" },
    ],
    provenance: [
      { summary: "Berry, Rawat, Simon and Low state that the derivations were developed with GPT-6, GPT-6.2 and GPT-6.3 Astra and checked with Fable 5.1, and that the Lean code was developed with Opus 5.5.", url: "https://arxiv.org/abs/2612.20543v1", version: "v1" },
      { summary: "OpenAI lists itself as author and states that an internal OpenAI model produced the manuscript collection. No Lean formalization is listed for this family at the cited commit.", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/README.md" },
      { summary: "He, Ou and Zhao report extensive GPT-6 assistance with formulation, proof checks, typesetting and language; they state that they reviewed the manuscript and take responsibility for it.", url: "https://arxiv.org/abs/2611.02819v1", version: "v1" },
    ],
    relations: [{ id: "A10", type: "related" }, { id: "A27", type: "related" }],
    refs: [
      { label: "Berry, Rawat, Simon & Low, 'Linear-query unitary synthesis with a classically computable Boolean oracle' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.20543v1" },
      { label: "Berry & Rawat, 'LinearQuerySynthesis' Lean 4 formalization (commit b0e3495, 13 December 2026)", url: "https://github.com/DominicWB/LinearQuerySynthesis/tree/b0e3495edad5ba021fe341f3e5e31b5c4ae3665f" },
      { label: "Aaronson & Kuperberg, 'Quantum Versus Classical Proofs and Advice', Theory of Computing 3 (2007)", url: "https://arxiv.org/abs/quant-ph/0604056" },
      { label: "Lombardi, Ma & Wright, 'A one-query lower bound for unitary synthesis and breaking quantum cryptography', STOC 2024", url: "https://eprint.iacr.org/2023/1602" },
      { label: "Brakerski & Yuen, 'On Scalable Pseudorandom Unitaries and the Unitary Synthesis Problem' (2026 preprint)", url: "https://arxiv.org/abs/2605.09957" },
      { label: "Dong, Lombardi & Ma, 'Explicit Separations for One-Query Unitary Synthesis' (FOCS 2026; preprint v1)", url: "https://arxiv.org/abs/2607.26478v1" },
      { label: "OpenAI, 'Polynomial-Time Unitary Synthesis from a Boolean Oracle' (OpenAI Math Release manuscript, dated 5 October 2026)", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Polynomial-Time-Unitary-Synthesis-from-a-Boolean-Oracle-October-5-2026/paper.pdf" },
      { label: "He, Ou & Zhao, 'unitaryQIP = unitaryPSPACE' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.02819v1" },
    ] },

  { id: "A32", cat: "complexity", horizon: "incremental", status: "claimed-solved",
    reviewedAt: "2026-12-10",
    claimStanding: [
      ["Claim", "Matching bounds up to one dimension: max(1, ⌊(n+1)/(e²+1)⌋) ≤ c(e,n) ≤ ⌈n/(e²+1)⌉ for all n ≥ 1 and 1 ≤ e ≤ n², so c(e,n) = n/(e²+1) + O(1) uniformly, with explicit error spaces attaining the upper bound (Zhang, Theorem 1.1)."],
      ["Publication", "Review draft on the author's website, version 1.1 of 13 November 2026, marked 'independent proof and prior-work review pending'. Version 2.0 of 16 November, cited by Liu (arXiv:2612.14414v1), was not reachable from this session. Not on arXiv; not peer reviewed."],
      ["Our reading", "Version 1.1 read in full on 10 December from a copy supplied by the maintainer. The variational proof, the block construction and the gap count were checked step by step; numerically, the loss vanishes at n = Dk−1 for random systems (D, k) = (3,2), (3,3), (4,2), (4,3), (5,2), and the constructed product spaces are the block-diagonal algebras."],
      ["Lean", "None reported in version 1.1."],
      ["Independent assessment", "None found. Liu (arXiv:2612.14414v1) cites the rank-k bound and sharpens its rank-two case; that is a related result, not a review."],
    ],
    title: "Tough error models: asymptotic growth of the guaranteed code dimension",
    statement: r`An error model is an $e$-dimensional space $E$ of operators on $\mathbb C^n$; a subspace $C$ with projector $P_C$ corrects $E$ if $P_CA^\dagger BP_C=\lambda(A,B)P_C$ for all $A,B\in E$. Let $c(e,n)$ be the largest $c$ such that every $e$-dimensional $E$ on $\mathbb C^n$ has a correcting code of dimension $c$. Known bounds give $n/e^4\lesssim c(e,n)\le\lceil n/e\rceil$. Determine the growth of $c(e,n)$ in $e$ for $n\gg e$: prove $c(e,n)\ge\kappa\,n/e^{a}$ with a universal $\kappa>0$ and some $a<4$, or construct "tough" error models whose largest correcting code has dimension $o(n/e)$, ideally matching the lower bound. The target is this asymptotic law; exact values of $c(e,n)$, which depend on rounding, are a separate question recorded under What remains open.`,
    definition: r`**A tough error model** is an error space whose correctable codes are as small as possible given only its dimension. Knill, Laflamme and Viola showed that large codes exist for any noise, depending solely on the dimension of the error space and not on its structure, “Theory of Quantum Error Correction for General Noise”, PRL 84, 2525 (2000), [arXiv:quant-ph/9908066](https://arxiv.org/abs/quant-ph/9908066). The question asks how large a code can be guaranteed without further information about $E$, and is [IQOQI problem 14](https://oqp.iqoqi.oeaw.ac.at/tough-error-models/).

The upper bound comes from taking $E$ spanned by $e$ orthogonal projections of dimension about $n/e$: the corresponding Lüders measurement channel carries at most $n/e$ dimensions, so $c(e,n)\le\lceil n/e\rceil$. Equivalently, a correcting code of dimension $k$ is a rank-$k$ projection compressing every operator in the Hermitian span of $\{A^\dagger B\}$, of real dimension at most $e^2$, to a multiple of itself: the joint rank-$k$ numerical range of those operators must be nonempty.`,
    progress: r`- Knill, Laflamme and Viola (2000) greedily build a code detecting a $D$-dimensional operator space for classical information, of dimension at least $\lceil n/D\rceil$, and extract a quantum code of dimension at least $\lceil\lceil n/D\rceil/(D+1)\rceil$ by a Tverberg-type partition argument; with $D\le e^2$ this gives $c(e,n)\gtrsim n/(e^2(e^2+1))$ ([arXiv:quant-ph/9908066](https://arxiv.org/abs/quant-ph/9908066)).
- Choi, Kribs and Życzkowski recast code existence as a compression problem and introduced the higher-rank numerical range (Lin. Alg. Appl. 418 (2006), [arXiv:math/0511278](https://arxiv.org/abs/math/0511278)).
- Li and Poon (J. Operator Theory 66 (2011)) showed that the joint rank-$k$ numerical range of any $m$ Hermitian operators is nonempty once $n\ge(k-1)(m+1)^2$, a slight sharpening of the Knill–Laflamme–Viola argument; with $m\le e^2$ it still gives order $n/e^4$ ([arXiv:0812.4772](https://arxiv.org/abs/0812.4772)).
- Lau, Li, Poon and Sze (J. Funct. Anal. 275 (2018)) extended non-emptiness and star-shapedness to joint $(p,q)$-matricial ranges, which they motivate by quantum error correction. They note that for $m=1,2$ the dimension condition improves to $n\ge(m+1)k-m$, linear in $m$ ([arXiv:1710.09555](https://arxiv.org/abs/1710.09555)). For a single Hermitian operator, $n\ge2k-1$ is also necessary.
- Bowei Liu (9 December 2026, v1) proves the sharp rank-two condition for every $m$: any $m$ Hermitian $n\times n$ matrices have a common rank-two projection $P$ with $PA_jP=\lambda_jP$ whenever $n\ge m+2$, and the diagonal algebra shows that $n=m+1$ can fail ([arXiv:2612.14414](https://arxiv.org/abs/2612.14414v1)). Hence every operator system of dimension at most $n-1$, in particular $\mathrm{span}\{I,A^\dagger B\}$ for any $E$ with $e^2+2\le n$, has a correctable qubit, so $c(e,n)\ge2$ once $n\ge e^2+2$, and already for $n\ge e^2+1$ when the errors are the Kraus operators of a channel, whose products span the identity; complete dephasing shows that dimension $n$ can destroy every qubit code. This also gives Weaver's lower quantum Turán number $T^\downarrow(n,1)=n$. The proof minimizes the squared traceless parts of the compressions and uses the quaternionic structure of traceless $2\times2$ Hermitian matrices to find, at any stationary frame with positive loss, four directions whose second variations sum to minus four times the loss. The paper was read in full and the argument checked; a numerical search found common scalar compressions for random families at $n=m+2$ ($m=3,4,6$). The author reports a Lean formalization of the theorem, not inspected here. Liu cites Zhang's rank-$k$ bound below; at rank two his threshold $n\ge D+1$ for an operator system of dimension $D$ improves Zhang's $n\ge2D-1$, and it settles every pair with $e^2+2\le n\le 2e^2+1$, where Zhang's bounds are $1$ and $2$: there $c(e,n)=2$, in particular $c(2,6)=2$. Liu submitted this six-level consequence in [issue #116](https://github.com/jpbruneton/open_quantum_problems/issues/116). For this catalogue the upper bound $c(2,6)\le2$ was also checked directly: on $\mathbb C^6$ split into three two-dimensional blocks with projections $P_1,P_2,P_3$, the errors $A=P_1+P_3$ and $B=P_2+P_3$ give products spanning $\{P_1,P_2,P_3\}$, and by Weaver's Proposition 2.1 no three-dimensional code compresses all three to scalars ([arXiv:1802.07394](https://arxiv.org/abs/1802.07394v1)). A rank-two code was found numerically for 160 random and adversarial two-dimensional error spaces on six levels. The Lean sources at [commit d24cc46](https://github.com/boweiliu0428/quantum-anticliques-lean/tree/d24cc46822a73d25417e3790050e72fb336fd71b) (declarations Anticlique.exists_scalar_rank_two_compression and Anticlique.exists_anticlique) state the compression theorem and its operator-system corollary and contain no sorry or added axiom; the build was not rerun, and the Knill–Laflamme step lies outside the formal statements.`,
    claim: r`**Yuxuan Zhang, [“Scalar compressions and asymptotically optimal tough error models”](https://yuxuanzhang1995.github.io/agentic-research/tough-error-models/)** (review draft, version 1.1 of 13 November 2026).

Every $e$-dimensional error space on $\mathbb C^n$ has a correcting code of dimension $\max\bigl(1,\lfloor (n+1)/(e^2+1)\rfloor\bigr)$, and explicit error spaces have no correcting code above $\lceil n/(e^2+1)\rceil$. The two bounds differ by at most one, so $c(e,n)=n/(e^2+1)+O(1)$ uniformly in $e$ and $n$, and $c(e,n)\sim n/(e^2+1)$ whenever $n/(e^2+1)\to\infty$. Both alternatives of the question are thus settled at the exponent $a=2$: the lower bound improves the Knill–Laflamme–Viola order $n/e^4$, and the tough models have largest code dimension $o(n/e)$.

The lower bound rests on a scalar-compression theorem: every operator system of dimension $D$ in $M_n(\mathbb C)$ has a rank-$k$ projection compressing it to scalars when $2\le k\le n$ and $n\ge Dk-1$. The proof minimizes the sum of the squared traceless parts of the compressed Hermitian basis over $n\times k$ isometries. At a minimum with positive loss, stationarity forces two independent linear dependencies among the $Dk$ columns $X, H_1X,\dots,H_{D-1}X$, which leaves a unit vector orthogonal to all of them when $n\ge Dk-1$; rotating each column of $X$ toward it gives second variations summing to minus four times the loss. The upper bound places $e^2+1$ balanced coordinate blocks under the zero vector and the $e^2$ rank-one spanning vectors $u_i$, $u_i+u_j$, $u_i+\mathrm{i}u_j$; the products $A_i^\dagger A_j$ then span exactly the block-diagonal projections, and a block-rank argument, proved in the draft, bounds every code by the largest block. The model has a common zero block, so the errors are not the Kraus operators of a channel.`,
    residual: r`The growth of $c(e,n)$, the target of this entry, is claimed settled at $n/(e^2+1)+O(1)$. Exact values form a separate target and remain open where the two bounds differ, that is for $n=q(e^2+1)+r$ with $q\ge2$ and $1\le r\le e^2-1$; the first undetermined two-error case is $c(2,11)\in\{2,3\}$. Zhang relates this rounding to the question whether every operator system of dimension $D$ has a scalar compression of rank $\lceil n/D\rceil$, which he identifies with a form of a conjecture of Weaver on lower quantum Turán numbers; Liu's theorem is its rank-two case. Whether channels, whose Kraus products span the identity, can be as tough as the unnormalized models is not addressed. Approximate codes and codes for specific physical noise, such as independent qubit errors, are different questions.`,
    evidence: [
      { kind: "published", role: "progress", summary: "Codes of dimension at least ⌈⌈n/D⌉/(D+1)⌉ correct any error space whose detectable span has dimension D ≤ e², whatever its structure; about n/e⁴.", url: "https://doi.org/10.1103/PhysRevLett.84.2525", date: "2000-03-13" },
      { kind: "published", role: "progress", summary: "The joint rank-k numerical range of m Hermitian operators is nonempty if n ≥ (k−1)(m+1)², giving the same n/e⁴ order for code dimension (J. Operator Theory 66, 2011).", url: "https://arxiv.org/abs/0812.4772v1", date: "2008-12-27", version: "v1" },
      { kind: "published", role: "progress", summary: "Non-emptiness and star-shapedness of joint matricial ranges for large n; a linear dimension condition (m+1)k−m only for m = 1, 2 (J. Funct. Anal. 275, 2018).", url: "https://arxiv.org/abs/1710.09555v3", date: "2018-04-04", version: "v3" },
      { kind: "preprint", role: "claimed-solution", summary: "max(1, ⌊(n+1)/(e²+1)⌋) ≤ c(e,n) ≤ ⌈n/(e²+1)⌉, a gap of at most one, from a variational scalar-compression theorem (rank k once n ≥ Dk−1) and explicit block-diagonal tough error spaces. Version 1.1 of 13 November read in full and checked here; version 2.0 of 16 November not read. Review draft, not peer reviewed.", url: "https://yuxuanzhang1995.github.io/agentic-research/tough-error-models/", date: "2026-11-13", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Sharp rank-two threshold: m Hermitian n×n matrices have a common rank-two scalar compression whenever n ≥ m+2, so every error space on n ≥ e²+2 levels has a correctable qubit, and c(2,6) = 2 (issue #116, with a three-block upper bound checked here). Lean formalization of the compression theorem inspected statically (commit d24cc46), build not rerun. Qubit codes only. Not peer reviewed.", url: "https://arxiv.org/abs/2612.14414v1", date: "2026-12-09", version: "v1" },
    ],
    provenance: [
      { summary: "Version 1.1 of Zhang's draft contains no statement on the use of AI tools; it is hosted under an 'agentic-research' section of the author's website. Absence of a statement is not evidence of no AI use.", url: "https://yuxuanzhang1995.github.io/agentic-research/tough-error-models/", version: "v1" },
      { summary: "Liu states that he used Claude (Anthropic) in developing the proof and its Lean formalization, and Codex (OpenAI) in checking the source, reviewing the literature and revising the exposition.", url: "https://arxiv.org/abs/2612.14414v1", version: "v1" },
      { summary: "Issue #116 adds that Codex helped identify the six-level consequence c(2,6) = 2 and prepare the report.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/116" },
    ],
    relations: [{ id: "A30", type: "related" }, { id: "A18", type: "related" }],
    refs: [
      { label: "Knill, Laflamme & Viola, 'Theory of Quantum Error Correction for General Noise', PRL 84, 2525 (2000)", url: "https://arxiv.org/abs/quant-ph/9908066" },
      { label: "Knill, Laflamme, Ashikhmin, Barnum, Viola & Zurek, 'Introduction to Quantum Error Correction' (2002)", url: "https://arxiv.org/abs/quant-ph/0207170" },
      { label: "Choi, Kribs & Życzkowski, 'Higher-rank numerical ranges and compression problems', Lin. Alg. Appl. 418 (2006)", url: "https://arxiv.org/abs/math/0511278" },
      { label: "Li & Poon, 'Quantum error correction and generalized numerical ranges', J. Operator Theory 66 (2011)", url: "https://arxiv.org/abs/0812.4772" },
      { label: "Lau, Li, Poon & Sze, 'Convexity and star-shapedness of matricial range', J. Funct. Anal. 275 (2018)", url: "https://arxiv.org/abs/1710.09555" },
      { label: "Zhang, 'Scalar compressions and asymptotically optimal tough error models' (2026 review draft, v1.1)", url: "https://yuxuanzhang1995.github.io/agentic-research/tough-error-models/" },
      { label: "Liu, 'Rank-two scalar compressions and the dimension threshold for a correctable qubit' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.14414v1" },
      { label: "Weaver, 'The \"quantum\" Turán problem for operator systems', Pacific J. Math. 301 (2019)", url: "https://arxiv.org/abs/1802.07394v1" },
      { label: "IQOQI Vienna Open Quantum Problems, problem 14: 'Tough error models'", url: "https://oqp.iqoqi.oeaw.ac.at/tough-error-models/" },
    ] },

  { id: "A33", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-12-03",
    lean: { url: "https://github.com/n1stal/conjecture-lab/blob/60325f624539f17a8d3999413ace9ab75f5ff14c/PalomarPackages/QuantumMassNoAncilla/NoAncillaMain.lean", note: "n1stal reports a Lean 4 formalization of the full exact unrestricted-copy claim, including equality of the clean-ancilla and no-extra-qubit limits. Statement, physical gate definitions and dependencies inspected; external Palomar CI passed. Build not rerun here." },
    claimStanding: [
      ["Claim", "For every normalized pure state on m >= 1 qubits, optimal exact CNOT counts per copy converge to the same limit L <= 284(m+1)^4, with finite clean ancillas or without any extra qubits."],
      ["Publication", "n1stal, public frozen GitHub package at commit 60325f624539f17a8d3999413ace9ab75f5ff14c, submitted in issue #76 on 3 December 2026; not peer reviewed."],
      ["Our reading", "Full prose argument, selected theorem, actual circuit-cost definitions and 37-module local dependency closure inspected on 3 December. Exact sorting/rank/phase identities checked independently in 860 finite cases, with gate-matrix checks; these do not replace the asymptotic proof."],
      ["Lean", "Full selected statement NoAncilla.no_extra_ancilla_polynomial formalized according to the author; static scan found no placeholder in its import closure, and the linked external verification workflow succeeded. No Lean build rerun here; the badge records the author's formalization."],
      ["Independent assessment", "No independent human review claimed. This review checked mathematical scope and key identities; it is not an independent full formal-proof replay."],
    ],
    title: "Quantum mass production: the cost of many copies of a state",
    statement: r`For a normalized pure state $|\psi\rangle$ on $m\ge1$ qubits, let $C(\psi)$ be the least number of CNOT gates in an exact circuit of CNOTs and arbitrary single-qubit gates that prepares $|\psi\rangle$ from $|0\cdots0\rangle$, with ancillas starting and ending in $|0\rangle$. Is there a polynomial $p$ such that $\limsup_{r\to\infty}C(\psi^{\otimes r})/r\le p(m)$ for every such $m$ and $|\psi\rangle$? Equivalently, can the amortized per-copy cost be made polynomial in $m$ when the number of copies is unrestricted, even though a single worst-case copy costs order $2^m$?`,
    definition: r`**Quantum mass production** asks how much cheaper it is to prepare $r$ copies of a state than $r$ times one copy. Trivially $C(\psi^{\otimes r})\le r\,C(\psi)$. For Boolean circuits, Uhlig's theorem shows that many copies of any function cost asymptotically no more than one worst-case copy. Kretschmer proved the quantum analogue for not too many copies, “Quantum Mass Production Theorems”, TQC 2023, LIPIcs 266, [arXiv:2212.14399](https://arxiv.org/abs/2212.14399).

The question of how the complexity of $|\psi\rangle^{\otimes n}$ depends on $n$ and on the complexity of $|\psi\rangle$ is [IQOQI problem 16](https://oqp.iqoqi.oeaw.ac.at/complexity-of-product-preparations/). That page proposes another cost model, rotations $\exp(i\phi\sigma_u)$ with $\sigma_u$ a product of Pauli matrices, each costing $|\phi|$, and an approximate variant. It also remarks that knowing $|\psi\rangle$ might allow it to be copied more cheaply than it is prepared.`,
    progress: r`- Kretschmer (TQC 2023) proved that for every $m$-qubit state and every $r=2^{o(m/\log m)}$, $C(\psi^{\otimes r})\le(1+o(1))2^m$, which asymptotically matches the order-$2^m$ CNOT cost of one worst-case copy (Shende, Bullock and Markov, [arXiv:quant-ph/0406176](https://arxiv.org/abs/quant-ph/0406176)). The analogue for unitaries is $(5/2+o(1))4^m$ CNOTs for $U^{\otimes r}$. He leaves the regime of larger $r$ open and recalls that for Boolean functions the amortized complexity $\lim_r C(f^{\otimes r})/r$ is polynomial in the input length; he also asks whether ancillas are necessary ([arXiv:2212.14399](https://arxiv.org/abs/2212.14399v2)).
- For the approximate version over Clifford+T, Gosset, Kothari and Wu (Quantum, 2026) implement $r$ copies of an arbitrary single-qubit unitary to error $\varepsilon$ with $O(r+\log(1/\varepsilon))$ T gates, and show this is optimal. Synthesizing each copy separately to error $\varepsilon/r$ needs order $r\log(r/\varepsilon)$ T gates ([arXiv:2411.04790](https://arxiv.org/abs/2411.04790v3)).
- Huggins, Khattar and Wiebe (30 May 2025, v1) apply mass production to parallel classical-data loading (QROM). They obtain polynomial reductions in total gate count but no advantage when only non-Clifford gates are counted ([arXiv:2506.00132](https://arxiv.org/abs/2506.00132v1)).`,
    claim: r`**n1stal, [exact unrestricted-copy state preparation](https://github.com/n1stal/conjecture-lab/tree/60325f624539f17a8d3999413ace9ab75f5ff14c/PalomarPackages/QuantumMassNoAncilla)** (frozen commit, 3 December 2026; [issue #76](https://github.com/jpbruneton/open_quantum_problems/issues/76)).

For every normalized pure state on $m\ge1$ qubits, the actual minimum exact CNOT cost divided by the copy count converges to a limit $L\le284(m+1)^4$. The same limit is obtained with finite clean ancillas and with no extra qubits. The model uses arbitrary exact single-qubit unitaries and all-to-all CNOTs, with exact output amplitudes.

The construction sorts data keys with sentinel keys, applies a telescoping phase identity using coherently routed ranks, and uncomputes the sorting. State factorization yields the polynomial bound. For the no-extra-qubit extension, future output registers provide reusable clean workspace for a fixed batch and are prepared at the end; their bounded overhead disappears as the copy count grows.

The author supplies the selected Lean theorem $\mathtt{NoAncilla.no\_extra\_ancilla\_polynomial}$ and an external [successful Palomar verification run](https://github.com/PalomarRegistry/PalomarSubmission/actions/runs/46989180498). The [3 December review](https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-03-literature-update.md) read the argument, matched the physical gate and minimum-cost definitions, scanned the proof dependencies, and replayed finite identities. Lean was not rebuilt here. The badge records the author's formalization, not independent human certification.`,
    residual: r`The unrestricted-copy exact state-preparation question and equality of the ancillary and no-extra-qubit asymptotic optima are claimed resolved. Finite-copy optimality, near-optimal synthesis without ancillas in Kretschmer's moderate-copy regime, arbitrary-unitary synthesis, hardware locality and approximation remain outside this theorem. Also open are the dependence on $C(\psi)$ for states of polynomial complexity and the IQOQI rotation-angle cost model.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", lean: true, summary: "For every normalized m-qubit pure state (m >= 1), optimal exact CNOT cost per copy converges to the same L <= 284(m+1)^4 with clean ancillas or no extra qubits. Full selected statement formalized by the author in Lean 4; external CI passed, build not rerun here. Exact unrestricted-copy state preparation only.", url: "https://github.com/n1stal/conjecture-lab/tree/60325f624539f17a8d3999413ace9ab75f5ff14c/PalomarPackages/QuantumMassNoAncilla", date: "2026-12-03" },
      { kind: "preprint", role: "progress", summary: "r = 2^{o(m/log m)} copies of any m-qubit state with (1+o(1))2^m CNOTs, the cost of one worst-case copy; unitaries analogously. Published at TQC 2023; the large-r regime is left open.", url: "https://arxiv.org/abs/2212.14399v2", date: "2023-05-02", version: "v2" },
      { kind: "published", role: "progress", summary: "Optimal T-count O(r + log(1/ε)) for r copies of a single-qubit unitary to error ε, within optimal T-count state preparation and diagonal-unitary synthesis.", url: "https://doi.org/10.22331/q-2026-07-22-2168", date: "2026-07-22" },
      { kind: "preprint", role: "progress", summary: "Mass production applied to QROM data loading: polynomial reductions in total gate count, none for non-Clifford-only cost.", url: "https://arxiv.org/abs/2506.00132v1", date: "2025-05-30", version: "v1" },
    ],
    provenance: [
      { summary: "The contributor states that they directed the research and that OpenAI Codex assisted with the mathematical argument and Lean formalization. They do not claim independent human review.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/76" },
      { summary: "Gosset, Kothari and Wu state that large language model tools were used only for typesetting and package conflicts when switching to the journal template, after which the authors proofread.", url: "https://arxiv.org/abs/2411.04790v3", version: "v3" },
    ],
    relations: [{ id: "A24", type: "related" }],
    refs: [
      { label: "n1stal, 'No extra ancillas in unrestricted-copy quantum state preparation' (2026 frozen manuscript and Lean package)", url: "https://github.com/n1stal/conjecture-lab/tree/60325f624539f17a8d3999413ace9ab75f5ff14c/PalomarPackages/QuantumMassNoAncilla" },
      { label: "Kretschmer, 'Quantum Mass Production Theorems', TQC 2023, LIPIcs 266", url: "https://arxiv.org/abs/2212.14399" },
      { label: "Shende, Bullock & Markov, 'Synthesis of Quantum Logic Circuits', IEEE Trans. CAD 25 (2006)", url: "https://arxiv.org/abs/quant-ph/0406176" },
      { label: "Gosset, Kothari & Wu, 'Quantum state preparation with optimal T-count', Quantum 10, 2168 (2026)", url: "https://arxiv.org/abs/2411.04790v3" },
      { label: "Huggins, Khattar & Wiebe, 'Productionizing Quantum Mass Production' (2025 preprint, v1)", url: "https://arxiv.org/abs/2506.00132v1" },
      { label: "IQOQI Vienna Open Quantum Problems, problem 16: 'Complexity of product preparations'", url: "https://oqp.iqoqi.oeaw.ac.at/complexity-of-product-preparations/" },
    ] },

  { id: "A34", cat: "complexity", horizon: "sharp", status: "claimed-solved",
    reviewedAt: "2026-11-14",
    claimStanding: [
      ["Claim", "Full positive answer: an explicit symmetric function on $2m$ bits needs $m+1$ queries, and a family needs $n/2+\\Omega(n^{1/3})$ (Deng, Hao, Lin, Liu, Mirrokni, Shao and Woodruff, arXiv:2611.09809, v1, Theorems 1.2–1.3)."],
      ["Publication", "arXiv preprint, still at v1; not peer reviewed."],
      ["Our reading", "Paper read on 14 November 2026, with the Lean package's README and headline file; the statements match the question, but the proof was not checked here."],
      ["Lean", "Full claimed answer formalized (all the lower bounds) by the authors, according to the authors; the upper bound of Theorem 1.1 is outside the package; build not rerun here."],
      ["Independent assessment", "None found."],
    ],
    title: "Quantum query complexity beyond n/2",
    statement: r`(Kimmel; Aaronson 2014, question 5.) Is there a Boolean function $f:\{0,1\}^n\to\{0,1\}$ whose bounded-error quantum query complexity $Q_\varepsilon(f)$ is strictly greater than $n/2$?`,
    definition: r`**The $n/2$ threshold.** Parity needs exactly $\lceil n/2\rceil$ quantum queries, even with bounded error (Beals, Buhrman, Cleve, Mosca and de Wolf, [arXiv:quant-ph/9802049](https://arxiv.org/abs/quant-ph/9802049)). Van Dam's oracle interrogation recovers the whole input with $n/2+O(\sqrt n)$ queries, so every Boolean function costs at most that ([arXiv:quant-ph/9805006](https://arxiv.org/abs/quant-ph/9805006)). The polynomial method cannot prove more than $n/2$, since the degree of any Boolean function is at most $n$.

The question was posed by Shelby Kimmel and listed as question 5 of Aaronson's [“The NEW ten most annoying questions in quantum computing”](https://scottaaronson.blog/?p=1792) (May 2014).`,
    progress: r`- Farhi, Goldstone, Gutmann and Sipser showed that the $\sqrt n$ overhead is optimal for recovering the whole input ([arXiv:quant-ph/9901012](https://arxiv.org/abs/quant-ph/9901012)), but that task has many output bits.
- Ambainis, Backurs, Smotrovs and de Wolf (STACS 2013) proved that almost all Boolean functions need $n/2-o(n)$ queries, using the sum-of-squares structure of acceptance probabilities ([arXiv:1208.1122](https://arxiv.org/abs/1208.1122)).`,
    claim: r`**Deng, Hao, Lin, Liu, Mirrokni, Shao and Woodruff, [“Beyond the $n/2$ Threshold: Quantum Query Complexity for Computing Hamming Weight and Symmetric Functions”](https://arxiv.org/abs/2611.09809v1)** (arXiv:2611.09809, v1, 9 November 2026).

What it claims:
- A positive answer: the symmetric function $H_{2m}(x)=\mathrm{PARITY}(x)\oplus\mathbf 1[|x|>m]$ needs at least $m+1$ queries at every fixed error below $1/2$, for large $m$ (Theorem 1.3).
- An explicit symmetric family $F_n$ needs $n/2+\Omega(n^{1/3})$ queries at a fixed constant error (Theorem 1.2).
- Every symmetric function, and the exact Hamming weight, can be computed with $n/2+O(n^{1/3})$ queries (Theorem 1.1). The additive order $n^{1/3}$ is therefore tight for symmetric functions at small constant error.

Caveats:
- A single preprint, not peer reviewed and not yet independently assessed. Hence “Claimed solved” rather than “Solved”.
- The Lean formalization covers all the lower bounds (Theorems 1.2–1.4 and Section 5), which answer the question. It does not cover the upper bound of Theorem 1.1. The build was not rerun here.`,
    residual: r`For non-symmetric functions, it is open whether some single-bit function needs $n/2+\Omega(\sqrt n)$ queries, matching the overhead for recovering the whole input, or whether van Dam's bound can be improved to $n/2+o(\sqrt n)$ for single-bit outputs. The authors note that their lower-bound argument relies on symmetry.`,
    lean: { url: "https://drive.google.com/file/d/1YByxN8GeiwrGXNzsDj_wpVjKhYLUqT8q/view?usp=sharing", note: "The authors link a Lean 4 package (qgap_cuberoot) that formalizes all the lower bounds, including Theorem 1.3 (one query beyond n/2) and Theorem 1.2 (n/2 + Ω(n^{1/3})), in two operational query models. The algorithmic upper bound is outside its scope. The build was not rerun here." },
    evidence: [
      { kind: "preprint", role: "claimed-solution", lean: true, summary: "Explicit symmetric functions needing m+1 queries on 2m bits, and n/2 + Ω(n^{1/3}) queries, at constant error; matching n/2 + O(n^{1/3}) algorithm for Hamming weight. Lower bounds formalized in Lean according to the authors; pending assessment.", url: "https://arxiv.org/abs/2611.09809v1", date: "2026-11-09", version: "v1" },
      { kind: "published", role: "progress", summary: "Almost all n-bit Boolean functions need n/2 − o(n) bounded-error quantum queries (STACS 2013).", url: "https://doi.org/10.4230/LIPIcs.STACS.2013.446", date: "2013-02-26" },
    ],
    provenance: [
      { summary: "The authors' AI-methodology statement reports AI use for the approach, proof development, writing and bug checking. OpenAI's GPT 6 Astra Ultra found the upper bound. Google's Stellar Colosseum produced the matching lower bound, its Lean formalization and a simpler hard function. The authors state that they rewrote the analysis themselves.", url: "https://arxiv.org/abs/2611.09809v1", version: "v1" },
      { summary: "Google Research's 13 November 2026 blog post on Antigravity's /teamwork feature presents this result among its multi-agent research outcomes.", url: "https://research.google/blog/advancing-science-engineering-with-antigravitys-teamwork-feature/" },
    ],
    relations: [{ id: "A11", type: "related" }, { id: "A23", type: "related" }],
    refs: [
      { label: "Aaronson, 'The NEW ten most annoying questions in quantum computing', Shtetl-Optimized (May 2014), question 5", url: "https://scottaaronson.blog/?p=1792" },
      { label: "van Dam, 'Quantum oracle interrogation: getting all information for almost half the price', FOCS 1998", url: "https://arxiv.org/abs/quant-ph/9805006" },
      { label: "Beals, Buhrman, Cleve, Mosca & de Wolf, 'Quantum lower bounds by polynomials', J. ACM 48 (2001)", url: "https://arxiv.org/abs/quant-ph/9802049" },
      { label: "Farhi, Goldstone, Gutmann & Sipser, 'How many functions can be distinguished with k quantum queries?', PRA 60 (1999)", url: "https://arxiv.org/abs/quant-ph/9901012" },
      { label: "Ambainis, Backurs, Smotrovs & de Wolf, 'Optimal quantum query bounds for almost all Boolean functions', STACS 2013", url: "https://arxiv.org/abs/1208.1122" },
      { label: "Deng, Hao, Lin, Liu, Mirrokni, Shao & Woodruff, 'Beyond the n/2 Threshold' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.09809v1" },
    ] },

  // 16 November 2026: questions from the carte v2 map of the quant-ph corpus.
  { id: "A35",
    cat: "complexity",
    horizon: "sharp",
    status: "claimed-solved",
    reviewedAt: "2026-12-15",
    lean: { url: "https://github.com/boweiliu0428/quantum-walks-lean/blob/1be84bfdcb20f56bbc8d6220fccc42e5aab1b5f9/QuantumWalks/Results.lean#L34", note: "Liu formalizes the full claimed solution of Open Problem 2.2 in Lean 4 (Mathlib 4.36.0): problem22 states that for every d ≥ 2 the constructed simple graph is connected and bipartite, has diameter d, at most 1600d⁴ vertices and 8000d⁶ edges, and that the transition column of its adjacency matrix at the transfer time is supported on the far vertex. Static inspection found no sorry, no added axiom and no native_decide; the build was not rerun here." },
    claimStanding: [
      ["Claim", "For every $d\\ge2$, a connected bipartite simple graph of diameter $d$ with at most $1600d^4$ vertices and $8000d^6$ edges has adjacency perfect state transfer between two vertices at distance $d$ (Liu, issue #106, 9 December 2026). This answers Open Problem 2.2; Open Problem 2.1 is not addressed."],
      ["Publication", "Zenodo manuscript v1.0 and Lean repository (commit 1be84bf), 9 December 2026; not on arXiv, not peer reviewed."],
      ["Our reading", "Manuscript read in full on 9 December 2026. The graphs were built for $d=2,\\dots,6$ and checked exactly: simple, connected, bipartite, diameter $d$, both size bounds, and layer vectors evolving as those of the $d$-cube; the transfer amplitude is $(-i)^d$ at time $\\pi/(2s)$ to within $3\\times10^{-13}$. The integrality lemma for the cell edge counts was checked for every $d\\le200$."],
      ["Lean", "Full statement formalized (problem22); static inspection clean; build not rerun here."],
      ["Independent assessment", "None."],
    ],
    title: "Perfect state transfer at long distance in polynomial-size unweighted graphs",
    statement: r`For a simple unweighted graph $G$ with adjacency matrix $A$, perfect state transfer (PST) from $u$ to $v$ occurs if $|(e^{itA})_{vu}|=1$ for some $t>0$. (Coutinho–Guo 2024, Open Problem 2.2.) Is there an infinite family of connected simple graphs with PST between vertices at distance $d\to\infty$ whose number of vertices is bounded by a polynomial in $d$? The quantitative Open Problem 2.1 of the same survey, which asks to improve the bound $D^3\le80m$ for PST graphs with $m$ edges and diameter $D$ to $m=\Omega(D^k)$ with $k>3$, is a separate question; it is recorded in the residual and is not part of this target.`,
    definition: r`**Perfect state transfer** moves a qubit excitation exactly from $u$ to $v$ under the continuous-time quantum walk $e^{itA}$, as in a spin network with uniform couplings. With engineered couplings the problem is easy: Christandl, Datta, Ekert and Landahl's weighted paths transfer perfectly over any distance with $D+1$ vertices, “Perfect state transfer in quantum spin networks”, PRL 92, 187902 (2004), [arXiv:quant-ph/0309131](https://arxiv.org/abs/quant-ph/0309131). With unit weights, the standard examples, such as hypercubes and Cartesian powers of the path on three vertices, have exponentially many vertices in the transfer distance. Godsil's survey “State transfer on graphs”, [arXiv:1102.4898](https://arxiv.org/abs/1102.4898) (Discrete Math., 2012), develops the spectral theory of PST on graphs, including Cartesian products, cubelike graphs and the fact that among paths only $P_2$ and $P_3$ admit PST.

Coutinho and Guo restate the question as Open Problems 2.1 and 2.2 of “Selected open problems in continuous-time quantum walks”, Special Matrices 12 (2024), [arXiv:2404.02236](https://arxiv.org/abs/2404.02236): the earlier compression procedure “did not lead to an infinite family” of size polynomial in the diameter.`,
    progress: r`- Godsil (2012) surveyed state transfer on graphs: periodicity, Cartesian products such as hypercubes and powers of $P_3$, cubelike graphs, and PST on paths only for $P_2$ and $P_3$ ([arXiv:1102.4898](https://arxiv.org/abs/1102.4898)).
- Coutinho (Discrete Math., 2019) proved that the number of edges is bounded below by a cubic function of the eccentricity of a periodic vertex, which constrains PST graphs ([arXiv:1802.08734](https://arxiv.org/abs/1802.08734)).
- Kay (2018) built uniformly coupled graphs with PST using fewer vertices than earlier constructions for a given distance. The scaling remains exponential; Coutinho, Guo and Schmeits describe the gain as being “only […] in the base of the exponent” ([arXiv:1808.00696](https://arxiv.org/abs/1808.00696v2)).
- Coutinho, Juliano and Spier (2023) proved that $P_2$ and $P_3$ are the only trees with adjacency PST, which rules out trees as a route ([arXiv:2305.10199](https://arxiv.org/abs/2305.10199v1)).
- Coutinho and Guo (2024) combined earlier arguments with an eigenvalue-separation result to obtain $D^3\le80m$, and posed Open Problems 2.1 and 2.2 ([arXiv:2404.02236](https://arxiv.org/abs/2404.02236v1)).
- Coutinho, Guo and Schmeits (2025; v4 September 2026) introduced the weaker notion of peak state transfer, realised over arbitrary distances by weighted paths with transfer probability tending to $\pi/4$. They ask for the analogous edge lower bound (Open Problem 7.2) ([arXiv:2505.11986](https://arxiv.org/abs/2505.11986v4)).
- Osborne and Houck (16 November 2026) prove that adjacency peak state transfer, and hence perfect state transfer, between vertices at distance $d$ in a simple graph with $m$ edges requires $m\ge d(d+1)(d+2)/24$, a cubic bound in the transfer distance that is sharp at leading order for peak transfer; they state that no family with PST and a number of edges polynomial in the distance was known ([arXiv:2611.21567](https://arxiv.org/abs/2611.21567v1), Theorem 4.2).
- Bowei Liu (9 December 2026) claims the first polynomial-size family, for every distance $d\ge2$ (see the claim below).
- Jaime Nistal (GitHub note, 9 December 2026, about seven hours after Liu's submission) independently gives a different polynomial-size construction, with layer weights that are powers of two and about $d^5\log d$ vertices; it was rebuilt here for even $d\le40$ with exact transfer. The note is AI-assisted (OpenAI Codex), not peer reviewed, and its Lean formalization is pending ([note at commit eebcfda](https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum/polynomial-unweighted-perfect-transfer)).`,
    claim: r`**Bowei Liu, “Polynomial-size graphs with perfect state transfer and graphs with rank-two average mixing”** ([Zenodo, v1.0](https://doi.org/10.5281/zenodo.24995075), 9 December 2026; Lean repository at [commit 1be84bf](https://github.com/boweiliu0428/quantum-walks-lean/tree/1be84bfdcb20f56bbc8d6220fccc42e5aab1b5f9); submitted in [issue #106](https://github.com/jpbruneton/open_quantum_problems/issues/106)).

What it claims:
- For every $d\ge2$ there is a connected bipartite simple graph of diameter $d$, with at most $1600d^4$ vertices and $8000d^6$ edges, with adjacency perfect state transfer between two vertices at distance $d$. This answers Open Problem 2.2 of Coutinho and Guo.
- Construction: each Hamming layer of the $d$-cube is replaced by cells of $s^2$ vertices indexed by a sum-of-squares decomposition of the binomial coefficient, with $s$ the least power of two at least $5d$. Biregular cyclic links between cells make the weighted layer vectors span an invariant subspace on which the adjacency matrix acts as $s$ times the distance quotient of the cube, so the state reaches the far endpoint at time $\pi/(2s)$.

Caveats:
- An unrefereed Zenodo manuscript, hence “Claimed solved”, although the full statement is formalized in Lean.
- The quantitative Open Problem 2.1 is not addressed.`,
    residual: r`If the claim holds, Open Problem 2.2 is answered: the number of edges needed for PST over distance $d$ lies between the cubic lower bounds ($D^3\le80m$; $m\ge d(d+1)(d+2)/24$) and $O(d^6)$. Open Problem 2.1 remains: $m=\Omega(D^{3+\delta})$ for PST between strongly cospectral vertices, or a family with $O(d^{3})$ edges; the analogous bound for peak state transfer is open as well. Related open problems from the same survey are a polynomial-time test for pretty good state transfer (Open Problem 2.4) and a combinatorial characterisation of strong cospectrality (Open Problem 2.3).`,
    evidence: [
      { kind: "published",
        role: "progress",
        summary: "The number of edges is at least cubic in the eccentricity of a periodic vertex, which constrains the size of PST graphs (Discrete Math. 342 (2019)).",
        url: "https://arxiv.org/abs/1802.08734v1",
        date: "2018-02-23",
        version: "v1" },
      { kind: "preprint", role: "progress", summary: "Smaller uniformly coupled PST graphs for a given distance; the size is still exponential in the distance.", url: "https://arxiv.org/abs/1808.00696v2", date: "2018-11-24", version: "v2" },
      { kind: "preprint", role: "progress", summary: "No tree on more than three vertices admits adjacency perfect state transfer.", url: "https://arxiv.org/abs/2305.10199v1", date: "2023-05-17", version: "v1" },
      { kind: "preprint",
        role: "progress",
        summary: "Bound D³ ≤ 80m for PST graphs with m edges and diameter D; Open Problems 2.1–2.2 ask for a better exponent and a polynomial-size family. Published in Special Matrices 12 (2024).",
        url: "https://arxiv.org/abs/2404.02236v1",
        date: "2024-04-02",
        version: "v1" },
      { kind: "preprint", role: "claimed-solution", summary: "For every d ≥ 2, a connected bipartite simple graph of diameter d with at most 1600d⁴ vertices and 8000d⁶ edges and adjacency PST between vertices at distance d; full statement formalized in Lean 4 (not rebuilt here). Zenodo manuscript; not peer reviewed.", url: "https://doi.org/10.5281/zenodo.24995075", date: "2026-12-09" },
      { kind: "preprint", role: "progress", summary: "Adjacency peak state transfer, hence PST, over distance d in a simple graph with m edges requires m ≥ d(d+1)(d+2)/24.", url: "https://arxiv.org/abs/2611.21567v1", date: "2026-11-16", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Independent polynomial-size PST construction with about d⁵ log d vertices, posted about seven hours after Liu's submission; AI-assisted, Lean pending; GitHub note, not peer reviewed.", url: "https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum/polynomial-unweighted-perfect-transfer", date: "2026-12-09" },
    ],
    provenance: [
      { summary: "Liu states in issue #106 that ChatGPT and Claude assisted in deriving the constructions, drafting the mathematical proofs, writing the Lean formalization and example checkers, preparing the manuscript and checking references.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/106" },
      { summary: "Osborne and Houck acknowledge the use of AI tools to brainstorm, check proofs and implement numerical tests, and take full responsibility for the contents.", url: "https://arxiv.org/abs/2611.21567v1", version: "v1" },
      { summary: "Nistal states that the note is AI-assisted research with OpenAI Codex, that the proof was audited twice internally, that novelty is provisional and that Lean verification is pending.", url: "https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum/polynomial-unweighted-perfect-transfer" },
    ],
    relations: [
      { id: "A36", type: "related" },
      { id: "A57", type: "related" },
    ],
    refs: [
      { label: "Coutinho & Guo, 'Selected open problems in continuous-time quantum walks', Special Matrices 12 (2024), §2", url: "https://arxiv.org/abs/2404.02236" },
      { label: "Godsil, 'State transfer on graphs', Discrete Math. (2012)", url: "https://arxiv.org/abs/1102.4898" },
      { label: "Coutinho, 'Quantum walks and the size of the graph', Discrete Math. 342 (2019) 2765–2769", url: "https://arxiv.org/abs/1802.08734" },
      { label: "Kay, 'The Perfect State Transfer Graph Limbo' (2018 preprint)", url: "https://arxiv.org/abs/1808.00696" },
      { label: "Christandl, Datta, Ekert & Landahl, 'Perfect state transfer in quantum spin networks', PRL 92, 187902 (2004)", url: "https://arxiv.org/abs/quant-ph/0309131" },
      { label: "Coutinho, Juliano & Spier, 'No perfect state transfer in trees with more than 3 vertices' (2023)", url: "https://arxiv.org/abs/2305.10199" },
      { label: "Coutinho, Guo & Schmeits, 'Peak state transfer in continuous quantum walks' (2025 preprint, v4)", url: "https://arxiv.org/abs/2505.11986" },
      { label: "Osborne & Houck, 'Peak state transfer in trees and the cost of distance' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.21567v1" },
      { label: "Liu, 'Polynomial-size graphs with perfect state transfer and graphs with rank-two average mixing' (Zenodo manuscript v1.0 and Lean repository, commit 1be84bf, 9 December 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.24995075" },
      { label: "Nistal, 'OQP A35 — polynomial-size simple unweighted graphs with arbitrarily long exact perfect state transfer' (GitHub note, commit eebcfda, 9 December 2026; not peer reviewed)", url: "https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum/polynomial-unweighted-perfect-transfer" },
    ] },

  { id: "A36",
    cat: "complexity",
    horizon: "sharp",
    status: "claimed-solved",
    reviewedAt: "2026-12-16",
    lean: { url: "https://github.com/LingyeNBird/cycle-quantum-walk-uniform-mixing/tree/108a44b9bf3faa1dc761f56cda30cee7a407e4f9", note: "Two Lean 4 developments, linked by the identity of statements. Ye (issue #136) proves that Schanuel's conjecture implies the cycle conjecture, with Schanuel's conjecture as an explicit hypothesis whose type the author checks by rfl against OpenAI's statement (openai/math, commit d8a83e9). OpenAI's third-party formalization of Schanuel's conjecture (openai/math, family 382; modules unchanged at 0a7d702) was rebuilt by Andrew Sutherland (MIT) with standard axioms only. No single build combines them, and no build was rerun here." },
    statusNote: "Claimed solved on 16 December 2026 by combining two unrefereed claims: Ye's Lean 4 theorem that Schanuel's conjecture implies the cycle conjecture (issue #136) and OpenAI's claimed proof of Schanuel's conjecture (11 December 2026). The case C_21, earlier listed as the smallest open case, was already excluded unconditionally in a Lean 4 proof of 8 October 2026. Mullin's root-of-unity conjecture for general graphs stays open.",
    claimStanding: [
      ["Claim", "The cycle conjecture follows from two claims: Ye's Lean 4 theorem that, if Schanuel's conjecture holds, $C_n$ admits uniform mixing exactly for $n=3,4$ (issue #136, 15 December 2026), and OpenAI's claimed proof of Schanuel's conjecture (11 December 2026)."],
      ["Publication", "Ye: GitHub and Zenodo manuscript v1.0.1, commit 108a44b. OpenAI: manuscript and Lean formalization in the openai/math repository, commit 0a7d702. Neither is on arXiv or peer reviewed."],
      ["Our reading", "Ye's reduction was read in full: the cyclotomic basis, the common irreducible factor forced by Schanuel's conjecture, the Ostrowski-type propagation of a double minimum, the cosine-difference lemma and the extremum argument on the cycle. For OpenAI's manuscript, under the rule for major AI laboratories, the statement, its hypotheses and the stated scope were read: the Lean statement is the standard complex form of Schanuel's conjecture, with the same text as the Formal Conjectures declaration."],
      ["Computation", "The 1,378 projective cyclotomic directions of Ye's certificate were recomputed independently in $\\mathbb Z[X]/\\Phi_{105}$ and modulo 211, without the author's code. The October certificate for $C_{21}$ was replayed in exact integers from the pinned Lean files."],
      ["Lean", "Ye's nine exported theorems use only the standard axioms, according to the Palomar comparator run 49667291743; the three odd-cycle theorems take Schanuel's conjecture as an explicit hypothesis, whose type the author checks by rfl against OpenAI's statement. Andrew Sutherland (MIT) reports a sandboxed rebuild of OpenAI's Schanuel module at commit 0a7d702 with standard axioms only; the modules are unchanged at the commit Ye compared. The two developments have not been compiled together; they are linked by the identity of the two statements. Lean verified badge on that basis (maintainer, 16 December 2026), with the Schanuel half a third-party formalization by OpenAI. No build was rerun here."],
      ["Independent assessment", "None for either claim."],
    ],
    title: "Uniform mixing of continuous-time quantum walks on cycles",
    statement: r`The continuous-time quantum walk on a graph $G$ with $n$ vertices mixes uniformly at time $\tau$ if $|(e^{i\tau A})_{uv}|^2=1/n$ for all vertices $u,v$. Conjecture (Ahmadi, Belk, Tamon and Wendler, 2003): no cycle $C_n$ with $n\ge5$ admits uniform mixing. Even cycles and prime cycles are settled, as are $C_9$ and $C_{15}$; Gray, Patel and Young (2026) named $C_{21}$ as the next open case. Related conjecture (Mullin; Coutinho–Guo 2024, Open Problem 3.1): if any graph mixes uniformly at time $\tau$, the eigenvalues of $e^{i\tau A}$ are roots of unity.`,
    definition: r`**Instantaneous uniform mixing** means that the walk started at any vertex is, at time $\tau$, equally likely to be found at every vertex. For cycles the question reduces to the existence of certain cyclic $n$-roots, which is why Haagerup's results on cyclic $p$-roots and Gröbner-basis computations enter. The question goes back to Ahmadi, Belk, Tamon and Wendler, “Mixing in continuous quantum walks on graphs”, QIC 3, 611 (2003), [arXiv:quant-ph/0209106](https://arxiv.org/abs/quant-ph/0209106). Godsil, Mullin and Roy settled even and prime cycles, “Uniform mixing and association schemes”, Electron. J. Combin. 24(3), P3.22 (2017), [arXiv:1301.5889](https://arxiv.org/abs/1301.5889).

The cycle conjecture is recalled as open by Cao and Zhu ([arXiv:2607.04207](https://arxiv.org/abs/2607.04207), §1 and conclusion, where Mullin's root-of-unity conjecture also appears). Gray, Patel and Young name $C_{21}$ as the next open case ([arXiv:2607.28345](https://arxiv.org/abs/2607.28345), conclusion). The general root-of-unity question is Open Problem 3.1 of Coutinho and Guo ([arXiv:2404.02236](https://arxiv.org/abs/2404.02236)).`,
    progress: r`- Ahmadi, Belk, Tamon and Wendler (2003) studied mixing of continuous-time walks on cycles and conjectured that uniform mixing fails on $C_n$ for $n\ge5$, as recalled by Cao and Zhu; $C_3$ and $C_4$ do mix uniformly ([arXiv:quant-ph/0209106](https://arxiv.org/abs/quant-ph/0209106)).
- Godsil, Mullin and Roy (2013; EJC 2017) proved that uniform mixing does not occur on $C_{2m}$ for $m\ge3$, nor, using a result of Haagerup on cyclic $p$-roots, on $C_p$ for primes $p\ge5$. They showed that $\varepsilon$-uniform mixing does occur on every prime cycle ([arXiv:1301.5889](https://arxiv.org/abs/1301.5889v2)). Mullin's 2013 Waterloo thesis contains the same cycle results.
- Cao and Zhu (5 July 2026) excluded $C_9$, and $C_{15}$ using Dickson polynomials, and proved $\varepsilon$-uniform mixing on $C_{p^2}$ for every prime $p$ ([arXiv:2607.04207](https://arxiv.org/abs/2607.04207v1)).
- Gray, Patel and Young (30 July 2026) independently excluded $C_9$ by Gröbner-basis computations ruling out all cyclic 9-roots. They identify $C_{21}$ as the next open case and report that their method is too heavy for larger $n$ ([arXiv:2607.28345](https://arxiv.org/abs/2607.28345v1)).
- A Lean 4 proof that $C_{21}$ admits no uniform mixing was merged in the public trureturing repository on 8 October 2026 ([pull request #14443](https://github.com/the-omega-institute/trureturing/pull/14443), opened by the account ElonSG). It does not use Schanuel's conjecture: an exact Laurent-polynomial identity over the orbits of the ten autocorrelation equations leaves a strictly positive constant, which no uniform-mixing time can satisfy. The pull request records that the search and proof were produced by OpenAI models (ChatGPT Pro and Codex) under an orchestrator running Claude Opus 5.5. For this catalogue the identity was replayed in exact integers from the pinned Lean files (149,736 term products, every non-constant exponent cancelling); the Lean build was not rerun ([Lean file at ba03d24](https://github.com/the-omega-institute/trureturing/blob/ba03d244055794a649d9f3fb50ff775a7cee802b/D5/S3/Quantum/Dynamics/CycleUniformMixing/CycleTwentyOneNoUniformMixing.lean)).
- OpenAI released on 11 December 2026 a manuscript claiming a proof of Schanuel's conjecture: if $z_1,\dots,z_m$ are linearly independent over $\mathbb Q$, the field generated by the $z_j$ and $e^{z_j}$ has transcendence degree at least $m$. Its Lean formalization states the standard complex form ([manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf), [Lean scope](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md)). Andrew Sutherland (MIT) reports a sandboxed rebuild of the solution modules with standard axioms only ([verification page](https://math.mit.edu/~drew/schanuel/)). Not peer reviewed.
- Zhaoting Ye (GitHub and Zenodo manuscript v1.0.1, 15 December 2026; submitted in [issue #136](https://github.com/jpbruneton/open_quantum_problems/issues/136)) proves in Lean 4 that, if Schanuel's conjecture holds, $C_n$ admits uniform mixing exactly for $n=3$ and $n=4$; even cycles are excluded unconditionally, reproving Godsil, Mullin and Roy. For odd $n\ge5$, Schanuel's conjecture forces at least $r-1$ of the $r=\varphi(n)/2$ phases attached to the cyclotomic basis to be algebraically independent, so the autocorrelation polynomials share an irreducible factor. An Ostrowski-type argument carries a double minimum of its support to every shift, while an unconditional lemma (no two differences of cosines $2\cos(2\pi k/n)$ are rationally proportional, proved with an exact certificate on 1,378 directions modulo the 105th cyclotomic polynomial) and an extremum argument on the cycle give a shift where that minimum is unique. In the Lean files Schanuel's conjecture is an explicit hypothesis. For this catalogue the 1,378 directions were recomputed independently and the reduction was read in full; the Lean build was not rerun ([manuscript at 108a44b](https://github.com/LingyeNBird/cycle-quantum-walk-uniform-mixing/blob/108a44b9bf3faa1dc761f56cda30cee7a407e4f9/paper/main.pdf)).`,
    claim: r`**Ye's conditional theorem and OpenAI's claimed proof of Schanuel's conjecture, combined.** Ye (issue #136, [repository at 108a44b](https://github.com/LingyeNBird/cycle-quantum-walk-uniform-mixing/tree/108a44b9bf3faa1dc761f56cda30cee7a407e4f9)) proves in Lean 4 that Schanuel's conjecture implies that $C_n$ admits uniform mixing if and only if $n\in\{3,4\}$. OpenAI (11 December 2026, [manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)) claims a proof of Schanuel's conjecture, formalized in Lean 4. If both hold, the Ahmadi–Belk–Tamon–Wendler conjecture is settled.

Caveats:
- Neither claim is peer reviewed. The proof of Schanuel's conjecture, a central open problem of transcendence theory, is a claim of a major AI laboratory that has not been assessed mathematically; the rebuild reported by Sutherland checks the Lean statements, not whether they say what the papers claim.
- The two Lean developments are linked only by the identity of the hypothesis type with OpenAI's statement, checked by the author; no single build combines them.
- Without Schanuel's conjecture, the excluded cycles are the even ones, the primes and $C_9$, $C_{15}$, $C_{21}$.`,
    residual: r`If both claims hold, uniform mixing occurs on $C_n$ only for $n=3,4$. Independently of Schanuel's conjecture, the odd composite cycles other than $C_9$, $C_{15}$ and $C_{21}$ remain open, starting with $C_{25}$ and $C_{27}$; an unconditional proof for $C_{3p}$ or $C_{p^k}$ would remove the dependence on the claimed transcendence result. The root-of-unity conjecture is open for general graphs; Coutinho and Guo note that it holds in every known example but has no combinatorial explanation.`,
    evidence: [
      { kind: "published",
        role: "progress",
        summary: "No uniform mixing on even cycles C_{2m} (m ≥ 3) or prime cycles C_p (p ≥ 5); ε-uniform mixing on all prime cycles. Electron. J. Combin. 24(3), P3.22 (2017).",
        url: "https://arxiv.org/abs/1301.5889v2",
        date: "2014-03-11",
        version: "v2" },
      { kind: "preprint", role: "progress", summary: "No uniform mixing on C_9 or C_15 (the latter via Dickson polynomials); ε-uniform mixing on C_{p²} for every prime p.", url: "https://arxiv.org/abs/2607.04207v1", date: "2026-07-05", version: "v1" },
      { kind: "preprint",
        role: "progress",
        summary: "Independent proof that C_9 admits no uniform mixing, by Gröbner bases over cyclic 9-roots; C_21 named as the next open case.",
        url: "https://arxiv.org/abs/2607.28345v1",
        date: "2026-07-30",
        version: "v1" },
      { kind: "preprint", role: "claimed-solution", lean: true, summary: "Lean 4: under Schanuel's conjecture, C_n admits uniform mixing iff n ∈ {3, 4}; even cycles excluded unconditionally. Schanuel's conjecture enters as an explicit hypothesis. Reduction read in full and the 1,378 cyclotomic directions recomputed here; GitHub and Zenodo v1.0.1, not peer reviewed; build not rerun.", url: "https://github.com/LingyeNBird/cycle-quantum-walk-uniform-mixing/tree/108a44b9bf3faa1dc761f56cda30cee7a407e4f9", date: "2026-12-15" },
      { kind: "preprint", role: "claim-input", lean: true, summary: "OpenAI's claimed proof of Schanuel's conjecture over ℂ, with a Lean 4 formalization of the standard statement, rebuilt in a sandbox by Andrew Sutherland (MIT) with standard axioms only. Statement and scope read here under the major-laboratory rule; not peer reviewed.", url: "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf", date: "2026-12-11" },
      { kind: "preprint", role: "progress", lean: true, summary: "Lean 4 proof, merged on 8 October 2026, that C_21 admits no uniform mixing, without Schanuel's conjecture: an exact Laurent-polynomial identity over the autocorrelation orbits; identity replayed here in exact integers; build not rerun.", url: "https://github.com/the-omega-institute/trureturing/blob/ba03d244055794a649d9f3fb50ff775a7cee802b/D5/S3/Quantum/Dynamics/CycleUniformMixing/CycleTwentyOneNoUniformMixing.lean", date: "2026-10-08" },
    ],
    provenance: [
      { summary: "Ye states in issue #136 that Gemini 4 Neon was used under the author's direction for proof structuring, the Lean 4 formalization, the static verification scripts, manuscript drafting and an adversarial pre-submission audit, and that the manuscript has not been peer reviewed.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/136" },
      { summary: "OpenAI presents the Schanuel manuscript and its Lean formalization in the openai/math repository of AI-generated mathematics; Sutherland's verification page states that its checks were run with Claude Code.", url: "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md" },
      { summary: "Pull request #14443 of trureturing records that the C_21 candidate and proof route came from ChatGPT Pro, the proof and Lean port from codex-cli (OpenAI), and the preregistration and source checks from a Claude Opus 5.5 orchestrator.", url: "https://github.com/the-omega-institute/trureturing/pull/14443" },
    ],
    relations: [
      { id: "A35", type: "related" },
    ],
    refs: [
      { label: "Ahmadi, Belk, Tamon & Wendler, 'Mixing in Continuous Quantum Walks on Graphs', QIC 3, 611 (2003)", url: "https://arxiv.org/abs/quant-ph/0209106" },
      { label: "Godsil, Mullin & Roy, 'Uniform Mixing and Association Schemes', Electron. J. Combin. 24(3), P3.22 (2017)", url: "https://arxiv.org/abs/1301.5889" },
      { label: "Mullin, 'Uniform Mixing of Quantum Walks and Association Schemes', PhD thesis, University of Waterloo (2013)", url: "https://uwspace.uwaterloo.ca/handle/10012/7918" },
      { label: "Cao & Zhu, 'Uniform mixing and ε-uniform mixing on cycles' (2026 preprint)", url: "https://arxiv.org/abs/2607.04207" },
      { label: "Gray, Patel & Young, 'The cycle C9 does not admit uniform mixing' (2026 preprint)", url: "https://arxiv.org/abs/2607.28345" },
      { label: "Coutinho & Guo, 'Selected open problems in continuous-time quantum walks', Special Matrices 12 (2024), §3", url: "https://arxiv.org/abs/2404.02236" },
      { label: "Ye, 'Instantaneous Uniform Mixing on Cycle Graphs: Unconditional Exclusion of Even Cycles and Complete Characterization Under Schanuel's Conjecture' (GitHub and Zenodo manuscript, v1.0.1, 15 December 2026; not peer reviewed)", url: "https://github.com/LingyeNBird/cycle-quantum-walk-uniform-mixing/blob/108a44b9bf3faa1dc761f56cda30cee7a407e4f9/paper/main.pdf" },
      { label: "OpenAI, 'Schanuel's conjecture' (openai/math manuscript, 11 December 2026; not peer reviewed)", url: "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf" },
      { label: "Sutherland, 'Schanuel's conjecture: verification status' (verification page, MIT, December 2026)", url: "https://math.mit.edu/~drew/schanuel/" },
      { label: "trureturing, 'The cycle C₂₁ admits no instantaneous uniform mixing', pull request #14443 (8 October 2026)", url: "https://github.com/the-omega-institute/trureturing/pull/14443" },
    ] },

  { id: "A37",
    cat: "complexity",
    horizon: "sharp",
    status: "claimed-solved",
    reviewedAt: "2026-12-14",
    lean: { url: "https://github.com/vexpaer/justsomepaper/blob/8ba6316f46dc00a92e4a6b011fe9222d6916df47/papers/a37-carleman-siegel-convergence/A37Carleman/OriginalCoordinates.lean#L130", note: "Wang formalizes Theorem 1.1 of v2.0.0 in Lean 4 (v4.33.1, pinned Mathlib), in the original coordinates: for a diagonalizable linear part with Diophantine eigenvalues of nonpositive real part, column sparsity s and actual solutions of the quadratic system and of its order-k Carleman truncation, a37_original_error_bound gives the error bound, and a37_original_uniform_convergence, a37_original_logarithmic_order and a37_canonical_sup_convergence give uniform convergence when R_Siegel < 1 and a truncation order O(log(T/ε)). The convex-hull condition is not assumed. Static inspection found no sorry, added axiom or native_decide; the author's CI (run 46240335601, on commit 4f86efa, whose Lean files are identical) checks 126 theorems against the standard axioms. The build was not rerun here (issue #128)." },
    claimStanding: [
      ["Claim", "Full positive answer: uniform geometric convergence when $R_{\\rm Siegel}=3\\cdot2^{3\\nu+4}\\,s\\,\\|Q^{-1}F_2Q^{\\otimes2}\\|\\,M/\\Delta<1$, with truncation order $O(\\log(T/\\varepsilon))$ (Ximing Wang, manuscript v2.0.0, 29 November 2026, Theorem 1.1)."],
      ["Publication", "GitHub release v2.0.0, deposited identically on Zenodo on 29 November 2026 (preprint record v2.0.0, doi:10.5281/zenodo.24648731, with the PDF, LaTeX source, Lean project and axiom list); not on arXiv; not peer reviewed."],
      ["Our reading", "Manuscript read in full on 30 November 2026; every estimate was rederived, with no gap found."],
      ["Lean", "Full claimed theorem formalized by the author in the original coordinates (a37_original_error_bound, a37_original_uniform_convergence, a37_original_logarithmic_order, a37_canonical_sup_convergence, commit 8ba6316); statements and definitions read against the entry on 14 December 2026. Build not rerun here; the badge records the author's formalization (issue #128)."],
      ["Independent assessment", "None found."],
    ],
    title: "Carleman convergence for nonresonant spectra in the Siegel domain",
    statement: r`(Jennings, Korzekwa, Lostaglio, Sornborger, Subasi and Wang, 2025–2026, §1.3.1, §5 and §8.) Let $\dot x=F_1x+F_2x^{\otimes2}$ on $\mathbb C^N$, with $F_1=Q\,\mathrm{diag}(\lambda_1,\dots,\lambda_N)Q^{-1}$ and $\mathrm{Re}\,\lambda_i\le0$. Assume the spectrum is nonresonant, $\lambda_i\neq\sum_j\alpha_j\lambda_j$ for all $\alpha\in\mathbb N_0^N$ with $|\alpha|\ge2$, and lies in the Siegel domain: $0$ belongs to the convex hull of $\{\lambda_i\}$. Assume moreover that it is of Diophantine type $(\Delta,\nu)$ with $\nu>0$: $|\lambda_i-\sum_j\alpha_j\lambda_j|\ge\Delta\,(|\alpha|-1)^{-\nu}$. Let $y^{[1]}_k(t)$ be the first block of the order-$k$ truncated Carleman embedding. Is there a smallness condition on $s\,\|Q^{-1}F_2Q^{\otimes2}\|\,\sup_t\|Q^{-1}x(t)\|/\Delta$, depending only on $\nu$ ($s$ the column sparsity of $Q^{-1}F_2Q^{\otimes2}$), under which $\sup_{t\le T}\|x(t)-y^{[1]}_k(t)\|\to0$ as $k\to\infty$, ideally with $k=\mathrm{polylog}(T/\varepsilon)$ sufficing? Or is there a Diophantine Siegel-domain system for which the truncation error does not converge at arbitrarily small nonlinearity?`,
    definition: r`**Carleman linearization** embeds a polynomial ODE into an infinite linear system for the monomials $x,x^{\otimes2},x^{\otimes3},\dots$, truncated at order $k$. It underlies the quantum algorithms for nonlinear ODEs of Liu et al., “Efficient quantum algorithm for dissipative nonlinear differential equations”, PNAS 118, e2026805118 (2021), [arXiv:2011.03185](https://arxiv.org/abs/2011.03185). Explicit finite-time truncation bounds are due to Forets and Pouly ([arXiv:1711.02552](https://arxiv.org/abs/1711.02552)).

**Poincaré and Siegel domains.** A spectrum lies in the Poincaré domain if $0$ is outside the convex hull of the eigenvalues, and in the Siegel domain otherwise. In the Poincaré domain the no-resonance denominators $|\lambda_i-\sum_j\alpha_j\lambda_j|$ grow linearly with $|\alpha|$. In the Siegel domain they can approach zero: this is the small-denominator problem of normal-form theory, treated by Siegel's linearization theorem under a Diophantine condition. Purely imaginary spectra, such as nonlinear oscillators, lie in the Siegel domain.

The question is posed by Jennings et al. ([arXiv:2509.07155](https://arxiv.org/abs/2509.07155)), who write that “a complete resolution of the convergence behavior of the Carleman scheme for nonresonant systems in the Siegel domain remains an open problem” (§1.3.1).`,
    progress: r`- Forets and Pouly (2017) gave explicit truncation-error bounds for Carleman linearization, which grow with time ([arXiv:1711.02552](https://arxiv.org/abs/1711.02552v1)).
- Liu et al. (PNAS 2021) proved arbitrary-time convergence for dissipative systems with $R<1$ ([arXiv:2011.03185](https://arxiv.org/abs/2011.03185)). Jennings et al. later showed that the proof implicitly assumes $F_1$ normal, and corrected it.
- Jennings et al. (Quantum 10, 2233, 2026) explicitly diagonalize the Carleman matrix of nonresonant systems. In the Poincaré domain they prove convergence when $F_0=0$ and $R_\Delta<1$, with $R_\Delta$ built from the sparsity, $\|Q^{-1}F_2Q^{\otimes2}\|$, the norm bound on $Q^{-1}x(t)$ and the normalized no-resonance gap (Theorem 5.9). In the Siegel domain, under the type-$(\Delta,\nu)$ assumption, their error bound (Theorem I.5) contains a factor $k!\,\Xi_\nu(k-1)$ that grows faster than $C^k$. It therefore does not imply convergence, even for arbitrarily small nonlinearity. They prove convergence in two special cases: $F_2$ does not couple two invariant sub-blocks that each lie in the Poincaré domain (Assumption 5.10, Theorem 5.12), and $F_2$ oscillates in time (Theorem 5.13). They state that this “does not show that Carleman convergence necessarily fails in the Siegel domain” (§5.4.2) ([arXiv:2509.07155](https://arxiv.org/abs/2509.07155v3)).
- Boreale and Collodi (23 June 2026) give degree-aware Carleman error bounds with geometric convergence over certified finite horizons. They do not address the Siegel domain ([arXiv:2606.24473](https://arxiv.org/abs/2606.24473v1)).`,
    claim: r`**Ximing Wang, [“Geometric Convergence of Carleman Linearization for Nonresonant Quadratic Systems in the Siegel Domain”](https://github.com/vexpaer/justsomepaper/blob/8ba6316f46dc00a92e4a6b011fe9222d6916df47/papers/a37-carleman-siegel-convergence/A37_Carleman_Siegel_Convergence.pdf)** (manuscript of 28 November 2026, revised 29 November 2026 as GitHub release a37-carleman-siegel-convergence-v2.0.0, commit 8ba6316, deposited the same day on Zenodo, [doi:10.5281/zenodo.24648731](https://doi.org/10.5281/zenodo.24648731); submitted on 29 November 2026 in [issue #35](https://github.com/jpbruneton/open_quantum_problems/issues/35)), Theorem 1.1.

What it claims:
- Under the hypotheses of the statement, with $M=\sup_{t\le T}\|Q^{-1}x(t)\|$ and $R_{\rm Siegel}=3\cdot2^{3\nu+4}\,s\,\|Q^{-1}F_2Q^{\otimes2}\|\,M/\Delta$, the truncation error obeys $\|x(t)-y^{[1]}_k(t)\|\le2kt\,\|Q\|\,\|Q^{-1}F_2Q^{\otimes2}\|\,M^2R_{\rm Siegel}^{k-1}$ for every $k$ and $t\le T$. Hence $R_{\rm Siegel}<1$ gives uniform geometric convergence, and $k=O(\log(T/\varepsilon))$ suffices at fixed parameters. The convex-hull condition is not used, so the Siegel case is covered with general coupling.
- The proof has three steps. A Siegel–Pöschel counting lemma on labelled binary trees bounds the product of the small denominators of a tree with $m$ leaves by $(2^{3\nu+1}/\Delta)^{m-1}$. Splitting $Q^{-1}F_2Q^{\otimes2}$ into $s$ matrices with one nonzero entry per column, whose norms are their largest row norms, turns the tree expansion of the Sylvester coefficients $\Psi_m$ of the Carleman diagonalization into $\|\Psi_m\|\le R^{m-1}$ with $R=2^{3\nu+3}s\|Q^{-1}F_2Q^{\otimes2}\|/\Delta$. A scalar majorant series bounds the blocks of the inverse transformation by $(3/2)^a(6R)^{b-a}$, without the factorial factor of Jennings et al., and variation of constants gives the error bound.
- A Lean 4 formalization (Lean 4.33.1, Mathlib 0df444a) of v2.0.0 connects the actual nonlinear and truncated equations, in the original coordinates, to the error bound, uniform convergence and logarithmic order. The author's CI reports standard axioms only.

Caveats:
- The manuscript is published as a GitHub release and an identical Zenodo preprint record; it is not on arXiv and not peer reviewed. Hence “Claimed solved” rather than “Solved”.
- Every estimate was rederived for this catalogue (the counting lemma case by case, the tree expansion, the majorant bound $S_M\le1/(4R)$, the propagator bound $\|(e^{\tilde C_k\tau})_{1,k}\|\le2(6R)^{k-1}$ and the final error integral), and no gap was found. The argument adapts Siegel's classical small-divisor estimate. The Lean build was not rerun here; the Lean verified badge (issue #128, 14 December 2026) records the author's formalization.`,
    residual: r`If the claim holds, the convergence question is settled affirmatively, with an explicit constant depending only on $\nu$ and logarithmic truncation order. What remains is an independent assessment of the proof, and quantitative questions: the size of the constant $3\cdot2^{3\nu+4}$, which comes from crude dyadic counting, and whether convergence persists for some $R_{\rm Siegel}\ge1$. The pair $-\gamma\pm i\omega$ is not a nonresonant Siegel example: for $\gamma>0$ it is in the Poincaré domain, and at $\gamma=0$ it has the cubic resonance $\lambda_1=2\lambda_1+\lambda_2$. A positive answer would extend the authors' efficient quantum algorithms, which also require $\kappa(Q)=O(1)$. Whether that dependence on $\kappa(Q)$ is intrinsic is a separate question the authors leave open (§1.3.2).`,
    evidence: [
      { kind: "preprint",
        role: "claimed-solution",
        summary: "Claimed proof of uniform geometric Carleman convergence in the general coupled Siegel case when R_Siegel = 3·2^{3ν+4} s‖Q⁻¹F₂Q^{⊗2}‖M/Δ < 1, with error 2kT‖Q‖‖F̃₂‖M²R_Siegel^{k−1} and truncation order O(log(T/ε)); Siegel–Pöschel tree counting and a factorial-free majorant inversion. Lean 4 formalization in original coordinates (build not rerun here). GitHub manuscript v2.0.0, also on Zenodo (doi:10.5281/zenodo.24648731); not peer reviewed.",
        url: "https://github.com/vexpaer/justsomepaper/blob/8ba6316f46dc00a92e4a6b011fe9222d6916df47/papers/a37-carleman-siegel-convergence/A37_Carleman_Siegel_Convergence.pdf",
        date: "2026-11-29",
        lean: true },
      { kind: "published",
        role: "progress",
        summary: "Carleman convergence for nonresonant systems in the Poincaré domain when R_Δ < 1. In the Siegel domain, under a Diophantine type-(Δ, ν) assumption, an error bound with a k!·Ξ_ν(k−1) factor that does not imply convergence; convergence only for F₂ decoupling two Poincaré-domain blocks, or for oscillating F₂ (Quantum 10, 2233, 2026).",
        url: "https://doi.org/10.22331/q-2026-10-08-2233",
        date: "2026-10-08" },
      { kind: "preprint",
        role: "progress",
        summary: "Degree-aware Carleman truncation bounds with geometric convergence over certified finite time horizons; the Siegel domain is not addressed.",
        url: "https://arxiv.org/abs/2606.24473v1",
        date: "2026-06-23",
        version: "v1" },
    ],
    provenance: [
      { summary: "Wang reports that Gemini assisted with the proof discovery, the LaTeX drafting, the first partial Lean formalization and the Python checks, and that ChatGPT developed the end-to-end Lean extension of v2.0.0 (issue #35 and Section 6 of the manuscript).", url: "https://github.com/jpbruneton/open_quantum_problems/issues/35" },
    ],
    relations: [],
    refs: [
      { label: "Jennings, Korzekwa, Lostaglio, Sornborger, Subasi & Wang, 'Quantum algorithms for general nonlinear dynamics based on the Carleman embedding', Quantum 10, 2233 (2026)",
        url: "https://arxiv.org/abs/2509.07155" },
      { label: "Liu, Kolden, Krovi, Loureiro, Trivisa & Childs, 'Efficient quantum algorithm for dissipative nonlinear differential equations', PNAS 118, e2026805118 (2021)",
        url: "https://arxiv.org/abs/2011.03185" },
      { label: "Forets & Pouly, 'Explicit Error Bounds for Carleman Linearization' (2017 preprint)", url: "https://arxiv.org/abs/1711.02552" },
      { label: "Boreale & Collodi, 'New convergence results for Carleman linearization' (2026 preprint, v1)", url: "https://arxiv.org/abs/2606.24473" },
    ] },

  { id: "A38",
    cat: "complexity",
    horizon: "sharp",
    status: "claimed-solved",
    reviewedAt: "2026-12-07",
    lean: { url: "https://github.com/n1stal/conjecture-lab/tree/fb47c5b20d27165dfd1f417dcef00d1fc4e347b7/research/a38-qsp-iterations", note: "Jaime Nistal reports Lean 4 formalizations of both negative answers: A38.newton_failure_arbitrarily_small (undamped Newton) and A38FPI.fpi_failure_physical_maximal_degree_six, with the raw restatement A38FPIRegistry.palomar_fpi_result built on the literal complex matrices. Statements and definitions inspected; the author's fresh replay (63 modules) is reported. Build not rerun here." },
    claimStanding: [
      ["Claim", "Both iterations started at zero fail for some strictly admissible even target: the second undamped Newton system is inconsistent for targets of arbitrarily small uniform norm, and the fixed-point iteration stays a positive distance from every period representative of the maximal solution for some degree-six target."],
      ["Publication", "Jaime Nistal (n1stal), 12-page paper and Lean bundle frozen at GitHub commit fb47c5b, submitted in issue #79 on 4 December 2026; not peer reviewed."],
      ["Our reading", "Paper read in full and compared with Algorithm 3.1 of Dong–Lin–Ni–Wang (arXiv:2307.12468v1) and the fixed-point iteration (2.11) there. Independent float and 30-digit computations with the full symmetric-QSP matrix product reproduce the saturation g = 1 at x = 1/√2, the vanishing evaluation gradient, the degree-six coefficients and the 554-step winding value 6.7413124255961…"],
      ["Lean", "Main statements match the paper and the catalogue's definitions (literal Pauli matrices, palindromic product, Chebyshev coefficient map, Fréchet derivative, fixed-point trajectory). Only standard axioms are reported. No Lean build rerun here; the badge records the author's formalization."],
      ["Independent assessment", "No independent human review claimed. This review is AI-assisted."],
    ],
    title: "Global convergence of iterative QSP phase-factor solvers",
    statement: r`(L. Lin, ICM 2026, §9; Dong, Lin, Ni and Wang, 2023.) Let $f$ be a real polynomial of degree $d$ and parity $d\bmod2$ with $\|f\|_{\infty,[-1,1]}\le1-\eta$, let $\mathbf c\in\mathbb R^{\tilde d}$, $\tilde d=\lceil(d+1)/2\rceil$, be its Chebyshev coefficients, and let $F$ map reduced symmetric phase factors $\Phi\in\mathbb R^{\tilde d}$ to the Chebyshev coefficients of the corresponding symmetric-QSP polynomial. Prove that the Newton iteration of Dong–Lin–Ni–Wang for $F(\Phi)=\mathbf c$, started at $\Phi_0=\mathbf 0$, converges (to the maximal solution) for every such $f$, with an explicit bound on the number of iterations in terms of $d$, $\eta$ and the target accuracy; or construct admissible $f$ on which it fails. The same question applies to the fixed-point iteration $\Phi_{t+1}=\Phi_t-\tfrac12(F(\Phi_t)-\mathbf c)$ beyond the proven regime $\|\mathbf c\|_1\le0.861$.`,
    definition: r`**Quantum signal processing (QSP)** interleaves a signal rotation $e^{i\arccos(x)X}$ with phase rotations $e^{i\phi_jZ}$; a matrix element of the product is a polynomial in $x$. Finding the phase factors $\phi_j$ that realize a target polynomial is a classical preprocessing step for QSVT-based algorithms. In **symmetric QSP**, the phase factors are palindromic and the problem reduces to a square nonlinear system $F(\Phi)=\mathbf c$. Wang, Dong and Lin studied its optimization landscape, Quantum 6, 850 (2022), [arXiv:2110.04993](https://arxiv.org/abs/2110.04993).

Iterative solvers started at $\Phi_0=\mathbf 0$ need no complementary polynomial and use only matrix products, which makes them simple and stable in practice; they are used in QSPPACK. The question is posed in Lin Lin's ICM 2026 survey ([arXiv:2510.00443](https://arxiv.org/abs/2510.00443)): “It remains an open question to establish the theoretical guarantees to justify the superior performance of the Newton-type algorithm” (§9).`,
    progress: r`- Wang, Dong and Lin (Quantum 2022) showed that optimization from $\Phi_0=\mathbf 0$ converges locally when $\|f\|_\infty=O(1/d)$, at cost $O(d^2\log(1/\epsilon))$ ([arXiv:2110.04993](https://arxiv.org/abs/2110.04993v2)).
- Dong, Lin, Ni and Wang (Quantum 2024) introduced the fixed-point iteration (FPI) and proved by a contraction argument that it converges linearly to the maximal solution when $\|\mathbf c\|_1\le0.861$ ([arXiv:2209.10162](https://arxiv.org/abs/2209.10162v3)).
- Dong, Lin, Ni and Wang (SIAM J. Sci. Comput. 46, 2024) proposed the Newton method and observed fast convergence in all regimes tested, including the fully coherent regime $\eta\to0$. They note that convergence in an $\ell^1$ neighbourhood of $\mathbf 0$ follows from the same contraction argument as for FPI, give no further proof, and call its behaviour in the fully coherent regime “a mystery” ([arXiv:2307.12468](https://arxiv.org/abs/2307.12468v1)).
- Ni and Ying (2024) reduced the cost per FPI iteration to $O(d\log^2d)$. Their convergence guarantee is the FPI regime $\|\hat f\|_1<0.861$, and they report that FPI fails to converge in the fully coherent regime ([arXiv:2410.06409](https://arxiv.org/abs/2410.06409v2)).
- Non-iterative algorithms with stability proofs now exist for $\eta>0$: the Riemann–Hilbert–Weiss algorithm (Alexis, Lin, Mnatsakanyan, Thiele and Wang, CPAM 2026, [arXiv:2407.05634](https://arxiv.org/abs/2407.05634v3)) and the stable inverse nonlinear FFT with $O(n\log^2n)$ cost (Ni, Sarkar, Ying and Lin, to appear in Found. Comput. Math., [arXiv:2505.12615](https://arxiv.org/abs/2505.12615v2)). Both stability proofs assume that the complementary polynomial $a^*$ is outer, which the Weiss algorithm provides. They settle the existence of a stable phase-factor algorithm, but not the behaviour of the iterative methods.`,
    claim: r`**Jaime Nistal, [two exact obstructions to zero-start symmetric-QSP iterations](https://github.com/n1stal/conjecture-lab/tree/fb47c5b20d27165dfd1f417dcef00d1fc4e347b7/research/a38-qsp-iterations)** (frozen commit, 4 December 2026; [issue #79](https://github.com/jpbruneton/open_quantum_problems/issues/79)).

*Newton.* For every $\varepsilon>0$ there is an even target $f=\sum_{j=0}^m c_jT_{2j}$ of exact degree $2m$ with $\|f\|_\infty<\min\{\varepsilon,1\}$ such that the first Newton step is $\Phi_1=\mathbf c/2$, the response of $\Phi_1$ equals $1$ at $x=1/\sqrt2$, and the second Newton system $DF(\Phi_1)v=\mathbf c-F(\Phi_1)$ has no solution. At a point where the response saturates, the evaluation functional annihilates the range of the Jacobian but not the residual. The targets combine Rudin–Shapiro signs on widely separated carriers with bounded sine sidebands that reverse the negative carrier rotations. Their degree grows very fast as $\varepsilon\to0$. No sufficient condition stated only in terms of $\|f\|_\infty$, independently of $d$, can therefore guarantee the undamped iteration.

*Fixed-point iteration.* There is a degree-six target with $\|f\|_\infty<1$, on the explicit path $\Phi=(\alpha/2,-\alpha,\alpha,\alpha)$, $0<\alpha<\pi/6$, whose zero-start iterates stay a positive distance from every period representative of the maximal solution; no subsequence of the physical matrices converges to the maximal one. The proof is topological. Every maximal lift is locally attracting, and an exact integer certificate shows that at $\sin\alpha_*=534000/1071289$ the orbit leaves the basin of the unshifted lift for good (one coordinate exceeds $2\pi$ after 554 steps and never returns). The basins of the lifts therefore cannot cover $[0,\alpha_*]$. The failing $\alpha$ is not explicit. Our own computation at $\alpha_*$ shows the orbit settling on a lift shifted by $2\pi$, that is, on the maximal physical solution. Whether the iteration converges there to a non-maximal solution is not decided.

The author supplies Lean statements of both theorems. The [4 December review](https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-04-literature-update.md) read the paper, compared it with the sources' algorithms and reproduced the key numbers independently. Lean was not rebuilt here.`,
    residual: r`Both global questions, for the literal zero-start undamped Newton iteration and for FPI convergence to the maximal solution, are claimed answered in the negative. Still open: a guarantee for Newton or FPI on the coefficient ball $\|\mathbf c\|_1\le1-\eta$; the robustness of the Newton obstruction, which is an exactly singular step, under small perturbations of the target; the behaviour of damped or line-search Newton; an explicit degree-six FPI target that fails, and whether the iterates then reach a non-maximal solution; and a theoretical explanation of the observed success on the usual target families. Also open: whether the extensively observed convergence to the maximal solution reflects a unique solution of $F$ in a neighbourhood of $\mathbf 0$ (Dong–Lin–Ni–Wang). The neighbouring infinite-QSP question, whether the $L^1$ theory extends to all admissible functions, is also stated as open in the ICM survey (§5.1).`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", lean: true, summary: "Negative answers for both iterations: undamped zero-start Newton has an inconsistent second step for even targets of arbitrarily small sup norm, and FPI avoids the maximal solution for some admissible degree-six target. Both theorems formalized by the author in Lean 4; build not rerun here.", url: "https://github.com/n1stal/conjecture-lab/tree/fb47c5b20d27165dfd1f417dcef00d1fc4e347b7/research/a38-qsp-iterations", date: "2026-12-04" },
      { kind: "published",
        role: "progress",
        summary: "Fixed-point iteration from Φ₀ = 0 converges linearly to the maximal solution when the Chebyshev coefficients satisfy ‖c‖₁ ≤ 0.861 (Quantum 8, 1558, 2024).",
        url: "https://arxiv.org/abs/2209.10162v3",
        date: "2024-12-07",
        version: "v3" },
      { kind: "published",
        role: "progress",
        summary: "Newton method for symmetric QSP: empirically robust in all regimes; provable convergence only in an ℓ¹ neighbourhood of 0, the fully coherent regime is unexplained (SIAM J. Sci. Comput. 46, 2024).",
        url: "https://arxiv.org/abs/2307.12468v1",
        date: "2023-07-24",
        version: "v1" },
      { kind: "published", role: "progress", summary: "Local convergence of optimization from Φ₀ = 0 when ‖f‖∞ = O(1/d) (Quantum 6, 850, 2022).", url: "https://arxiv.org/abs/2110.04993v2", date: "2022-10-27", version: "v2" },
      { kind: "preprint",
        role: "progress",
        summary: "Fast fixed-point iteration with O(d log² d) cost per iteration, guaranteed only for ‖f̂‖₁ < 0.861; FPI fails numerically in the fully coherent regime.",
        url: "https://arxiv.org/abs/2410.06409v2",
        date: "2024-10-28",
        version: "v2" },
    ],
    provenance: [
      { summary: "Jaime Nistal states that the mathematical research, proof writing and Lean formalization were conducted with OpenAI Codex agents, and that the mathematical and semantic audits and the fresh verification were also AI-assisted. Human peer review is not claimed.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/79" },
    ],
    relations: [],
    refs: [
      { label: "Lin, 'Mathematical and numerical analysis of quantum signal processing', Proceedings ICM 2026", url: "https://arxiv.org/abs/2510.00443" },
      { label: "Dong, Lin, Ni & Wang, 'Robust iterative method for symmetric quantum signal processing in all parameter regimes', SIAM J. Sci. Comput. 46 (2024)",
        url: "https://arxiv.org/abs/2307.12468" },
      { label: "Dong, Lin, Ni & Wang, 'Infinite quantum signal processing', Quantum 8, 1558 (2024)", url: "https://arxiv.org/abs/2209.10162" },
      { label: "Wang, Dong & Lin, 'On the energy landscape of symmetric quantum signal processing', Quantum 6, 850 (2022)", url: "https://arxiv.org/abs/2110.04993" },
      { label: "Ni & Ying, 'Fast Phase Factor Finding for Quantum Signal Processing' (2024 preprint)", url: "https://arxiv.org/abs/2410.06409" },
      { label: "Nistal, 'Two exact obstructions to zero-start symmetric quantum signal processing iterations' (2026 frozen paper and Lean package)", url: "https://github.com/n1stal/conjecture-lab/tree/fb47c5b20d27165dfd1f417dcef00d1fc4e347b7/research/a38-qsp-iterations" },
      { label: "Alexis, Lin, Mnatsakanyan, Thiele & Wang, 'Infinite quantum signal processing for arbitrary Szegő functions', Comm. Pure Appl. Math. 79 (2026)",
        url: "https://arxiv.org/abs/2407.05634" },
      { label: "Ni, Sarkar, Ying & Lin, 'Stable inverse nonlinear fast Fourier transform on SU(2) with applications to quantum signal processing', to appear in Found. Comput. Math. (arXiv v2, 2026)",
        url: "https://arxiv.org/abs/2505.12615v2" },
    ] },

  { id: "A39",
    cat: "complexity",
    horizon: "sharp",
    status: "improved",
    reviewedAt: "2026-12-09",
    title: "Bound magic states for qubits",
    statement: r`Let $\rho$ be a single-qubit state whose Bloch vector lies outside the stabilizer octahedron, $|r_x|+|r_y|+|r_z|>1$. Stabilizer protocols may use stabilizer-state ancillas, Clifford unitaries, Pauli measurements with classical feed-forward, postselection with nonzero success probability, and partial trace. Prove or disprove that for every such $\rho$ and every $\varepsilon>0$ there are $n$ and a stabilizer protocol mapping $\rho^{\otimes n}$ to a qubit state $\varepsilon$-close to a Clifford image of $|T\rangle$ or $|H\rangle$; that is, whether qubit bound magic states exist when the number of copies is unbounded. (Bravyi–Kitaev 2005; Campbell–Browne 2010.)`,
    definition: r`**Magic state distillation** turns many noisy copies of a non-stabilizer state into fewer, purer ones using only operations that are classically simulable on their own, which makes Clifford circuits universal. States inside the stabilizer octahedron are useless by the Gottesman–Knill theorem. Bravyi and Kitaev called the computational power of the model in the region between the octahedron and their distillation threshold “the most exciting open problem”, “Universal quantum computation with ideal Clifford gates and noisy ancillas”, PRA 71, 022316 (2005), [arXiv:quant-ph/0403025](https://arxiv.org/abs/quant-ph/0403025). By analogy with bound entanglement, Campbell and Browne called non-distillable states outside the octahedron *bound states* for magic state distillation, PRL 104, 030503 (2010), [arXiv:0908.0836](https://arxiv.org/abs/0908.0836).

The question is recalled as open in 2026 by Liu, Haug, Ye, Liu and Roth ([arXiv:2512.16777](https://arxiv.org/abs/2512.16777v2), Sec. III), by Zurel, Jana and de Silva, who state that a positive answer would require protocols of increasing size whose thresholds converge to the octahedron boundary ([arXiv:2603.18560](https://arxiv.org/abs/2603.18560v2)), and Sethi, who extends the Campbell–Browne bound, writes that even “what single qubit states have magic” remains open ([arXiv:2610.37807](https://arxiv.org/abs/2610.37807v1)).`,
    progress: r`- Bravyi and Kitaev (2004) distill $|T\rangle$-type states with the five-qubit code up to $\epsilon\approx0.173$ and $|H\rangle$-type states up to $\epsilon\approx0.141$, leaving a gap to the octahedron in both directions ([arXiv:quant-ph/0403025](https://arxiv.org/abs/quant-ph/0403025v2)).
- Reichardt (2005) improves the $H$-direction protocols to a sharp threshold, at the octahedron boundary, in that direction; the $T$ direction remains open ([arXiv:quant-ph/0411036](https://arxiv.org/abs/quant-ph/0411036)).
- Campbell and Browne (2009–2010) prove that for every fixed number $n$ of copies, $n$-to-one protocols cannot improve states in a region just above the octahedron faces. They state that this does not rule out protocols with growing $n$ reaching a tight threshold ([arXiv:0908.0836](https://arxiv.org/abs/0908.0836v3); structure theorem in [arXiv:0908.0838](https://arxiv.org/abs/0908.0838)).
- For qudits of odd prime dimension, states with non-negative Wigner function are efficiently simulable, so non-stabilizer Wigner-positive states are bound magic (Veitch, Ferrie, Gross and Emerson, NJP 14, 113011 (2012), [arXiv:1201.1256](https://arxiv.org/abs/1201.1256)). Frembs shows that the normalized projector onto the complement of an unextendible stabiliser set is magic and "bound magic in odd prime dimension, yet need not be for qubits" ([arXiv:2608.10202](https://arxiv.org/abs/2608.10202v1)).
- Sethi (29 October 2026, v1) gives an explicit lower bound, as a function of $n$, on the region of non-distillable states for $n$-to-one Clifford reductions. The certified region shrinks toward the octahedron as $n$ grows ([arXiv:2610.37807](https://arxiv.org/abs/2610.37807v1)).
- Kitzinger, Eisert and Kunjwal (25 November 2026, v1) prove that bound magic exists for every number $n\ge3$ of qubits in the full asymptotic sense of this question: some $n$-qubit non-stabilizer states yield no pure magic state, even approximately, from any number of copies under adaptive stabilizer operations with postselection ([arXiv:2611.34872](https://arxiv.org/abs/2611.34872v1), Theorem 2 and Corollary 3). Their analogue of the positive-partial-transpose criterion is the convex hull $B_n$ of outputs of Pauli channels whose Choi state has a positive partial transpose. This family is closed under tensor products and stabilizer operations and strictly contains the stabilizer polytope at $n=3$; an explicit example applies a Pauli channel built from 21 three-qubit Paulis to $|000\rangle+|{+}{+}{+}\rangle$ (normalized). A linear program over the 1080 three-qubit stabilizer states, run here, confirms that this example lies outside the stabilizer polytope. The single-qubit question asked here is untouched: $B_1$ is the octahedron, and since the family is closed under partial trace, no tensor power of a single-qubit state outside the octahedron lies in it. The authors find $B_2=\mathrm{STAB}_2$ numerically and state that bound magic for one and two qubits remains open.
- Luo (v1, 30 November; v2, 2 December; v3, 7 December; v4, 8 December 2026, introduction revised) constructs Wigner-negative bound magic on a single qudit in every odd prime dimension $d\ge5$, and in v3 also for $d=3$ conditionally on an unrefereed entanglement result ([arXiv:2611.41046v4](https://arxiv.org/abs/2611.41046v4), Theorem 3). The state $\rho_*^{(d)}=((4d+1)I-(d+4)A_0)/(4(d^2-1))$ has Wigner value $-1/(4d)$ at the origin yet remains in a tensor-stable, stabilizer-closed family of outputs of PPT Weyl channels. Its conditional fidelity to every fixed pure non-stabilizer target stays uniformly below one for arbitrary input copies and positive-probability postselection. The parity/Werner correspondence itself uses a joint Clifford operation. Every PPT Weyl-channel output on qutrits is Wigner nonnegative, so for $d=3$ version 3 takes another route: it simulates every stabilizer branch on the parity state exactly by LOCC on a bipartite Werner encoding, and the qutrit state $\rho_*^{(3)}=(1579I-543A_0)/4194$, with Wigner value $-25/6291$ at the origin, encodes into the Werner state $(1579I-543\,\mathrm{SWAP})/12582$. Its fidelity gap is inherited from the LOCC undistillability of that NPT Werner state, which Luo takes from Faisal's Theorem 2(c) ([arXiv:2611.34921v2](https://arxiv.org/abs/2611.34921v2), not peer reviewed; see E1). It is the endpoint $p=25/2097$ of Faisal's certified $d=3$ interval, so the qutrit example stands or falls with that claim; Luo notes that it also lies in de Silva and Zurel's depolarized Strange-state interval.
- De Silva and Zurel (1 December 2026, preliminary v1) independently disprove sufficiency of Wigner negativity in every odd dimension $d\ge3$, including composite $d$, on any number $n$ of qudits ([arXiv:2612.01428v1](https://arxiv.org/abs/2612.01428v1)). With $D=d^n$, their explicit state $(2DI-3A_0)/(2D^2-3)$ has Wigner value $-1/(2D^2-3)$ at the origin but belongs to a tensor-stable family defined by a two-copy operator-valued Wigner test. No number of copies and no positive-probability postselected stabilizer protocol can approach a fixed pure non-stabilizer target. For the qutrit Strange example $(2I-A_0)/5$, the optimal squared fidelity is exactly $3/5$.
- Luo v2 and v3 extend the fixed-target bound to an arbitrary catalyst on finitely many qudits of the same local dimension, initially independent of the input, allowing output correlations. The catalyst marginal must be returned exactly after averaging over the complete protocol, including failures. Version 2 applied the argument to the qutrit two-copy family of de Silva and Zurel, with the exact Strange squared-fidelity bound $3/5$; version 3 replaces this by the catalytic bound for its own qutrit state, through the closure of the LOCC-reachable encodings of the Werner seed, again conditional on Faisal's claim. Approximate return and consumption on failure are not covered. Both papers were read in full in the [3 December review](https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-03-literature-update.md); independent finite matrices at $d=3,5,7,9,15$ reproduce the two-copy formula and positivity. These odd-dimensional results leave the single-qubit question open.`,
    residual: r`Open in the $T$ direction, and for general single-qubit states. A positive answer needs a family of protocols whose thresholds converge to the octahedron faces. A negative answer needs a region of non-distillable states that is uniform in $n$, for all stabilizer protocols, including those with several outputs. The new all-odd-dimensional and exact-catalyst results concern qudits, and do not resolve this single-qubit target. Bound magic now exists for three or more qubits (Kitzinger, Eisert and Kunjwal, November 2026), but their tensor-stable criterion reduces to the octahedron for one qubit, so a single-qubit answer needs a different invariant. Beating the five-qubit $T$ threshold, a narrower target, is listed separately.`,
    evidence: [
      { kind: "published",
        role: "progress",
        summary: "Five-qubit T-type distillation up to ε ≈ 0.173 and H-type up to ε ≈ 0.141; the region between these thresholds and the stabilizer octahedron is left open (PRA 71, 022316).",
        url: "https://arxiv.org/abs/quant-ph/0403025v2",
        date: "2004-12-16",
        version: "v2" },
      { kind: "published", role: "progress", summary: "Sharp distillation threshold in the H (edge) direction; the T direction remains open (Quant. Inf. Proc. 4, 251).", url: "https://arxiv.org/abs/quant-ph/0411036v1", date: "2004-11-04", version: "v1" },
      { kind: "published",
        role: "progress",
        summary: "For every fixed number of copies, a region of non-distillable states exists just outside the stabilizer octahedron; protocols with unbounded copies are not excluded (PRL 104, 030503).",
        url: "https://arxiv.org/abs/0908.0836v3",
        date: "2010-02-01",
        version: "v3" },
      { kind: "preprint", role: "progress", summary: "Explicit n-dependent lower bound on the non-distillable region for n-to-one Clifford reductions of single-qubit states.", url: "https://arxiv.org/abs/2610.37807v1", date: "2026-10-29", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Bound magic exists for every n ≥ 3 qubits: a tensor-stable, stabilizer-closed set of outputs of PPT Pauli channels strictly contains the three-qubit stabilizer polytope. It reduces to the octahedron for one qubit (and numerically to the stabilizer polytope for two), so the single-qubit question is untouched.", url: "https://arxiv.org/abs/2611.34872v1", date: "2026-11-25", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Single-qudit Wigner-negative bound magic for every odd prime d >= 5, and for d = 3 conditionally on Faisal's unrefereed LOCC undistillability of an NPT Werner state (v3); the bounds survive arbitrary finite exact correlated catalysts whose marginal returns exactly averaged over the complete protocol, including failures. Single-qubit target and approximate catalyst return untouched.", url: "https://arxiv.org/abs/2611.41046v4", date: "2026-12-08", version: "v4" },
      { kind: "preprint", role: "progress", summary: "Wigner-negative bound magic in every odd dimension d >= 3, including composite d, on any number of qudits: a two-copy invariant test gives a target-dependent fidelity gap uniform over input copies and positive-probability postselection. Exact optimal Strange squared fidelity 3/5. Single-qubit problem remains open.", url: "https://arxiv.org/abs/2612.01428v1", date: "2026-12-01", version: "v1" },
    ],
    provenance: [
      { summary: "De Silva and Zurel state that, under their direction, a commercially available LLM adapted the invariant-family argument and developed substantial parts of the proofs, and was used to draft and revise the manuscript. They take responsibility for the mathematical claims and presentation; they do not name the model.", url: "https://arxiv.org/abs/2612.01428v1", version: "v1" },
      { summary: "Luo acknowledges that OpenAI GPT-6.2 was used to explore proof strategies and support the writing of the manuscript, and states that the AI-assisted material was verified.", url: "https://arxiv.org/abs/2611.41046v4", version: "v4" },
      { summary: "Kitzinger, Eisert and Kunjwal report that Claude (Opus 5.5, Fable 5.2) and ChatGPT (5.6 Sol, 6.1 Sol) were used to automate coding, to prove and disprove mathematical conjectures and for literature searches, and that ChatGPT 6.1 Sol was used for language editing and for checking mathematical details of the manuscript.", url: "https://arxiv.org/abs/2611.34872v1", version: "v1" },
    ],
    relations: [
      { id: "A40", type: "benchmark" },
      { id: "E1", type: "related" },
      { id: "E29", type: "related" },
      { id: "N10", type: "related" },
    ],
    refs: [
      { label: "Bravyi & Kitaev, 'Universal quantum computation with ideal Clifford gates and noisy ancillas', PRA 71, 022316 (2005)", url: "https://arxiv.org/abs/quant-ph/0403025" },
      { label: "Campbell & Browne, 'Bound States for Magic State Distillation in Fault-Tolerant Quantum Computation', PRL 104, 030503 (2010)",
        url: "https://arxiv.org/abs/0908.0836" },
      { label: "Reichardt, 'Improved magic states distillation for quantum universality', Quant. Inf. Proc. 4, 251 (2005)", url: "https://arxiv.org/abs/quant-ph/0411036" },
      { label: "Veitch, Ferrie, Gross & Emerson, 'Negative quasi-probability as a resource for quantum computation', NJP 14, 113011 (2012)",
        url: "https://arxiv.org/abs/1201.1256" },
      { label: "Zurel, Jana & de Silva, 'High-threshold magic state distillation with quantum quadratic residue codes', Quantum Sci. Technol. 11, 045052 (2026)",
        url: "https://arxiv.org/abs/2603.18560" },
      { label: "Sethi, 'Lower Bound for Region of Non-Distillable Magic States' (2026 preprint)", url: "https://arxiv.org/abs/2610.37807" },
      { label: "Kitzinger, Eisert & Kunjwal, 'Bound magic in multi-qubit systems' (2026 preprint, v1)", url: "https://arxiv.org/abs/2611.34872v1" },
      { label: "Luo, 'Wigner-negative bound magic states under exact correlated catalysis' (2026 preprint, v3)", url: "https://arxiv.org/abs/2611.41046v4" },
      { label: "de Silva & Zurel, 'Contextuality is not sufficient for magic state distillation' (2026 preliminary preprint, v1)", url: "https://arxiv.org/abs/2612.01428v1" },
    ] },

  { id: "A40",
    cat: "complexity",
    horizon: "incremental",
    status: "improved",
    reviewedAt: "2026-12-03",
    title: "Beating the five-qubit threshold for T-type magic state distillation",
    statement: r`For the $T$-axis noise model $\rho_T(\epsilon)=(1-\epsilon)|T\rangle\langle T|+\epsilon|T^\perp\rangle\langle T^\perp|$, to which any single-qubit input can be twirled, the Bravyi–Kitaev five-qubit protocol distills for $\epsilon<\epsilon_5=(7-\sqrt{21})/14\approx0.1727$, and the stabilizer octahedron is reached at $\epsilon_{\max}=(1-1/\sqrt3)/2\approx0.2113$. Find a stabilizer distillation protocol for $T$-type states with threshold $\epsilon^\ast>\epsilon_5$, or prove that none exists within a stated class of protocols. (Kalra–Prakash 2025, Sec. 2 and Sec. 7.)`,
    definition: r`**Distillation threshold.** A protocol has threshold $\epsilon^\ast$ if, iterated, it drives every input with $\epsilon<\epsilon^\ast$ to a pure magic state. For $[[n,1]]$ codes with a transversal Clifford $M_3$ of order three, the threshold is determined by the code's signed weight enumerators (Rall, [arXiv:1702.06990](https://arxiv.org/abs/1702.06990)). The five-qubit protocol is from Bravyi and Kitaev, PRA 71, 022316 (2005), [arXiv:quant-ph/0403025](https://arxiv.org/abs/quant-ph/0403025).

Kalra and Prakash state that the five-qubit threshold is “the best known threshold of any qubit magic state distillation routine” and that a better one would reduce the non-simulable and possibly non-universal region of state space ([arXiv:2501.10163](https://arxiv.org/abs/2501.10163v3)). Protocols that use non-Clifford gates, such as the two-qubit permutation-invariant scheme of Leitch and Ouyang with threshold $0.5$ ([arXiv:2603.04310](https://arxiv.org/abs/2603.04310v1)), are a different resource model and do not count.`,
    progress: r`- Kalra and Prakash search all $[[n,1]]$ $M_3$-codes with $n<20$ and find none with a threshold above the five-qubit code. They construct integer weight enumerators for $23\le n\le35$ that satisfy all known consistency conditions and would give thresholds up to about $0.2113$ (a putative $[[29,1,7]]$ code), and call the existence of such codes “a fascinating open question” ([arXiv:2501.10163](https://arxiv.org/abs/2501.10163v3)).
- Zurel, Jana and de Silva build infinite families of quantum quadratic-residue codes with high thresholds; none surpasses the five-qubit code for $T$-type states ([arXiv:2603.18560](https://arxiv.org/abs/2603.18560v2)).
- Mahmud (3 December 2026, [Zenodo 24771452](https://doi.org/10.5281/zenodo.24771452); [issue #73](https://github.com/jpbruneton/open_quantum_problems/issues/73)) proves that none of the eight displayed above-benchmark enumerators in Kalra–Prakash v3 Appendix B, (B.2)–(B.4) and (B.6)–(B.10), can occur for an $[[n,1]]$ $M_3$-code. Split MacWilliams certificates and probability constraints exclude seven; an integer scalar-orbit obstruction and incidence inequality exclude (B.9). The remaining displayed polynomial (B.5) lies below the five-qubit threshold. The [3 December review](https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-03-literature-update.md) read the complete source and supplement, reconstructed the critical constraints, reproduced the source transcription and passed all six exact-arithmetic replay commands. No Lean formalization is supplied. This excludes these polynomials, not the entire code or protocol class.`,
    residual: r`The eight displayed record-threshold enumerators of Kalra–Prakash Appendix B are now excluded by Mahmud's claim, including the named $n=23$ and $[[29,1,7]]$ examples. Other enumerators, larger codes and stabilizer protocols with several outputs remain possible. A broad optimality proof for the five-qubit threshold, or a protocol beating it, is still missing. A family of thresholds converging to $\epsilon_{\max}$ would answer the $T$-direction case of the single-qubit bound-magic question.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Non-realizability of all eight displayed Kalra–Prakash v3 Appendix B enumerators whose conditional thresholds beat the five-qubit code. Exact split-enumerator, probability, integer-orbit and incidence certificates; all six supplied replay commands passed here. Other enumerators and protocols remain open; no Lean claim.", url: "https://doi.org/10.5281/zenodo.24771452", date: "2026-12-03" },
      { kind: "published", role: "progress", summary: "Five-qubit code distils T-type states for ε < (7 − √21)/14 ≈ 0.173 (PRA 71, 022316).", url: "https://arxiv.org/abs/quant-ph/0403025v2", date: "2004-12-16", version: "v2" },
      { kind: "preprint",
        role: "progress",
        summary: "No [[n,1]] M₃-code with n < 20 beats the five-qubit threshold; putative weight enumerators for 23 ≤ n ≤ 35 would reach thresholds up to about 0.2113 if realizable.",
        url: "https://arxiv.org/abs/2501.10163v3",
        date: "2026-03-23",
        version: "v3" },
      { kind: "published",
        role: "progress",
        summary: "Infinite families of quantum quadratic-residue distillation codes with high thresholds; none surpasses the five-qubit code for T-type states (Quantum Sci. Technol. 11, 045052).",
        url: "https://arxiv.org/abs/2603.18560v2",
        date: "2026-09-30",
        version: "v2" },
    ],
    provenance: [
      { summary: "Mahmud states that he directed the work and used OpenAI ChatGPT for proof exploration, symbolic and finite computations, Lean drafting and writing. He checked the arguments and reran the supplied computations and takes responsibility. No Lean formalization is submitted.", url: "https://doi.org/10.5281/zenodo.24771452" },
    ],
    relations: [
      { id: "A39", type: "parent" },
    ],
    refs: [
      { label: "Adib Mahmud, 'Non-realizability of the Kalra–Prakash record-threshold weight enumerators' (2026 manuscript and exact certificates)", url: "https://doi.org/10.5281/zenodo.24771452" },
      { label: "Kalra & Prakash, 'Invariant Theory, Magic State Distillation, and Bounds on Classical Codes' (2025 preprint, v3)", url: "https://arxiv.org/abs/2501.10163v3" },
      { label: "Bravyi & Kitaev, 'Universal quantum computation with ideal Clifford gates and noisy ancillas', PRA 71, 022316 (2005)", url: "https://arxiv.org/abs/quant-ph/0403025" },
      { label: "Rall, 'Signed quantum weight enumerators characterize qubit magic state distillation' (2017 preprint)", url: "https://arxiv.org/abs/1702.06990" },
      { label: "Zurel, Jana & de Silva, 'High-threshold magic state distillation with quantum quadratic residue codes', Quantum Sci. Technol. 11, 045052 (2026)",
        url: "https://arxiv.org/abs/2603.18560" },
    ] },

  { id: "A41",
    cat: "complexity",
    horizon: "sharp",
    status: "improved",
    reviewedAt: "2026-12-14",
    title: "Minimal length of permutation-invariant qubit codes",
    statement: r`A permutation-invariant (PI) code encoding one qubit in $n$ qubits is equivalently a code in the fixed-photon-number space $\mathrm{span}\{|k\rangle|n-k\rangle\}_{k=0}^{n}$ of two bosonic modes, where distance $d$ means correcting $d-1$ deletions (photon losses). Let $n_{\min}(d)$ be the least $n$ admitting such a code of distance $d$. Prove or disprove that $n_{\min}(d)=\lceil(3d^2+1)/4\rceil$ for all $d\ge2$; for odd $d=2t+1$ this is $3t^2+3t+1$, equivalently $d\le\sqrt{12n-3}/3$ for every qubit PI code. (Bond–Minář–Ozols–Safavi-Naini–Visnevskyi 2026, Conjecture 3.1; Giannisis Manes–Subramanian–Jiang 2026, Conjecture 4 for existence at this length.)`,
    definition: r`**Permutation-invariant codes** live in the symmetric subspace of $n$ qubits, where errors on any $t$ qubits reduce to deletions. Pollatsek and Ruskai, “Permutationally invariant codes for quantum error correction”, Lin. Alg. Appl. 392, 255 (2004), [arXiv:quant-ph/0304153](https://arxiv.org/abs/quant-ph/0304153); Ouyang, “Permutation-invariant quantum codes”, PRA 90, 062317 (2014), [arXiv:1302.3247](https://arxiv.org/abs/1302.3247). Known analytic families need $n=d^2+O(d)$ qubits, while the quantum Singleton bound only forces $n\ge2d-1$. Quadratic growth was proved in a preprint of December 2026 (Zhang and Chen, $n_{\min}(d)\ge d(d+1)/2+1$, see Progress), with leading constant $1/2$ against the conjectured $3/4$. Bond et al. note that their conjecture would imply there are no good qLDPC qubit PI codes.

Bond et al. state the conjecture from numerical searches, [arXiv:2603.10981](https://arxiv.org/abs/2603.10981). Giannisis Manes, Subramanian and Jiang conjecture codes at length $\lceil(3d^2+1)/4\rceil$ for every $d$ and call stronger bounds “an important open problem” ([arXiv:2610.00561](https://arxiv.org/abs/2610.00561)).`,
    progress: r`- Ouyang (2014) and Aydin, Alekseyev and Barg (Quantum 8, 1321 (2024)) give analytic families of length $4t^2+4t+1$ and $4t^2+2t+1$ correcting $t$ errors, that is $2t$ deletions ([arXiv:1302.3247](https://arxiv.org/abs/1302.3247), [arXiv:2310.05358](https://arxiv.org/abs/2310.05358)). Aydin, Alekseyev and Barg also give a $((19,2,5))$ code, found by solving its polynomial equations with certified interval root isolation, which is the rigorous upper bound $n_{\min}(5)\le19$.
- Hagiwara and Nakayama (January 2020) settled the qubit case $d=2$, $n_{\min}(2)=4$: the permutation-invariant code spanned by $(|0000\rangle+|1111\rangle)/\sqrt2$ and the weight-two Dicke state corrects one deletion, and no code encoding a qubit that corrects one deletion has fewer than four qubits ([arXiv:2001.08405](https://arxiv.org/abs/2001.08405v1)).
- Bond, Minář, Ozols, Safavi-Naini and Visnevskyi (March 2026) minimize the Knill–Laflamme violation numerically and find $n_{\min}=7,19,37$ for $t=1,2,3$, and $61,91$ for $t=4,5$ within a restricted family. They conjecture $n_{\min}(t)=3t^2+3t+1$ (Conjecture 3.1) ([arXiv:2603.10981](https://arxiv.org/abs/2603.10981v1)).
- Kubischta and Teixeira (May 2026; v2 of 24 November 2026, accepted in IEEE Transactions on Information Theory) extend the $d=2$ case to every local dimension $q$: they construct $((4,q,2))_q$ permutation-invariant codes from edge colourings of the complete graph $K_q$, and prove by a decoupling-and-rank argument, and independently by linear programming, that no permutation-invariant code of dimension $q$ and distance two exists on three or fewer qudits ([arXiv:2605.22439](https://arxiv.org/abs/2605.22439v2)). For $q=2$ their code is the Hagiwara–Nakayama code.
- Giannisis Manes, Subramanian and Jiang (30 September 2026) construct codes with binary-polyhedral symmetry at $n=\lceil(3d^2+1)/4\rceil$ for every $d\le10$, including $(n,d)=(28,6),(49,8),(76,10)$. Linear-programming certificates show their codes reach the maximal distance for 21 of the 22 photon numbers $4\le n\le25$; the exception is $n=18$, where the LP allows $d=5$. For $d=6$ and $8$ the LP first allows $n=26$ and $43$, below their codes at $28$ and $49$ ([arXiv:2610.00561](https://arxiv.org/abs/2610.00561v1)).
- Yuxuan Zhang (Zenodo manuscript v1.0, 10 November 2026) excludes distance-five permutation-invariant codes encoding a qubit on $n\le18$ qubits, complex coefficients and degenerate codes included, so that with the nineteen-qubit code of Aydin, Alekseyev and Barg $n_{\min}(5)=19$, the case $t=2$ of the conjecture of Bond et al. Lengths $n\le8$ fall to the quantum Singleton bound; for $9\le n\le18$ ten exact rational dual certificates show that a semidefinite relaxation of the rotation-averaged third moment of the code projector, with positivity of its partial time reversal and shadow inequalities, is infeasible. Linear programming alone allows $n=18$. For this catalogue the ten certificates were replayed in exact arithmetic and the relaxation was checked on actual codes of both parities; the manuscript has not been externally reviewed ([Zenodo record](https://doi.org/10.5281/zenodo.24191305)).
- Zhang and Chen (1 December 2026) prove that every permutation-invariant code of dimension $K$ and distance $d$ on $n$ particles of local dimension $q$, degenerate codes included, satisfies $n(q-1)>\frac{K-1}{K}\,d(d+q-1)$. The coherent-state overlaps of the code have no spherical-harmonic components below degree $d$, and comparing two expressions for their mean squared gradient bounds $n$. For one qubit encoded in qubits this gives $n_{\min}(d)\ge d(d+1)/2+1$, that is $2t^2+3t+2$ qubits to correct $t$ errors, with leading constant $1/2$; the bound is tight for $d=2,3$. They also show $n_{\min}=\Theta_K(d+d^2/(q-1))$ for every local dimension ([arXiv:2612.00683](https://arxiv.org/abs/2612.00683v1)).
- Van Meer, Visnevskyi, Bond, Minář, Ozols and Safavi-Naini (11 December 2026) prove the same bound independently, as the case of an exact identity $n=\frac{(K-1)\,d\,(d+q-1)}{K(q-1)}+H_\Pi+\mathcal E_\Pi$ whose two residuals are nonnegative and computable for a given code. They also determine the minimal length up to universal constants in all three parameters: $n_{\min}(K,q,d)=\Theta\big((1+\tfrac{d}{q-1})\,S_q(K,d-1)\big)$, where $S_q$ is the length allowed by a Singleton bound for the symmetric subspace; for qubits $n_{\min}=\Theta(Kd^2)$. The constants ($1/(2+256e)$ below, $16$ above) are far from the conjectured $3/4$ for $K=q=2$, and the authors, who stated the conjecture, list the optimal constant as open ([arXiv:2612.19024](https://arxiv.org/abs/2612.19024v1)). For this catalogue the identity was checked on the four-qubit Hagiwara–Nakayama code, where the two residuals sum to one.
- Ximing Wang (GitHub manuscript v1.1, 3 December 2026; submitted in [issue #84](https://github.com/jpbruneton/open_quantum_problems/issues/84)) proves $n_{\min}(d)\ge3d^2/8$ for every $d\ge2$, and asymptotically $n_{\min}(d)\ge(0.395-o(1))\,d^2$, with an explicit dual certificate for the $\mathrm{SU}(2)$ linear program of these codes, built from the square of a weighted character sum. For this catalogue the linear program was solved independently: it first becomes feasible at $n=4,7,13,18,26,32,43,51$ for $d=2,\dots,9$, matching the values of Giannisis Manes, Subramanian and Jiang, and the claimed bounds lie below these values and below every known construction. The certificate was checked in exact arithmetic up to $n=400$ and numerically up to $n=6500$; the error bounds of the large-$n$ step are only listed in the manuscript and rest on the author's Lean proof, which was not rebuilt and assumes the linear-programming constraints, the quantum Singleton bound and the positivity of the twirled kernel. The constant is about half the conjectured $3/4$, and this certificate cannot exceed about $0.4$ ([release](https://github.com/vexpaer/justsomepaper/tree/a41-pi-quadratic-lower-bound-v1.1.0/papers/a41-pi-quadratic-lower-bound)). The bound of Zhang and Chen, posted two days earlier, is stronger at every $d$.
- Chucheng Xiang (December 2026; submitted in [issue #108](https://github.com/jpbruneton/open_quantum_problems/issues/108)) proves $20\,n_{\min}(d)>11\,d(d+1)$ for every $d\ge2$, raising the constant $1/2$ of Zhang and Chen to $0.55$, with sum-of-squares certificates for a dual of the $\mathrm{SU}(2)$ linear program with shadow constraints; this bound is formalized in Lean 4 ([repository](https://github.com/xccElephant/pi-qec-general-t-lean/tree/ba0a479c59569690ff957dd04509d976ca82c02d)). For $d=7$ the author claims $n_{\min}(7)=37$: the existence of a code at $n=37$ and the exclusion of $n\le34$ are formalized in Lean, so that $35\le n_{\min}(7)\le37$ is formally proved, while the exclusion of $n=35,36$ rests on a new four-copy semidefinite relaxation checked by exact certificates in Python only ([repository](https://github.com/xccElephant/pi-qec-t3-exact/tree/a749faf1a911ca17505086b22d49a340f5b09651)). Exact existence certificates in Python at $n=61,91,127,169$ for $d=9,11,13,15$ make rigorous the numerical codes of Bond et al. and of Giannisis Manes, Subramanian and Jiang at $61$, and extend them beyond $d=10$ ([unified preprint](https://doi.org/10.5281/zenodo.25005424)). Neither Lean development was rebuilt here; the author's continuous-integration builds of the pinned commits report success with standard axioms only.`,
    residual: r`Quadratic growth is established: $n_{\min}(d)\ge d(d+1)/2+1$ (Zhang and Chen), with $0.55$ claimed in issue #108, against the conjectured $3/4$. The case $d=5$, $n_{\min}=19$, is claimed by an exact computer-assisted exclusion of $n=18$, and $d=7$, $n_{\min}=37$, by issue #108; both await independent review. The LP bound is not tight at the gaps above, and the minimality conjecture would imply that it is systematically non-tight. Sub-targets: close the gap between the proved constant and $3/4$; determine $n_{\min}(d)$ exactly for $d=6$ and $d\ge8$; construct the conjectured binary-polyhedral family for all $d$.`,
    evidence: [
      { kind: "published", role: "progress", summary: "Analytic permutation-invariant codes correcting t deletions with 4t² + 2t + 1 qubits (Quantum 8, 1321).", url: "https://arxiv.org/abs/2310.05358v3", date: "2024-04-15", version: "v3" },
      { kind: "numerical",
        role: "progress",
        summary: "Numerical minimal lengths 7, 19, 37 for t = 1, 2, 3 (and 61, 91 in a restricted family); conjecture n_min(t) = 3t² + 3t + 1.",
        url: "https://arxiv.org/abs/2603.10981v1",
        date: "2026-03-11",
        version: "v1" },
      { kind: "preprint",
        role: "progress",
        summary: "Qubit case d = 2: a four-qubit permutation-invariant single-deletion code, and no single-deletion-correcting code encoding a qubit on fewer than four qubits.",
        url: "https://arxiv.org/abs/2001.08405v1",
        date: "2020-01-23",
        version: "v1" },
      { kind: "preprint",
        role: "progress",
        summary: "Distance-two permutation-invariant codes need exactly four qudits for every local dimension q (edge-colouring construction; decoupling-and-rank and linear-programming lower bounds). Extends the qubit case of Hagiwara and Nakayama. Accepted in IEEE Transactions on Information Theory.",
        url: "https://arxiv.org/abs/2605.22439v2",
        date: "2026-11-24",
        version: "v2" },
      { kind: "preprint",
        role: "progress",
        summary: "Codes at n = ⌈(3d²+1)/4⌉ for all d ≤ 10; LP certificates of maximal distance for 21 of 22 photon numbers 4 ≤ n ≤ 25, the exception being n = 18.",
        url: "https://arxiv.org/abs/2610.00561v1",
        date: "2026-09-30",
        version: "v1" },
      { kind: "preprint",
        role: "progress",
        summary: "Quadratic lower bound n_min(d) ≥ 3d²/8 from an explicit dual certificate of the SU(2) linear program; asymptotic constant about 0.395. GitHub release, not peer reviewed; LP and certificate checked here, Lean conditional and not rebuilt.",
        url: "https://github.com/vexpaer/justsomepaper/tree/a41-pi-quadratic-lower-bound-v1.1.0/papers/a41-pi-quadratic-lower-bound",
        date: "2026-12-03" },
      { kind: "preprint",
        role: "progress",
        summary: "Every permutation-invariant code of dimension K and distance d on n qudits satisfies n(q−1) > ((K−1)/K) d(d+q−1); for one qubit in qubits n_min(d) ≥ d(d+1)/2 + 1 (constant 1/2), tight for d = 2, 3. Proof read and checked here.",
        url: "https://arxiv.org/abs/2612.00683v1",
        date: "2026-12-01",
        version: "v1" },
      { kind: "preprint", role: "progress", summary: "Independent proof of the Zhang–Chen bound from an exact Casimir identity for the blocklength, and the scaling law n_min(K,q,t) = Θ((1 + t/(q−1)) S_q(K,t)) with explicit universal constants, where S_q is the symmetric Singleton length; qubits: Θ(K t²). Optimal constant stated open. Read in full; identity checked on the four-qubit code.", url: "https://arxiv.org/abs/2612.19024v1", date: "2026-12-11", version: "v1" },
      { kind: "preprint",
        role: "progress",
        summary: "No distance-5 permutation-invariant qubit code on n ≤ 18 qubits, by ten exact dual certificates of a third-moment semidefinite relaxation; with the code of Aydin, Alekseyev and Barg, n_min(5) = 19. Zenodo manuscript, not externally reviewed; certificates replayed here.",
        url: "https://doi.org/10.5281/zenodo.24191305",
        date: "2026-11-10",
        version: "v1" },
      { kind: "preprint",
        role: "progress",
        summary: "Lower bound 20 n_min(d) > 11 d(d+1) (constant 0.55), formalized in Lean; 35 ≤ n_min(7) ≤ 37 in Lean, n_min(7) = 37 claimed with Python certificates for n = 35, 36; exact codes at n = 61, 91, 127, 169. Zenodo records, not peer reviewed; Lean not rebuilt here.",
        url: "https://doi.org/10.5281/zenodo.25005424",
        date: "2026-12-09" },
    ],
    provenance: [
      { summary: "Van Meer, Visnevskyi, Bond, Minář, Ozols and Safavi-Naini state that the work was developed through extensive interactions with OpenAI and Anthropic language models, used for proof strategies, numerical tests, literature search and manuscript feedback, and that the authors independently verified and rewrote all LLM-generated proofs.", url: "https://arxiv.org/abs/2612.19024v1", version: "v1" },
      { summary: "Chucheng Xiang states that AI-assisted mathematical reasoning, SDP and certificate engineering, Lean 4 formalization and manuscript-preparation tools were used under the author's direction and review, and that no mathematical claim depends on any AI system; no system is named.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/108" },
      { summary: "Yuxuan Zhang's manuscript states that the author directed the research and designed the workflow, and that AI systems developed the candidate argument, searched the literature, generated and checked the computational certificates and drafted the manuscript; review by a fresh model context is distinct from external expert review. No system is named.", url: "https://doi.org/10.5281/zenodo.24191305", version: "v1" },
      { summary: "Ximing Wang states that the manuscript, proof development and Lean draft were produced with substantial Gemini assistance under the author's direction, and that ChatGPT assisted with scoped review, repository preparation and the submission.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/84" },
      { summary: "Giannisis Manes, Subramanian and Jiang state that OpenAI's Codex and ChatGPT models helped build an intertwiner, analyse numerical results, generate figures and code, workshop proofs and edit the manuscript; the authors state that they verified all outputs independently.",
        url: "https://arxiv.org/abs/2610.00561v1",
        version: "v1" },
    ],
    relations: [
      { id: "A32", type: "related" },
    ],
    refs: [
      { label: "Bond, Minář, Ozols, Safavi-Naini & Visnevskyi, 'Permutation-invariant codes: a numerical study and qudit constructions' (2026 preprint), Conjecture 3.1",
        url: "https://arxiv.org/abs/2603.10981" },
      { label: "Giannisis Manes, Subramanian & Jiang, 'Optimal two-mode bosonic loss codes from finite group symmetry' (2026 preprint), Conjecture 4",
        url: "https://arxiv.org/abs/2610.00561" },
      { label: "Pollatsek & Ruskai, 'Permutationally Invariant Codes for Quantum Error Correction', Lin. Alg. Appl. 392, 255 (2004)", url: "https://arxiv.org/abs/quant-ph/0304153" },
      { label: "Ouyang, 'Permutation-invariant quantum codes', PRA 90, 062317 (2014)", url: "https://arxiv.org/abs/1302.3247" },
      { label: "Aydin, Alekseyev & Barg, 'A family of permutationally invariant quantum codes', Quantum 8, 1321 (2024)", url: "https://arxiv.org/abs/2310.05358" },
      { label: "Hagiwara & Nakayama, 'A Four-Qubits Code that is a Quantum Deletion Error-Correcting Code with the Optimal Length' (2020 preprint)",
        url: "https://arxiv.org/abs/2001.08405v1" },
      { label: "Kubischta & Teixeira, 'Minimum-Length Permutation-Invariant Qudit Codes from Edge-Colorings of Complete Graphs' (2026 preprint, v2; accepted in IEEE Trans. Inf. Theory)",
        url: "https://arxiv.org/abs/2605.22439v2" },
      { label: "Wang, 'An Unconditional Quadratic Lower Bound on the Minimal Length of Permutation-Invariant Qubit Codes' (GitHub manuscript, release v1.1.0, 3 December 2026; not peer reviewed)", url: "https://github.com/vexpaer/justsomepaper/tree/a41-pi-quadratic-lower-bound-v1.1.0/papers/a41-pi-quadratic-lower-bound" },
      { label: "Zhang & Chen, 'Optimal lengths of permutation-invariant quantum codes' (2026 preprint)", url: "https://arxiv.org/abs/2612.00683v1" },
      { label: "van Meer, Visnevskyi, Bond, Minář, Ozols & Safavi-Naini, 'Optimal bounds on permutation-invariant quantum error-correcting codes' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.19024v1" },
      { label: "Yuxuan Zhang, 'Nineteen qubits are necessary and sufficient for symmetric quantum codes correcting two errors' (Zenodo manuscript v1.0, 10 November 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.24191305" },
      { label: "Xiang, 'Discrete Harmonic Oscillator Duality, Exact Minimum Lengths, and Linear Logical-Dimension Scaling for Permutation-Invariant Quantum Codes' (Zenodo v1.0.0, 9 December 2026; issue #108; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.25005424" },
      { label: "Xiang, Lean formalization of the general lower bounds (GitHub, commit ba0a479)", url: "https://github.com/xccElephant/pi-qec-general-t-lean/tree/ba0a479c59569690ff957dd04509d976ca82c02d" },
      { label: "Xiang, exact bounds 35 ≤ n_min(7) ≤ 37 in Lean and certificates for n = 35, 36 (GitHub, commit a749faf)", url: "https://github.com/xccElephant/pi-qec-t3-exact/tree/a749faf1a911ca17505086b22d49a340f5b09651" },
    ] },

  { id: "A42",
    cat: "complexity",
    horizon: "sharp",
    status: "claimed-solved",
    reviewedAt: "2026-11-30",
    claimStanding: [
      ["Claim", "Full positive answer for every fixed $k$, conditional on the Baer–Haah spectral gap (Daegeon Kang, with ChatGPT and Codex, manuscript v1.0, 29 November 2026, Theorem 1.1)."],
      ["Publication", "GitHub manuscript v1.0, not on arXiv or peer reviewed; the Baer–Haah input (arXiv:2607.20919v3) is itself an unrefereed preprint."],
      ["Our reading", "Manuscript read in full on 30 November 2026. Kang's key lemmas and the conversion to completely positive order were rederived, and Theorem 4.18 of Baer–Haah was checked in its source, with no gap found; the Baer–Haah gap proof itself was not checked here."],
      ["Lean", "Partial: Kang's development proves the implication from the assumed spectral gap. It does not cover the full general-order statement."],
      ["Independent assessment", "None found for Kang's general-order claim."],
    ],
    title: "Shallow relative-error designs from i.i.d. brickwork circuits",
    statement: r`(Schuster, Haferkamp and Huang 2024, Discussion.) Let $\nu_d$ be the depth-$d$ one-dimensional brickwork circuit on $n$ qubits with open boundaries, every two-qubit gate drawn independently from the Haar measure on $U(4)$. Write $\Phi^{(k)}_\nu(X)=\mathbb E_{U\sim\nu}U^{\otimes k}XU^{\dagger\otimes k}$. Is there, for each fixed $k$, a constant $C_k$ such that $\nu_d$ is an $\varepsilon$-relative-error $k$-design, $(1-\varepsilon)\Phi^{(k)}_{\rm Haar}\preceq\Phi^{(k)}_{\nu_d}\preceq(1+\varepsilon)\Phi^{(k)}_{\rm Haar}$ in the completely positive order, as soon as $d\ge C_k\log(n/\varepsilon)$? Or does i.i.d. brickwork need depth $\omega(\log n)$, although specially assembled circuits reach depth $O(\log(n/\varepsilon)\,k\,\mathrm{polylog}\,k)$?`,
    definition: r`**Approximate unitary designs.** An ensemble is an $\varepsilon$-approximate $k$-design if its $k$-th moment channel is close to that of the Haar measure. Relative (multiplicative) error, as above, is the strongest common notion; additive error in diamond norm is weaker. Brandão, Harrow and Horodecki proved that local random circuits form approximate $k$-designs in depth polynomial in $k$ and linear in $n$, Commun. Math. Phys. 346, 397 (2016), [arXiv:1208.0692](https://arxiv.org/abs/1208.0692).

Schuster, Haferkamp and Huang reached logarithmic depth by gluing small random unitaries on overlapping patches in two layers ([arXiv:2407.07754](https://arxiv.org/abs/2407.07754)). In their Discussion they write: “it would be interesting to determine whether the same design depth applies to brickwork local random circuits with independent and identically-distributed gates.” Their construction is a brickwork circuit “with a small subset of the gates set to the identity”, and drawing those gates from the Haar measure seems unlikely to slow convergence, “but we cannot rule this out.” Laracuente calls “whether unstructured random circuits yield shallow multiplicative-error designs” a lingering open question ([arXiv:2510.08537](https://arxiv.org/abs/2510.08537v3), Sec. 6). Hunter-Jones and Haferkamp note in February 2026 that “it is currently unknown if the standard brickwork random quantum circuits we consider here are relative-error t-designs at log depths” ([arXiv:2602.22692](https://arxiv.org/abs/2602.22692v1)).`,
    progress: r`- Dalzell, Hunter-Jones and Brandão (PRX Quantum 3, 010333 (2022)) prove that 1D random circuits anticoncentrate in depth $O(\log n)$ ([arXiv:2011.12277](https://arxiv.org/abs/2011.12277)).
- Schuster, Haferkamp and Huang (2024) obtain relative-error $k$-designs in 1D in depth $O(\log(n/\varepsilon)\,k\,\mathrm{polylog}\,k)$ for the glued two-layer construction (Corollary 1). They also prove that relative-error 2-designs need depth at least of order $\log n$ in 1D ([arXiv:2407.07754](https://arxiv.org/abs/2407.07754v2)).
- Heinrich, Haferkamp, Roth and Helsen (PRL 137, 050601 (2026)) show that anticoncentration of any local random circuit invariant under single-qubit unitaries implies a relative-error *state* 2-design, hence logarithmic depth for i.i.d. brickwork. They write that “a straightforward extension … to the unitary 2-design case is not possible” and that they “found no easy way to do so even for 1D brickwork circuits” ([arXiv:2510.23719](https://arxiv.org/abs/2510.23719v4)).
- Belkin, Allen and Clark compute the multiplicative 2-design error of brickwork circuits exactly up to about 50 qubits; the depth fits $\log((3/\pi^2)(n/\varepsilon))/\log(5/4)$, and they say one would like to prove this formula ([arXiv:2510.23726](https://arxiv.org/abs/2510.23726v2), numerical).
- Laracuente (v3, 18 August 2026) proves that i.i.d. 1D brickwork gives *additive*-error $k$-designs in $O(5^{\log^\ast n}\log(nk/\varepsilon)\,k\log k)$ layers, by relative-entropy decay (Corollary 3.1) ([arXiv:2510.08537](https://arxiv.org/abs/2510.08537v3)).
- Baer and Haah (v3, 1 November 2026) prove a spectral gap of the brickwork walk independent of $n$ and $t$, so i.i.d. brickwork reaches approximate $t$-designs in $O(nt)$ steps; relative error then follows in depth linear in $n$ ([arXiv:2607.20919](https://arxiv.org/abs/2607.20919v3)).
- Liu and Helsen (August 2026) give structured 1D relative-error designs in depth $O(\log(n/\varepsilon)+k\log k)$, a $\log k$ factor from the lower bound ([arXiv:2608.18650](https://arxiv.org/abs/2608.18650v1)).`,
    claim: r`**Daegeon Kang (coordinator), with ChatGPT and Codex, [“Relative-error unitary designs in logarithmic depth from independent Haar brickwork circuits”](https://github.com/d3741141-arch/a42-haar-brickwork-designs/blob/b461848c1be3c5a23b15c995673361112eb4d5e7/A42-manuscript.pdf)** (manuscript v1.0, 29 November 2026, commit b461848; submitted on 29 November 2026 in [issue #36](https://github.com/jpbruneton/open_quantum_problems/issues/36)), Theorem 1.1.

What it claims:
- For every fixed $k$ there is a finite $C_k$ such that, for every $N\ge2$, either first matching and every finite ancilla, the alternating open-chain brickwork circuit with independent Haar $U(4)$ gates is an $\varepsilon$-relative-error $k$-design in completely positive order at every depth $d\ge C_k\log(N/\varepsilon)$. This answers the question of the statement affirmatively.
- The mixing input is the two-layer spectral gap of Baer and Haah ([arXiv:2607.20919](https://arxiv.org/abs/2607.20919v3), Theorem 4.18): the gap of the brickwork walk exceeds $2^{-53}$ in every representation, hence uniformly in $k$. From it, the manuscript bounds the physical partial trace of the squared moment defect after $O_k(\log N)$ sweeps by a constant times $2^{-Nk}I$. A binary tree of interval Haar projections separates the sectors by the intervals on which they are orthogonal to the local invariants, and packing disjoint intervals at successive times supplies the contraction. A Hermitian Parseval frame then converts this estimate into both completely positive order inequalities.
- A Lean 4 development (Lean 4.19.0) checks the implication from the spectral-gap hypothesis to the theorem, including arbitrary finite ancillas.

Caveats:
- The manuscript is published on GitHub only; it is not on arXiv and not peer reviewed. The result is conditional on Theorem 4.18 of Baer and Haah, itself an unrefereed preprint. Hence “Claimed solved” rather than “Solved”.
- The manuscript was read in full for this catalogue. Theorem 4.18 was checked in the Baer–Haah v3 source, and the constraint propagation, the simultaneous contraction on disjoint intervals, the packing count, the pruning recursion and the conversion to completely positive order were rederived; no gap was found. The Lean development assumes the spectral gap, so the entry carries no Lean verified badge.`,
    residual: r`If the claim holds, logarithmic depth suffices for i.i.d. brickwork at every fixed $k$, as for the glued construction of Schuster, Haferkamp and Huang. What remains is an independent assessment of the proof and of the Baer–Haah gap on which it rests, and the dependence of $C_k$ on $k$: the structured constructions reach $O(\log(n/\varepsilon)+k\log k)$, whereas the claimed constant comes from a $k$-dependent tree and packing argument and is far from explicit. A proof that does not route through the uniform gap in all representations, for instance $k=2$ directly from the Markov chain on $\{I,S\}^n$ with $S$ the swap, would also be of interest.`,
    evidence: [
      { kind: "preprint",
        role: "claimed-solution",
        summary: "Claimed proof that i.i.d. Haar brickwork on an open chain is an ε-relative-error k-design in completely positive order at depth C_k log(N/ε) for every fixed k, conditional on the Baer–Haah two-layer spectral gap (Theorem 4.18 of arXiv:2607.20919v3). Lean 4 development of the implication from the gap; no badge. GitHub manuscript v1.0; not peer reviewed.",
        url: "https://github.com/d3741141-arch/a42-haar-brickwork-designs/blob/b461848c1be3c5a23b15c995673361112eb4d5e7/A42-manuscript.pdf",
        date: "2026-11-29" },
      { kind: "preprint",
        role: "progress",
        summary: "Glued two-layer random circuits form relative-error k-designs in 1D in depth O(log(n/ε)·k·polylog k); log n depth is necessary. The authors ask whether i.i.d. brickwork achieves the same depth.",
        url: "https://arxiv.org/abs/2407.07754v2",
        date: "2025-01-04",
        version: "v2" },
      { kind: "published",
        role: "progress",
        summary: "Anticoncentration of local random circuits implies relative-error state 2-designs, hence log depth for i.i.d. brickwork; the unitary 2-design case is left open (PRL 137, 050601).",
        url: "https://arxiv.org/abs/2510.23719v4",
        date: "2026-09-28",
        version: "v4" },
      { kind: "preprint",
        role: "progress",
        summary: "i.i.d. 1D brickwork forms additive-error k-designs in O(5^{log* n} log(nk/ε) k log k) layers via relative-entropy decay; multiplicative error left open.",
        url: "https://arxiv.org/abs/2510.08537v3",
        date: "2026-08-18",
        version: "v3" },
      { kind: "preprint",
        role: "claim-input",
        summary: "Constant spectral gap for brickwork random circuits in all representations; approximate t-designs in O(nt) steps, linear in n. Its Theorem 4.18 is the mixing input of the claimed solution above.",
        url: "https://arxiv.org/abs/2607.20919v3",
        date: "2026-11-01",
        version: "v3" },
      { kind: "numerical",
        role: "progress",
        summary: "Exact multiplicative 2-design error of brickwork circuits up to about 50 qubits; depth fits a logarithmic formula in n/ε.",
        url: "https://arxiv.org/abs/2510.23726v2",
        date: "2026-07-24",
        version: "v2" },
    ],
    provenance: [
      { summary: "Laracuente states that ChatGPT Pro versions were used to inspire some supplementary lemmas and to suggest corrections in editing, and that nothing was copied from AI tools without independent verification.",
        url: "https://arxiv.org/abs/2510.08537v3",
        version: "v3" },
      { summary: "Liu and Helsen state that GPT5.5 Pro derived an initial version of the estimates in Lemmas 6 and 19, later refined by the authors, and that GPT5.5 Pro and Claude Opus 4.8 helped them understand Nikolov's proof and translate it into quantum circuits; some edited output of these tools appears in the manuscript.",
        url: "https://arxiv.org/abs/2608.18650v1",
        version: "v1" },
      { summary: "Baer and Haah state that they used Claude for the implementation of a computer verification (Remark 2.35), with the authors revising the code, and Claude Chat to transcribe the hand-drawn Figure 1 into TikZ.",
        url: "https://arxiv.org/abs/2607.20919v3",
        version: "v3" },
      { summary: "Kang's contribution statement attributes the mathematics and the Lean development to ChatGPT (web) and Codex: ChatGPT explored reductions, ran finite checks and proposed the final identifications of Lemmas 3.1 and 3.2; Codex developed the partial-trace proof, implemented the Lean chain and drafted the manuscript. Kang, who reports a master's-level background in the humanities and social sciences, chose the problem by random draw from this catalogue and coordinated the work.",
        url: "https://github.com/d3741141-arch/a42-haar-brickwork-designs/blob/b461848c1be3c5a23b15c995673361112eb4d5e7/CONTRIBUTIONS.md" },
    ],
    relations: [
      { id: "A27", type: "related" },
      { id: "A13", type: "related" },
    ],
    refs: [
      { label: "Schuster, Haferkamp & Huang, 'Random unitaries in extremely low depth', Science 389 (2025)", url: "https://arxiv.org/abs/2407.07754" },
      { label: "Brandão, Harrow & Horodecki, 'Local random quantum circuits are approximate polynomial-designs', Comm. Math. Phys. 346 (2016)",
        url: "https://arxiv.org/abs/1208.0692" },
      { label: "Laracuente, 'Shallow Approximate Unitary Designs from Relative Entropy Decay of Unstructured Random Circuits' (2026 preprint, v3)",
        url: "https://arxiv.org/abs/2510.08537" },
      { label: "Heinrich, Haferkamp, Roth & Helsen, 'Anticoncentration is (almost) all you need', PRL 137, 050601 (2026)", url: "https://arxiv.org/abs/2510.23719" },
      { label: "Baer & Haah, 'Random unitary circuits with constant spectral gap' (2026 preprint, v3)", url: "https://arxiv.org/abs/2607.20919" },
      { label: "Liu & Helsen, '(Almost) quadruply optimal unitary designs in 1D' (2026 preprint, v1)", url: "https://arxiv.org/abs/2608.18650" },
      { label: "Hunter-Jones & Haferkamp, 'Ideal random quantum circuits pass the LXEB test' (2026 preprint, v1)", url: "https://arxiv.org/abs/2602.22692" },
    ] },

  { id: "A43",
    cat: "complexity",
    horizon: "sharp",
    reviewedAt: "2026-12-08",
    title: "Scrooge hypothesis for shallow 2D random circuits",
    statement: r`(Liu, McGinley, Schuster and Gosset 2026.) Let $U$ be a depth-$d$ brickwork circuit of independent Haar-random two-qubit gates on a $\sqrt n\times\sqrt n$ grid, applied to $|0^n\rangle$. Partition the qubits as $ABC$, with $C$ containing an $l_C\times l_C$ square. Measure $B$ in the computational basis with outcome $x_B$; the projected ensemble on $A$ is the Born-weighted ensemble of pure states obtained by also measuring $C$, with average state $\rho_A$. Conjecture: there is $d^\ast=O(1)$ such that for every $d>d^\ast$, every fixed $k$ and every $k$-copy observable $O_A\ge0$, with probability at least $1-\epsilon$ over $(U,x_B)$, where $\epsilon=\mathrm{poly}(n)\,e^{-\Omega(\min(l_C,\mathrm{dist}(A,C)))}$, (i) the $k$-th moment of the projected ensemble on $O_A$ is $\epsilon$-close in relative error to that of the Scrooge ensemble $\mathcal S_{\rho_A}$, and (ii) $S_\infty(\rho_A)=\Omega(|\partial A|)$. Prove or refute it. The same conjecture is stated for random Clifford gates, with the stabilizer Scrooge ensemble.`,
    definition: r`**Scrooge ensemble and deep thermalization.** The Scrooge ensemble $\mathcal S_\rho$ is the ensemble of pure states with average $\rho$ that minimizes accessible information: draw a Haar-random $|\phi\rangle$ with density proportional to $\langle\phi|\rho|\phi\rangle$ and output $\rho^{1/2}|\phi\rangle$, normalized. It was introduced and named by Jozsa, Robb and Wootters in 1994 (see Box 2 of the review by Mark, Endres, Ippoliti, Ho and Choi, [arXiv:2609.30248](https://arxiv.org/abs/2609.30248v1)). Measuring part of a many-body state leaves a projected ensemble of pure states on the rest (Cotler et al., PRX Quantum 4, 010311 (2023), [arXiv:2103.03536](https://arxiv.org/abs/2103.03536)); when this ensemble approaches a maximum-entropy ensemble such as Haar or Scrooge, one speaks of deep thermalization (same review).

In constant-depth 2D circuits the global state is far from a design, yet measurements induce long-range entanglement. Liu, McGinley, Schuster and Gosset state the “Scrooge hypothesis” for this regime and write: “We conjecture that the projected ensembles of SRQCs are described by the Scrooge ensemble” ([arXiv:2608.12255](https://arxiv.org/abs/2608.12255v1)). The review of Mark, Endres, Ippoliti, Ho and Choi cites shallow two-dimensional circuits among the settings where Scrooge ensembles have been found ([arXiv:2609.30248](https://arxiv.org/abs/2609.30248v1)).`,
    progress: r`- Napp, La Placa, Dalzell, Brandão and Harrow prove efficient approximate classical simulation for a specific non-uniform constant-depth 2D architecture and conjecture, with numerical and statistical-mechanics evidence, that shallow 2D random circuits are efficiently simulable below a critical depth, with a computational transition above it (PRX 12, 021021 (2022), [arXiv:2001.00021](https://arxiv.org/abs/2001.00021)); the hypothesis concerns the regime above it.
- McGinley, Ho and Malz prove a lower bound on long-range measurement-induced entanglement in random holographic tensor networks and in constant-depth 2D circuits with large local dimension, for instance depth-4 brickwork circuits with local dimension $q\ge134$; they expect, but do not prove, the same at larger depth and for qubits (PRX 15, 021059 (2025), [arXiv:2410.23248](https://arxiv.org/abs/2410.23248)).
- Deep thermalization is proved in other regimes: to Scrooge ensembles from global Scrooge $2k$-designs and from measurements in a Haar-scrambled basis (Mok, Haug, Ho and Preskill, PRX 16, 041003 (2026), [arXiv:2601.00266](https://arxiv.org/abs/2601.00266v3)), exactly to the Haar ensemble in the dual-unitary kicked Ising model (Ho and Choi, PRL 128, 060601 (2022), [arXiv:2109.07491](https://arxiv.org/abs/2109.07491)), and, for matchgate circuits, to the uniform ensemble over Gaussian states (Bejan, Béri and McGinley, PRL 135, 020401 (2025), [arXiv:2412.01884](https://arxiv.org/abs/2412.01884)). None covers constant-depth 2D circuits.
- The late-time-dynamics statement of Mok et al. (Proposition 1, stated formally as the theorem of Appendix D.2 in v3) bounds the distance to the generalized Scrooge ensemble without a variance term, and fails as printed. An AI-generated Lean 4 formalization of v3 in Google DeepMind's formal-papers collection (December 2026, not rebuilt here) gives a counterexample: an initial state supported on $D_A$ energy eigenstates of product form, for which the first-moment error is $2(1-1/D_A)$ while the printed bound tends to $0$; the repaired bound keeps the variance term. We checked the statement and proof in the v3 source and reproduced the failure numerically on a related example. Their theorem that late-time states form a global Scrooge design is unaffected.
- Liu, McGinley, Schuster and Gosset (12 August 2026) state the hypothesis. Their support is Clifford numerics (depth 5–7 on grids up to $100\times100$, conditional mutual information and $k$-th diagonal frame potentials against the stabilizer Scrooge ensemble), a replica analysis that they call non-rigorous, and a rigorous bound (Proposition 1) for a coarse-grained architecture limited to $k=2$ moments of diagonal observables. Assuming the hypothesis, they prove (Theorem 1) that noisy 2D circuits of depth $d>d^\ast$ with depolarizing rate $\gamma=\Omega(\log(n/\epsilon)/n)$ can be sampled classically in polynomial time ([arXiv:2608.12255](https://arxiv.org/abs/2608.12255v1)).`,
    residual: r`Open in full. Sub-targets: point (i) for random Clifford circuits and $k=2$, a combinatorial statement about stabilizer groups; point (ii), the min-entropy bound $S_\infty(\rho_A)=\Omega(|\partial A|)$, alone; or the authors' Proposition 1 extended from the coarse-grained model to brickwork circuits, or to higher $k$. A refutation would identify structure in shallow projected ensembles beyond Scrooge and would leave open the classical simulability of weakly noisy shallow 2D circuits.`,
    evidence: [
      { kind: "conjecture",
        role: "progress",
        summary: "States the Scrooge hypothesis for projected ensembles of shallow 2D Haar and Clifford random circuits above a constant critical depth; Clifford numerics up to 100×100 grids, rigorous k = 2 bound for a coarse-grained model; under the hypothesis, weakly noisy shallow 2D circuits are classically simulable.",
        url: "https://arxiv.org/abs/2608.12255v1",
        date: "2026-08-12",
        version: "v1" },
      { kind: "published",
        role: "progress",
        summary: "Rigorous lower bound on long-range measurement-induced von Neumann entanglement in random holographic tensor networks and constant-depth 2D circuits with large local dimension (depth-4 brickwork, q ≥ 134); larger depths and qubits not proved (PRX 15, 021059).",
        url: "https://arxiv.org/abs/2410.23248v2",
        date: "2025-05-19",
        version: "v2" },
      { kind: "published",
        role: "progress",
        summary: "Scrooge k-designs: global Scrooge 2k-designs induce local Scrooge k-designs on measuring the complement; does not reach constant-depth circuits (PRX 16, 041003).",
        url: "https://arxiv.org/abs/2601.00266v3",
        date: "2026-07-22",
        version: "v3" },
    ],
    provenance: [
      { summary: "Liu, McGinley, Schuster and Gosset acknowledge the use of generative AI to suggest proof strategies and as an aid in proofreading.",
        url: "https://arxiv.org/abs/2608.12255v1",
        version: "v1" },
    ],
    relations: [
      { id: "A13", type: "related" },
      { id: "B20", type: "related" },
      { id: "B5", type: "related" },
    ],
    refs: [
      { label: "Liu, McGinley, Schuster & Gosset, 'Conditional dependence and Scrooge ensembles in shallow random quantum circuits' (2026 preprint, v1)",
        url: "https://arxiv.org/abs/2608.12255" },
      { label: "Cotler et al., 'Emergent quantum state designs from individual many-body wavefunctions', PRX Quantum 4, 010311 (2023)", url: "https://arxiv.org/abs/2103.03536" },
      { label: "McGinley, Ho & Malz, 'Measurement-induced entanglement and complexity in random constant-depth 2D quantum circuits', PRX 15, 021059 (2025)",
        url: "https://arxiv.org/abs/2410.23248" },
      { label: "Napp, La Placa, Dalzell, Brandão & Harrow, 'Efficient classical simulation of random shallow 2D quantum circuits', PRX 12, 021021 (2022)",
        url: "https://arxiv.org/abs/2001.00021" },
      { label: "Mok, Haug, Ho & Preskill, 'Nature is stingy: Universality of Scrooge ensembles in quantum many-body systems', PRX 16, 041003 (2026)",
        url: "https://arxiv.org/abs/2601.00266" },
      { label: "Google DeepMind, formal-papers: Lean 4 formalization of arXiv:2601.00266v3 (AI-generated, December 2026), Formalization Notes §2", url: "https://github.com/google-deepmind/formal-papers-2026/tree/74af66e0efa81b88015ad1a417c9749fe05e2636/arxiv/2601.00266" },
      { label: "Mark, Endres, Ippoliti, Ho & Choi, 'Deep thermalization and Hilbert space ergodicity' (2026 review preprint, v1)", url: "https://arxiv.org/abs/2609.30248" },
    ] },

  { id: "A44",
    cat: "complexity",
    horizon: "sharp",
    reviewedAt: "2026-11-30",
    title: "Classical algorithms versus decoded quantum interferometry on Optimal Polynomial Intersection",
    statement: r`(Jordan et al. 2024, §5 and Remark 5.2.) *Optimal Polynomial Intersection* (OPI): for a prime $p$, $m=p-1$ and sets $F_y\subseteq\mathbb F_p$ with $|F_y|=\lfloor p/2\rfloor$ for each $y\in\mathbb F_p^{*}$, find a polynomial $Q\in\mathbb F_p[x]$ with $\deg Q<n$ that maximizes $s(Q)=\frac1m\,\#\{y\in\mathbb F_p^{*}:Q(y)\in F_y\}$. Decoded quantum interferometry (DQI) with Berlekamp–Massey decoding runs in quantum polynomial time and, on every instance, reaches the asymptotic expected fraction $\frac12+\sqrt{\frac{n}{2p}\big(1-\frac{n}{2p}\big)}$, about $0.7179$ at $n/p=1/10$. The best known classical polynomial-time algorithm (Prange-type: interpolate through $n$ chosen constraints) reaches $\frac12+\frac{n}{2p}$, that is $0.55$. At $n/p=1/10$, give a classical randomized polynomial-time algorithm reaching $s(Q)\ge0.55+\varepsilon$ for a fixed $\varepsilon>0$ with constant probability, on worst-case instances or on instances with independent uniformly random $F_y$; or prove that none exists under a standard cryptographic or complexity assumption.`,
    definition: r`**Optimal Polynomial Intersection** is a max-LINSAT problem over the Reed–Solomon code: each evaluation point $y$ contributes one constraint $Q(y)\in F_y$. **Decoded quantum interferometry** prepares a superposition weighted by a polynomial in the constraint indicators, uses the quantum Fourier transform, and turns approximate optimization into syndrome decoding of the dual code, here a Reed–Solomon code decodable by Berlekamp–Massey. The resulting guarantee is the “semicircle law” above (Jordan, Shutty, Wootters, Zalcman, Schmidhuber, King, Isakov, Khattar and Babbush, [arXiv:2408.08292](https://arxiv.org/abs/2408.08292), Nature 646, 831 (2025)).

OPI-type problems appeared earlier as candidates for verifiable quantum advantage: Yamakawa and Zhandry solve an exact-search version on *folded* Reed–Solomon codes with random-oracle constraints ([arXiv:2204.02063](https://arxiv.org/abs/2204.02063), J. ACM 71(3), 20 (2024)). Jordan et al. note that their algorithm does not apply at $n/p=1/10$, where solutions satisfying all constraints are statistically likely to exist (Remark 5.1); the open part is algorithmic. In Remark 5.2 they write that proving rigorous classical hardness for OPI seems challenging, and that showing classical hardness under standard cryptographic assumptions, in a regime where $|F_y|$ grows proportionally to $p$, would be very interesting. Kramer et al. (2026, §1) state that proving hardness for scalar OPI under standard assumptions “remains open”.`,
    progress: r`- Yamakawa and Zhandry (2022) prove a verifiable superpolynomial quantum advantage in the random-oracle model for exact search on folded Reed–Solomon instances ([arXiv:2204.02063](https://arxiv.org/abs/2204.02063)).
- Jordan et al. (August 2024; Nature 2025) introduce DQI, prove the semicircle law, and compare $0.7179$ with Prange's $0.55$ at $n/p=1/10$. They explain why lattice attacks on cryptographic OPI variants do not apply in this regime ([arXiv:2408.08292](https://arxiv.org/abs/2408.08292v5), v5).
- Khattar et al. (October 2025) optimize DQI circuits for OPI ([arXiv:2510.10967](https://arxiv.org/abs/2510.10967v1)); Rosmanis (January 2026) gives a nearly linear-time DQI algorithm for OPI ([arXiv:2601.15171](https://arxiv.org/abs/2601.15171v1)).
- Sun and Wootters (April 2026; v2 of 27 November 2026 reviewed) show that, on worst case instances with $|F_y|\approx p/2$, solutions beating the semicircle law exist when $0.6225\le n/m<1$, and asymptotically perfect ones when $n/m\ge0.7496$. The result is existential; it does not reach $n/m=1/10$ and gives no classical algorithm. v2 leaves the theorems unchanged and adds a section on later quantum algorithms that attain some of these existential bounds ([arXiv:2604.09533](https://arxiv.org/abs/2604.09533v2)).
- Horinaga and Yamakawa (July 2026, revised October 2026) give a worst-case quantum algorithm beyond DQI, which finds a solution satisfying all constraints when the rate exceeds $0.75$ and $|F_y|\approx p/2$, and improve the existence threshold to $0.7158$ ([arXiv:2607.14650](https://arxiv.org/abs/2607.14650v2)).
- Wu and Yang (October 2026) prove an unconditional quantum memory advantage in a streaming model, for a Hermite-interpolation generalization of OPI: DQI satisfies $93\%$ of constraints in polylogarithmic space, while any classical algorithm reaching $76\%$ needs polynomial space. For scalar OPI at rate about $1/2$ they obtain a polynomial space separation: one pass and $\tilde O(\sqrt N)$ quantum space suffice for $93.301\%$, while no $N^c$-pass classical algorithm with $N^{1/2+c}$ space reaches $75.001\%$ on random instances ([arXiv:2610.01902](https://arxiv.org/abs/2610.01902v2), Theorem 1.1). This bounds space, not time.
- Kramer, Gil-Fuster, Jones, Eisert and Schreiber (October 2026) prove an unconditional separation in a query (oracle) model, for *folded* OPI with random acceptance sets accessed through membership oracles. At rate $R$, DQI reaches $\frac12\big(1+\sqrt{R(2-R)}\big)$, while any classical algorithm making at most $\exp(\theta M/\log M)$ queries exceeds $\frac{1+R}{2}+\eta$ only with probability $\exp(-cM)$. They leave hardness of scalar OPI open and name instantiating the oracle under computational assumptions as the next step ([arXiv:2610.02145](https://arxiv.org/abs/2610.02145v2)).
- Mazumder and Niroula (October 2026) show that, under worst-case Hamming-error decoding, the DQI guarantee exceeds Prange completion by at most $(\sqrt2-1)/2$, a margin OPI attains asymptotically. Their classical heuristics (Prange restarts, line search, simulated annealing) on OPI at rate $0.1$ with half-density sets exceed a single Prange completion at finite length, reaching $0.67$ at $m=400$ and $0.585$–$0.59$ at $m=4000$, against DQI's finite-length values $0.6856$ and $0.7109$; the authors present these as achievable scores, not bounds on classical optimization ([arXiv:2610.06753](https://arxiv.org/abs/2610.06753v1)).`,
    residual: r`No classical polynomial-time algorithm is known to beat $\frac12+\frac{n}{2p}$ on scalar OPI at $n/p=1/10$, and no hardness result covers scalar OPI with explicit acceptance sets. Sub-targets: a classical algorithm beating $0.55+\varepsilon$ on random $F_y$; a lower bound against a restricted class (low-degree, statistical-query or stable algorithms); an instantiation of the folded-OPI oracle separation under a cryptographic assumption, which Kramer et al. name as the open direction. Classical attacks on sparse random max-$k$-XORSAT instances of DQI (spin-glass and decoder-threshold obstructions) do not concern the Reed–Solomon structure of OPI.`,
    evidence: [
      { kind: "published",
        role: "progress",
        summary: "DQI with Berlekamp–Massey decoding reaches 1/2 + √((n/2p)(1 − n/2p)) on every OPI instance, about 0.7179 at n/p = 1/10, versus 0.55 for the best known classical (Prange-type) algorithm; classical hardness left open (Nature 646, 831, 2025).",
        url: "https://arxiv.org/abs/2408.08292v5",
        date: "2025-10-22",
        version: "v5" },
      { kind: "preprint",
        role: "progress",
        summary: "Oracle separation for folded OPI with random acceptance sets behind membership oracles: DQI reaches (1 + √(R(2−R)))/2, while classical algorithms with exp(θM/log M) queries cannot beat (1+R)/2 + η; scalar OPI hardness stated as open.",
        url: "https://arxiv.org/abs/2610.02145v2",
        date: "2026-10-02",
        version: "v2" },
      { kind: "preprint",
        role: "progress",
        summary: "Unconditional quantum memory advantage in a streaming model for a Hermite generalization of OPI (93% with polylog space versus polynomial space for 76% classically).",
        url: "https://arxiv.org/abs/2610.01902v2",
        date: "2026-10-03",
        version: "v2" },
      { kind: "preprint",
        role: "progress",
        summary: "Worst-case OPI solutions beating the semicircle law exist for rate 0.6225 ≤ n/m < 1; existential only, not in the n/p = 1/10 regime.",
        url: "https://arxiv.org/abs/2604.09533v2",
        date: "2026-11-27",
        version: "v2" },
      { kind: "preprint",
        role: "progress",
        summary: "Worst-case quantum algorithm beyond DQI: perfect OPI solutions for rate above 0.75 with half-size acceptance sets; existence threshold improved to 0.7158.",
        url: "https://arxiv.org/abs/2607.14650v2",
        date: "2026-10-22",
        version: "v2" },
    ],
    provenance: [
      { summary: "Kramer et al.'s AI disclosure (v2): the authors gave the question and setting to OpenAI's GPT-5.6 Sol, which proposed candidate proof strategies and draft theorem statements; the central proof strategy used in the paper emerged through that exchange. GPT-5.6 Sol, GPT-6 Astra and Anthropic's Claude Opus 5.5 then helped check calculations, compare notation with cited work and restructure the manuscript. The authors state that they verified and substantially revised all model-generated material.",
        url: "https://arxiv.org/abs/2610.02145v2",
        version: "v2" },
      { summary: "Mazumder and Niroula state that AI tools were used extensively in generating and developing the core ideas of their work; AI agents proposed candidate problems and code constructions, evaluated them against the soundness rules, and built implementations and classical attacks, under human guidance and selection.",
        url: "https://arxiv.org/abs/2610.06753v1",
        version: "v1" },
    ],
    relations: [
      { id: "A13", type: "related" },
      { id: "A45", type: "related" },
    ],
    refs: [
      { label: "Jordan et al., 'Optimization by Decoded Quantum Interferometry', Nature 646, 831 (2025)", url: "https://arxiv.org/abs/2408.08292" },
      { label: "Yamakawa & Zhandry, 'Verifiable Quantum Advantage without Structure', J. ACM 71(3), 20 (2024)", url: "https://arxiv.org/abs/2204.02063" },
      { label: "Kramer, Gil-Fuster, Jones, Eisert & Schreiber, 'A provable quantum advantage for approximate optimization via decoded quantum interferometry' (2026 preprint)",
        url: "https://arxiv.org/abs/2610.02145" },
      { label: "Sun & Wootters, 'On Worst-Case Optimal Polynomial Intersection' (2026 preprint, v2)", url: "https://arxiv.org/abs/2604.09533v2" },
      { label: "Horinaga & Yamakawa, 'Worst-Case Quantum Algorithm for Optimal Polynomial Intersection Beyond Decoded Quantum Interferometry' (2026 preprint)",
        url: "https://arxiv.org/abs/2607.14650" },
      { label: "Wu & Yang, 'Exponential quantum advantages for decoded quantum interferometry in the streaming setting' (2026 preprint)", url: "https://arxiv.org/abs/2610.01902" },
    ] },

  { id: "A45",
    cat: "complexity",
    horizon: "sharp",
    reviewedAt: "2026-11-16",
    title: "The QAOA fixed-angle conjecture on 3-regular graphs",
    statement: r`(Wurtz–Love 2021; Wurtz–Lykov 2021.) For MaxCut on a $d$-regular graph $G$, let $F_G(\boldsymbol\beta,\boldsymbol\gamma)$ be the expected cut of depth-$p$ QAOA and $C_G=F_G/F_{\max}(G)$ its approximation ratio. Let $f^{\rm tree}_{p,d}(\boldsymbol\beta,\boldsymbol\gamma)$ be the expected fraction of cut edges on a $d$-regular graph of girth larger than $2p+1$, which depends only on the depth-$p$ tree neighbourhood of an edge; let $(\boldsymbol\beta^{\rm tree}_{p,d},\boldsymbol\gamma^{\rm tree}_{p,d})$ maximize it, with maximum $f^{{\rm tree},*}_{p,d}$. *Fixed-angle conjecture for $d=3$:* for every $p$ and every $3$-regular graph $G$, $C_G(\boldsymbol\beta^{\rm tree}_{p,3},\boldsymbol\gamma^{\rm tree}_{p,3})\ge f^{{\rm tree},*}_{p,3}$. Prove it for $p=3$, which would give a worst-case ratio of at least $0.7924$, or for all $p$; or find a $3$-regular counterexample. The weaker *large-loop conjecture* replaces the tree angles by the optimal angles of $G$.`,
    definition: r`**QAOA** at depth $p$ alternates $p$ cost and mixer layers with angles $\boldsymbol\gamma,\boldsymbol\beta$ (Farhi, Goldstone and Gutmann, [arXiv:1411.4028](https://arxiv.org/abs/1411.4028)). Each edge term of $F_G$ depends only on the radius-$p$ neighbourhood of the edge, so on graphs without short cycles the performance equals the tree value $f^{\rm tree}_{p,d}$. The conjecture says that short cycles can only help, even with angles tuned for the tree. Wurtz and Love proved the $p=2$ case for $3$-regular graphs and conjectured the hierarchy for all $p$ ([arXiv:2010.11209](https://arxiv.org/abs/2010.11209), Phys. Rev. A 103, 042612 (2021)); Wurtz and Lykov named and tested the fixed-angle conjecture ([arXiv:2107.00677](https://arxiv.org/abs/2107.00677)). If it holds, they note that QAOA would have a larger performance guarantee than the Goemans–Williamson algorithm on $3$-regular graphs for $p\ge11$. This name should not be confused with Quantum Max-Cut, a different Hamiltonian problem.

A separate conjecture of Basso, Farhi, Marwaha, Villalonga and Zhou says that QAOA reaches the Parisi value as $p\to\infty$ on the Sherrington–Kirkpatrick model and, equivalently, on large-girth regular graphs in the large-degree limit ([arXiv:2110.14206](https://arxiv.org/abs/2110.14206)). A proof in the thermodynamic-first, fixed-angle formulation, with no bound on the depth, was announced on 25 September 2026 in an unpublished preprint in the GitHub repository [openai/math](https://github.com/openai/math/tree/1581d4cbdd69a0faf34b2089614fe2a814316a6a) (item 281, with a Lean development). It is not on arXiv and has not been assessed here. It does not concern $3$-regular graphs at fixed degree.`,
    progress: r`- Farhi, Goldstone and Gutmann (2014) show that depth-$1$ QAOA has approximation ratio at least $0.6924$ on every $3$-regular graph ([arXiv:1411.4028](https://arxiv.org/abs/1411.4028)).
- Wurtz and Love (2020; Phys. Rev. A 2021) prove a worst-case ratio of $0.7559$ at $p=2$ on $3$-regular graphs, attained by graphs without cycles of length at most $5$. They conjecture that at depth $p$ the worst case is attained by graphs without cycles of length at most $2p+1$, which would give $0.7924$ at $p=3$ ([arXiv:2010.11209](https://arxiv.org/abs/2010.11209v2)).
- Wurtz and Lykov (2021) compute tree-optimal angles with tensor networks and give numerical evidence for the fixed-angle conjecture for $p<12$ ([arXiv:2107.00677](https://arxiv.org/abs/2107.00677v2)).
- Binkowski (September 2026) proves the fixed-angle conjecture for $p=1$ and every $d$, and for $d\le2$ and every $p$. He refutes its general form at $p=2$, $d=9$: on $K_{9,9}$ the tree-optimal angles give a ratio below $f^{{\rm tree},*}_{2,9}$ by about $0.0029$, certified with interval arithmetic. $K_{9,9}$ is not a counterexample to the large-loop conjecture. He writes that this has no direct consequence for the $3$-regular case and that hope remains for low $p$ and low $d$ ([arXiv:2609.27703](https://arxiv.org/abs/2609.27703v2)).
- Morone, Rawat and Sels (October 2026) show that a classical local algorithm (VIRAL) beats the QAOA values on large-girth $3$-regular graphs at every even depth $p\ge4$ for which QAOA values are known (up to $p=17$), and raise the lower bound on the limiting maximum cut fraction to $0.9127$, a sampling bound at $99.99999\%$ confidence; the known upper bound is $0.92386$ ([arXiv:2610.17236](https://arxiv.org/abs/2610.17236v1)). The conjecture is about a worst-case guarantee, not a quantum advantage.`,
    residual: r`For $d=3$ the conjecture is proved only for $p\le2$. Open: $p=3$ (Wurtz–Love's conditional $0.7924$), every $p$, and the large-loop variant. For $4\le d\le8$ the fixed-angle conjecture is open already at $p=2$. A natural route for $p=3$ is to enumerate the possible depth-$3$ neighbourhoods in $3$-regular graphs and certify the inequality on each with interval arithmetic, as in the $p=2$ and $K_{9,9}$ computations; a certified search for a $3$-regular counterexample among graphs dense in short even cycles is the other direction.`,
    evidence: [
      { kind: "published",
        role: "progress",
        summary: "Depth-2 QAOA has worst-case approximation ratio 0.7559 on 3-regular graphs; worst-case graphs have no cycles of length ≤ 5; conjectured hierarchy gives 0.7924 at p = 3 (Phys. Rev. A 103, 042612, 2021).",
        url: "https://arxiv.org/abs/2010.11209v2",
        date: "2021-02-02",
        version: "v2" },
      { kind: "numerical",
        role: "progress",
        summary: "Numerical evidence for the fixed-angle conjecture on regular graphs for p < 12, with tree-optimal angles computed by tensor networks.",
        url: "https://arxiv.org/abs/2107.00677v2",
        date: "2021-07-19",
        version: "v2" },
      { kind: "preprint",
        role: "progress",
        summary: "Fixed-angle conjecture proved for p = 1 (all d) and d ≤ 2 (all p); refuted at p = 2, d = 9 on K₉,₉ by a certified interval-arithmetic computation; large-loop conjecture and the 3-regular case untouched.",
        url: "https://arxiv.org/abs/2609.27703v2",
        date: "2026-09-25",
        version: "v2" },
      { kind: "preprint",
        role: "progress",
        summary: "Classical local algorithm VIRAL exceeds QAOA cut fractions on large-girth 3-regular graphs at every even depth p ≥ 4 for which QAOA values are known; lower bound 0.9127 (99.99999% confidence) on the limiting maximum cut fraction, against the known upper bound 0.92386.",
        url: "https://arxiv.org/abs/2610.17236v1",
        date: "2026-10-12",
        version: "v1" },
    ],
    provenance: [
      { summary: "Binkowski discloses use of Claude Opus 5 and Claude Sonnet 5: Opus 5 suggested examining K_{d,d} and found identities used in the p = 1 and d ≤ 2 proofs; Sonnet 5 wrote an initial numerical proof that was flawed and was replaced by an interval-arithmetic version. The author reviewed and refactored the code and wrote the paper.",
        url: "https://arxiv.org/abs/2609.27703v2",
        version: "v2" },
    ],
    relations: [
      { id: "A44", type: "related" },
    ],
    refs: [
      { label: "Farhi, Goldstone & Gutmann, 'A Quantum Approximate Optimization Algorithm' (2014)", url: "https://arxiv.org/abs/1411.4028" },
      { label: "Wurtz & Love, 'MAXCUT QAOA performance guarantees for p > 1', Phys. Rev. A 103, 042612 (2021)", url: "https://arxiv.org/abs/2010.11209" },
      { label: "Wurtz & Lykov, 'The fixed angle conjecture for QAOA on regular MaxCut graphs' (2021)", url: "https://arxiv.org/abs/2107.00677" },
      { label: "Binkowski, 'Refuting the QAOA fixed-angle conjecture' (2026 preprint)", url: "https://arxiv.org/abs/2609.27703" },
      { label: "Morone, Rawat & Sels, 'Whither quantum advantage? New classical lower bounds for Max-Cut on large-girth 3-regular graphs' (2026 preprint)",
        url: "https://arxiv.org/abs/2610.17236" },
      { label: "Basso, Farhi, Marwaha, Villalonga & Zhou, 'The QAOA at High Depth for MaxCut on Large-Girth Regular Graphs and the SK Model', TQC 2022",
        url: "https://arxiv.org/abs/2110.14206" },
    ] },

  { id: "A46",
    cat: "complexity",
    horizon: "sharp",
    status: "claimed-solved",
    reviewedAt: "2026-11-16",
    claimStanding: [
      ["Claim", "Full negative answer: $\\Omega(\\sqrt{N\\log N})$ local steps are necessary, so Tulsi's walk is optimal (Weikang Li, arXiv:2610.23560, v1, 16 October 2026)."],
      ["Publication", "arXiv preprint, still at v1; not peer reviewed."],
      ["Our reading", "The claimed bound and its model were matched against the question on 16 November 2026; the proof was not checked here."],
      ["Lean", "Not formalized."],
      ["Independent assessment", "None found."],
    ],
    title: "Quantum spatial search on the two-dimensional grid",
    statement: r`(Aaronson and Ambainis 2003, Section 8.) A quantum robot moves on the $\sqrt n\times\sqrt n$ grid: each time step is a unitary that is local with respect to the grid, and the oracle is queried only at the vertex where amplitude sits. What is the time complexity of finding a unique marked vertex with bounded error? The known bounds were $\Omega(\sqrt n)$ and $O(\sqrt{n\log n})$. Either give an $O(\sqrt n)$ algorithm, or prove that the remaining $\sqrt{\log n}$ factor is necessary.`,
    definition: r`**Spatial search.** Aaronson and Ambainis define quantum query algorithms on a graph: the robot's state is a superposition over vertices, and moving amplitude between neighbouring vertices costs one step. They introduce C-local, Z-local and H-local unitaries as candidate meanings of “local”. They search the $d$-dimensional hypercube in time $O(\sqrt n)$ for $d\ge3$ and $O(\sqrt n\log^{3/2}n)$ for $d=2$ (“Quantum search of spatial regions”, Theory of Computing 1 (2005), [arXiv:quant-ph/0303041](https://arxiv.org/abs/quant-ph/0303041)). Section 8 of the first version (March 2003) asks: “can the $O(\sqrt n\operatorname{polylog}n)$ bound for search on a 2-D grid be improved, perhaps even to $O(\sqrt n)$?”. The published version asks “what is the complexity of finding a unique marked vertex on a 2-D square grid?” and, citing the $O(\sqrt n\log n)$ walk of Ambainis, Kempe and Rivosh, whether the remaining logarithmic factor can be removed. The Grover lower bound $\Omega(\sqrt n)$ applies on every graph.

This entry is distinct from A11. A11 is the Aaronson–Ambainis influential-variable conjecture on bounded low-degree polynomials, from a later paper (Theory of Computing 10 (2014)); the two share authors but not content.`,
    progress: r`- In 2003–2004, Childs and Goldstone gave continuous-time walk searches; with an added spin (Dirac) degree of freedom they reached time $O(\sqrt N\log N)$ in $d=2$ ([arXiv:quant-ph/0405120](https://arxiv.org/abs/quant-ph/0405120)).
- In 2004, Ambainis, Kempe and Rivosh searched the grid in $O(\sqrt N\log N)$ steps with a coined discrete-time walk and amplitude amplification ([arXiv:quant-ph/0402107](https://arxiv.org/abs/quant-ph/0402107), SODA 2005).
- In 2008, Tulsi reached $O(\sqrt{N\log N})$ steps with an ancilla-controlled walk, stating in the abstract that whether the $O(\sqrt N\log N)$ bound could be improved was an open question (PRA 78, 012310 (2008), [arXiv:0801.0497](https://arxiv.org/abs/0801.0497)). Ambainis, Bačkurs, Nahimovs, Ozols and Rivosh matched this bound without amplitude amplification ([arXiv:1112.3337](https://arxiv.org/abs/1112.3337)).
- Until October 2026, no lower bound beyond $\Omega(\sqrt N)$ was known for general local algorithms on the grid; stronger bounds existed only for specific walk families.`,
    claim: r`**Weikang Li, [“Electrostatic Limits on Quantum Spatial Search”](https://arxiv.org/abs/2610.23560v1)** (arXiv:2610.23560, v1, 16 October 2026).

What it claims:
- A negative answer: on the $L\times L$ torus, $N=L^2$, any algorithm in the spatial query model with average success probability $p$ needs at least $(1-\sqrt{1-p})\sqrt{N\ln N/(8\pi)}\,(1+o(1))$ local steps, so $\Omega(\sqrt{N\log N})$, and Tulsi's algorithm is asymptotically optimal.
- The model is generous to the algorithm: queries are free (only local steps are counted), each vertex carries a workspace of arbitrary finite dimension, and the steps may be any Z-local unitaries in Aaronson and Ambainis's terminology, which include C-local ones. H-local steps and continuous-time nearest-neighbour Hamiltonians are covered with the integrated hopping strength in place of the step count (Supplement, Sections S1.2 and S8).
- The proof weights the overlap between the runs with and without the mark by an electrostatic potential centred on the marked vertex; the bound is set by its self-potential (an effective resistance), which grows like $\ln N$ in the plane. The bound also holds on the open $L\times L$ lattice, whose edges are torus edges, and Tulsi's walk runs there with at most twice as many steps (Supplement, Section S5).
- For $k$ marked vertices the bound depends on their arrangement through a capacitance: $\Theta(\sqrt{(N/k)\log(N/k)})$ for periodic subgrids, and $\Theta(\sqrt{N\log(N/k)})$ in the worst case with known $k$ (Theorem S6.5).

Caveats:
- A single preprint, not peer reviewed and not yet independently assessed. Hence “Claimed solved” rather than “Solved”.
- The framework excludes several walker models: multiple walkers that couple to the oracle, long-range hops (which change the graph), nonlinear dynamics and oracle fields extending beyond the marked vertices.`,
    residual: r`If the claim holds, the unique-mark question is settled at $\Theta(\sqrt{N\log N})$. The optimal constant remains open: Tulsi's walk at $L=1024$ uses about 7.6 times the paper's sharpened bound. Matching bounds for an unknown number of marked vertices, for dense or freshly random marked sets, and for graphs that are not vertex-transitive (fractals, random networks) are listed as open by the author. Aaronson and Ambainis's other Section 8 questions, on the relations among C-, Z- and H-locality and the conjectured $\Theta(n^{3/4})$ bound for the “every row has a marked vertex” function on the grid, are not addressed.`,
    evidence: [
      { kind: "preprint",
        role: "claimed-solution",
        summary: "Lower bound of Ω(√(N log N)) local steps for finding a unique marked vertex on the two-dimensional lattice, for Z-local steps with free queries and unbounded local memory, and for continuous-time nearest-neighbour Hamiltonians; Tulsi's O(√(N log N)) walk is then optimal. Single-author preprint, pending assessment.",
        url: "https://arxiv.org/abs/2610.23560v1",
        date: "2026-10-16",
        version: "v1" },
      { kind: "published",
        role: "progress",
        summary: "Ancilla-controlled quantum walk finding a unique marked vertex on the √N×√N grid in O(√(N log N)) steps, improving the O(√N log N) coined-walk bound.",
        url: "https://doi.org/10.1103/PhysRevA.78.012310",
        date: "2008-07-09" },
    ],
    provenance: [
      { summary: "The acknowledgments state: “We acknowledge the use of GPT-6 Astra and Opus-5.5 to assist with theoretical calculations. We checked all derivations and numerical results and take full responsibility for the content.”",
        url: "https://arxiv.org/abs/2610.23560v1",
        version: "v1" },
    ],
    relations: [
      { id: "A34", type: "related" },
      { id: "A23", type: "related" },
    ],
    refs: [
      { label: "Aaronson & Ambainis, 'Quantum search of spatial regions', Theory of Computing 1 (2005), Section 8", url: "https://arxiv.org/abs/quant-ph/0303041" },
      { label: "Ambainis, Kempe & Rivosh, 'Coins make quantum walks faster', SODA 2005", url: "https://arxiv.org/abs/quant-ph/0402107" },
      { label: "Childs & Goldstone, 'Spatial search and the Dirac equation', PRA 70, 042312 (2004)", url: "https://arxiv.org/abs/quant-ph/0405120" },
      { label: "Tulsi, 'Faster quantum-walk algorithm for the two-dimensional spatial search', PRA 78, 012310 (2008)", url: "https://arxiv.org/abs/0801.0497" },
      { label: "Ambainis, Bačkurs, Nahimovs, Ozols & Rivosh, 'Search by quantum walks on two-dimensional grid without amplitude amplification' (2011 preprint)",
        url: "https://arxiv.org/abs/1112.3337" },
      { label: "Li, 'Electrostatic Limits on Quantum Spatial Search' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.23560v1" },
    ] },

  { id: "A47",
    cat: "complexity",
    horizon: "sharp",
    status: "claimed-solved",
    reviewedAt: "2026-11-30",
    claimStanding: [
      ["Claim", "Three full solutions, posted within ten days and apparently independent: Kitchen (arXiv:2609.31312, 25 September 2026), Trivedi, Yu and Malz (arXiv:2609.36203, 28 September 2026), and Shen, Wu, Yuan and Zhang (arXiv:2610.05362, 4 October 2026), each with $O(Nt\\,\\mathrm{polylog})$ gates under its own input model."],
      ["Publication", "Three arXiv preprints, not peer reviewed. Kitchen and Shen et al. posted a v2 on 16 November 2026; both were read on 30 November 2026 and leave the claimed results unchanged (Kitchen adds a conflict-of-interest declaration; Shen et al. reorganize and expand the exposition). Trivedi, Yu and Malz is cited at v1."],
      ["Our reading", "The main theorems were matched against the question on 16 November 2026, and the v2 of Kitchen and of Shen et al. were read in full on 30 November 2026; none of the three proofs was checked here."],
      ["Lean", "Not formalized."],
      ["Independent assessment", "None found. Shen et al. mention that Trivedi, Yu and Malz reach the same leading scaling; agreement among independent constructions is not a verification."],
    ],
    title: "Near-linear gate count for lattice Lindbladian simulation",
    statement: r`(Mizuta 2026, Sections I, II.2 and VI.0.2.) Let $\mathcal L=\sum_e\mathcal L_e$ be a Lindbladian on $N$ sites of a lattice of fixed dimension, with finite-range Hamiltonian and jump terms of bounded norm; the jump operators need not commute or be Hermitian. Is there a circuit of $O(Nt\,\operatorname{polylog}(Nt/\varepsilon))$ one- and two-qubit gates that approximates $e^{t\mathcal L}$ within $\varepsilon$ in diamond norm? This would match the $\tilde\Omega(Nt)$ lower bound inherited from lattice Hamiltonians, as the Haah–Hastings–Kothari–Low (HHKL) algorithm does for Hamiltonians.`,
    definition: r`**Lattice Lindbladian simulation.** For finite-range lattice Hamiltonians, HHKL decompose $e^{-iHt}$ into local blocks using Lieb–Robinson bounds. This gives $O(Nt\,\operatorname{polylog}(Nt/\varepsilon))$ gates, and they prove a matching $\Omega(Nt)$ lower bound for piecewise-constant one-dimensional Hamiltonians, which they state extends to other fixed dimensions ([arXiv:1801.03922](https://arxiv.org/abs/1801.03922), FOCS 2018). The decomposition uses backward evolutions, which are not completely positive for dissipative dynamics. General Lindbladian algorithms based on linear combinations of unitaries (Cleve and Wang, [arXiv:1612.09512](https://arxiv.org/abs/1612.09512); Li and Wang, [arXiv:2212.02051](https://arxiv.org/abs/2212.02051)) have near-optimal query complexity but cost about $N^2t$ gates on a lattice.

Mizuta poses the question in “Lattice Lindbladian simulation by patching and merging” ([arXiv:2609.26372](https://arxiv.org/abs/2609.26372v1), 22 September 2026). He calls it “a long-standing open problem whether or how we can achieve the gate count close to the lower bound $\tilde\Omega(Nt)$ for simulating broad classes of Lindbladians” (Section II.2). Section VI.0.2 asks whether $\tilde O(Nt)$ “can be achieved only for some limited Lindbladians, or how we can construct the near-optimal algorithm for generic Lindbladians if one exists.”`,
    progress: r`- Before September 2026, the best size dependence for generic lattice Lindbladians was $(Nt)^{3/2}\operatorname{polylog}$, from second-order product formulas with extrapolation, and only for observables. Near-linear gate counts were known only for mutually commuting Hermitian jumps with QRAM access, as surveyed by Mizuta.
- In September 2026, Wang and Ye ([arXiv:2609.17490](https://arxiv.org/abs/2609.17490v2)) and Chen, Gao, Wang and Zhou ([arXiv:2609.18757](https://arxiv.org/abs/2609.18757v2)) reached optimal additive query complexity in the block-encoding model. Mizuta notes that this alone gives $\tilde O(N^2t)$ gates on a lattice, since the block-encoding normalization grows like $N$.
- On 22 September 2026 (v1), Mizuta proved $\tilde O(Nt)$ gates for sparsely dissipative systems, whose dissipative domains are small and far apart, including boundary-driven chains. For generic one-dimensional Lindbladians he gets $\tilde O((Nt)^{4/3})$ gates per sample for time-evolved observables, and $\tilde O((Nt)^{3/2-1/(4d+2)})$ in dimension $d$ ([arXiv:2609.26372](https://arxiv.org/abs/2609.26372v1)).`,
    claim: r`Three preprints, posted within ten days and apparently independently, claim the general case.

**Jacob Kitchen, [“Causal Query Compression for Lindblad Dynamics: Optimal Queries and Nearly Linear Local Simulation”](https://arxiv.org/abs/2609.31312v2)** (arXiv:2609.31312, v1 25 September 2026, v2 16 November 2026; single author).
- Theorem 6.1: for finite-range, possibly time-dependent Lindbladians on $n$ sites in any fixed spatial dimension, with fixed local parameters, piecewise Hölder time dependence (variation bound $K_t$, at most $B$ breakpoints per term) and efficient coherent evaluation of the local matrices, the channel is approximated within $\varepsilon$ in diamond norm with $O(n(T+1)\operatorname{polylog}X)$ one- and two-qubit gates, where $X=\max\{e,n(T+1)(1+K_t+B)/\varepsilon\}$. The jumps need not commute. The depth is $(T+1)\operatorname{polylog}X$, with $n\operatorname{polylog}X$ working qubits.
- The gate count includes evaluation, arithmetic, selection, routing and bath storage. Section 1.2 states: “No matching local gate lower bound is claimed.”

**Rahul Trivedi, Xiehang Yu and Daniel Malz, [“Near-optimal quantum simulation of lattice Lindbladian dynamics”](https://arxiv.org/abs/2609.36203v1)** (arXiv:2609.36203, v1, 28 September 2026).
- Theorem 2.1: $O(Nt\,\operatorname{polylog}(Nt/\varepsilon))$ geometrically local gates and $O(\operatorname{polylog}(Nt/\varepsilon))$ ancillas per site, with diamond-norm error $\varepsilon$, using a dilation in which the environmental excitations are stored in compressed form. Section 3.7 extends this to any fixed dimension, and to piecewise differentiable time dependence, with depth $O(t\,\operatorname{polylog}(Nt/\varepsilon))$.

**Zheyu Shen, Yusen Wu, Xiao Yuan and Yukun Zhang, [“Shallow Quantum Circuits for Geometrically Local Lindblad Dynamics”](https://arxiv.org/abs/2610.05362v2)** (arXiv:2610.05362, v1 4 October 2026, v2 16 November 2026).
- For time-independent finite-range Lindbladians with bounded local strength and noncommuting jumps on a constant-dimensional lattice: gate count $O(nT\operatorname{polylog}(nT/\varepsilon))$ and depth $O(T\operatorname{polylog}(nT/\varepsilon))$, for $T\ge1$ (Theorem 2.1 of v2, Theorem 1.1 of v1).
- They also claim lower bounds of $\Omega(nT)$ expected gates and $\Omega(T)$ depth from purely dissipative transport processes, and a depth lower bound of $\Omega(\log n/\log\log n)$ at fixed time and small fixed error.
- Their introduction (Section 1.1 of v2; a separate note added in v1) says the work was independent of Mizuta's and of Trivedi, Yu and Malz's, and that the latter achieve the same leading gate and depth scaling. This is a mention, not an assessment. None of the three papers cites Kitchen.

Caveats:
- All three are preprints, not peer reviewed and not independently assessed. Hence “Claimed solved” rather than “Solved”. Agreement among independent constructions is not a verification.
- The input models differ: efficient coherent evaluation of the local matrices (Kitchen), explicit local terms with bounded norms (Trivedi, Yu and Malz; Shen et al.). The polylogarithmic exponents are not optimized.`,
    residual: r`If the claims hold, the gate-count exponent is settled for finite-range lattice Lindbladians. Several questions remain. How many ancillas does near-optimal simulation need? Trivedi, Yu and Malz use $O(t\,\operatorname{polylog})$ per site in total without refreshing, while the channel admits a dilation with $O(1)$ ancillas per site. Mizuta asks how to simulate long-range Lindbladians with power-law decay. The polylogarithmic factors could be reduced. An $\Omega(Nt)$ gate lower bound specific to purely dissipative local dynamics is posed by Trivedi, Yu and Malz and claimed by Shen et al. Time-dependent generators are covered by Kitchen, and by Trivedi, Yu and Malz under piecewise smoothness assumptions, but not by Shen et al.`,
    evidence: [
      { kind: "preprint",
        role: "claimed-solution",
        summary: "O(n(T+1) polylog) one- and two-qubit gates for finite-range, piecewise Hölder time-dependent Lindbladians with noncommuting jumps on lattices of fixed dimension, diamond-norm error, given efficient coherent evaluation of local matrices; also optimal additive query complexity in the block-encoding model. The v2 differs from v1 only by an added conflict-of-interest declaration. Single-author preprint, pending assessment.",
        url: "https://arxiv.org/abs/2609.31312v2",
        date: "2026-11-16",
        version: "v2" },
      { kind: "preprint",
        role: "claimed-solution",
        summary: "O(Nt polylog(Nt/ε)) geometrically local gates and polylogarithmic ancillas per site for geometrically local lattice Lindbladians, diamond-norm error; extended to fixed dimension and piecewise-differentiable time dependence. Pending assessment.",
        url: "https://arxiv.org/abs/2609.36203v1",
        date: "2026-09-28",
        version: "v1" },
      { kind: "preprint",
        role: "claimed-solution",
        summary: "Gate count O(nT polylog(nT/ε)) and depth O(T polylog) for time-independent finite-range Lindbladians with noncommuting jumps on constant-dimensional lattices, with claimed Ω(nT) expected-gate and Ω(T) depth lower bounds from purely dissipative transport and an Ω(log n/log log n) fixed-time depth bound. The v2 expands the exposition without changing the results. Pending assessment.",
        url: "https://arxiv.org/abs/2610.05362v2",
        date: "2026-11-16",
        version: "v2" },
      { kind: "preprint",
        role: "progress",
        summary: "Poses the question; near-optimal Õ(Nt) gates for sparsely dissipative lattice Lindbladians and Õ((Nt)^{4/3}) per sample for time-evolved observables under generic one-dimensional Lindbladians.",
        url: "https://arxiv.org/abs/2609.26372v1",
        date: "2026-09-22",
        version: "v1" },
      { kind: "preprint",
        role: "progress",
        summary: "Optimal additive query complexity for Lindbladian simulation in the block-encoding model, with gate overhead linear in the query count; on a lattice this gives about N²t gates.",
        url: "https://arxiv.org/abs/2609.18757v2",
        date: "2026-11-09",
        version: "v2" },
    ],
    provenance: [
      { summary: "Kitchen's acknowledgment states that AI-assisted tools were used for limited editorial support in refining the prose, and that the mathematical arguments, results and conclusions are the author's (unchanged in v2).",
        url: "https://arxiv.org/abs/2609.31312v2",
        version: "v2" },
      { summary: "Trivedi, Yu and Malz acknowledge OpenAI's GPT-5 (Sol) for the proofs in Section 3.5.2: it generated a possible compression scheme, which the authors checked, simplified and rewrote. LLMs otherwise assisted only with editing; the authors take responsibility for correctness.",
        url: "https://arxiv.org/abs/2609.36203v1",
        version: "v1" },
      { summary: "Shen, Wu, Yuan and Zhang state that the core ideas were theirs, and that proofs and manuscript were developed through multiple rounds of interaction with GPT-5.6 and GPT-6, which assisted with calculations, proof development and writing; they take full responsibility for the proofs. The v2 adds that the assistance concerned the development and presentation of proofs throughout Sections 2–6 and Appendices A–C, and the exposition in Section 1.",
        url: "https://arxiv.org/abs/2610.05362v2",
        version: "v2" },
      { summary: "Mizuta states that AI tools assisted with proofreading, checking references and identifying potential issues in definitions and proofs; ideas, proofs and the initial manuscript are the author's.",
        url: "https://arxiv.org/abs/2609.26372v1",
        version: "v1" },
    ],
    relations: [
      { id: "O10", type: "related" },
    ],
    refs: [
      { label: "Mizuta, 'Lattice Lindbladian simulation by patching and merging' (2026 preprint), Sections II.2 and VI.0.2", url: "https://arxiv.org/abs/2609.26372" },
      { label: "Haah, Hastings, Kothari & Low, 'Quantum algorithm for simulating real time evolution of lattice Hamiltonians', FOCS 2018; SIAM J. Comput. special section",
        url: "https://arxiv.org/abs/1801.03922" },
      { label: "Cleve & Wang, 'Efficient Quantum Algorithms for Simulating Lindblad Evolution' (2016 preprint)", url: "https://arxiv.org/abs/1612.09512" },
      { label: "Li & Wang, 'Simulating Markovian open quantum systems using higher-order series expansion' (2022 preprint)", url: "https://arxiv.org/abs/2212.02051" },
      { label: "Kitchen, 'Causal Query Compression for Lindblad Dynamics' (2026 preprint, v2)", url: "https://arxiv.org/abs/2609.31312v2" },
      { label: "Trivedi, Yu & Malz, 'Near-optimal quantum simulation of lattice Lindbladian dynamics' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.36203v1" },
      { label: "Shen, Wu, Yuan & Zhang, 'Shallow Quantum Circuits for Geometrically Local Lindblad Dynamics' (2026 preprint, v2)", url: "https://arxiv.org/abs/2610.05362v2" },
    ] },

  { id: "A48",
    cat: "complexity",
    horizon: "incremental",
    status: "improved",
    reviewedAt: "2026-11-16",
    title: "Polynomials achievable by multivariable QSP",
    statement: r`(Rossi and Chuang 2022; Ito, Mori, Sakamoto and Fujii 2026, Section 5.) In $m$-variable quantum signal processing (M-QSP), a pair $(P,Q)$ of $m$-variable Laurent polynomials is achievable in $n$ steps if $\begin{pmatrix}P&Q\\-Q^*&P^*\end{pmatrix}=e^{i\phi_0\sigma_z}\prod_{k=1}^nA(a_{s_k})e^{i\phi_k\sigma_z}$ for some phases $\phi_k\in\mathbb R$ and variable sequence $s_k\in\{1,\dots,m\}$. Here $A(a)$ is the $X$-rotation with entries $(a\pm a^{-1})/2$ and $a_j\in\mathbb T$. For $m\ge2$, give a concise algebraic necessary and sufficient condition for achievability, analogous to the parity and $|P|^2+|Q|^2=1$ conditions of univariate QSP. Characterize the polynomials $P$ alone that admit some complementary $Q$.`,
    definition: r`**Quantum signal processing.** Univariate QSP interleaves one signal rotation with fixed processing rotations. A polynomial pair is achievable if and only if it has definite parity, the right degree and $|P|^2+|Q|^2=1$ on the circle. This characterization underlies QSVT (Low and Chuang, PRL 118, 010501 (2017), [arXiv:1606.02685](https://arxiv.org/abs/1606.02685); Gilyén, Su, Low and Wiebe, STOC 2019, [arXiv:1806.01838](https://arxiv.org/abs/1806.01838)). Rossi and Chuang introduced M-QSP with several commuting signal rotations and stated a characterization that relied on a conjecture (Quantum 6, 811 (2022), [arXiv:2205.06261](https://arxiv.org/abs/2205.06261)). Multivariate Fejér–Riesz factorization fails in general, so the univariate proof does not carry over.

The question is restated as open by Ito, Mori, Sakamoto and Fujii (Quantum 10, 2102 (2026), [arXiv:2410.02332](https://arxiv.org/abs/2410.02332)). Their outlook asks for an algebraic characterization “not by an algorithmic condition”, and for complementary polynomials; they write that “it remains unknown which polynomials M-QSP can implement”. Laneve (Quantum 10, 2025 (2026), [arXiv:2506.20484](https://arxiv.org/abs/2506.20484)) writes that the achievable class “seems hard to characterize”. Jing, Wang, Yu and Zhang call the characterization open in October 2026 ([arXiv:2610.03393](https://arxiv.org/abs/2610.03393v1)).`,
    progress: r`- Mori, Mizuta and Fujii found inconsistencies in Rossi and Chuang's main theorem. They attribute a counterexample to Conjecture 2.1 to Németh et al. (below). Mori, Mizuta and Fujii proposed revised necessary conditions and showed that these cannot be sufficient (Quantum 8, 1512 (2024), [arXiv:2310.00918](https://arxiv.org/abs/2310.00918)).
- Németh, Kövér, Kulcsár, Miklósi and Gilyén extended Haah's univariate characterization to homogeneous bivariate commuting QSP, and to an inhomogeneous variant with degree at most 1 in one variable. They gave a counterexample with degree 2 in both variables that refutes the Rossi–Chuang characterization for a related class ([arXiv:2312.09072](https://arxiv.org/abs/2312.09072), December 2023).
- Laneve and Wolf gave simpler necessary conditions and what they describe as the first sufficient condition for full M-QSP decomposability, covering generally inhomogeneous bivariate polynomials (Theorem 11), in a slightly different formalism (Quantum 9, 1641 (2025), [arXiv:2407.20823](https://arxiv.org/abs/2407.20823)).
- Ito, Mori, Sakamoto and Fujii gave a classical algorithm, polynomial in $m$ and $n$, that decides whether a given pair $(P,Q)$ is achievable in $n$ steps and outputs the phases (Theorem 1). Its answer “True” is necessary and sufficient, so the question is settled algorithmically for given pairs. They note that no algebraic condition is known, and the algorithm needs $Q$ as input (Quantum 10, 2102 (2026), [arXiv:2410.02332](https://arxiv.org/abs/2410.02332)).
- Laneve recast QSP as state conversion. A feasible adversary-bound solution in “triangular form” yields an M-QSP protocol (Theorem 4.13), and the set of protocols for $P$ is described as a subset of a semidefinite cone (Corollary 4.14). He conjectures that every $d$-dimensional target achievable by M-QSP admits a protocol over $SU(d)$ (Conjecture 4.15) (Quantum 10, 2025 (2026), [arXiv:2506.20484](https://arxiv.org/abs/2506.20484)).
- In October 2026, three preprints implemented multivariate polynomial transformations in broader query models with extra workspace and arbitrary interleaved unitaries. Low characterizes the transfer functions of finite causally ordered query circuits ([arXiv:2610.01125](https://arxiv.org/abs/2610.01125v1)). Shen, Wu, Yuan, Zhang and Zhang synthesize every polynomial that is contractive on the matrix domain, under joint block access, with near-optimal normalization ([arXiv:2610.08714](https://arxiv.org/abs/2610.08714v1)). Jing, Wang, Yu and Zhang implement every multivariate trigonometric polynomial up to a coefficient normalization, with optimal per-variable query counts ([arXiv:2610.03393](https://arxiv.org/abs/2610.03393v1)). None of them characterizes the single-qubit M-QSP class. Low and Shen et al. treat Rossi–Chuang M-QSP as a distinct precedent, and Jing et al. state that its characterization is open.`,
    residual: r`Open: an algebraic (non-algorithmic) characterization of achievable pairs for $m\ge2$, and a characterization of the achievable $P$ alone, which requires deciding whether a complementary $Q$ exists. Laneve's Conjecture 4.15 on protocol dimension is also open. A minimal sub-target is the inhomogeneous bivariate case with degree 2 in each variable, where the Rossi–Chuang conditions fail. In the broader query models of October 2026, Jing et al. ask whether the supremum norm of $P$ alone suffices at the same query count.`,
    evidence: [
      { kind: "published",
        role: "progress",
        summary: "Polynomial-time classical decision algorithm (M-QSP-CDA) whose output True is necessary and sufficient for a given pair (P, Q) to be achievable by m-variable M-QSP in n steps, with constructive phases; no algebraic characterization, and Q must be supplied.",
        url: "https://doi.org/10.22331/q-2026-05-12-2102",
        date: "2026-05-12" },
      { kind: "published",
        role: "progress",
        summary: "Adversary-bound (state-conversion) formulation: feasible triangular catalysts yield M-QSP protocols, and the protocol set is a subset of a semidefinite cone; conjectures that SU(d) protocols suffice for d-dimensional targets.",
        url: "https://doi.org/10.22331/q-2026-03-13-2025",
        date: "2026-03-13" },
      { kind: "published",
        role: "progress",
        summary: "Simpler necessary conditions and a first sufficient condition for achievability of generally inhomogeneous bivariate polynomials, in a modified M-QSP formalism.",
        url: "https://doi.org/10.22331/q-2025-02-20-1641",
        date: "2025-02-20" },
      { kind: "preprint",
        role: "progress",
        summary: "Haah-type characterization for homogeneous bivariate commuting QSP and for an inhomogeneous variant of degree at most 1 in one variable; a degree-(2,2) counterexample refutes the Rossi–Chuang characterization for a related class.",
        url: "https://arxiv.org/abs/2312.09072v1",
        date: "2023-12-14",
        version: "v1" },
      { kind: "published",
        role: "progress",
        summary: "Identifies inconsistencies in the original M-QSP theorem, proposes revised necessary conditions and shows they cannot be sufficient.",
        url: "https://doi.org/10.22331/q-2024-10-29-1512",
        date: "2024-10-29" },
    ],
    provenance: [
      { summary: "Low (2610.01125, v1) states that he conceptualized the project and is responsible for synthesis, interpretation, verification and writing, while large language models performed technical derivations and computational checks, drafted and edited much of the manuscript, and generated formal Lean 4 proofs of parts of the MQSP formalism. Cited here as context, not as progress on this question.",
        url: "https://arxiv.org/abs/2610.01125v1",
        version: "v1" },
      { summary: "Shen, Wu, Yuan, Zhang and Zhang (2610.08714, v1) report multi-round discussions with OpenAI models from GPT-5.3 Pro to GPT-6 Astra, covering derivations, proof development and checking, searches for gaps and counterexamples, literature search, code and writing; the authors take responsibility. Cited here as context.",
        url: "https://arxiv.org/abs/2610.08714v1",
        version: "v1" },
    ],
    relations: [],
    refs: [
      { label: "Rossi & Chuang, 'Multivariable quantum signal processing (M-QSP): prophecies of the two-headed oracle', Quantum 6, 811 (2022)",
        url: "https://arxiv.org/abs/2205.06261" },
      { label: "Mori, Mizuta & Fujii, 'Comment on Multivariable quantum signal processing (M-QSP)', Quantum 8, 1512 (2024)", url: "https://arxiv.org/abs/2310.00918" },
      { label: "Németh, Kövér, Kulcsár, Miklósi & Gilyén, 'On variants of multivariate quantum signal processing and their characterizations' (2023 preprint)",
        url: "https://arxiv.org/abs/2312.09072" },
      { label: "Laneve & Wolf, 'On multivariate polynomials achievable with quantum signal processing', Quantum 9, 1641 (2025)", url: "https://arxiv.org/abs/2407.20823" },
      { label: "Ito, Mori, Sakamoto & Fujii, 'Polynomial time constructive decision algorithm for multivariable quantum signal processing', Quantum 10, 2102 (2026)",
        url: "https://arxiv.org/abs/2410.02332" },
      { label: "Laneve, 'An adversary bound for quantum signal processing', Quantum 10, 2025 (2026)", url: "https://arxiv.org/abs/2506.20484" },
      { label: "Low, 'Multivariate Quantum Signal Processing' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.01125v1" },
      { label: "Shen, Wu, Yuan, Zhang & Zhang, 'Quantum Algorithms for Multivariable Polynomial Transformations: From Efficient Synthesis to Quantum Channel Transformations' (2026 preprint, v1)", url: "https://arxiv.org/abs/2610.08714v1" },
    ] },
  { id: "A49", cat: "complexity", horizon: "sharp", status: "improved", reviewedAt: "2026-12-09",
    title: "Maximum dimension of a seven-qubit distance-two code",
    statement: r`What is the largest dimension of a seven-qubit subspace that detects every error on one qubit: $24$, $25$ or $26$?`,
    definition: r`An error is detectable if its action within the code is a scalar. Write $P$ for the orthogonal projector onto the code in $(\mathbb C^2)^{\otimes 7}$. For each site $j$ and each single-qubit Pauli operator $E\in\{X_j,Y_j,Z_j\}$, require $PEP=c_E P$ for some scalar $c_E$. By linearity these 21 tests cover every single-qubit error. The code dimension is $K=\operatorname{rank}P$. The optimization includes degenerate and nonadditive codes. [Rains, Theorems 2 and 4](https://arxiv.org/abs/quant-ph/9704043).`,
    progress: r`Rains constructed a code of dimension $24$. His linear-programming bound gives $K\leq 80/3$ at length seven, hence $K\leq 26$. The 2026 table of rational semidefinite bounds still lists $24$–$26$ for this case. [Rains](https://arxiv.org/abs/quant-ph/9704043) and [Anglès Munné and Huber, Table 1](https://arxiv.org/html/2603.19901v1#S4.T1).

Ganesan reports a search for a larger code. Its candidate of dimension $25$ had a nonzero compression residual and failed the exact detection condition. [Infinity Machine, Section 3.7 and Appendix E](https://arxiv.org/abs/2610.35579v1).

Chucheng Xiang proves that no seven-qubit code of dimension $26$ detects every single-qubit error, so the maximum is $24$ or $25$ (submitted in [issue #109](https://github.com/jpbruneton/open_quantum_problems/issues/109)). The proof adds to Rains's constraints the positivity of the complement of the one-qubit partial trace of the code projector, splits the remaining cases by the length of the largest single-qubit Bloch vector, and closes 38 parameter boxes with exact rational dual certificates of a semidefinite program. The whole argument, Rains's bound included, is formalized in Lean 4 from the definition of the code (standard axioms only); the formalization was not rebuilt here, and the author's continuous-integration build of the pinned commit succeeded. [Zenodo record](https://doi.org/10.5281/zenodo.25004278) and [repository at commit b528ada](https://github.com/xccElephant/quantum-code-7-25-2-lean/tree/b528adabba2594c9f02fec7039d7a74830c117f2).`,
    residual: r`Is there a code of dimension $25$? An exact rank-$25$ projector would settle the maximum at $25$; ruling it out would settle it at $24$, since every subspace of a detecting code also detects the same errors.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "No ((7,26,2))₂ code exists, without purity, additivity or symmetry assumptions, so 24 ≤ K ≤ 25; exact rational SDP certificates on 38 boxes, with the whole argument formalized in Lean 4 (standard axioms; not rebuilt here). Zenodo record v1.0.0 and GitHub repository; not peer reviewed.", url: "https://github.com/xccElephant/quantum-code-7-25-2-lean/tree/b528adabba2594c9f02fec7039d7a74830c117f2", date: "2026-12-09" },
      { kind: "preprint", role: "progress", summary: "Table 1 records the interval from 24 to 26 for unrestricted seven-qubit codes of distance at least two.", url: "https://arxiv.org/abs/2603.19901v1", date: "2026-03-20", version: "v1" }],
    provenance: [{ summary: "Ganesan used Infinity Machine to search for a higher-dimensional code and reports a null result.", url: "https://arxiv.org/abs/2610.35579v1" },
      { summary: "Xiang states in issue #109 that AI-assisted mathematical reasoning, semidefinite-programming and certificate engineering, Lean 4 formalization and manuscript-preparation tools were used under the author's direction and review; no AI system is named.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/109" }],
    relations: [{ id: "A32", type: "related" }],
    refs: [
      { label: "Rains, 'Quantum codes of minimum distance two', IEEE Transactions on Information Theory (1999)", url: "https://arxiv.org/abs/quant-ph/9704043" },
      { label: "Anglès Munné & Huber, 'SDP bounds on quantum codes: rational certificates' (2026), Table 1", url: "https://arxiv.org/abs/2603.19901v1" },
      { label: "Ganesan, 'Infinity Machine: a self-improving AI agent for research' (2026), Section 3.7", url: "https://arxiv.org/abs/2610.35579v1" },
      { label: "Xiang, nonexistence of ((7,26,2))₂ codes, Lean 4 formalization (Zenodo record and GitHub repository, commit b528ada, December 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.25004278" },
    ] },

  { id: "A50", cat: "complexity", horizon: "sharp", status: "improved", reviewedAt: "2026-12-16",
    title: "CNOT count and depth for preparing the Golay logical zero",
    statement: r`How many controlled-NOT (CNOT) gates are needed to prepare the logical zero of the $[[23,1,7]]$ quantum Golay code at each allowed two-qubit depth?`,
    definition: r`Fix the binary $[23,12,7]$ Golay code $C$ in cyclic coordinates. Its logical zero is the equal superposition $|0_L\rangle=2^{-11/2}\sum_{c\in C^\perp}|c\rangle$ over the dual code. Start from $|0\rangle^{\otimes23}$. A CNOT may act on any pair of qubits, and single-qubit Clifford gates are free. Use exactly these 23 qubits throughout, without measurements or postselection. A depth layer consists of CNOTs on disjoint pairs. Let $g(D)$ be the minimum CNOT count for exact preparation up to global phase in at most $D$ layers, with $g(D)=\infty$ if no circuit fits. [Paetznick and Reichardt, Sections 3 and 6](https://arxiv.org/abs/1106.2190).`,
    progress: r`Paetznick and Reichardt used 57 CNOTs in seven layers. Doherty et al. found circuits with 45 entangling gates in seven layers and 44 in eight. A controlled-$Z$ costs one CNOT under the free local Clifford convention. [Doherty et al., Table I](https://arxiv.org/abs/2603.17743).

Ganesan deposited a circuit with 44 CNOTs in six layers. It gives $g(D)\leq44$ for every $D\geq6$. The deposit includes the circuit in cyclic coordinates and a verifier for the prepared state. [Appendix A.4](https://arxiv.org/html/2610.35579v1#A1.SS4) and [circuit and verifier](https://doi.org/10.5281/zenodo.23509367).

Tolga Mert Gülebay deposited a circuit of Hadamard gates followed by 43 CNOTs in six layers, and one with 45 CNOTs in five layers (submitted in [issue #100](https://github.com/jpbruneton/open_quantum_problems/issues/100)). They give $g(D)\leq43$ for every $D\geq6$ and $g(5)\leq45$. The record states the result up to a permutation of the qubits; the deposited OpenQASM files prepare $|0_L\rangle$ exactly in the cyclic coordinates above, with wire $i$ as coordinate $i$, which an independent check confirmed here. The same record shows by computer-assisted search that circuits of Hadamard gates followed by CNOTs need at least 32 CNOTs; this restricted model does not bound $g(D)$. [Section 9.3, Tables 6 and 7, and circuits](https://doi.org/10.5281/zenodo.24938991).

Anson Ye proved that four layers do not suffice, $g(4)=\infty$, in the full model above (submitted in [issue #140](https://github.com/jpbruneton/open_quantum_problems/issues/140)). With Gülebay's five-layer circuit, the minimum two-qubit depth is five. Since 23 is odd, some wire is idle in layer two. Follow the images of the two input $Z$ operators of its first-layer pair, and let $m$ count the sites of their joint support and $d$ the sites where they anticommute; after four layers $m\le12$ and $m+d\le14$. In the target state, stabilizers of weight at most ten use a single Pauli axis, because $C^\perp$ and $C$ have minimum distances 8 and 7. Two such stabilizers with different axes would need $m+d\ge15$, a contradiction. For this catalogue the code words of $C$ and $C^\perp$ were enumerated, the one-layer inequality was checked on all 256 two-site Pauli pairs and for 720 symplectic bases, Gülebay's published layers were propagated to the exact dual code, and the 56 instructions of issue #100 were matched to the Lean witness. The 17 Lean modules match the author's comparison logs; the build was not rerun. The Lean theorem covers the 23-wire depth result; the paper's general theorem and its 31-wire example lie outside it. [Paper, v1.0.0, commit f4828a3](https://github.com/ansonye42/golay-depth-five/blob/f4828a33fb342f7388dc00fabd3dbfb62d2e60ae/paper/golay-depth.pdf) and [Lean theorem](https://github.com/ansonye42/golay-depth-five/blob/f4828a33fb342f7388dc00fabd3dbfb62d2e60ae/Golay-Opt5/Proof/Solution.lean).`,
    residual: r`Can any depth achieve 42 CNOTs or fewer? Can five layers suffice with at most 44 CNOTs? Four layers cannot suffice (Ye), so five is the minimum depth. A lower bound must cover every allowed Clifford circuit. Together with matching constructions, such bounds would determine the attainable tradeoff.`,
    evidence: [{ kind: "preprint", role: "progress", lean: true, summary: "Four CNOT layers cannot prepare the Golay logical zero, even with arbitrary single-qubit Cliffords and any pairings: g(4) = ∞, so the minimum depth is five. Lean 4 proof of the 23-wire result with the five-layer witness; the bound and the witness were checked here with independent code; build not rerun; GitHub release v1.0.0, not peer reviewed.", url: "https://github.com/ansonye42/golay-depth-five/blob/f4828a33fb342f7388dc00fabd3dbfb62d2e60ae/paper/golay-depth.pdf", date: "2026-12-16" },
      { kind: "preprint", role: "progress", summary: "Zenodo record v1.0, Section 9.3 and supplement: 43 CNOTs in six layers and 45 in five, Hadamard gates then CNOTs; the OpenQASM files were checked here to prepare the logical zero exactly in cyclic coordinates.", url: "https://doi.org/10.5281/zenodo.24938991", date: "2026-12-07" },
      { kind: "preprint", role: "progress", summary: "Appendix A.4 gives the six two-qubit layers and reports a stabilizer-tableau check and a statevector comparison in cyclic coordinates.", url: "https://arxiv.org/abs/2610.35579v1", date: "2026-10-26", version: "v1" }],
    provenance: [{ summary: "Doherty et al. used reinforcement learning and tree search. Ganesan reports that Infinity Machine optimized their 44-gate circuit for depth.", url: "https://arxiv.org/abs/2610.35579v1" },
      { summary: "The contributor states in issue #100 that Claude (Anthropic) assisted with the literature search, the verification scripts and the writing; the Zenodo record says the circuits were found by computer search and carries no AI-use statement.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/100" },
      { summary: "Ye states in issue #140 that the author directed the project, selected the question and specified the verification and adversarial tests, that OpenAI GPT-6.3 Astra in Codex searched the literature, developed the proof, wrote the Lean formalization and verification code and drafted the manuscript and the submission, and that Gemini gave exploratory feedback; no external peer review is claimed.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/140" }],
    relations: [{ id: "A33", type: "related" }],
    refs: [
      { label: "Ye, 'Five CNOT layers are necessary and sufficient for the quantum Golay logical zero' (GitHub release v1.0.0, 16 December 2026; not peer reviewed)", url: "https://github.com/ansonye42/golay-depth-five/blob/f4828a33fb342f7388dc00fabd3dbfb62d2e60ae/paper/golay-depth.pdf" },
      { label: "Paetznick & Reichardt, 'Fault-tolerant ancilla preparation and noise threshold lower bounds for the 23-qubit Golay code', Quantum Information & Computation (2012)", url: "https://arxiv.org/abs/1106.2190" },
      { label: "Doherty et al., 'Fast stabilizer state preparation via AI-optimized graph decimation' (2026), Table I", url: "https://arxiv.org/abs/2603.17743" },
      { label: "Ganesan, 'Infinity Machine: a self-improving AI agent for research' (2026), Appendix A.4", url: "https://arxiv.org/abs/2610.35579v1" },
      { label: "Gülebay, 'State preparation and syndrome extraction for quantum error correction: exact CNOT counts for CSS states, measurements on superconducting processors, and schedules for bivariate bicycle codes' (Zenodo, 2026, v1.0), Section 9.3", url: "https://doi.org/10.5281/zenodo.24938991" },
    ] },
  { id: "A51", cat: "complexity", horizon: "sharp", status: "improved", reviewedAt: "2026-11-20",
    title: "Learning a local parent Hamiltonian from a ground state",
    statement: r`Can a polynomial-time quantum learner, given copies of the unique ground state $|\psi\rangle$ of an unknown geometrically local Hamiltonian, output a local Hamiltonian with a unique ground state close to $|\psi\rangle$? Resolve the gapped version, with bounded interaction strengths and an inverse-polynomial lower bound on the input and output gaps.`,
    definition: r`Fix a finite-dimensional lattice of $n$ qubits, a constant interaction radius and a bounded number of terms per site. The unknown Hamiltonian is $H=\sum_a h_a$, with $\|h_a\|\leq1$, unique ground state $|\psi\rangle$ and promised gap at least $\Delta>0$. The learner receives independent copies of $|\psi\rangle$, but no evolution oracle for $H$. It must output a classical description of $\widehat H$ with bounded local terms and constant interaction radius, whose unique ground state $|\widehat\psi\rangle$ satisfies $\tfrac12\||\widehat\psi\rangle\langle\widehat\psi|-|\psi\rangle\langle\psi|\|_1\leq\varepsilon$. Require time and copies polynomial in $n,\Delta^{-1},\varepsilon^{-1}$, and an output gap at least inverse polynomial in these parameters.

This is a precise gapped benchmark for [Tang's first question](https://ewintang.com/blog/2025/04/22/open/). The output gap is an additional explicit benchmark requirement; uniqueness excludes the trivial zero Hamiltonian. Different Hamiltonians may have the same ground state, so recovering the original coefficients is unnecessary.`,
    progress: r`Yu and Wei show that sufficiently accurate local reduced density matrices determine a unique gapped ground state robustly. Their overlapping-tomography bounds give polynomial copy complexity for constant locality and an inverse-polynomial gap, without an efficient general reconstruction algorithm. [Lemma 4.2 and Corollary 4.3](https://arxiv.org/abs/2303.08938v2).

Kim, Kim and Ranard give polynomial-time circuit-learning algorithms for states obtained from product states with constant-depth local circuits, including an ancillary-state extension, and for specified locally extendible topological states on a disk. The latter include the toric code with uniform boundary conditions. Their hypotheses do not cover arbitrary unique gapped local ground states. A learned preparation circuit is also a different output from the local parent required here. [Theorems 1 and 5, discussion and appendices](https://arxiv.org/abs/2410.23544v3).`,
    residual: r`Find a learner for the stated class, or establish a computational obstruction under a specified complexity assumption and copy-access model. A polynomial-size description of the unknown Hamiltonian and polynomial statistical information do not by themselves make its reconstruction efficient.`,
    evidence: [{ kind: "published", role: "progress", summary: "Quantum 2270 (2026): efficient circuit learning for invertible states with a finite-depth promise and for specified locally extendible topological states; no general gapped-ground-state parent learner.", url: "https://arxiv.org/abs/2410.23544v3", date: "2026-11-05", version: "v3" }],
    provenance: [{ summary: "Kim, Kim and Ranard disclose using Claude Opus 5.5 for editing and correcting errors; they attribute the ideas to the authors and take responsibility for the content.", url: "https://arxiv.org/abs/2410.23544v3", version: "v3" }],
    relations: [{ id: "A28", type: "related" }, { id: "B2", type: "related" }, { id: "M7", type: "related" }],
    refs: [
      { label: "Tang, 'Some open problems', 22 April 2025, Question 1 and glossary", url: "https://ewintang.com/blog/2025/04/22/open/" },
      { label: "Yu & Wei, 'Learning marginals suffices!' (2023 preprint, v2)", url: "https://arxiv.org/abs/2303.08938v2" },
      { label: "Kim, Kim & Ranard, 'Learning State Preparation Circuits for Quantum Phases of Matter', Quantum 2270 (2026; arXiv v3)", url: "https://arxiv.org/abs/2410.23544v3" },
    ] },
  { id: "A52", cat: "complexity", horizon: "sharp", status: "improved", reviewedAt: "2026-12-02",
    title: "Hamiltonian learning with a fixed minimum evolution time",
    statement: r`Can an unknown geometrically local Hamiltonian on $n$ qubits be learned with polynomial total evolution time when every query to its dynamics must last at least a fixed constant $T>0$? Can the precision dependence be improved to $\mathrm{poly}(n)/\varepsilon$, up to logarithms, while keeping $T$ independent of both $n$ and $\varepsilon$?`,
    definition: r`On a fixed finite-dimensional lattice, write $H=\sum_a\lambda_a P_a$ in a known basis of nonidentity Pauli products of bounded support and diameter, with bounded degree and $\max_i\sum_{a:i\in\mathrm{supp}(P_a)}|\lambda_a|\leq1$. Fix the unobservable identity coefficient to zero. A query applies the channel $\rho\mapsto e^{-iHt}\rho e^{iHt}$ at any chosen real duration $t\geq T$; known controls, ancillas and measurements between queries are allowed. Estimate every coefficient to additive error $\varepsilon$ with probability at least $2/3$, in polynomial computation time. The dynamical resource is $t_{\mathrm{tot}}=\sum_j t_j$. [Tang, Question 4 and glossary](https://ewintang.com/blog/2025/04/22/open/).

The lower bound on each duration still allows fine control of its value. Restricting times to multiples of a fixed clock interval, or giving only one fixed evolution, imposes additional assumptions.`,
    progress: r`The FOCS 2024 workshop asks the question with all durations above 100 in fixed interaction units; Tang's 2025 account distinguishes polynomial total time from the stronger inverse-precision target. [Workshop, page 10](https://jerryzli.github.io/focs2024-slides/open_questions.pdf).

Shin, Lee and Oh report a learner with arbitrary fixed $T$ and inverse-precision scaling for logarithmically many nonzero Pauli terms. Their globally normalized model assumes $\|H\|\leq1$. For polynomial sparsity $m$, their theorem trades $T=\Theta(m^{-1/K})$ against a polynomial cost for fixed $K$; taking $K$ of order $\log m$ yields constant minimum duration with quasipolynomial cost. Section VII explicitly leaves the polynomial-cost, arbitrary-fixed-$T$ problem open. The norm normalization must be tracked when comparing these bounds with an extensive lattice Hamiltonian. [Theorems 1–2 and Section VII](https://arxiv.org/abs/2604.27838v1).`,
    residual: r`Obtain polynomial time for general bounded-degree local systems at fixed $T$ in the stated interaction units, or prove a lower bound excluding it. Then determine whether inverse-precision total evolution time is attainable. Time-dependent cancellation controls inserted inside a query would change the access model.`,
    evidence: [{ kind: "preprint", role: "progress", summary: "Arbitrary fixed minimum duration is compatible with Heisenberg scaling for logarithmic Pauli sparsity under global norm normalization; polynomial sparsity retains a duration-versus-cost tradeoff.", url: "https://arxiv.org/abs/2604.27838v1", date: "2026-04-30", version: "v1" }],
    relations: [{ id: "A28", type: "related" }, { id: "O9", type: "related" }],
    refs: [
      { label: "Tang, 'Some open problems', 22 April 2025, Question 4 and glossary", url: "https://ewintang.com/blog/2025/04/22/open/" },
      { label: "Chen, Cotler, Huang, Li & Tang, 'Some Open Problems in Quantum Learning', FOCS workshop, 27 October 2024, p. 10", url: "https://jerryzli.github.io/focs2024-slides/open_questions.pdf" },
      { label: "Shin, Lee & Oh, 'Heisenberg-limited Hamiltonian learning without short-time control' (2026 preprint, v1)", url: "https://arxiv.org/abs/2604.27838v1" },
    ] },
  { id: "A53", cat: "complexity", horizon: "incremental", status: "improved", reviewedAt: "2026-11-20",
    title: "Quantum query–space tradeoffs for collision and element distinctness",
    statement: r`Determine the optimal tradeoff between oracle queries and memory for general quantum algorithms that find a collision in a random function or solve element distinctness. In particular, do the tight collision-search tradeoffs proved for algorithms symmetric under relabelling of the output alphabet extend to unrestricted algorithms?`,
    definition: r`An evaluation query maps $|x,y\rangle$ to $|x,y+f(x)\bmod N\rangle$. For random collision search, $f:[N]\to[N]$ is uniform and the output is a pair $x\ne x'$ with $f(x)=f(x')$, with constant success probability. Count queries $Q$ and all retained workspace $S$ in qubits, including retained classical records. For element-distinctness search, require such a pair on every noninjective input $f:[n]\to[n^2]$. The corresponding decision problem asks only whether a pair exists. Aaronson's original question also includes distinguishing injective from two-to-one functions under that promise. [Problem 3](https://arxiv.org/abs/2109.06917v1).

Memory that stores classical data but can be queried in superposition is a distinct implementation resource from a fully coherent quantum table. Any comparison must specify which memory is counted and how it is accessed.`,
    progress: r`Without a memory restriction, collision and element-distinctness decision have optimal query exponents $1/3$ and $2/3$. Aaronson asks whether these advantages can be retained with small memory. [Section 3](https://arxiv.org/abs/2109.06917v1).

Magniez and Zur prove $Q=\Omega(N^{1/3})$ and $Q^2S=\Omega(N\log N)$ for random collision search under label symmetry. For element-distinctness search they obtain $Q=\Omega(n^{2/3})$ and $Q^2S=\Omega(n^2\log n)$. Suitable implementations of the standard algorithms match these bounds. Their extension to intermediate measurements requires a corresponding conditional symmetry property. [Theorem 4.19, Corollary 4.20 and Section 5](https://arxiv.org/abs/2609.10808v2).`,
    residual: r`Remove the symmetry restriction, or find an asymmetric algorithm that improves the tradeoff. Naively storing a random permutation to symmetrize an algorithm can consume the very memory being bounded. Establish decision tradeoffs in their own right: converting a decision algorithm to collision search need not preserve a small-space bound.`,
    evidence: [{ kind: "preprint", role: "progress", summary: "Tight random-collision and element-distinctness search tradeoffs under label symmetry; Section 1.4 explicitly leaves unrestricted algorithms open.", url: "https://arxiv.org/abs/2609.10808v2", date: "2026-10-02", version: "v2" }],
    provenance: [{ summary: "Magniez and Zur attribute the connection between collision-free compressed databases and arrangement graphs, via the deletion map, to ChatGPT 5.3; they also disclose AI use for supplementary checks, editing and discussing ideas.", url: "https://arxiv.org/abs/2609.10808v2", version: "v2" }],
    relations: [{ id: "A23", type: "related" }],
    refs: [
      { label: "Aaronson, 'Open Problems Related to Quantum Query Complexity', ACM Trans. Quantum Comput. 2(4), 14 (2021), Problem 3", url: "https://arxiv.org/abs/2109.06917v1" },
      { label: "Magniez & Zur, 'Tight Time-Space Lower Bounds for Collision Finding and Element Distinctness under Label Symmetry' (2026 preprint, v2)", url: "https://arxiv.org/abs/2609.10808v2" },
    ] },

  { id: "A54", cat: "complexity", horizon: "sharp", status: "claimed-solved", reviewedAt: "2026-12-14",
    claimStanding: [
      ["Claim", "Full solution: $\\mathsf{qq\\text{-}StoqAM}_1=\\mathsf{qq\\text{-}QAM}=\\mathsf{QIP}(2)=\\mathsf{QIP}=\\mathsf{PSPACE}$ (Yupan Liu, arXiv:2611.31236, v1 23 November 2026, v2 11 December 2026, Theorem 1.1)."],
      ["Publication", "Single-author arXiv preprint, v2 of 11 December 2026; not peer reviewed."],
      ["Our reading", "Version 1 read in full and its proof checked line by line on 26 November 2026 (Lemmas 3.6–3.8, Theorem 4.4, Appendix A, and the Molina–Watrous product rule it uses), with no gap found. Version 2 read on 14 December 2026: these are now Lemmas 3.7–3.9 and Theorem 4.2, unchanged in substance; constant soundness now comes from the new gap-amplification Corollary 3.3 (checked), and the new Section 5 (one-qubit reply) was read but not checked line by line."],
      ["Lean", "Not formalized."],
      ["Independent assessment", "None found."],
    ],
    title: "Two-message quantum interactive proofs: QIP(2) versus PSPACE",
    statement: r`Does every problem in $\mathsf{PSPACE}$ have a two-message quantum interactive proof system, that is, does $\mathsf{QIP}(2)=\mathsf{PSPACE}$? Since $\mathsf{QIP}=\mathsf{PSPACE}$, this asks whether every quantum interactive proof can be parallelized to two messages.`,
    definition: r`**Two-message quantum interactive proofs.** On input $x$, a polynomial-time quantum verifier prepares a state on a message register and a private register, sends the message register to a computationally unbounded prover, receives the prover's quantum reply, and measures the reply together with its private register. $\mathsf{QIP}(2)$ is the class of promise problems with such a protocol of completeness $2/3$ and soundness $1/3$ ([Jain, Upadhyay and Watrous, Section 3.1](https://arxiv.org/abs/0905.1300v1)). More generally, $\mathsf{QIP}(m)$ allows $m$ messages, the prover sending the last, so $\mathsf{QIP}(1)=\mathsf{QMA}$.

Three messages already give quantum interactive proofs their full power: every quantum interactive proof can be parallelized to three messages, and $\mathsf{QIP}(3)=\mathsf{QIP}=\mathsf{PSPACE}$ ([Jain, Ji, Upadhyay and Watrous, Section 1](https://arxiv.org/abs/0907.4737v2)). Classical interactive proofs with a constant number of messages, by contrast, only reach $\mathsf{AM}\subseteq\Pi_2^{\mathsf p}$. The open inclusion is therefore $\mathsf{PSPACE}\subseteq\mathsf{QIP}(2)$. A restricted model is qq-QAM, in which the verifier's only message consists of halves of EPR pairs, called quantum public coins ([Kobayashi, Le Gall and Nishimura](https://arxiv.org/abs/1312.4673v2)); a protocol of this type is in particular a two-message quantum interactive proof.`,
    progress: r`- Watrous (January 1999; journal version in Theor. Comput. Sci. 292 (2003)) gives every $\mathsf{PSPACE}$ language a three-message quantum interactive proof with one-sided, exponentially small error. The prover sends a superposition of sum-check transcripts, and the verifier tests that the random challenges were not used ahead of time ([arXiv:cs/9901015](https://arxiv.org/abs/cs/9901015v1), Theorem 1).
- Jain, Upadhyay and Watrous (May 2009; FOCS 2009) prove $\mathsf{QIP}(2)\subseteq\mathsf{PSPACE}$ with a parallel matrix multiplicative-weights algorithm for the semidefinite program of the optimal acceptance probability ([arXiv:0905.1300](https://arxiv.org/abs/0905.1300v1)). Among $\mathsf{QIP}(0)=\mathsf{BQP}$, $\mathsf{QIP}(1)=\mathsf{QMA}$, $\mathsf{QIP}(2)$ and $\mathsf{QIP}(3)=\mathsf{QIP}$, they describe $\mathsf{QIP}(2)$ as “the most mysterious”; its known lower bounds then included $\mathsf{QSZK}\subseteq\mathsf{QIP}(2)$.
- Jain, Ji, Upadhyay and Watrous (July 2009; J. ACM 58, 30 (2011)) extend the method to $\mathsf{QIP}=\mathsf{PSPACE}$ ([arXiv:0907.4737](https://arxiv.org/abs/0907.4737v2)).
- Kobayashi, Le Gall and Nishimura (December 2013; SIAM J. Comput. 48, 865 (2019)) introduce qq-QAM, prove that Close Image to Totally Mixed is complete for it, and classify constant-message quantum Arthur–Merlin games with classical or quantum public coins: a quantum message anywhere before the last two messages gives $\mathsf{PSPACE}$, and every other type collapses to qq-QAM, $\mathsf{QAM}$ or its classical-message variant ([arXiv:1312.4673](https://arxiv.org/abs/1312.4673v2), Theorems 2 and 7). They call the characterization of two-message quantum interactive proofs “one of the main open problems in this field” and ask whether qq-QAM has any upper bound better than $\mathsf{QIP}(2)$.
- Liu and Vidick (September 2026; v3 of 9 October 2026) prove that $\mathsf{QIP}(2)$ and qq-QAM achieve perfect completeness, through an exact-half calibration, an EPR-pair completion and a new endpoint-inward turn-halving transformation ([arXiv:2609.15926](https://arxiv.org/abs/2609.15926v3), Theorems 1.1 and 1.2).`,
    claim: r`**Yupan Liu, [“Two messages suffice for quantum interactive proof systems”](https://arxiv.org/abs/2611.31236v2)** (arXiv:2611.31236, v1 23 November 2026, v2 11 December 2026), Theorem 1.1.

What it claims:
- $\mathsf{qq\text{-}StoqAM}_1=\mathsf{qq\text{-}QAM}=\mathsf{QIP}(2)=\mathsf{QIP}=\mathsf{PSPACE}$. Every quantum interactive proof can therefore be parallelized to two messages. The verifier sends only halves of EPR pairs, accepts honest provers with certainty, and then verifies stoquastically: $|0\rangle$ and $|+\rangle$ ancillas, Toffoli, CNOT and $X$ gates, and a single Hadamard-basis measurement.
- The new direction is $\mathsf{PSPACE}$-hardness of Close Image to Uniform, a classical special case of Close Image to Totally Mixed. Given a sampler $S(u,r)$ with a uniform seed $r$, decide whether some input distribution makes the output exactly uniform, or every input distribution leaves it at total-variation distance at least $\eta$. The reduction from true quantified Boolean formulas builds the sampler from single transitions of the sum-check protocol with degree reduction over $\mathbb F_q$, with $T+1=O(|\Phi|^2)$ rounds and $q=8(T+1)$. For a false formula, every input distribution stays at distance at least $\tfrac{1}{32(T+1)^2}$ (Lemma 3.9).
- In the protocol, the verifier undoes the sampler on the prover's reply and runs a SWAP test of the seed and output registers against $|+\rangle^{\otimes m_+}|0\rangle^{\otimes m_{\rm out}}$. Its soundness is $1-\eta^2/2$ (Theorem 4.2). Taking $k=O(1/\eta^2)$ independent copies of the sampler amplifies the gap of Close Image to Uniform to any constant (Corollary 3.3), which gives soundness $47/72\le2/3$; parallel repetition with a single final SWAP test is also proved (Lemma A.1).
- Version 2 adds $\mathsf{qc\text{-}QAM}[2]=\mathsf{qq\text{-}QAM}[1]=\mathsf{PSPACE}$ (Theorem 1.3, Theorems 5.1–5.4): perfect completeness with a one-qubit reply and soundness $1-\Omega(n^{-40})$. Liu notes that this inverse-polynomial gap cannot be made constant unless $\mathsf{BQP}=\mathsf{PSPACE}$.
- Consequences stated in the paper: a trichotomy for constant-message quantum Arthur–Merlin games with classical or quantum public coins, in which a quantum message anywhere before the last one gives $\mathsf{PSPACE}$; and two-message proofs with quantum public coins are strictly stronger than with classical public coins unless the counting hierarchy collapses.

Caveats:
- A single-author preprint, not peer reviewed; no independent assessment was found. Hence “Claimed solved” rather than “Solved”.
- Lemmas 3.6–3.8, Theorem 4.4 and Appendix A of version 1 (Lemmas 3.7–3.9, Theorem 4.2 and Appendix A in version 2) were reread line by line for this catalogue, and no gap was found. Section 5 of version 2 has not been checked line by line. Appendix A relies on the product rule of Molina and Watrous for the maximum probability of a prescribed outcome ([arXiv:1104.1140](https://arxiv.org/abs/1104.1140v2), Section 4), whose proof was also checked; the trichotomy follows from Theorem 1.1 and Theorem 7 of Kobayashi, Le Gall and Nishimura. This is not an independent expert assessment.
- The upper bound $\mathsf{QIP}(2)\subseteq\mathsf{PSPACE}$ is the known one. The perfect completeness of Liu and Vidick enters only as a convention for qq-QAM, since the new protocol is perfectly complete by construction.`,
    residual: r`If the claim holds, two messages suffice, with perfect completeness, quantum public coins and stoquastic verification, and the question is settled. What remains is independent assessment of the proof. Liu recalls that the two-message class with classical public coins, $\mathsf{QAM}$, lies in $\mathsf{BP}\cdot\mathsf{PP}$, so $\mathsf{QAM}=\mathsf{PSPACE}$ would collapse the counting hierarchy; the exact power of $\mathsf{QAM}$ is a separate question.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claimed proof of qq-StoqAM_1 = qq-QAM = QIP(2) = QIP = PSPACE: PSPACE-hardness of Close Image to Uniform via a sum-check sampler, and a perfectly complete two-message stoquastic protocol with quantum public coins. Single-author preprint, pending assessment.", url: "https://arxiv.org/abs/2611.31236v2", date: "2026-11-23", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Perfect completeness for QIP(2) and qq-QAM (and for QMA over the gate set H, X, Toffoli, S), via a new endpoint-inward turn-halving transformation; does not place PSPACE in QIP(2).", url: "https://arxiv.org/abs/2609.15926v3", date: "2026-10-09", version: "v3" },
      { kind: "published", role: "progress", summary: "SIAM J. Comput. 48, 865 (2019): qq-QAM defined, Close Image to Totally Mixed qq-QAM-complete, and constant-message quantum Arthur–Merlin games classified into PSPACE, qq-QAM, QAM and its classical-message variant; the power of qq-QAM and QIP(2) left open.", url: "https://arxiv.org/abs/1312.4673v2", date: "2014-09-16", version: "v2" },
    ],
    provenance: [
      { summary: "Liu discloses that large language model tools were used interactively at all stages, from exploratory research to the final exposition and writing, with access to OpenAI models through the ChatGPT for Academic Researchers program; the author takes sole responsibility for all claims and proofs.", url: "https://arxiv.org/abs/2611.31236v2", version: "v2" },
      { summary: "Liu and Vidick make the same disclosure for the perfect-completeness paper: large language model tools at all stages, with access to OpenAI models through the ChatGPT for Academic Researchers program.", url: "https://arxiv.org/abs/2609.15926v3", version: "v3" },
    ],
    relations: [{ id: "A4", type: "related" }, { id: "A9", type: "related" }, { id: "A31", type: "related" }],
    refs: [
      { label: "Liu, 'Two messages suffice for quantum interactive proof systems' (2026 preprint, v2)", url: "https://arxiv.org/abs/2611.31236v2" },
      { label: "Liu & Vidick, 'Achieving perfect completeness for one- and two-message quantum proof systems' (2026 preprint, v3)", url: "https://arxiv.org/abs/2609.15926v3" },
      { label: "Kobayashi, Le Gall & Nishimura, 'Generalized Quantum Arthur–Merlin Games', SIAM J. Comput. 48, 865–902 (2019)", url: "https://arxiv.org/abs/1312.4673v2" },
      { label: "Jain, Ji, Upadhyay & Watrous, 'QIP = PSPACE', J. ACM 58, 30 (2011)", url: "https://arxiv.org/abs/0907.4737v2" },
      { label: "Jain, Upadhyay & Watrous, 'Two-message quantum interactive proofs are in PSPACE', FOCS 2009, pp. 534–543", url: "https://arxiv.org/abs/0905.1300v1" },
      { label: "Watrous, 'PSPACE has 2-round quantum interactive proof systems' (1999 preprint; journal version 'PSPACE has constant-round quantum interactive proof systems', Theor. Comput. Sci. 292, 575–588 (2003))", url: "https://arxiv.org/abs/cs/9901015v1" },
      { label: "Molina & Watrous, 'Hedging bets with correlated quantum strategies', Proc. R. Soc. A 468, 2614–2629 (2012)", url: "https://arxiv.org/abs/1104.1140v2" },
    ] },
  // Added 30 November 2026.
  { id: "A55", cat: "complexity", horizon: "sharp", status: "claimed-solved", reviewedAt: "2026-12-09",
    claimStanding: [
      ["Claim", "$\\exp(c_1\\varepsilon^{-1/2})\\le R(\\varepsilon)\\le\\exp(c_2\\varepsilon^{-1/2})$, so $\\log R(\\varepsilon)=\\Theta(\\varepsilon^{-1/2})$, with fair stand-alone protocols using $\\tfrac72\\log_2(1/\\varepsilon)+O(1)$ qubits of honest memory (Qiu and Gu, 8 December 2026)."],
      ["Publication", "arXiv preprint, v1; not peer reviewed."],
      ["Our reading", "Main text and the 32-page supplement read in full on 9 December 2026. The reduction to Miller's model, the point-game identities, the second moment of the new profile, the weight bounds of the finite point game, the grid error budget and the scheduling were checked; no gap was found. Miller's lower bound and the validity criterion of Arora, Roland, Vlachou and Weis are used without reproof."],
      ["Lean", "None."],
      ["Independent assessment", "None."],
    ],
    title: "Number of messages for quantum weak coin flipping",
    statement: r`In two-party quantum weak coin flipping, Alice and Bob want opposite outcomes; an honest run outputs each outcome with probability $1/2$, and a protocol has bias $\varepsilon$ if neither party can force its preferred outcome with probability above $1/2+\varepsilon$ against an honest opponent. Let $R(\varepsilon)$ be the least number of messages of a protocol with bias at most $\varepsilon$, with finite but unrestricted quantum registers. Mochon's protocols and the construction of Aharonov, Chailloux, Ganz, Kerenidis and Magnin give $R(\varepsilon)\le(1/\varepsilon)^{O(1/\varepsilon)}$, and Miller proves $R(\varepsilon)\ge\exp(\Omega(\varepsilon^{-1/2}))$. Determine the order of $\log R(\varepsilon)$ as $\varepsilon\to0$.`,
    definition: r`**Weak coin flipping** is the cryptographic task of agreeing on a random bit between distrustful parties who want opposite outcomes. Classically it is impossible without computational assumptions, and strong coin flipping has quantum bias at least $1/\sqrt2-1/2$ (Kitaev), but Mochon showed that quantum weak coin flipping can reach any bias $\varepsilon>0$. The analysis runs through Kitaev's point games, which turn protocols into sequences of moves on finitely supported functions on the plane.

Aharonov, Chailloux, Ganz, Kerenidis and Magnin give an explicit derivation of Mochon's result with $O(\log 1/\varepsilon)$ qubits and $(1/\varepsilon)^{O(1/\varepsilon)}$ messages, and write that “it remains an open question to find a simpler construction that possibly also uses a smaller number of rounds” ([arXiv:1402.7166](https://arxiv.org/abs/1402.7166v1); SIAM J. Comput. 45 (2016)). Miller asks “How many rounds of quantum communication are needed to achieve a particular bias $\varepsilon$?” and answers with an exponential lower bound ([arXiv:1909.10103](https://arxiv.org/abs/1909.10103v2), Theorem 8.2; STOC 2020). Arora, Roland, Vlachou and Weis list the round complexity among the unanswered optimality questions ([arXiv:2402.15855](https://arxiv.org/abs/2402.15855v2); TheoretiCS 2025).`,
    progress: r`- Aharonov, Chailloux, Ganz, Kerenidis and Magnin (2014) make Mochon's protocols explicit, with $(1/\varepsilon)^{O(1/\varepsilon)}$ messages, and prove that a valid point game with $O(\|h\|\Gamma^2/\varepsilon^2)$ transitions converts into a protocol ([arXiv:1402.7166](https://arxiv.org/abs/1402.7166v1)).
- Miller (2019) proves that every protocol with bias $\varepsilon$ uses at least $\exp(\Omega(\varepsilon^{-1/2}))$ messages ([arXiv:1909.10103](https://arxiv.org/abs/1909.10103v2), Theorem 8.2).
- Arora, Roland, Vlachou and Weis (2024) give explicit unitaries for Mochon's point games, without a new round bound ([arXiv:2402.15855](https://arxiv.org/abs/2402.15855v2)).
- Qiu and Gu (8 December 2026) claim the matching upper bound $R(\varepsilon)\le\exp(O(\varepsilon^{-1/2}))$ ([arXiv:2612.13231](https://arxiv.org/abs/2612.13231v1); see the claim below).`,
    claim: r`**Xingze Qiu and Jinfu Gu, “Optimal Round Complexity of Quantum Weak Coin Flipping with Logarithmic Space”** ([arXiv:2612.13231v1](https://arxiv.org/abs/2612.13231v1), 8 December 2026).

What it claims:
- $\exp(c_1\varepsilon^{-1/2})\le R(\varepsilon)\le\exp(c_2\varepsilon^{-1/2})$ for constants $c_1,c_2>0$, so $\log R(\varepsilon)=\Theta(\varepsilon^{-1/2})$; equivalently, the optimal bias with $T$ messages is $\Theta((\ln T)^{-2})$.
- The protocols are fair, finite-dimensional and stand-alone, and use at most $\tfrac72\log_2(1/\varepsilon)+O(1)$ qubits of honest memory.
- The method replaces Mochon's profile by a fourth-power Chebyshev–Jackson profile whose second moment decays as $3/(4n^2)$, realizes it as a finite time-independent point game of total weight $e^{O(n)}$, and compiles it by catalytic scheduling into a protocol.

Caveats:
- An unrefereed preprint, hence “Claimed solved”. The lower bound is Miller's; the proof uses Miller's Theorem 8.2 and the strict-validity criterion of Arora, Roland, Vlachou and Weis without reproving them. The constants are not optimized.`,
    residual: r`If the claim holds, the order of $\log R(\varepsilon)$ is settled. Open are the existence and value of $\lim\sqrt{\varepsilon}\,\ln R(\varepsilon)$ and the optimal constants, lower bounds on the memory and trade-offs between messages and qubits, explicit transition operators for the new protocols, and composable or cheat-penalised versions of the task.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claims R(ε) ≤ exp(O(ε^{−1/2})) messages for bias ε, matching Miller's lower bound, with fair stand-alone protocols using (7/2)log₂(1/ε)+O(1) qubits of honest memory; Chebyshev–Jackson point-game profile and catalytic scheduling.", url: "https://arxiv.org/abs/2612.13231v1", date: "2026-12-08", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Every quantum weak coin-flipping protocol with bias ε uses exp(Ω(ε^{−1/2})) messages (Theorem 8.2). STOC 2020.", url: "https://arxiv.org/abs/1909.10103v2", date: "2020-01-02", version: "v2" },
      { kind: "preprint", role: "progress", summary: "Explicit derivation of Mochon's weak coin flipping with O(log 1/ε) qubits and (1/ε)^{O(1/ε)} messages; asks for a construction with fewer rounds. SIAM J. Comput. 45 (2016).", url: "https://arxiv.org/abs/1402.7166v1", date: "2014-02-28", version: "v1" },
    ],
    provenance: [],
    relations: [],
    refs: [
      { label: "Aharonov, Chailloux, Ganz, Kerenidis & Magnin, 'A simpler proof of existence of quantum weak coin flipping with arbitrarily small bias', SIAM J. Comput. 45 (2016)", url: "https://arxiv.org/abs/1402.7166" },
      { label: "Miller, 'The Impossibility of Efficient Quantum Weak Coin-Flipping', STOC 2020, pp. 916–929", url: "https://arxiv.org/abs/1909.10103" },
      { label: "Arora, Roland, Vlachou & Weis, 'Protocols for Quantum Weak Coin Flipping', TheoretiCS 4 (2025)", url: "https://arxiv.org/abs/2402.15855" },
      { label: "Qiu & Gu, 'Optimal Round Complexity of Quantum Weak Coin Flipping with Logarithmic Space' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.13231v1" },
    ] },
  // Added 1 December 2026.
  { id: "A56", cat: "complexity", horizon: "sharp", status: "claimed-solved", reviewedAt: "2026-12-09",
    claimStanding: [
      ["Claim", "$p_8^*(\\psi)=m_3(\\psi)$ for every pure $\\psi$: Butler proves the matching upper bound $p_8^*\\le m_3$, which Zhang's protocol attains (issue #103, 8 December 2026)."],
      ["Publication", "GitHub manuscript with an exact enumeration program and a partial Lean file, commit fb02f92; not on arXiv, not peer reviewed."],
      ["Our reading", "Manuscript read in full on 9 December 2026 and the reduction to logical Pauli measurement trees checked step by step. The enumeration program was read against the manuscript and replayed: every count and the table of 193 root matrices are reproduced. The weight $\\tfrac76m_3$ of the input on the subspace $M$ was checked, Zhang's protocol was simulated independently (success exactly $m_3$, compressed effect $\\tfrac67\\Pi_M$), and 965 sampled terminal tests were rechecked with an independent dense implementation without a mismatch."],
      ["Lean", "Only the root matrix inequalities and the tree induction are formalized; the physical reduction and the completeness of the enumeration are not. No badge."],
      ["Independent assessment", "None."],
    ],
    title: "Optimal eight-copy universal concentration into a CCZ state",
    statement: r`Given eight copies of an unknown pure qubit state $\psi$ with Bloch vector $(x,y,z)$, a protocol fixed independently of $\psi$ may use stabilizer ancillas, Clifford unitaries, Pauli measurements with classical feedforward, and discarding, with no magic catalyst. Every accepted branch must output exactly $|\mathrm{CCZ}\rangle=2^{-3/2}\sum_{b\in\{0,1\}^3}(-1)^{b_1b_2b_3}|b\rangle$ after its prescribed correction, for every pure input. Let $p_8^*(\psi)$ be the supremum of the success probability over such protocols and $m_3(\psi)=(1-x^6-y^6-z^6)/2$. Rizzo and Leone prove $\tfrac23m_3(\psi)\le p_8^*(\psi)\le\tfrac76m_3(\psi)$. Determine $p_8^*(\psi)$ for every pure $\psi$.`,
    definition: r`**Universal magic state concentration** asks for one stabilizer protocol, chosen without knowing the input, that turns a few copies of an unknown pure non-stabilizer qubit into an exact target magic state; the protocol may fail, and must fail on stabilizer inputs. Exact concentration to a $T$ state is impossible, so the natural target is the three-qubit $|\mathrm{CCZ}\rangle$, which suffices for universal computation by state injection. Rizzo and Leone show that the success probabilities are governed by the linearized order-three stabilizer Rényi entropy $M_3^{\mathrm{lin}}(\psi)=m_3(\psi)$ ([arXiv:2608.13376](https://arxiv.org/abs/2608.13376v2)). Six copies are the minimum, and their six-copy protocol, with success probability $\tfrac13m_3$, is optimal. Eight copies give $\tfrac23m_3$, while the success probability of any protocol on $k$ copies, $6\le k\le9$, is at most $\tfrac{7(k-5)}{2(k+1)}m_3$, which is $\tfrac76m_3$ at $k=8$. In their Discussion they write: “The six-copy protocol is optimal, while optimality at eight copies remains open.” The QIQCOP Zoo poses the question whether $\tfrac23m_3$ is the eight-copy optimum.

The quantifiers matter. The protocol must be universal: optimizing a circuit for one known input is a different task. Catalytic protocols, other targets and other copy numbers are separate questions.`,
    progress: r`- Rizzo and Leone (13 August 2026; v2 of 30 September 2026) build the six- and eight-copy protocols, prove six-copy optimality and the bounds $\tfrac23m_3\le p_8^*\le\tfrac76m_3$, and show that for up to nine copies $m_3$ determines the success probability of every Clifford-invariant universal protocol ([arXiv:2608.13376](https://arxiv.org/abs/2608.13376v2), Theorems 5, 7 and 12, Propositions 4 and 5).
- Yuxuan Zhang (28 September 2026, manuscript v1.0) gives a fixed catalyst-free protocol with success probability exactly $m_3(\psi)$ for every pure $\psi$, which refutes the candidate optimum $\tfrac23m_3$ ([manuscript](https://yuxuanzhang1995.github.io/assets/pdf/agentic/eight-copy-ccz-concentration.pdf)). It measures $X^{\otimes8}$ and $Z^{\otimes8}$, rejects the outcome $(+1,+1)$, and in each of the three remaining sectors uses further Pauli measurements and explicit Clifford decoders; nine accepted branches each capture $\tfrac27$ of a sector direction, so the protocol keeps $\tfrac67\cdot\tfrac76m_3=m_3$. For the $T$-type state this gives $4/9$, against $8/27$ for the candidate and the upper bound $14/27$. Zhang shows that no continuation of the rejected branch of this tree can reach $|\mathrm{CCZ}\rangle$; this concerns refinements of that tree, not all protocols, and the manuscript leaves the value of $p_8^*$ open.
- Xavier Butler (8 December 2026, GitHub manuscript and verification package) proves the matching computer-assisted upper bound, so that $p_8^*(\psi)=m_3(\psi)$ for every pure $\psi$ (see the claim below).`,
    claim: r`**Xavier Butler, “Optimal eight-copy universal concentration into a CCZ state”** (GitHub manuscript with enumeration program and partial Lean file, [commit fb02f92](https://github.com/PhantasticUniverse/formal-research/tree/fb02f9263255822527fe6db945a3c6e1c0d3b799/papers/a56-eight-copy-ccz), 8 December 2026; submitted in [issue #103](https://github.com/jpbruneton/open_quantum_problems/issues/103)).

What it claims:
- Every successful branch of an allowed protocol reduces to a tree of logical Pauli measurements on the eight input qubits that ends in a rank-five stabilizer code annihilating the six stabilizer tensor powers and mapping the symmetric subspace $\mathrm{Sym}^8$ onto a line with the Pauli spectrum of $|\mathrm{CCZ}\rangle$.
- An exact enumeration of these codes up to permutations of the inputs (3,120 classes), followed by pruning in the Loewner order up the measurement graph, gives $\Pi_ME\,\Pi_M\le\tfrac67\Pi_M$ for every success effect $E$, where $M$ is the three-dimensional part of $\mathrm{Sym}^8$ orthogonal to the stabilizer tensor powers. Since $\|\Pi_M\psi^{\otimes8}\|^2=\tfrac76m_3(\psi)$, every protocol succeeds with probability at most $m_3(\psi)$, which Zhang's protocol attains; its compressed effect is exactly $\tfrac67\Pi_M$.
- As a side result, the relaxation to completely stabilizer-preserving instruments reaches $\tfrac76m_3$, so the bound uses the operational restrictions of the problem.

Caveats:
- An unrefereed GitHub manuscript, hence “Claimed solved”. The reduction to measurement trees and the completeness of the enumeration are proved in the manuscript and implemented in code; the Lean file checks only the root matrix inequalities and the tree induction.
- The upper bound is Butler's; the attaining protocol is Zhang's.`,
    residual: r`If the claim holds, the eight-copy value is settled: $p_8^*(\psi)=m_3(\psi)$. The optimal success probability for nine or more copies, catalytic protocols, other target states and asymptotic rates are separate questions.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claims the matching upper bound p₈* ≤ m₃ by reduction to logical Pauli measurement trees, exact enumeration of the 3,120 terminal code classes and Loewner-order pruning; with Zhang's protocol, p₈* = m₃. Partial Lean formalization (root matrix inequalities and tree induction). GitHub manuscript; not peer reviewed.", url: "https://github.com/PhantasticUniverse/formal-research/tree/fb02f9263255822527fe6db945a3c6e1c0d3b799/papers/a56-eight-copy-ccz", date: "2026-12-08" },
      { kind: "preprint", role: "progress", summary: "Explicit nine-branch catalyst-free protocol attaining m₃(ψ) for every pure input, refuting the candidate optimum (2/3)m₃ and narrowing the window to m₃ ≤ p₈* ≤ (7/6)m₃. Manuscript v1.0 on the author's site, archived on Zenodo; not peer reviewed.", url: "https://yuxuanzhang1995.github.io/assets/pdf/agentic/eight-copy-ccz-concentration.pdf", date: "2026-09-28" },
      { kind: "preprint", role: "progress", summary: "Six- and eight-copy universal CCZ concentration protocols with success probabilities m₃/3 and (2/3)m₃; six copies minimal and optimal; upper bound (7/6)m₃ at eight copies, whose optimality is left open.", url: "https://arxiv.org/abs/2608.13376v2", date: "2026-09-30", version: "v2" },
    ],
    provenance: [
      { summary: "Zhang's project page states that the protocol was found in round 46 of an AI-assisted campaign, that the manuscript discloses AI assistance, an isolated internal AI review and independent checks, that K-Dense's Scientific Agent Skills guided the evidence record and writing, and that external specialist review remains unconfirmed.", url: "https://yuxuanzhang1995.github.io/agentic-research/eight-copy-ccz-concentration/" },
      { summary: "Butler states in issue #103 that the research was directed by him and that OpenAI Codex (GPT-6 family) developed and wrote up the upper bound and the side result on stabilizer-preserving instruments, implemented the exact enumeration and verification, formalized the algebraic certificate in Lean and revised the archive after a source audit; Codex consulted the public catalogue record and the cited literature.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/103" },
    ],
    relations: [{ id: "A39", type: "related" }, { id: "A24", type: "related" }],
    refs: [
      { label: "Rizzo & Leone, 'Universal magic state concentration' (2026 preprint, v2)", url: "https://arxiv.org/abs/2608.13376v2" },
      { label: "Yuxuan Zhang, 'Eight-copy universal CCZ concentration beyond the two-thirds candidate optimum' (manuscript v1.0, 28 September 2026; not peer reviewed)", url: "https://yuxuanzhang1995.github.io/assets/pdf/agentic/eight-copy-ccz-concentration.pdf" },
      { label: "Butler, 'Optimal eight-copy universal concentration into a CCZ state' (GitHub manuscript, commit fb02f92, December 2026; not peer reviewed)", url: "https://github.com/PhantasticUniverse/formal-research/tree/fb02f9263255822527fe6db945a3c6e1c0d3b799/papers/a56-eight-copy-ccz" },
    ] },
  // Added 9 December 2026 (issue #107).
  { id: "A57", cat: "complexity", horizon: "sharp", status: "improved", reviewedAt: "2026-12-09",
    title: "Rank of the average mixing matrix of a continuous-time quantum walk",
    statement: r`For a graph $G$ with adjacency matrix $A$ and spectral decomposition $A=\sum_r\theta_rE_r$, the average mixing matrix is $\widehat M=\sum_rE_r\circ E_r$, the time average of the matrix of transition probabilities $|(e^{itA})_{uv}|^2$. The open targets are, first, to show that $\widehat M$ has full rank whenever $G$ is a primitive distance-regular graph (Coutinho–Guo 2024, Open Problem 4.2), and second, to classify the connected graphs whose average mixing matrix has rank two. The finiteness question of Open Problem 4.1, whether only finitely many graphs have rank two, is answered negatively by the infinite family of issue #107 (see Progress).`,
    definition: r`**Average mixing.** The continuous-time quantum walk $e^{itA}$ on a graph never converges, but the probability of moving from $u$ to $v$ has a time average $\widehat M_{uv}=\lim_{T\to\infty}\frac1T\int_0^T|(e^{itA})_{uv}|^2\,dt$, and $\widehat M=\sum_rE_r\circ E_r$ is a doubly stochastic, positive semidefinite matrix. Its rank measures how much of the starting position the walk remembers on average: rank one means that the average forgets the start completely, which happens only for the path $P_2$, while full rank means that every starting vertex leaves a distinguishable average imprint.

Coutinho and Guo collect the question in “Selected open problems in continuous-time quantum walks”, Special Matrices 12 (2024), 20240025 ([doi:10.1515/spma-2024-0025](https://doi.org/10.1515/spma-2024-0025)). After recalling that rank one forces $P_2$, they write: “For rank 2, there is no known infinite family of graphs”, and pose Open Problem 4.1; Open Problem 4.2 asks for full rank in primitive distance-regular graphs. The numbering is that of the published version: the arXiv version ([arXiv:2404.02236v1](https://arxiv.org/abs/2404.02236v1)) does not contain the rank-two question and numbers the distance-regular question 4.1. A search here of all connected graphs on at most seven vertices finds rank two exactly for $P_3$, $P_4$, $C_4$, $K_4$ minus an edge and two graphs on six vertices.

On 9 December 2026 Jaime Nistal posted an AI-assisted note (OpenAI Codex; Lean verification pending; not peer reviewed) claiming that for every connected distance-regular graph of diameter $D$ the kernel of $\widehat M$ equals that of $A_D+k_DI$, where $A_D$ is the distance-$D$ adjacency matrix and $k_D$ its valency. The rank would then be $n$ minus the number of bipartite components of the distance-$D$ graph, and every primitive distance-regular graph on at least three vertices would have full rank ([n1stal/conjecture-lab, commit eebcfda](https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum/distance-regular-average-mixing-rank)). Each step was checked by hand here, and the rank formula was confirmed on 29 distance-regular graphs.`,
    progress: r`Open Problem 4.1 is answered by the rank-two families below, pending independent assessment; Open Problem 4.2 is claimed in an unpublished note (see Definition), and the classification of rank-two graphs is open.

- Bowei Liu (9 December 2026; submitted in [issue #107](https://github.com/jpbruneton/open_quantum_problems/issues/107)) answers Open Problem 4.1 negatively: for every $j\ge3$ a connected graph on $4^j$ vertices has simple spectrum and an average mixing matrix of rank exactly two, so infinitely many connected graphs have rank two ([Zenodo, v1.0](https://doi.org/10.5281/zenodo.24995075)). The graphs are obtained from a 64-vertex seed by repeated lifting, and the eigenvectors come in two-dimensional blocks whose squared entries give $\widehat M=\frac1n(J+\rho\,\sigma\sigma^{T})$ for the all-ones matrix $J$, a fixed vector $\sigma$ and a constant $\rho>0$; an arithmetic argument on traces and discriminants modulo powers of two keeps the spectrum simple at every level. The statement is formalized in Lean 4 (problem41 at [commit 1be84bf](https://github.com/boweiliu0428/quantum-walks-lean/blob/1be84bfdcb20f56bbc8d6220fccc42e5aab1b5f9/QuantumWalks/Results.lean#L60)); static inspection found no sorry or added axiom, and the build was not rerun here. The simple spectrum was checked here exactly for $j=3,\dots,11$, and the rank directly on 64, 256 and 1,024 vertices, reproducing $\rho=0.37694\ldots$ for the seed.
- Nistal (GitHub note, 9 December 2026, about seven hours after Liu's submission) gives another infinite family with rank two, on $32\cdot4^r$ vertices, by the same mechanism; it was rebuilt here for $r=1,2$ ([note at commit eebcfda](https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum/rank-two-average-mixing)).`,
    residual: r`Open Problem 4.1 is answered if Liu's construction holds, and Open Problem 4.2 is claimed answered in an unpublished note; both await independent assessment. A characterization of the connected graphs whose average mixing matrix has rank two remains open, as does a description of the graphs of small rank beyond the known families.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "For every j ≥ 3, a connected graph on 4^j vertices with simple spectrum and average mixing matrix of rank exactly two: infinitely many rank-two graphs, answering Open Problem 4.1; formalized in Lean 4 (not rebuilt here). Zenodo manuscript; not peer reviewed.", url: "https://doi.org/10.5281/zenodo.24995075", date: "2026-12-09" },
      { kind: "preprint", role: "progress", summary: "A second infinite family of rank-two graphs on 32·4^r vertices, posted after Liu's submission; AI-assisted, Lean pending; GitHub note, not peer reviewed.", url: "https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum/rank-two-average-mixing", date: "2026-12-09" },
    ],
    provenance: [
      { summary: "Liu states in issue #107 that ChatGPT and Claude assisted in deriving the constructions, drafting the mathematical proofs, writing the Lean formalization and example checkers, preparing the manuscript and checking references.", url: "https://github.com/jpbruneton/open_quantum_problems/issues/107" },
      { summary: "Nistal states that both notes are AI-assisted research with OpenAI Codex, audited twice internally, with provisional novelty and Lean verification pending.", url: "https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum" },
    ],
    relations: [{ id: "A35", type: "related" }, { id: "A36", type: "related" }],
    refs: [
      { label: "Coutinho & Guo, 'Selected open problems in continuous-time quantum walks', Special Matrices 12 (2024), 20240025, Section 4", url: "https://doi.org/10.1515/spma-2024-0025" },
      { label: "Liu, 'Polynomial-size graphs with perfect state transfer and graphs with rank-two average mixing' (Zenodo manuscript v1.0 and Lean repository, commit 1be84bf, 9 December 2026; not peer reviewed)", url: "https://doi.org/10.5281/zenodo.24995075" },
      { label: "Nistal, 'Infinitely many connected rank-two average-mixing graphs' (GitHub note, commit eebcfda, 9 December 2026; not peer reviewed)", url: "https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum/rank-two-average-mixing" },
      { label: "Nistal, 'Complete average-mixing rank theorem for distance-regular graphs' (GitHub note, commit eebcfda, 9 December 2026; not peer reviewed)", url: "https://github.com/n1stal/conjecture-lab/tree/eebcfdab4e76113bfa763c7e354c2314f2d5df1b/research/2026-12-09-quantum/distance-regular-average-mixing-rank" },
    ] },

  { id: "A58", cat: "complexity", horizon: "sharp", status: "claimed-solved", reviewedAt: "2026-12-15",
    claimStanding: [
      ["Claim", "Essayag and Zabokritskiy claim that for every cap $c\\ge2$, finding the unique marked point of a table of size $N=2^n$, or only its first bit, has quantum algebraic query complexity $\\Theta(\\sqrt N)$ over any finite family of finite fields, and that a Merlin–Arthur verifier certifying the absence of a mark with an $s$-bit proof needs $T$ queries with $(s+1)T=\\Omega(N)$ (arXiv:2612.20916v1, Theorem “Quantum search” and the appendix)."],
      ["Publication", "arXiv preprint, v1 of 13 December 2026; not peer reviewed."],
      ["Our reading", "Introduction, Preliminaries, the locality lemma, the degree bound, the search lower bound, the Merlin–Arthur bound, the concluding remarks and the appendix read on 15 December 2026; the lower-bound chain (locality of uniform multiquadratic extensions, then the polynomial method on the averaged acceptance probability, then the approximate degree of the bounded first-bit problem) was followed step by step. The source of Aaronson and Wigderson was read in full."],
      ["Lean", "None."],
      ["Independent assessment", "None."],
    ],
    title: "Quantum search with an algebraic extension oracle",
    statement: r`Let $A:\{0,1\}^n\to\{0,1\}$ be a Boolean table with $N=2^n$ entries. In the algebraic query model of Aaronson and Wigderson, an algorithm may query, in superposition, an extension $\tilde A_{\mathbb F}:\mathbb F^n\to\mathbb F$ of $A$ over each finite field $\mathbb F$, a polynomial of degree at most $c$ in each variable that agrees with $A$ on $\{0,1\}^n$ and is otherwise chosen by an adversary, separately for each field; a query adds the answer to an answer register, and the algorithm must succeed with probability at least $2/3$ for every table and every allowed choice of extensions. For $c\ge2$, does a bounded-error quantum algorithm need exponentially many queries in $n$ to find the marked point of a table with one mark? Does a Merlin–Arthur verifier with a proof of polynomial length need exponentially many queries to certify that no point is marked?`,
    definition: r`**Algebrization** is the barrier of Aaronson and Wigderson for proof techniques that, like the proofs of $\mathsf{IP}=\mathsf{PSPACE}$, use the arithmetization of a Boolean oracle $A$. An inclusion $\mathcal C\subseteq\mathcal D$ algebrizes if $\mathcal C^A\subseteq\mathcal D^{\tilde A}$ for every oracle $A$ and every low-degree extension $\tilde A$ of $A$ over the finite fields; a separation algebrizes if $\mathcal C^{\tilde A}\not\subseteq\mathcal D^A$ for all such pairs. Oracle results of the form $\mathcal C^A\not\subseteq\mathcal D^{\tilde A}$ rest on lower bounds in the corresponding query model, where the algorithm may evaluate the extension outside the Boolean cube.

The simplest case shows why the degree cap matters. With $c=1$ the extension of a table is unique, its multilinear extension, and over a field with more than two elements a single query at a point with one coordinate equal to $1$ and the others outside $\{0,1\}$ reveals a bit of the marked address; over a field of characteristic other than two, the value at $(1/2,\dots,1/2)$ is $2^{-n}\sum_zA(z)$, an observation of Juma, Kabanets, Rackoff and Shpilka reported by Aaronson and Wigderson. With $c=2$ the adversary has room to hide the mark, and Aaronson and Wigderson prove exponential lower bounds for deterministic and randomized search. Their quantum and Merlin–Arthur lower bounds concern Disjointness, through communication complexity. In their open problems they ask: “Can we show that a $\mathsf{BQP}^{\tilde A}$ or $\mathsf{MA}^{\tilde A}$ machine needs exponentially many queries to the extension oracle $\tilde A$ (rather than just to $A$ itself), just to find a Boolean point $x$ such that $A(x)=1$?” In the Introduction they note that communication methods show that Disjointness needs exponentially many queries to $\tilde A$, “but not that finding a Boolean $x$ with $\tilde A(x)=1$ does”.

The statement above completes a model that Aaronson and Wigderson leave partly implicit: they define the quantum measure by analogy with the deterministic one and fix no query operator. The additive answer register and the bounded-error requirement are the formalization of Essayag and Zabokritskiy. For Merlin–Arthur, finding a mark is trivial, since Merlin can send the address; certifying absence is the meaningful version. The same open problem asks for the corresponding results over the integers; that classical question is not part of this entry.`,
    progress: r`- Aaronson and Wigderson (Electronic Colloquium on Computational Complexity report TR08-005, February 2008) introduce extension oracles and algebraic query complexity, prove that with multiquadratic extensions deterministic search needs exactly $2^n$ queries over every field and randomized search $\Omega(2^n)$ queries over every finite field, derive $\mathsf{NP}^A\not\subseteq\mathsf{P}^{\tilde A}$ and $\mathsf{NP}^A\not\subseteq\mathsf{BPP}^{\tilde A}$ for the natural search language, and obtain $\mathsf{NP}^A\not\subseteq\mathsf{BQP}^{\tilde A}$ and $\mathsf{coNP}^A\not\subseteq\mathsf{MA}^{\tilde A}$ only for Disjointness with multilinear extensions, from the quantum and Merlin–Arthur communication lower bounds of Razborov and Klauck ([ECCC TR08-005](https://eccc.weizmann.ac.il/report/2008/005/), Theorems 4.4, 4.9, 5.3, 5.4 and 5.11). Over the integers they prove only a deterministic bound $\Omega(\sqrt{2^n/s})$ for queries of bit length at most $s$, which yields no oracle separation because the answers of their adversary polynomial grow with the number of queries (Theorem 6.10).
- Essayag and Zabokritskiy (13 December 2026) claim the tight quantum bound over finite fields (see the claim below).`,
    claim: r`**Isaac Barouch Essayag and Aryeh Lev Zabokritskiy (Yohananov), “Quantum Search With Polynomial Extensions Over Finite Fields”** ([arXiv:2612.20916](https://arxiv.org/abs/2612.20916v1), v1, 13 December 2026).

What it claims:
- For every cap $c\ge2$, finding the unique marked point and learning only its first bit both have quantum algebraic query complexity $\Theta(\sqrt N)$, uniformly over the nonempty finite set of fields used; queries outside the cube save at most a constant factor over Grover's algorithm. The explicit bounds are $\sqrt{N/56}$ for the first bit and $\sqrt{N/10}-1/2$ for search, against at most $2\lfloor(\pi/4)\sqrt N\rfloor$ queries.
- The proof draws a uniform multiquadratic extension independently in each field. Locality: the joint law of the answers at $k$ fixed points depends on at most $k$ table entries, whose addresses depend only on the points. With the polynomial method of Beals, Buhrman, Cleve, Mosca and de Wolf, the averaged acceptance probability of a $T$-query algorithm becomes a polynomial of degree at most $2T$ bounded on the whole cube, so $T$ is at least half the bounded approximate degree. The first-bit problem has approximate degree $1$ but bounded approximate degree at least $\sqrt{N/14}$.
- A computable oracle $A$ with one mark per length and a computable extension of individual degree at most two over every finite field give $\mathsf{UP}^A\cap\mathsf{coUP}^A\not\subseteq\mathsf{BQP}^{\tilde A}$; hence neither $\mathsf{UP}\cap\mathsf{coUP}\subseteq\mathsf{BQP}$ nor $\mathsf{NP}\cap\mathsf{coNP}\subseteq\mathsf{BQP}$ algebrizes.
- Merlin–Arthur: a randomized verifier that reads an $s$-bit proof and makes $T$ extension queries to certify that no point is marked needs $(s+1)T=\Omega(N)$, even when at most one point is marked; for polynomial $s$ this is $2^{\Omega(n)}$.
- Every $T$-query algorithm is simulated, for its final state averaged over the random extensions, with $2T(T+1)$ standard queries.

Caveats:
- An unrefereed preprint, hence “Claimed solved”.
- The quantum model is the authors' formalization; they show that the bounds hold for any finite family of fields and every cap $c\ge2$, and that requiring the extensions to agree on a common subfield can break them.
- The integer case of the same open problem is outside the paper.`,
    residual: r`If the claim holds, quantum and Merlin–Arthur search with finite-field extension oracles of individual degree at least two are settled up to constants. Open: the integer analogue (Aaronson and Wigderson's question whether an adversary polynomial with answers of bounded bit length exists), whether $T$ extension queries can be simulated on average with $O(T)$ standard queries, which would give $\tilde Q_{\mathcal F,c}(f)=\Omega(Q(f))$ for every partial Boolean function $f$, and the optimal constants, including whether non-Boolean queries save any constant factor.`,
    evidence: [
      { kind: "preprint", role: "claimed-solution", summary: "Claims Θ(√N) quantum algebraic query complexity for unique search and for the first bit of the mark, for every degree cap c ≥ 2 over any finite family of finite fields, via locality of random multiquadratic extensions and the polynomial method; UP^A ∩ coUP^A ⊄ BQP^Ã for a computable pair; (s+1)T = Ω(N) for Merlin–Arthur certification of absence; O(T²) simulation of extension queries.", url: "https://arxiv.org/abs/2612.20916v1", date: "2026-12-13", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Introduces algebrization and algebraic query complexity; exponential deterministic and randomized lower bounds for search with multiquadratic extensions; quantum and Merlin–Arthur separations only for Disjointness with multilinear extensions; poses the quantum and Merlin–Arthur search question among its open problems.", url: "https://eccc.weizmann.ac.il/report/2008/005/", date: "2008-02-08" },
    ],
    provenance: [
      { summary: "Essayag and Zabokritskiy include no AI-use statement; its absence is not evidence of no AI use.", url: "https://arxiv.org/abs/2612.20916v1" },
    ],
    relations: [{ id: "A2", type: "related" }],
    refs: [
      { label: "Aaronson & Wigderson, 'Algebrization: A New Barrier in Complexity Theory' (ECCC TR08-005, 2008)", url: "https://eccc.weizmann.ac.il/report/2008/005/" },
      { label: "Essayag & Zabokritskiy, 'Quantum Search With Polynomial Extensions Over Finite Fields' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.20916v1" },
    ] },

  { id: "A59", cat: "complexity", horizon: "sharp", status: "open", reviewedAt: "2026-12-15",
    relations: [{ id: "A45", type: "related" }],
    title: "Finite-size QAOA on spin glasses never beats its thermodynamic limit",
    statement: r`(Khan, Boulebnane, Larson and Shaydulin 2026.) For the pure $q$-spin Gaussian spin glass $C_n(\boldsymbol\sigma)=(q\,n^{q-1})^{-1/2}\sum_{i_1,\dots,i_q=1}^nJ_{i_1\cdots i_q}\sigma_{i_1}\cdots\sigma_{i_q}$ with i.i.d. standard Gaussian couplings, let $\nu(p,n)=\frac1n\mathbb E_J\langle\boldsymbol\gamma,\boldsymbol\beta|\hat C_n|\boldsymbol\gamma,\boldsymbol\beta\rangle$ be the disorder-averaged energy density of depth-$p$ QAOA and $\nu_p=\lim_{n\to\infty}\nu(p,n)$. Conjecture: if $(\boldsymbol\gamma,\boldsymbol\beta)$ maximizes $\nu_p$, then $\nu(p,n)\le\nu_p$ for every $n$, so a finite system never outperforms the thermodynamic limit at these angles. Prove it for $p=1$ and every $q\ge3$, where $\nu(1,n)$ has an exact closed form, or for $p=2$ in the Sherrington–Kirkpatrick case $q=2$; or find a counterexample.`,
    definition: r`**QAOA** alternates the cost unitary $e^{-i\gamma_t\hat C_n}$ and the mixer $e^{-i\beta_t\sum_iX_i}$ on $|{+}\rangle^{\otimes n}$; a larger energy density is better. The authors expand $\nu(p,n)=\nu_p+c_1(p)/n+c_2(p)/n^2+\cdots$, with coefficients given by correlators of a single spin coupled to $p$ bosonic modes. The conjecture would follow at large $n$ from $c_1(p)<0$, but for $q\ge3$ the higher coefficients have mixed signs, so it is a statement about all $n$, not only about the leading correction. The authors state the conjecture without fixing the class of spin glasses or the range of $n$; this entry restricts it to pure models, where all their evidence lies.`,
    progress: r`- Khan, Boulebnane, Larson and Shaydulin (11 December 2026, v1) compute $c_1(p)<0$ for every pure $q$-spin model with $2\le q\le8$ and depth $p\le40$ (matrix-product-state simulation of the spin-boson system), the Sherrington–Kirkpatrick coefficients $c_2,c_3,c_4<0$ for $p\le9$, and an exact formula for $\nu(1,n)$ at any $n$ ([arXiv:2612.19258](https://arxiv.org/abs/2612.19258v1)). Statevector simulations at $n=10,20,30$ and $p\le40$, and the exact $p=1$ values, all lie below $\nu_p$. For the Sherrington–Kirkpatrick model at $p=1$ the formula gives $\nu(1,n)=\nu_1(1-1/n)e^{1/(2n)}<\nu_1$, so that case holds for every $n$.
- The expansion is proved to be asymptotic only for a sufficiently small total angle $\sum_t|\gamma_t|$, and to converge at $p=1$; its convergence for $p>1$ is itself conjectured by the authors.`,
    residual: r`Open for $q\ge3$ at $p=1$ (all $n$, where the $1/n$ coefficients change sign), for the Sherrington–Kirkpatrick model at every $p\ge2$, and in general. Mixed spin glasses are not covered by the evidence. A45 asks a question of the same shape, with fixed angles optimized for an infinite object, in a different setting and in the opposite direction.`,
    evidence: [
      { kind: "conjecture", role: "progress", summary: "Conjecture stated: at fixed depth and thermodynamic-optimal angles, the finite-size QAOA energy density of spin glasses never exceeds its infinite-size limit. Evidence: c1(p) < 0 for pure q-spin, 2 ≤ q ≤ 8, p ≤ 40 (MPS); SK c2–c4 < 0 for p ≤ 9; statevector data at n = 10, 20, 30 and exact p = 1 values all below the limit.", url: "https://arxiv.org/abs/2612.19258v1", date: "2026-12-11", version: "v1" },
    ],
    refs: [
      { label: "Khan, Boulebnane, Larson & Shaydulin, 'Finite-size corrections to the quantum approximate optimization algorithm on arbitrary order spin glasses' (2026 preprint, v1)", url: "https://arxiv.org/abs/2612.19258v1" },
    ] },

  { id: "A60",
    cat: "complexity",
    horizon: "sharp",
    status: "improved",
    reviewedAt: "2026-12-15",
    title: "Uniform average mixing of continuous-time quantum walks on paths",
    statement: r`For a graph with adjacency matrix $A$ on $n$ vertices, let $M(t)=e^{itA}\circ\overline{e^{itA}}$ be the matrix of transition probabilities of the continuous-time quantum walk. The graph has uniform average mixing if some Borel probability measure $\mu$ on time gives $\int M(t)\,d\mu(t)=\frac1nJ$, with $J$ the all-ones matrix: a walker read out at a random time drawn from $\mu$ is found at every vertex with probability $1/n$, whatever its starting vertex. For the path $P_{q-1}$, with eigenvalues $\theta_r=2\cos(r\pi/q)$, a parity collision is a pair of index pairs $(k,l)$, $(k',l')$ with the same Bohr frequency $\theta_k-\theta_l=\theta_{k'}-\theta_{l'}$ and $l-k\not\equiv l'-k'\pmod2$. Conjecture (Viren, 2026, Conjecture 1.5): for every $q\ge3$, $P_{q-1}$ has uniform average mixing if and only if no parity collision occurs. Parity collisions occur exactly when $6\mid q$ with $q\ge12$, $15\mid q$ or $21\mid q$, and they exclude uniform average mixing (Kang, 2026), so the open half is existence for all other $q$. All paths $P_n$ with $n\le66$ are classified; the smallest open case is $P_{67}$ ($q=68$).`,
    definition: r`**Uniform average mixing.** Under the long-time average of the walk, $P_2$ is the only graph that mixes uniformly, so the question is whether a well-chosen distribution of readout times, discrete or continuous, can spread the excitation uniformly for every initial vertex at once. Since $M(-t)=M(t)$, measures on $\mathbb R$ and on positive times give the same averages. Physically, $P_N$ is the single-excitation sector of a uniformly coupled $XY$ spin chain of $N$ spins, and a uniformly mixing law makes every site population exactly $1/N$ for every initial site. The averaged matrix depends on $\mu$ only through the coherences $\int\cos((\theta_r-\theta_s)t)\,d\mu(t)$.

Baptista, Coutinho and Marques introduced averages of mixing matrices under arbitrary sampling distributions, “Unexpected averages of mixing matrices”, [arXiv:2308.16378](https://arxiv.org/abs/2308.16378v1). After finding uniformly mixing distributions on $P_3$ and $P_4$, they ask “whether it is always possible for any path graph $P_n$ to find a sampling distribution $R$ for which $\widehat{M}_R$ is constant”, and in their open questions: “Is there always a sampling distribution that allows for uniform average mixing on $P_n$? We suspect the answer to this question to be positive, but we prefer to state no conjecture.” Kang's obstruction answers this question negatively, first at $P_{11}$. Viren's Conjecture 1.5, in “Uniform average mixing on paths: computer-assisted certificates and classification up to 63 vertices”, [arXiv:2612.12347](https://arxiv.org/abs/2612.12347v2), is the sharp form of the question: parity collisions would be the only obstruction.`,
    progress: r`- Baptista, Coutinho and Marques (2023) showed that the averaged mixing matrix under a sampling law $R$ equals $\widehat M+2\sum_{s<r}(E_r\circ E_s)\,\mathbb E[\cos((\theta_r-\theta_s)R)]$, proved trace bounds that exclude uniform average mixing on $K_n$ for $n\ge5$ and on $K_{m,n}$ for $m+n>7$, and found uniformly mixing laws on $P_3$ (a two-point law and Gaussians) and on $P_4$ (a convolution of four symmetric two-point laws) ([arXiv:2308.16378](https://arxiv.org/abs/2308.16378v1)).
- Kang (13 September 2026) proved that uniformity forces the coherences: every uniformly mixing measure on $P_N$ has $\int\cos((\theta_k-\theta_l)t)\,d\mu=-1/N$ when $l-k$ is even and $0$ when $l-k$ is odd. Hence a parity collision excludes uniform average mixing. Using the classification of vanishing sums of at most eight roots of unity, Kang shows that collisions occur exactly when $6\mid q$ with $q\ge12$, $15\mid q$ or $21\mid q$; the first case is $P_{11}$, where $\theta_1-\theta_5=\theta_3-\theta_6=\sqrt2$. When $q$ is a power of two, a prime or twice a prime, the positive eigenvalues are linearly independent over $\mathbb Q$, and a phase-ramp law on the torus combined with a convexity argument gives uniform average mixing with at most $\lfloor q/2\rfloor^2+1$ times, and also with a density; the proof is not constructive. Kang notes that these are the moduli of end-to-end pretty good state transfer, and that $P_{p-1}\square P_{p-1}$ has no uniform average mixing for primes $p\ge5$. The other moduli are left open ([arXiv:2609.14463](https://arxiv.org/abs/2609.14463v1)).
- Viren (8 December 2026; v2 10 December) proved uniform average mixing on $P_8$ ($q=9$), the first case outside Kang's families, with 17 rational times and positive weights certified by interval arithmetic in three independent implementations. Sixteen further paths up to $P_{56}$ were certified with Arb. Together with Kang's results this classifies every $P_n$ with $n\le63$: uniform average mixing holds exactly when no parity collision occurs. Viren also shows that the phase ramp fails at $q=9$, because $\theta_1=\theta_2+\theta_4$, and states Conjecture 1.5 ([arXiv:2612.12347](https://arxiv.org/abs/2612.12347v2)). The $P_8$ certificate was recomputed here: the 17-point law reproduces $\frac18J$ to $2\times10^{-31}$, the precision of the printed weights.
- The trureturing repository of The Omega Institute (10–11 December 2026; AI-generated with Codex CLI, Lean 4, not peer reviewed) proves uniform average mixing on $P_{p^a-1}$ for every odd prime $p$ and $a\ge2$, and on $P_{5p-1}$ for every prime $p\ge13$, each with at most $\lfloor N/2\rfloor^2+1$ distinct positive times and positive weights. These are the first infinite families outside Kang's, and they settle $q=65$, the smallest case left open by Viren ([PR #42974](https://github.com/the-omega-institute/trureturing/pull/42974), [PR #42965](https://github.com/the-omega-institute/trureturing/pull/42965), [PR #43092](https://github.com/the-omega-institute/trureturing/pull/43092)). For $P_8$ the repository proves that 16 times suffice and gives an explicit smooth density, a squared sinc window of width $1/1024$ times two nonnegative trigonometric factors, answering two questions of Viren ([PR #42586](https://github.com/the-omega-institute/trureturing/pull/42586), [PR #42641](https://github.com/the-omega-institute/trureturing/pull/42641)). The Lean statements were read here at the merge commits ([prime squares](https://github.com/the-omega-institute/trureturing/blob/c48f2fb3ea006fa96d859b2a83501da02024f713/D5/S3/Quantum/Dynamics/PathUniformMixing/PrimeSquareMixing.lean#L105), [higher prime powers](https://github.com/the-omega-institute/trureturing/blob/44acd17b17844b0e5d8a4f4bffa25f9ae7a78680/D5/S3/Quantum/Dynamics/PathUniformMixing/PrimePowerMixing.lean#L24), [$5p$](https://github.com/the-omega-institute/trureturing/blob/495bfcfb3c7e9987a052857ade71d3188f980db7/D5/S3/Quantum/Dynamics/PathUniformMixing/FivePrimeMixing.lean#L222)). They concern the exponential of the adjacency matrix of Mathlib's path graph. A static inspection of the files and their imports found no sorry, no added axiom and no native_decide, but the builds were not rerun. The moments of the explicit $P_8$ density were recomputed here and match the forced coherences to $3\times10^{-14}$.`,
    residual: r`Existence is open for every collision-free modulus outside Kang's families (powers of two, primes, twice primes), Viren's certificates, odd prime powers and $5p$ with $p\ge13$ prime. The open moduli below 100 are $q=68,69,70,76,77,80,87,88,91,92,93,98,99$, starting with the path $P_{67}$. A uniform construction for all collision-free $q$, or an obstruction other than parity collisions, would settle the conjecture. Also open: the minimum number of readout times for $P_8$ (at most 16 suffice), and which other graph families admit uniform average mixing. The non-existence half rests on Kang's unrefereed forced-coherence theorem, which has no formalization.`,
    evidence: [
      { kind: "preprint", role: "progress", summary: "Averages of mixing matrices under arbitrary sampling laws; no uniform average mixing on K_n (n ≥ 5) or K_{m,n} (m + n > 7); uniformly mixing laws on P_3 and P_4; asks whether every path admits one.", url: "https://arxiv.org/abs/2308.16378v1", date: "2023-08-31", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Forced coherences for every uniformly mixing law on P_{q−1}; parity collisions occur exactly when 6 | q (q ≥ 12), 15 | q or 21 | q, and exclude uniform average mixing; existence when q is a power of two, a prime or twice a prime. Unrefereed.", url: "https://arxiv.org/abs/2609.14463v1", date: "2026-09-13", version: "v1" },
      { kind: "preprint", role: "progress", summary: "Interval-arithmetic certificates of uniform average mixing on P_8 and sixteen further paths up to P_56; with Kang's results, classification of all P_n with n ≤ 63; Conjecture 1.5 (uniform average mixing if and only if no parity collision).", url: "https://arxiv.org/abs/2612.12347v2", date: "2026-12-10", version: "v2" },
      { kind: "preprint", role: "progress", lean: true, summary: "Uniform average mixing on P_{p²−1} for every odd prime p, with at most (N/2)² + 1 positive times; Lean 4 (merge commit c48f2fb, not rebuilt here); AI-generated, not peer reviewed.", url: "https://github.com/the-omega-institute/trureturing/pull/42974", date: "2026-12-10" },
      { kind: "preprint", role: "progress", lean: true, summary: "Uniform average mixing on P_{p^a−1} for every odd prime p and a ≥ 3; Lean 4 (merge commit 44acd17, not rebuilt here); AI-generated, not peer reviewed.", url: "https://github.com/the-omega-institute/trureturing/pull/42965", date: "2026-12-11" },
      { kind: "preprint", role: "progress", lean: true, summary: "Uniform average mixing on P_{5p−1} for every prime p ≥ 13, including P_64; Lean 4 (merge commit 495bfcf, not rebuilt here); AI-generated, not peer reviewed.", url: "https://github.com/the-omega-institute/trureturing/pull/43092", date: "2026-12-11" },
      { kind: "preprint", role: "progress", lean: true, summary: "P_8 has uniform average mixing under a positive law on at most 16 distinct positive times; exact minimum open. Lean 4 (merge commit 15e4497, not rebuilt here); AI-generated, not peer reviewed.", url: "https://github.com/the-omega-institute/trureturing/pull/42586", date: "2026-12-10" },
      { kind: "preprint", role: "progress", lean: true, summary: "Explicit smooth probability density on positive times giving uniform average mixing on P_8 (squared sinc window times two nonnegative trigonometric factors); moments recomputed here. Lean 4 (merge commit 7db4dfc, not rebuilt here); AI-generated, not peer reviewed.", url: "https://github.com/the-omega-institute/trureturing/pull/42641", date: "2026-12-10" },
    ],
    provenance: [
      { summary: "Kang's arXiv comment states: \"figures generated by LLM, Claude Opus5\". The paper itself contains no further AI-use statement.", url: "https://arxiv.org/abs/2609.14463v1", version: "v1" },
      { summary: "Viren's paper and code repository contain no AI-use statement; its absence is not evidence of no AI use.", url: "https://arxiv.org/abs/2612.12347v2", version: "v2" },
      { summary: "The trureturing pull requests on P_8 and 5p state that Codex CLI implemented the theorems, certificates and Lean formalizations and that independent Codex CLI contexts of the same model family reviewed them. The prime-power pull requests give only a Codex session identifier; their preregistration states that Codex CLI supported the proof implementation and independent review.", url: "https://github.com/the-omega-institute/trureturing/pull/43092" },
    ],
    relations: [
      { id: "A36", type: "related" },
      { id: "A57", type: "related" },
      { id: "A35", type: "related" },
    ],
    refs: [
      { label: "Baptista, Coutinho & Marques, 'Unexpected averages of mixing matrices' (2023 preprint, v1)", url: "https://arxiv.org/abs/2308.16378v1" },
      { label: "Kang, 'Arithmetic of Bohr frequencies governs uniform mixing in randomly timed quantum spin chains' (2026 preprint, v1)", url: "https://arxiv.org/abs/2609.14463v1" },
      { label: "Viren, 'Uniform average mixing on paths: computer-assisted certificates and classification up to 63 vertices' (2026 preprint, v2)", url: "https://arxiv.org/abs/2612.12347v2" },
      { label: "The Omega Institute, trureturing repository, pull requests #42974 and #42965 (odd prime powers) and #43092 (5p) (GitHub, merged 10–11 December 2026)", url: "https://github.com/the-omega-institute/trureturing/pull/43092" },
      { label: "The Omega Institute, trureturing repository, pull requests #42586 (16 times) and #42641 (explicit density) for P_8 (GitHub, merged 10 December 2026)", url: "https://github.com/the-omega-institute/trureturing/pull/42641" },
    ] },
];
