# The six mutually unbiased bases of a ququint: the exact minimum of the sum of their Shannon entropies

For every density matrix on C^5 and every complete set of six mutually unbiased bases, the sum of the six Shannon entropies of the measurement outcomes is at least V_5 = 6 + 5 h((5+√5)/10) ≈ 10.2524481255 bits, where h is the binary entropy. Equality holds for exactly 300 pure states. For the standard set (the computational basis and the columns of D^a F_5) they are the states (|u⟩ − ω^s |v⟩)/√2, where u and v are distinct vectors of one of the six bases and ω^s is a fifth root of unity; each basis contributes 50. The value 10.25 had been found by numerical minimization (Riccardi, Macchiavello and Maccone, Phys. Rev. A 95, 032109, 2017). Earlier versions (23 and 27 November 2026) of the research note [`complete-mub-entropy-ququart`](../complete-mub-entropy-ququart) proved the non-tight bound 10.2205 and the exact value for states supported on two basis vectors; those dimension-five results are superseded by this entry and were removed from that note. This entry proves the global bound and includes the two-component theorem.

The proof is computer-assisted. Symmetries that permute the thirty measurement projectors bring every pure state to a vector (1, z_1, …, z_4) in an explicit box of R^8. An analytic inequality proves the theorem in a neighbourhood of the minimizer, 1 − Tr(Pρ) ≤ 2^−16. On the rest of the box, an exhaustive branch-and-bound in exact integer arithmetic proves that the sum is strictly larger than V_5. It bounds each entropy below by a chord of −p ln p over an outward-rounded probability interval.

## Public files

- [`manuscript/six-mub-entropy-ququint.tex`](manuscript/six-mub-entropy-ququint.tex) — canonical LaTeX source.
- [`manuscript/six-mub-entropy-ququint.pdf`](manuscript/six-mub-entropy-ququint.pdf) — compiled manuscript.
- [`checks/global_entropy_input.py`](checks/global_entropy_input.py) — generates the input data with Python's rational arithmetic and integer square roots. It encloses the target V_5 ln 2 from above and writes the coefficients of the thirty probability numerators and amplitudes as integers on the scale 2^40, each within one unit of the exact value.
- [`checks/global_entropy.cpp`](checks/global_entropy.cpp) — the integer branch-and-bound (Section 5 of the manuscript). It reads the input on standard input and prints one row per tile.
- [`checks/replay.py`](checks/replay.py) — driver. It checks the stored transcript (4096 distinct tiles, tree identity, totals, SHA-256), regenerates the input and compares its SHA-256, compiles the checker with the undefined-behaviour sanitizer, replays a sample of tiles, a range or all tiles, and compares each row with the transcript. It writes `data/replay_record.json`.
- [`data/global_entropy_tiles.txt`](data/global_entropy_tiles.txt) — the certificate transcript. Each row gives tile, leaves proved by the entropy chords, leaves inside the local ball, leaves discarded by the exclusion tests, nodes visited and maximum depth. SHA-256 `f48a337de8e286c9ec41e1910f2bdc0b07154510659e85aa194df5076a9bc1d1`.
- [`data/replay_record.json`](data/replay_record.json) — record of the last replay.

## Reproduce

Run from the repository root:

```text
python research/entries/six-mub-entropy-ququint/checks/replay.py            # transcript checks and 10 sample tiles, about 1 minute
python research/entries/six-mub-entropy-ququint/checks/replay.py --tiles 0:256
python research/entries/six-mub-entropy-ququint/checks/replay.py --all      # all 4096 tiles
```

The full replay takes about nine minutes on 36 cores (three hours of processor time). Dependencies: Python 3 (standard library only) and g++ with C++17, `__int128`, OpenMP and the undefined-behaviour sanitizer (tested with GCC 13.3). The checker can also be run by hand:

```text
python3 research/entries/six-mub-entropy-ququint/checks/global_entropy_input.py > /tmp/pn4-input.txt
g++ -std=c++17 -O3 -fsanitize=undefined -fno-sanitize-recover=undefined -fopenmp research/entries/six-mub-entropy-ququint/checks/global_entropy.cpp -o /tmp/pn4-check
/tmp/pn4-check 12 0 4096 < /tmp/pn4-input.txt | LC_ALL=C sort -nk1,1 | diff - research/entries/six-mub-entropy-ququint/data/global_entropy_tiles.txt
```

The last two arguments select a half-open range of tiles.

## Scope

**Analytic proof.** The analytic steps are:

- the symmetry group and the reduction of every pure state to the box (Lemma 2);
- informational completeness;
- the local inequality S(ρ) − V_5 ≥ t[log2(1/t) − 15.8] for 0 < t ≤ 2^−16 (Proposition 4);
- the soundness of each box test;
- the exact minimum over two-component states (Theorem 3, taken over from the earlier versions of the ququart note) and the identification of the equality cases;
- the treatment of mixed states by concavity;
- the transfer to every complete set by the classification of Brierley, Weigert and Bengtsson.

**Computational verification.** The branch-and-bound uses exact integer arithmetic with directed rounding after the rational input generation. It visited 915,358,860 boxes. Of its leaves, 345,567,677 were proved by the entropy chords, 32,179 lie in the local ball and 112,081,622 were discarded by the exclusion tests; the maximum depth is 86. Freedom from signed 64-bit overflow is checked at run time by the sanitizer in non-recovering mode, not proved a priori. The complete run and an independent replay of all 4096 tiles in a separate session gave byte-identical sorted transcripts. As a negative control, raising the target by 0.01 nat leaves an undecided box near (1, −49/50, 0, 0, 0), and the checker aborts.

**Bibliographic priority.** The value was known numerically from Riccardi, Macchiavello and Maccone (2017). The review of Chesi and Maccone (arXiv:2604.09384, 2026) still lists it as numerical. The 300 minimizers were already known as the states of minimal total support for the same six bases (Fiorentino and Weigert, J. Phys. A 55, 495305, 2022, Theorem 9 and Eq. 47); that support result does not imply the entropy result. A search on 7 December 2026 found no earlier proof. It covered arXiv, the 44 works citing Riccardi et al. listed by OpenAlex (candidates read in full), the papers already read for the previous note and the public repositories `the-omega-institute/trureturing`, `sparklesviii23/solved-conjectures`, `google-deepmind/formal-conjectures` and those of `KitaKen1`. The result has not been refereed.

**Provenance.** The proof strategy, the checker and the intermediate notes were produced by the AI system Astra on 7 December 2026. Opus 5.5 replayed the certificate, reviewed the proof with an independent internal review, and wrote the manuscript. The research was directed by Jean-Philippe Bruneton.
