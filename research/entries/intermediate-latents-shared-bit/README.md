# A shared bit for three children: two quantum networks with intermediate latents agree on every nonlocal correlation with a common binary output

Centeno and Wolfe (Phys. Rev. A 112, 042206 (2025), arXiv:2412.10238v3, Sec. VI and Fig. 8) compare two quantum causal networks. In both, one source feeds Alice and intermediate stations that all receive a setting y. In network T a single station serves B, C and D; in network P three stations serve the pairs BC, BD and CD. They proposed the distribution P_CHSH=2√2(a,b|x,y) δ_{b=c=d} as a candidate separation. This note shows that network P realizes it exactly. More generally, for every finite-dimensional quantum distribution p(a,s|x,y) with binary s and every η < 1, network P realizes exactly the distribution with b = c = d = s and p_η(a,s,s,s|x,y) = η p(a,s|x,y) + (1−η) p(a|x)/2. The sets of distributions of T and P with a common binary output therefore have the same closure. The visibility η = 1 is reached when the station's reflections generate a finite group, and η = cos(π/7) for every family of qubit measurements with 240 logical registers. The note also proves that a fixed Clifford readout of the single-excitation encoding cannot identify the four Walsh rows with probability above 3/4. It then reduces the four-outcome case to an open encoding conjecture for actions of the Klein four-group. This is proposal [PF1](https://openquantumproblems.com/np/PF1) of the catalogue; the general question stays open.

## Public files

- [`manuscript/intermediate-latents-shared-bit.tex`](manuscript/intermediate-latents-shared-bit.tex): canonical LaTeX source.
- [`manuscript/intermediate-latents-shared-bit.pdf`](manuscript/intermediate-latents-shared-bit.pdf): compiled manuscript (8 pages).
- [`checks/verify_shared_bit.py`](checks/verify_shared_bit.py): verification script (Section 8 of the manuscript). It checks the F4 sharing code and its transversal Fourier readout, all 4096 physical records of the transversal Bell measurement, the 11-design property of the 600-cell and the overlaps of Theorem 7. A final floating-point check of λ = cos(π/7) and K F = λ F U is illustrative only.
- [`data/verification_record.json`](data/verification_record.json): record written by the last run of the checker.

## Reproduce

Run from the repository root:

```text
python research/entries/intermediate-latents-shared-bit/checks/verify_shared_bit.py
```

The run takes about ten seconds. Dependencies: Python 3 and NumPy. The script exits with status 0 and `"all_checks_passed": true` when every check passes.

## Scope

**Analytic proof.** The analytic steps are:

- the readout lemma for the F4 code (Lemma 4);
- the measurement of a swap and of an involutive permutation (Section 3.2);
- the quadrature identity K F = λ F U with λ = m/(m+n−1), and the Birkhoff decomposition (Section 4);
- the exact case for finite groups (Proposition 5) and the 600-cell example (Section 5.2);
- the bound 3/4 for Clifford readouts (Theorem 7).

Proposition 9, on four outcomes, is conditional on Conjecture 8, and its proof is a sketch.

**Computational verification.** The following are checked exactly by the script:

- the code identities and the 4096 records of the Bell measurement, in integer arithmetic;
- the 11-design property of the 600-cell, on all 1,365 monomials of degree at most 11, in Q(√5).

The proofs do not depend on the computation. The script confirms the finite identities that the proofs state.

**Bibliographic priority.** On 12 December 2026 the following were searched, and none contains an earlier treatment of this subcase:

- arXiv: the source and its versions, the phrases "intermediate latent(s)", the later papers of D. Centeno, including two 2026 papers on the coordination principle, which concern parties without a common cause and were screened but not cited;
- the public repositories `the-omega-institute/trureturing`, `sparklesviii23/solved-conjectures`, `google-deepmind/formal-conjectures`, `n1stal/conjecture-lab`, `anthropics/formal-math`, `openai/math`, `google-deepmind/formal-papers-2024` and the repositories of `KitaKen1`.

The search of the literature citing Centeno and Wolfe is incomplete. The result has not been refereed.

**Provenance.** The protocol, the proofs and a first French version of the note were produced by the AI system Astra, which also translated it into English. Opus 5.5 checked the proofs, wrote the verification script and rewrote the manuscript. The research was directed by Jean-Philippe Bruneton.
