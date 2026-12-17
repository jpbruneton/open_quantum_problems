# Literature update, 17 December 2026: issues #141 to #150 and the arXiv listing of 17 December

Nine external contributions were reviewed. Six of them change the catalogue's statuses or badges:

- A59 (finite-size QAOA inequality) becomes Claimed solved and Lean verified. Brett Kuprel gives a depth-one counterexample (issue #142); the step from the circuit to the exact formula is on paper.
- A52 (Hamiltonian learning with a fixed minimum evolution time) becomes Claimed solved, without the badge (Kuprel, issue #144).
- A60 (uniform average mixing on paths) becomes Claimed solved and Lean verified, with four claimed solutions: Quantum4242 (27 November and 16 December), soorig (13 December, finite laws), vinnor (15 December) and Kuprel (16 December, issue #147). The badge rests on Kuprel's theorem. The entry created on 16 December had missed the first three.
- Proposal PN6 (three-copy SLD attainability) receives the Lean verified badge for finite POVMs at $\theta=0$ (Ximing Wang, issue #148).
- New entry N23 (quantum membership of the Gazi et al. equality box), Claimed solved, no Lean (Zach Sparks, issue #141).
- New entry E37 (LOCC discrimination of three maximally entangled states), Improved, reformulated as Nathanson's question (Nazeeh Abdul-Hadi, issue #150).

Two record progress without a status change: A43 stays open with its statement clarified (Kuprel, issue #143), and A57 stays Improved, Jaime Nistal keeping priority (Kuprel, issue #146). One is declined: issue #149 on M6, whose model lies inside known stability theorems and whose interval was published earlier by Grover.

From the arXiv listing, PE1 (PPT-cubed) and E20 (locking of distillable entanglement and key) become Claimed solved, R4 (3D Ising scaling limit) moves from open to Improved, and a new entry N24 (single-copy genuine multipartite nonlocality of pure states) is Claimed solved and Lean verified, on Yu-Xuan Zhang's earlier Zenodo claim. C11 is corrected to version 2 of Mao and Fang.

A new submission rule takes effect today: every Lean verified entry is closed to further proofs of the same statement, and other claimed-solved entries accept only submissions with a new approach or new results. Entry pages now say so automatically.

This is an AI-assisted technical review, not an independent human expert assessment. Each issue and each candidate paper was audited in a separate AI agent session, with written notes and independent replay scripts. This session checked the catalogue decisions against those notes, the integration logs and the sources. No Lean build was rerun.

## Decision

| Source | Target | Change | Formal scope |
| --- | --- | --- | --- |
| Zach Sparks (falsIF.ai), research note at 6c48867 in zpsparks2026/falsifai-quantum-correlations (issue #141) | **N23 (new)** | Claimed solved: the Gazi et al. box $p_N$ is quantum exactly when it is local, $N\le13$ | No Lean; no badge |
| Brett Kuprel, oqm-a59 at 4978282 (issue #142) | A59 | Open → Claimed solved (counterexample at $p=1$, $q=10^{12}$, $n=15\,400\,000$); restricted questions in the residual | Lean 4 from the source's exact formula, Eqs. (56)–(57); circuit-to-formula step on paper. **Lean verified** (maintainer, 17 December); not rebuilt |
| Kuprel, oqm-a43 at 0c25a63 (issue #143) | A43 | Progress; statement clarified (clause (ii) read for a large $B$–$C$ interface); stays open | Lean for the literal refutation of clause (ii); not a resolution, no badge |
| Kuprel, oqm-a52 at 87a3954 (issue #144) | A52 | Improved → Claimed solved; Yuxuan Zhang's manuscript of 1 October credited for the paired-Choi readout | Lean for the ideal protocol; gate synthesis and bit complexity on paper, so no badge |
| Kuprel, oqm-a57 at b4097af (issue #146) | A57 | Progress (second proof of Open Problem 4.2, rank-two criterion); stays Improved; Nistal keeps priority | Lean for both theorems; status not claimed solved, no badge |
| Kuprel, oqm-a60-general at df9d5d9 (issue #147), with Quantum4242, soorig and vinnor | A60 | Improved → Claimed solved, four claimed solutions; entry corrected for the missed antecedents | `A60.uniform_average_mixing_iff_parity`: full statement for Borel laws. **Lean verified** on Kuprel's theorem; not rebuilt |
| Ximing Wang, justsomepaper at 9afaf29 (issue #148) | PN6 (proposal) | Lean verified; status unchanged (Claimed solved) | `pn6_physical_main`: finite POVMs at $\theta=0$; CI run 50077999740; not rebuilt |
| AKF-0, heisenberg-bilayer-gap at 0b266cd (issue #149) | M6 | Declined: no catalogue change | Complete Lean formalization of its own theorem, read statically; not relevant to M6 |
| Nazeeh Abdul-Hadi, open-mathematics at a74b354 (issue #150) | **E37 (new)** | Improved: Nathanson's LOCC question for $d\ge4$, message count as secondary target; $d=4$ with at most three messages recorded as progress | Lean for compactness and supporting lemmas only; no badge |

## Issue #141, new entry N23: the Gazi et al. equality box at 14 to 17 settings (Zach Sparks)

Gazi, Chatterjee, Karmakar, Patra, Banik and Das Bhowmik (arXiv:2610.41448v1, read in full) study the box $p_N(00,01,10,11\mid x,y)=\tfrac1{17}(\delta_{xy},3-\delta_{xy},3-\delta_{xy},11+\delta_{xy})$ with $N$ binary-output settings per party. They show that it is almost quantum for every $N$, local exactly for $N\le13$ and outside the commuting-operator set for $N\ge18$, and write on p. 19: "Whether it is quantum for 14 ≤ N ≤ 17 is left open." The sequential bound (S44) of Chaturvedi and Pawłowski (arXiv:2611.21371v1) reads $(m+2)/17\le1$ on $m$ settings of $p_N$, which excludes $N\ge16$. That reduction is the contributor's, not made in their paper, and was checked here. So 14 and 15 were open in the literature.

The note (README at commit 6c48867, the single commit of an open pull request, read in full) claims that $p_N$ is not quantum for any $N\ge14$, in every model up to commuting operators with arbitrary binary POVMs. For commuting effects with averages $A=\frac1N\sum_iP_i$, $B=\frac1N\sum_jQ_j$ and $C=\frac1N\sum_iP_iQ_i$, two parallel-sum bounds and a spectral inequality give

$$AB+t^2(I-A-B)-2t(1-t)C\ge0\qquad(0\le t\le1).$$

In a state this reads $r+t^2w-2td\ge0$, hence $d^2\le rw$, with no zero entries assumed. On $p_N$, $d^2-rw=(N-13)/(289N)$, and at $t=1/13$ the linear witness is $(13-N)/(221N)<0$ for $N\ge14$. A 17-label shared-randomness model realizes $p_N$ for $N\le13$.

What was checked:

- every step of the operator proof, by hand;
- the scalar inequality and its two coefficient identities, symbolically;
- the witness values exactly for $N\le40$, and the local model for $N\le13$;
- the operator inequality on 15,000 random tensor-product models and by adversarial local minimization, with no negative value;
- `verify.cjs`, whose output is identical to the recorded one;
- the NPA level-2 certificate at $N=14$ posted in the pull request on 16 December, replayed and re-evaluated with an independent word reduction: same negative value, a second exact proof of exclusion at $N=14$.

The noise-radius and one-sided-relaxation supplements in later comments were not audited.

Chaturvedi and Pawłowski's Supplementary S1–S4, skimmed by the first audit, were then read in full from the e-print, with exact checks of the level-two certificate $s_2=7/424$, the interpolation weights and the normalization bounds. The catalogue cites only (S44), proved self-containedly in S5.1. The paper carries no AI-use statement.

No antecedent was found in the watched repositories, the Palomar Registry or later arXiv listings. Catalogue: new entry N23 (nonlocality, sharp), Claimed solved, with a claimStanding panel, three evidence items, the contributor's AI-use statement and the Gazi et al. statement. No Lean, so no badge.

## Issue #142, A59: a depth-one counterexample (Brett Kuprel)

Khan, Boulebnane, Larson and Shaydulin (arXiv:2612.19258v1) conjecture that at fixed depth $p$, with angles optimized in the thermodynamic limit, the finite-size QAOA energy density $\nu(p,n)$ never exceeds $\nu_p$. Kuprel's manuscript (four pages, read in full) and Lean project claim that for the pure ordered-tuple Gaussian $q$-spin glass at $p=1$, with $q=10^{12}$ and $n=15\,400\,000$, a global maximizer $(\gamma,\beta)$ of $\nu_1$ over $\mathbb R^2$ has $\nu_1>0$ and $\nu(1,n)>1.01\,\nu_1$.

The witness has $q>n$. The source allows it: its Section II.A sums over ordered tuples "including tuples with repeated sites", and neither the conjecture nor the entry restricts $n$. At this size, most factors of each term cancel in pairs and the cost behaves like a random energy model, while the limit $n\to\infty$ at fixed $q$ is the pure $10^{12}$-spin glass. The entry says plainly that the witness lies in this degenerate regime.

What was checked:

- the Lean definitions `P`, `Mj`, `M` and `nu` against Eqs. (56)–(57) of the source, symbol by symbol, with $\varsigma_q^2=1/q$;
- Eqs. (56)–(57) against a Monte Carlo statevector simulation of the circuit with explicit couplings on all ordered tuples, in six cases with $q>n$: agreement within two standard errors;
- the witness, recomputed independently to 60 digits: $\nu(1,n)/\nu_1=1.0216$ with $\gamma=2.42908$, and every rational bound of the proof holds;
- the author's `check_circuit.py` (90 small cases);
- the appendix that derives the formula from the circuit by Gaussian integration by parts, followed by hand.

Floating-point scans found no reversal for $q\le40$ and $n\le300$; the effect appears only for $q\gtrsim10^5$ and $q/n\gtrsim40$.

Lean (v4.33.0, Mathlib v4.33.0, read statically): `A59.refutation` is the negation of the $p=1$ branch for all $q\ge3$, with $\nu_1$ defined as the limit at fixed angles (`A59.nuOne_limit` proves that it exists) and maximization over all real angles; `A59.counterexample` gives the witness. No sorry, added axiom or native_decide. The energy is defined by the source's closed form, and the circuit-to-formula step stays on paper. The maintainer granted the Lean verified badge on 17 December, with that step stated in the badge note.

No antecedent was found. Catalogue: status Claimed solved, statusNote, claimStanding, claim field, progress bullet, one definition sentence on repeated sites, evidence, AI-use statement and reference. The residual keeps the questions that the witness does not touch: $n\ge q$, each fixed $q$ at large $n$ (in particular $3\le q\le8$, where all the authors' evidence lies), distinct-site couplings, the Sherrington–Kirkpatrick case at $p\ge2$, and general depth.

## Issue #143, A43: a size obstruction to clause (ii) of the Scrooge hypothesis (Kuprel)

The Scrooge hypothesis of Liu, McGinley, Schuster and Gosset (arXiv:2608.12255v1, p. 3) has two clauses; clause (ii) asserts $S_\infty(\rho_A)=\Omega(|\partial A|)$. After $B$ is measured, the state of $AC$ is pure, so $S_\infty(\rho_A)\le|C|$ for every circuit and every outcome. Kuprel takes $A$ the central $m^3\times m^3$ square of a $3m^3\times3m^3$ grid and $C$ an $m\times m$ corner square. Then $|\partial A|\ge m^3$ while $S_\infty(\rho_A)\le m^2$, although $l_C=m$ and the failure probability tends to zero. The Lean statements `A43.counterexample` and `A43.refutation` (commit 0c25a63, read statically) quantify over arbitrary amplitude arrays, so they cover Haar and Clifford circuits at every depth.

The family satisfies every stated condition, including the geometric conditions of Appendix B. It exploits a missing size condition, though. Every tripartition the authors use, in their numerics, in Lemma 1 and in the algorithm of Theorem 1, has a $B$–$C$ interface at least comparable to $\partial A$, and the argument does not reach those. Clause (i) is untouched.

This review observed a sharper form. $\rho_A$ is purified by the qubits of $C$ that $U_{AB}$ touches, the set $X$ of p. 3 of the paper, so $S_\infty(\rho_A)=O(d\,|\partial C|)$. A statevector replay confirmed rank exactly $2^{|X|}$ in a lightcone case. A large $C$ is therefore not enough for a non-vacuous clause (ii); the $B$–$C$ interface must be large.

Decision (maintainer): A43 stays open. The statement now says how clause (ii) is read, for tripartitions whose $B$–$C$ interface has $\Omega(|\partial A|)$ qubits, and credits the issue. Catalogue: progress bullet, evidence with `lean: true`, AI-use statement and reference. The residual is restricted to a large interface and mentions the $\min(|\partial A|,|\partial C|)$ version. No badge. No antecedent was found.

## Issue #144, A52: two long query times suffice (Kuprel)

A52 asks, after Tang's Question 4 and Shin, Lee and Oh, whether a Hamiltonian with a known basis of Pauli terms and per-site normalization can be learned in polynomial total time when every query lasts at least a fixed $T$, and in time $\mathrm{poly}(n)/\varepsilon$. The entry states that durations above $T$ may be finely controlled.

Kuprel's five-page manuscript (commit 87a3954, read in full) claims both questions. For $H=\sum_{a=1}^mx_a\sigma_a$ with known distinct Pauli strings and $|x_a|\le1$, only the durations $T=\lceil T_0\rceil+1$ and $T+h$, with $h=1/(64T(m+1)^2)$, are used, and the total evolution time is $O(T^5(m+1)^{10}\log(2/\varepsilon)/\varepsilon)$. Two compensated arms $B$ and $A$, with $AB^\dagger=e^{-hY}e^{hX}$ exactly, are repeated $r$ times on halves of maximally entangled pairs and compared by a controlled swap with a Pauli string. A two-sided recursion keeps $A^r(B^r)^\dagger$ within $rhd/8$ of $I+rh(X-Y)$ without commutativity, and the error halves at each stage.

What was checked:

- every estimate, rederived by hand: the readout formula, the recursion, the schedule $r_j=1+\lfloor2^j/K\rfloor$, the Chebyshev budget and the cost; no gap found;
- the author's `check_probe.py` (64 high-precision cases);
- an explicit statevector simulation of the two-register Hadamard test, which reproduces the readout formula to $6\times10^{-15}$;
- the adaptive learner, run with exact means plus worst-case errors at the allowed tolerance: the error halved at every stage in 18 runs, on up to three qubits and six terms, with $T$ up to 101.

Finite-shot sampling at the stated shot counts was not simulated.

The closest antecedent is Yuxuan Zhang's manuscript v1.0 of 1 October 2026 (author's site, read in full). It uses the same two-duration paired-Choi readout for the coarse estimate, for $m$-sparse Hamiltonians with $\|H\|\le1$ and unknown support. Its $T$-dependent constants do not reach A52's extensive normalization. Kuprel cites it accurately. The new step is the use of the readout at every refinement scale with separately powered arms. Shin–Tong (arXiv:2609.26596) and Cedillo Vayson de Pradenne, Cotler and Huang (arXiv:2606.05690) were seen only at abstract level and are not cited.

Lean: `A52.fixed_minimum`, `A52.robust` and `A52.read_stable` cover the ideal protocol: durations, accuracy, confidence, total time and robustness to bounded errors. The experiment enters only through its Born probability. Gate synthesis and the classical bit complexity, which the entry's "polynomial computation time" clause requires, are on paper. Decision (maintainer): Claimed solved, without the Lean verified badge.

Catalogue: statusNote, claimStanding, claim field, progress paragraphs for Zhang and Kuprel, two evidence items, two provenance items and two references. The residual keeps Tang's $O(1/\varepsilon)$ target without a system-size factor, clock-grid durations, unknown interaction structure under extensive normalization, ancilla-free and timing-robust protocols, and realistic constants; the prefactor is about $4\times10^{10}$.

## Issue #146, A57: a second proof for distance-regular graphs and a rank-two test (Kuprel)

Kuprel's six-page manuscript (commit b4097af, read in full) proves two theorems on the average mixing matrix $\widehat M$.

- A primitive distance-regular graph on $n\ne2$ vertices has $\mathrm{rank}\,\widehat M=n$, and $K_2$ has rank one. Centred ball indicators give a matrix $H$ with $LH=I+A_D/k_D-2J/n$, and a kernel vector must change sign across every pair at distance $D$, which primitivity rules out.
- Rank two holds exactly when the return profiles $((A^k)_{uu})_{k<n}$ are collinear and not all equal (simple spectrum), or when the vertices form exactly two strong-cospectrality classes (repeated eigenvalue). Structural consequences on p. 3 (multiplicity two, even classes, $P_3$ and $P_4$ as the only rank-two trees) are proved on paper.

Both proofs were rederived by hand without a gap. The author's `check.py` reproduced the recorded atlas. An independent script confirmed the criterion on all 1,252 graphs with at most seven vertices and full rank on 26 primitive distance-regular graphs up to 64 vertices, plus the Coxeter graph. For imprimitive graphs, Nistal's rank formula held in every case tested.

Priority: Jaime Nistal's note of 9 December (n1stal/conjecture-lab at eebcfda), already recorded in A57, states the stronger kernel equality, and its Section 5 contains the identity $LH=I+A_D/k_D-2J/n$ in spectral form. The rank-two criterion restates the Godsil–Guo–Sinkovic rank formula in the simple-spectrum case; the repeated-eigenvalue lemma is new. It decides rank two but does not describe the graphs, so the classification target is not met.

Decision: A57 stays Improved, with no badge, although `A57.primitive_rank` and `A57.rank_two` formalize both theorems from the spectral definition. Catalogue: one sentence after the Nistal paragraph, an updated opening sentence, a progress bullet, evidence with `lean: true`, AI-use statement and reference. The residual now asks for a structural description of the rank-two graphs. Godsil, Guo and Sinkovic (arXiv:1709.07907) were read only in §5 and §7 and are named without a citation.

## Issue #147, A60: four claimed solutions of Viren's conjecture (Kuprel, Quantum4242, soorig, vinnor)

A60 states Viren's Conjecture 1.5 (arXiv:2612.12347v2): for every $q\ge3$, the path $P_{q-1}$ has uniform average mixing under some Borel probability law on times if and only if no parity collision occurs, that is, unless $6\mid q$ with $q\ge12$, $15\mid q$ or $21\mid q$. Kang (arXiv:2609.14463v1) proved the necessity half.

Kuprel's issue gives a Lean 4 proof of the whole conjecture and lists three earlier proofs, without claiming priority. Reading them showed that the entry, created on 16 December (commit 6d77e7a) with "the smallest open case is $P_{67}$", had missed two claims public before that date. The priority search of 15 December covered only the trureturing repository. The four claims, in date order:

| Date (UTC) | Source | What it claims | Form |
| --- | --- | --- | --- |
| 27 November | Quantum4242, release v0.1.0 (commit 709df4e), anonymous | The full classification for Borel laws, with necessity taken from Kang; exact laws on at most $\lfloor N^2/4\rfloor+1$ points of any grid with algebraic step | Written candidate proof, with a detailed proof and an audit supplement |
| 13 December, 04:09 | soorig, `1D-spin-chain-UAM` at 5996a84 (commits signed Musung Kang) | `PathUAM.main`: uniform average mixing, absence of a parity collision and $q$ outside the forbidden classes are equivalent, for finite laws | Lean 4; covers existence for Borel laws, necessity for finite laws only |
| 15 December, 20:41 | vinnor, `proof-ledger` at 9489452, anonymous, published by a bot account | Both directions for Borel laws, with finitely many times | Written proof with an exact Python checker, no Lean |
| 16 December, 10:54 | Quantum4242, release v1.0.1 | Necessity reproved for Borel laws (25-page supplement); `PathUAM.Classification.uniform_average_mixing_iff` in divisibility form | Lean 4.36.0, frozen source; production build reported, independent kernel replay interrupted (exit code 143) |
| 16 December, 23:13 | Kuprel, `oqm-a60-general` at df9d5d9 (issue #147) | `A60.uniform_average_mixing_iff_parity` in the parity-collision form for Borel laws, with `A60.classification` and `A60.finite_realization` | Lean 4.33.0; recorded standard axioms and a `leanchecker` replay of all 54 modules |

All four works were read in full on 17 December:

- Quantum4242: the v0.1.0 paper, its detailed proof and third-audit supplement; the v1.0.1 paper, its 25-page supplement, the Lean statement in the CP514 archive, whose SHA-256 matches the release note, and the author's account of the verification;
- soorig: `PathUAM/Main.lean`, its definitions and the README;
- vinnor: the paper, the audit note and the checker, which was rerun;
- Kuprel: the 15-page manuscript, with pp. 5–12 rederived.

The checks below used no author code unless stated:

- An exact enumeration of the integer relations of weight at most ten among the eigenvalue coordinates reproduces every relation count of the three written censuses (Quantum4242, vinnor, Kuprel), at 13 odd moduli and in the 26 even parity groups that need finite checks.
- An independent implementation of the coefficient rule reproduces Kuprel's coefficient polynomials and all twenty certificate coefficients on p. 12, and Quantum4242's moment formulas and small-case margins at $q=25,33,35,39$.
- The collision moduli were recomputed in exact cyclotomic arithmetic for $3\le q\le210$: a collision exists exactly in the three classes (45 moduli).
- Kuprel's `check.py` and `crosscheck.py` were rerun and pass.

No discrepancy was found. The necessity proofs and the passage from full-support phase laws to finitely many actual times were followed without a gap.

Lean (read statically). Kuprel's main theorem uses Mathlib's path graph, matrix exponential and probability measures on $\mathbb R$, and states the entry's conjecture word for word. No sorry, added axiom or native_decide was found. `Statement.lean`, which restates the theorem in Mathlib terms only, is not run by `verify.sh`, so its compilation is not in the recorded log; since it is the definitional unfolding of the logged statement, this is minor. The repository's NOTICE credits infrastructure files adapted from trureturing (Apache 2.0) and the degree-eight seed adapted from trureturing PR #43092.

Decision (maintainer): Claimed solved, with several claimed solutions and the Lean verified badge on Kuprel's theorem. Kuprel's development is the only one that states the conjecture in its parity-collision form for Borel laws with a recorded kernel replay. Catalogue:

- statusNote, claimStanding and claim field listing the four claims;
- a statement sentence replacing "the smallest open case is $P_{67}$";
- progress bullets for Quantum4242 (both releases), soorig, vinnor and Kuprel, in date order;
- the evidence list rewritten chronologically, with the seven provenance statements;
- five references.

The residual keeps the minimum number of readout times, explicit laws with effective time bounds, smooth densities and other graph families, and asks for an independent assessment or a clean rebuild. Nothing went to `manual_todo.md`. Not cited, because not read: Quantum4242 v0.2.0-rc1, the unpublished classification paper behind soorig's README, and the family results of Zhang, Patel and Gadagkar cited by vinnor and Kuprel.

## Issue #148, PN6: Lean verified (Ximing Wang)

On 14 December (issue #128) the badge was withheld because the one-, two- and three-copy SLD blocks were defined by hand and no tensor power of a state appeared. The maintainer's criterion was one theorem, for an explicit smooth three-parameter family on $\mathbb C^{16}$, stating unattainability at $n=1,2$ and attainment at $n=3$ with the Born statistics of the Kronecker powers, finite POVMs being acceptable if stated.

`PN6_StatisticalBridge.lean` (commit 9afaf29, Lean 4.36.0, Mathlib fc4f59e; read in full with the definitions it uses) meets that criterion. Its theorem `pn6_physical_main` defines $\rho(\theta)=e^{G(\theta)}\rho_0e^{-G(\theta)}$, with $\rho_0$ maximally mixed on a four-dimensional support and $G$ skew-Hermitian, and proves:

- smoothness, positivity, unit trace and constant rank 4;
- for every $\theta$, the two- and three-copy states are Mathlib Kronecker powers of $\rho(\theta)$ in a permuted basis;
- Hermitian SLDs solve $\partial_i\rho^{\otimes n}=\tfrac12(\rho^{\otimes n}L_i+L_i\rho^{\otimes n})$ at $\theta=0$, by the product rule from the one-copy derivative, and $J_n=\tfrac{19n}{20}I_3$ for $n=1,2,3$;
- at $n=1,2$, no finite POVM with an estimator satisfying $\sum_k\hat\theta_i(k)\,\partial_ip_k=1$ reaches $\operatorname{tr}V_n=\operatorname{tr}(J^{-1})/n$, where $p_k=\operatorname{Re}\operatorname{tr}(\rho^{\otimes n}E_k)$ are the actual Born probabilities; these hypotheses are weaker than local unbiasedness, so the statement is stronger;
- at $n=3$, a complete finite POVM with a mean-zero, locally unbiased estimator has $V_3=\tfrac{20}{57}I_3=J^{-1}/3$.

The hand-built blocks now enter only through proved identities with the product-rule tangents. A keyword scan found no sorry, admit, added axiom, opaque or native_decide. CI run 50077999740 on 9afaf29 is green and lists only propext, Classical.choice and Quot.sound for the theorem. The merge commit 2442560 and release v1.2.0 change only the README. The author's Python checker was rerun, and an independent numerical replay of the Lean family recovered $J_1=0.95\,I_3$ and $J_2=1.9\,I_3$ for the actual Kronecker powers.

Decision: PN6 receives the Lean verified badge, with the scope "finite POVMs, at $\theta=0$" stated on the page; it is the author's own formalization, not rebuilt. The claimStanding Lean row, the assessment summary and the AI-use field are updated. Stale docstrings in `PN6_Physical.lean`, `PN6_BridgeBase.lean` and `PN6_Necessity.lean` still call the model connection a separate obligation; this is cosmetic.

## Issue #149, M6: declined (AKF-0)

The manuscript (commit 0b266cd, read in full) certifies, for the spin-1/2 Heisenberg bilayer with rung coupling 1 and intralayer coupling $0\le g\le1/10$ on even periodic $L\times L$ squares with $L\ge256$, a unique ground state and a gap above $\log(200/13)/1024\approx0.00267$. The method is the purity bootstrap of OpenAI's spin-one Haldane-gap proof, with finite seeds on $4\times4$, $8\times4$ and $8\times8$ rung tori. The Lean endpoint `standard_spin_uniform_gap` is stated for the explicit Pauli Hamiltonian, has no premise outside Lean and uses only the standard axioms (static reading).

What was checked:

- the six ordered updates of the warm-up, compared exactly with Table 2;
- $G_7(1/400)<26$ and the final margin;
- the purity-squaring inequality, by hand;
- the local bond inequality, numerically;
- exact diagonalization on $2\times2$ to $3\times3$ rung tori, which gives gaps of 0.81–0.92 at $g=1/10$, about 300 times the certified bound.

The seed certificates were not rederived.

M6 asks for gap stability for a family outside current theorems. A weakly coupled bilayer, read as rung singlets with on-site gap 1 plus a bounded nearest-neighbour perturbation, is the standard case of product-state stability: Yarotsky's Theorem 1 (math-ph/0411042), Theorem 5.3 of Del Vecchio, Fröhlich, Pizzo and Rossi (arXiv:2007.07667v2), and the results of Bravyi–Hastings–Michalakis and Michalakis–Zwolak already in M6. The manuscript says so itself. The explicit radius is the new content, but M6 does not target explicit radii for covered families. The same model and interval appear in Grover, arXiv:2611.07400v1, §III A and Appendix E 2 (5 November 2026), by the same method, with implicit constants and no Lean. The contributor's repository was created on 19 October 2026, before that posting, and neither work cites the other.

Decision (maintainer): declined; no change to M6, no Contributors-page item. Yarotsky and Del Vecchio et al. were read only in the parts needed for this decision and are not cited in the catalogue.

## Issue #150, new entry E37: LOCC discrimination of three maximally entangled states (Nazeeh Abdul-Hadi)

The issue proposed a two-message question for triples of orthogonal maximally entangled states and attributed it to Nathanson. Nathanson (arXiv:1310.4220v3, Phys. Rev. A 88, 062316, read in full) asks instead whether every such triple is perfectly LOCC-distinguishable at all; $d=4$ is marked "???" in his Table I. Lim (arXiv:2610.04288v1) proves that every set of $k\ge3$ such states is perfectly distinguished by a two-message protocol, Alice to Bob and back, when $d\ge Ck^4[\log(2k)]^\nu$, with constants that are not evaluated.

Lim's paper was read in full, including the proof of Proposition S1 in SII, line by line; the first audit had only skimmed that section. A numerical replay at $d=480$ confirmed the mechanism: exact cancellation of block traces by a small common rotation, Bob's positive singleton and pair decomposition, and exact pair orthogonality. The E37 bullet was then corrected: the exponent is $\nu$, discrimination is perfect, and the constants are not evaluated.

Decision (maintainer): new entry E37 (entanglement, sharp), Improved, stated as Nathanson's question for every $d\ge4$, with the message count as a secondary target credited to the issue. The contributor's preprint (dated 3 December 2026, snapshot at commit a74b354, read in full) claims that every triple in $\mathbb C^4\otimes\mathbb C^4$ is perfectly LOCC-distinguishable with at most three messages. That would answer Nathanson's $d=4$ case, more than the "partial result" the issue claims. The proof runs through the spin covering $SU(4)\to SO(6)$, a one-way criterion, a signed-axis split with a binary filter, and density plus compactness of a fixed protocol tree.

What was checked:

- the key steps, followed by hand;
- `check_directional.py`, `check_node_traces.py` and `replay_node_protocol.py`, which rerun cleanly;
- an independent numerical search, using none of the author's code, which finds a three-message protocol of the claimed tree shape for Nathanson's one-way-indistinguishable triple (residual $5\times10^{-18}$, consistent with an exact protocol on the boundary) and for random triples (about $10^{-29}$).

Lemma 2.1, the identification of the support axes and the normal-form and density Lemma 4.1 were not rederived line by line. The Lean modules prove compactness and supporting identities; the density and success premises of `universal_of_dense_exact` are not formalized, so there is no badge. Together with Nathanson's examples, the worst-case message count at $d=4$ would be 2 or 3.

Catalogue: E37 with three progress bullets (Nathanson, Lim, Abdul-Hadi), three evidence items, two provenance items, a relation to E4 and four references. Not cited, because not read in full: Nathanson 2005, Walgate et al. 2000 and Wang, Li, Fei and Zheng (arXiv:1703.08773); the $d=3$ and two-state facts are attributed through Nathanson 2013. No antecedent was found.

## arXiv listing of 17 December

The listing of 17 December contained 531 items: 251 new submissions, 94 cross-lists and 186 replacements, from quant-ph, math-ph, hep-th, gr-qc, cond-mat.str-el, cond-mat.stat-mech, hep-lat, cs.IT and math.OA. The 345 new submissions and cross-lists were screened against the catalogue and the proposals on titles and abstracts, in three batches of 115. Every paper that changes an entry was then read in full, main text and appendices, unless stated otherwise below. Several readings reached sources outside arXiv, in particular Hexagon preprints and Zenodo records. Each AI-use statement is recorded in the entry's provenance.

| Source (read in full) | Target | Change |
| --- | --- | --- |
| Correia and Faisal, arXiv:2612.27195v1 | **PE1** (proposal) | **Claimed solved** (negative): for every $k$ and every large $d$, a unital PPT channel with $\Phi^k$ not entanglement breaking and $\Phi^{k+1}$ completely depolarizing, over $\mathbb C$ and $\mathbb R$; claimStanding added. The paper replaces Correia's Zenodo preprint of 12 December (doi:10.5281/zenodo.25118710, $k\ge3$), whose Lean formalization in Toolbloxindex/solved-problems covers that earlier construction only; the Zenodo manuscript itself was not read in full |
| Correia and Faisal, arXiv:2612.27195v1 | C12 | Progress: the PPT$^k$ family, with $k=2$ a further existential counterexample; key-free swapping chains. Residual changed (see open points) |
| Liu, Yu and Qiao, arXiv:2612.26590v1 (letter and End Matter; the cited Supplemental Material is not posted) | **E20** | Improved → **Claimed solved**: one classical bit held by Alice locks both two-way distillable entanglement and key, with loss growing like $k/3$; operator inequalities and the six-qubit block rechecked |
| Qiu, arXiv:2612.26587v1; Qiu, arXiv:2611.35889v1; Huang, Hexagon 2612.01421v1; Nihilist Narwhal, Hexagon 2612.01832v1; G. Wang, Hexagon 2612.02303v1 and v2; Chang, Liu, Ma and Xu, Hexagon 2612.02172v1 | **R4** | Open → **Improved**: rotation invariance of every subsequential limit at all orders (Wang, then Qiu, by different arguments); non-Gaussian limits (Huang along selected scales; Nihilist Narwhal and Wang at every scale). Chang–Liu–Ma–Xu, an announcement with a proof sketch and no public Lean, is context only |
| Li, Scholin and Zhang, arXiv:2612.27125v1; Yu-Xuan Zhang, Zenodo 10.5281/zenodo.25128581 (v1), 25223979 (v2), 25265028 (v3); Contreras-Tejada, Palazuelos and de Vicente, arXiv:2004.01722v4 (PRL 126, 040501) | **N24 (new, claimed solved, Lean verified)** | Single-copy genuine multipartite nonlocality of every pure GME state; Zhang first (12 December), Li–Scholin–Zhang independent (16 December); badge on Zhang's Lean |
| Adesso and Fang, arXiv:2612.26557v1; Vuong, Zenodo 25179211; Goel, Zenodo 25243260 (v1.10) and Hexagon 2612.02400v1 | E9, E10, C1, C20, PC4 | Progress, statuses and badges unchanged; priority Vuong → Goel → Adesso–Fang (below) |
| Parentin and Ganardi, arXiv:2612.27193v1 (Supplemental Material read in full on a second pass) | E11, E9 | Progress: strong converse for LOCC and PPT; zero-error catalytic cost as a broadcast regularization, equal to $E_C$ for full-rank states |
| Wyderka, Brinster, Kampermann, Bruß and Kondra, arXiv:2612.27106v1 | E11 | Progress: correlated catalysis does not lower the entanglement cost; the gap $E_C-E_D$ is unchanged |
| Jinzhao Wang, Hexagon 2612.01377v1 | E9 | Context: claimed extensive non-additivity of the entanglement cost; E11 unchanged |
| Zhang, Wang and Chen, arXiv:2612.26335v1; Zhang, Zenodo 25008994 (v1, 9 December) | N12 | Independent second proof that distillable states are many-copy Bell nonlocal (Khot–Vishnoi game, Bonami–Beckner); the Zenodo version predates Barizien et al. by six days; copy number $\Theta(\log\log1/\eta)$ for a lossy family |
| Bakshi and Rozos, arXiv:2612.27178v1 | A5 | Independent proof of $\mathsf{QMA}^{\mathrm{LOCC}}(k)=\mathsf{QMA}$, concurrent with Jeronimo–Wu–Xu |
| Pirandola, Barber, Banchi and Spedalieri, arXiv:2612.27191v1 | C3 | Progress: energy-constrained two-way capacities reduced to $E_D$ and $K_D$ of the two-mode squeezed vacuum output for thermal loss, amplification and additive noise; no new numerical bound |
| Salek and Smith, arXiv:2612.20853v1 | C7 | Progress on the classical two-receiver broadcast region (stationary single-use formula, unbounded alphabets, not computable); the announced Lean has no public link |
| Tang, Zhu, Bai and Wang, arXiv:2612.26983v1 | A24 | Best upper bound now $O(2^{(0.39-\delta)n})$; the scalar inequality was re-certified here with Arb on 234,050 subintervals |
| Yang and Qian, arXiv:2612.25533v1 | N4, N5 | N4: a $3\times4$ binary inequality attained spatially in infinite dimension and by no finite-dimensional strategy (the set separation is our reading); N5: deficit $\Theta((4/5)^{D/2})$ in the Schmidt rank $D$ |
| Yang and Qian, arXiv:2612.25647v1 | N17 | Progress: facets with one party having two measurements of 2 and $v$ outcomes have two-qubit violations; Pironio family maximum |
| Chaturvedi and Pawłowski, arXiv:2611.21371v1 (S1–S4 completed today) | N23 | Sequential bound (S44), excluding $N\ge16$ |

### PE1, E20, R4 and N24

PE1. Correia and Faisal's paper was read in full, appendix included. The range-criterion test, the induction on chains of maps invariant under both partial transposes, the symmetrizing noise of Lemma 7 and the assembly $\Phi=\mathcal D+\tfrac14N$ were checked by hand. The assembly, the power formula $\Phi_p^j=\mathcal D+(p/4)^jN^j$ and Lemma 7 were checked numerically on small random instances. The construction is existential, in astronomically large dimensions. Tomás Correia owns the watched repository Toolbloxindex/solved-problems, where the Zenodo construction and its Lean formalization live; the Palomar Registry holds the same result (PALOMAR-2026-12-14-000072). PE1 is a proposal, so the badge does not arise.

E20. The letter and End Matter of Liu, Yu and Qiao were read in full. Lemma 1, the identity $2\rho-\tau=\omega-\widehat E^\Gamma$, the block decomposition and the truncation estimates were rederived. The six-qubit block was checked numerically on $64\times64$ matrices. The certified loss is about 2.42 ebits at $k=10$ and 29.3 at $k=100$ for $\theta=0.05$, and no locking is certified for $k\lesssim4$. The Physics Commons notes the paper cites (Titov; Rubtsov, metadata only) are bounded-loss results in restricted classes, not antecedents. The residual keeps the largest lockable fraction, locking by a measured rather than a discarded bit, and the side claims deferred to the unposted Supplemental Material. Rubtsov's PDF was not read and is not cited.

R4. Qiu's arXiv preprint was read in full, and its finite check `star_check.py` reproduces Table 2. Six related works were then read in full from their sources: Qiu's two-point predecessor and five Hexagon preprints. For Huang, seven finite certificates were reproduced. For Wang, a diff shows that v2 changes only the provenance statement and adds Lean for Theorem A. Hexagon is an unrefereed repository of the Hexagon Mathematics Foundation for mostly AI-generated mathematics, with versioned identifiers, TeX sources and structured AI-provenance fields; its works are cited as preprints. Wang's preprint declares that no human has checked it. None of the claims has been independently assessed. The priority bullet records Qiu first for the two-point function; Huang, then Nihilist Narwhal, then Wang for non-Gaussianity; and Wang before Qiu for all-order rotation invariance. A 359-page Hexagon preprint by Huang (2612.02399v1, 15 December) claims the full construction of the three-dimensional Ising conformal field theory. It has not been read, it is not cited, and R4 is not marked claimed solved on its basis; the residual says that further unrefereed full-construction claims exist on Hexagon and are pending reading.

N24. Contreras-Tejada, Palazuelos and de Vicente (read in full) proved that $n-1$ copies of every pure GME state are genuinely multipartite nonlocal and left the single-copy question open. Yu-Xuan Zhang claimed the single-copy theorem on Zenodo on 12 December 2026; versions 2 (15 December) and 3 (16 December) were read in full too. The theorem is formalized in full in xishan2024/lean-formalizations at commit 2769f62, registered on the Palomar Registry as PALOMAR-2026-12-12-000030 with two kernel checks passed. The statement was inspected statically: the challenge definitions are identical to the solution's, the only sorry is in the challenge placeholder, and no axiom is added. Li, Scholin and Zhang (arXiv:2612.27125v1, read in full including the appendices) give an independent proof by strong induction, checked step by step, and add Svetlichny-local GME examples for $n\ge4$, which Zhang's 15 December version had for $n=4$. Their paper acknowledges Zhang's document in a note added. Priority for the single-copy theorem goes to Zhang. Neither proof has been independently assessed, so the status is Claimed solved, with the Lean verified badge attached to Zhang's claim. LSZ's own proof and their Theorem 2 are not formalized. The Zenodo PDFs carry no AI-use statement; the formalization metadata records ChatGPT agent assistance under review by the repository's maintainer. The GitHub account xishan2024 gives no real name, and the entry does not assert one.

### Entanglement cost and Holevo additivity: Vuong, Goel, Adesso–Fang

Adesso and Fang's note added points to two earlier works, which were read in full before a first source was named.

- Vuong's Zenodo preprint (record 25179211, 14 December 2026, 50 pages, one version) proves Audenaert's two-row Schatten norm-compression conjecture for all exponents. It deduces additivity of the Rényi entanglement of purification, von Neumann case included, when one factor is a binary classical–quantum state (E10). Sections 1–6 were checked line by line and Sections 7–9 followed structurally; 20,000 random tests of the inequality found no violation.
- Goel's preprint (Zenodo record 25243260, version 1.10, and GitHub commit 0b3f41b, both of 15 December 2026, 14:48 UTC; Hexagon 2612.02400v1 published on 16 December) derives several results from Vuong's inequality: strong superadditivity of the entanglement of formation with one qubit party, $E_C=E_F$ for every qubit–qudit state, strong Holevo additivity for every channel with a qubit output or Kraus rank two, the parallel simulation cost, all-order Schatten multiplicativity and exact strong-converse exponents. It was read in full, and the matching construction, the derivative argument and the capacity reduction were checked by hand and numerically. Its Lean formalization takes Vuong's theorem as a hypothesis, was not rebuilt and carries no badge. The manuscript's stated first version of 14 December is not publicly archived.
- Adesso and Fang (arXiv:2612.26557v1, submitted 16 December, 13:29 UTC) state that their work is independent and give their own proof of the differential inequality. Their numbering is Theorem 1 (superadditivity), Theorem 2 (entropy compression), Theorem 3 (simulation cost) and Theorem 5 (capacity). The sequential simulation cost, the SDP evaluation and the closed-form examples are theirs alone.

Goel is therefore the first public source for $E_C=E_F$ on qubit–qudit states, for the classical capacity of qubit-output and Kraus-rank-two channels and for the parallel cost. The catalogue order is Vuong → Goel → Adesso–Fang. In C20, the claimStanding now also records that formal-conjectures pull request #7212 was closed unmerged on 15 December by that repository's maintainers as out of scope, not withdrawn by its author. AI use: Vuong, ChatGPT; Goel, Claude, ChatGPT and Gemini ("overwhelmingly by AI models"); Adesso and Fang, GPT-6.3 Astra; Parentin and Ganardi, Astra 6.2 and 6.3.

### Other readings

C3 and A24. Pirandola, Barber, Banchi and Spedalieri, and Tang, Zhu, Bai and Wang, were read in full from their arXiv sources, appendices and bibliography included. For C3, the marginal-simulation converse, the flag-channel example and the proof that Gaussian inputs are optimal were followed step by step. The flag-channel formulas and the spectral lemma were checked numerically on the one-photon input. For A24, the step below $0.39$ rests on a scalar inequality that the authors certify with Arb on 75 intervals, and their programs are not distributed. This session re-implemented the inequality from the printed formulas and certified it independently on 234,050 subintervals; the worst grid value of $B(x)/x$ is $-2.15\times10^{-4}$, against the required $-10^{-4}$. The face-state identity, the qutrit parabola and transfer-matrix identities and the qutrit parameter table were rechecked. Both statuses are unchanged. C3 keeps Barber–Pirandola arXiv:2609.27792 at v1, since v2 was not read.

Not acted on: Nishikawa and Kuwahara, arXiv:2612.25936v1, prove static Markov properties of 2D Gibbs states but make no mixing or preparation claim (O10), and were not read in full. Three possible new problems are flagged for the maintainer and not promoted: Shtengel, arXiv:2612.25337 (compass-model quasi-degeneracy); Botteron, arXiv:2612.27196 (exact limit of the anticommuting unclonable bit, between $17/32$ and $0.543794$); and Wu and Zhou, arXiv:2612.26396.

## Versions of cited sources

Seven cited arXiv works received a new version on 16 December. None is withdrawn. Each new version was read; where only part of a file changed, the diff was read in full.

- B10: Mishra and Senthilkumar, arXiv:2612.23527v2, add an attractive-model corollary, pair correlation $\tfrac23$ of the staggered structure factor, so at least $1/500$ for $d\ge3$; the proofs and constants are unchanged. Version bump with one clause.
- E7: Douglas and Mghirbi, arXiv:2612.23769v2, credit Gu, Wang and Qiu, whose paper they say they learned of only after v1; results and Lean (tag v2.1.1) are unchanged. The Publication row, the progress bullet and the claim paragraph are updated.
- N3: Yang, Liu, Li and Deng, arXiv:2612.23626v2, add a reformulation through the stabilizer states of a seven-level system; Lean commit 18ddc94 is unchanged.
- E9, C1, PC4 and E6: Dong, Song, Ye, Adesso and Wang, arXiv:2611.40180v2, leave the proof of the theorem unchanged and add that every entangled mixed two-qubit state is irreversible. This gives a new E6 bullet, $E_D\le E_R<E_F=E_C$.
- F3: Pompili and Weilenmann, arXiv:2610.06604v2, move their counterexample to the minimal $(2,2,2,2)$ scenario through a contraction criterion. The finite-size examples are now twinworld theories with $2n$ inputs, and the AI statement changed. The behaviour, its contraction coefficients ($\approx0.72$) and the Hardy-type exclusion were checked.
- C11 and C1: Mao and Fang, arXiv:2612.20522v2, now prove the hashing rate for the qubit depolarizing channel for $0\le q\le q_H=0.04317166$ (Corollary 3) and give a third-order expansion. Version 1's endpoint $0.05290318$ and its certificate are dropped without a stated reason, and $0.05468356$ is announced without details. The C11 residual now reads: the hashing rate is known for $0\le q\le0.0444$ (Bhalerao et al.), Mao and Fang prove it for $0\le q\le0.04317166$, and an extension to $q<0.05468356$ is announced without details. The integration corrected a draft that had given $0.04317166$ as the overall limit. In C1 the citation is to Theorem 1 and the second-order expansion.
- C2, C10, C16 and PC2: Mele, Catalano, Fanizza, Giovannetti and Lami, arXiv:2607.27449v4, add a new Theorem 1: a single-mode Gaussian channel has positive quantum capacity if and only if it is not antidegradable, so $\eta_c=\eta_{\rm AD}$. The proof was followed by hand and the Gaussian identities checked numerically; no explicit witness below the thermal threshold is given. In C2 the threshold is now claimed twice, by Yu and by Mele et al. v4, which does not cite Yu, and neither claim is independently assessed. PC2 stays in the proposals with Mele et al. v4 as its second claim. C10 records the single-mode criterion, and C16 gets a short bosonic-analogue bullet.

## Watched repositories and priority

Every source that changes an entry was searched by arXiv identifier and keywords in the watched repositories: trureturing, google-deepmind/formal-conjectures (pull requests, open and closed), KitaKen1, sparklesviii23/solved-conjectures, n1stal/conjecture-lab, Toolbloxindex/solved-problems, google-deepmind/formal-papers-2026 (HEAD 704d409: no folder for any cited identifier), openai/math (CONTENTS.md and history.md), anthropics/formal-math, the newest repositories of the three laboratories and the Palomar Registry. The GitHub search API was rate-limited at times; searches were spaced and rerun until they returned.

Antecedents found:

- A60: Quantum4242 (27 November), soorig (13 December) and vinnor (15 December), all outside the watched list until today.
- N24: Yu-Xuan Zhang's Zenodo claim and Lean formalization (12 December), found through the Palomar Registry.
- PE1: Correia's Zenodo preprint (12 December), in Toolbloxindex/solved-problems.
- N12: Zhang's Zenodo version of 9 December, before Barizien et al.
- E10: a partial proof of Audenaert's conjecture ($p\le4/3$) in 1337isnot1337/solved-conjectures (commit c9f447d, 12 December), before Vuong's full proof.
- E9, E10, C1, C20, PC4: Vuong and Goel before Adesso and Fang.
- E7: Gu, Wang and Qiu before Douglas and Mghirbi, as the v2 now states.

No antecedent was found for N23, A59, A43, A52 (beyond Zhang's readout), E20, E37, C3, C7, A5 or A24. On A57, Nistal's note of 9 December was already recorded.

Added today to the survey sources in `CLAUDE.md`: Hexagon (hexagonmath.org), 1337isnot1337/solved-conjectures, and the three A60 repositories (Quantum4242/path-uniform-mixing-classification, soorig, vinnor/proof-ledger).

## Policy changes

- Closed entries (maintainer, 17 December 2026). Every Lean verified entry is closed: further proofs of the same statement are not published, and such submissions are closed with a short thank-you comment. Other claimed-solved entries accept only submissions that bring a new approach or new results, or a Lean formalization of the full claimed solution. Entry and proposal pages show the applicable note automatically (`ClosureNote` in `app/views.js`); entries already closed in their own text, such as F18, keep their wording. Today this applies to A59, A60, N24 and PN6, among others.
- Contributors page. The README now invites contributors to say whether they want to appear with their full name and affiliation, with their GitHub login only, or not at all.

## Credits

The integrating commit credits the accepted issue authors with Co-authored-by trailers, the README Contributors list and `app/data/contributions.js`:

- Brett Kuprel (Kuprel) is new, with five items: A59, A43, A52, A57 and A60.
- Zach Sparks (zpsparks2026) is new, with one item: N23. The issue is signed with that name and falsIF.ai; the GitHub profile gives no name.
- Nazeeh Abdul-Hadi gains an item for E37.
- Ximing Wang's PN6 is a proposal, already credited in the README; PN6 has no Contributors-page item, as for PO4.
- Issue #149 is declined and not credited.

Contributors are described only by what they state in their issues and GitHub profiles.

## Open points for the maintainer

- R4: Huang's 359-page Hexagon preprint 2612.02399v1, claiming the full construction of the 3D Ising conformal field theory, remains to be read. Until then it is not cited, and R4 stays Improved.
- C12: please confirm the residual change. The sentence saying that the growth of $N(d)$, and the entanglement-breaking index of a single channel, were open contradicted Correia and Faisal. It now records their claim that the index is unbounded and leaves the growth rate open between their existential lower bound and $2(d-1)$. The claimStanding panel was not changed.
- A60: Kuprel's `verify.sh` does not run `Statement.lean`, so its compilation is not in the recorded log. The thank-you comment suggests adding it.
- A43, A59 and A52 were judged on the literal statements. For A59 the entry keeps the source's unrestricted statement and records the regime $q\gg n$; for A43 the statement is clarified, not changed.
- E20: the Supplemental Material of Liu, Yu and Qiao is not posted with v1; its side claims are recorded as deferred.
- Issues #141–#144 and #146–#150 will be closed with thank-you comments once approved.

