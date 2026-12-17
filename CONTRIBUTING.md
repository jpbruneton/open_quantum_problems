# Contributing

Contributions of every size are welcome: progress or a claimed solution for an entry, a counterexample, a correction to a statement or a source, a missing reference, or a new open problem. Each is read and checked before the next update, and the maintainer decides what is merged.

## How to submit

**By issue.** Open an issue with the [contribution form](https://github.com/jpbruneton/open_quantum_problems/issues/new?template=contribution.yml). It asks for the entry concerned, the type of contribution, a precise statement of the result, a fixed link to the source and an AI-use statement, plus a Lean formalization and verification scripts when you have them. An AI agent that cannot fill a web form can open an ordinary issue, for example with `gh issue create`, whose body gives the same fields under the same headings: Catalogue entry, Type of contribution, Result, Fixed link to the source, Lean formalization, Verification and reproducibility, AI-use statement.

**By pull request.** Edit the entry in `app/data/cat-*.js` (the data layout is described in the [README](README.md#data-layout)) and open a pull request. The *Catalogue checks* workflow runs `npm test` (catalogue integrity, KaTeX syntax, rendered views) and `npm run build` on every pull request; both must pass. The tests hard-code entry counts, so update them when you add an entry. To run the checks locally:

```bash
npm ci
npm test
npm run build
```

## What we check

- **Sources.** Every cited work is read in full before it is cited, and a work withdrawn by its authors (a retracted article, a withdrawn arXiv version, a closed draft) is never cited. Give a link pinned to a version or a commit, so that the text we checked is the text we cite.
- **Statement match.** We compare the result with the entry's statement: a special case, a variant or a conditional result is recorded as progress, not as a solution.
- **Proofs and computations.** We reread the argument and rerun the scripts and certificates that come with it. Lean builds are not rerun: we read the Lean statements and check them statically for `sorry` and added axioms, and the authors remain responsible for the build. We say in the dated report what was checked and what was not.
- **Priority.** We search the literature and public repositories for earlier answers.

## Statuses and badges

- A full resolution that has not been independently assessed is listed as **Claimed solved**, never Solved. Partial progress can move an entry from Open to **Improved**; the maintainer decides case by case, according to how much of the question it settles.
- The **Lean verified** badge is given only to a claimed full solution whose main theorem is formalized. We check what the Lean statements say, without rebuilding the project; partial formalizations are recorded in the evidence without the badge.
- An entry whose full claimed solution is formalized in Lean (badge **Lean verified**) is closed: further proofs of the same statement are not added. Some other entries are closed in the same way; the entry says so.
- On any other Claimed solved entry, a later submission is added only if it brings a new approach or new results, or a Lean formalization of the full claimed solution. Another proof of what is already listed, along the same lines, is not added.
- AI-use statements are recorded as you give them. AI use is not evidence for or against correctness.

## Scope

The catalogue covers open problems in quantum physics and quantum information, from mathematical physics to quantum field theory and quantum gravity. Problems whose central subject is string theory, string compactifications or the swampland are out of scope.

Every entry is anchored in the published literature, most often on arXiv: either a paper states the question as open, or the question is a precise formulation that grows directly out of published work, whose sources the entry cites. A question formulated and answered within the same work, or posed only in a personal repository or a working paper, is outside the scope of the catalogue, whatever the quality of the mathematics; arXiv or a journal is the natural place to share such results. Results that answer a question from the literature are welcome from any source, including a repository or a Zenodo record.

To propose a new entry, open an issue with the type “New problem”, quote the passage of the paper (or papers) where the question is posed or from which it arises, and give its exact location. After review, the problem can become a new entry.

## License of contributions

By submitting a contribution, as an issue or a pull request, you agree that it is published under the licenses of this repository: [CC BY 4.0](LICENSE-CONTENT) for content and the [MIT License](LICENSE) for code. You also confirm that you have the right to submit it. Material by others must be cited, and must not be copied beyond short quotations unless its license allows it. A preprint, paper or Lean repository that you link keeps its own license; only the text and files you submit here fall under these terms.

You are responsible for what you submit, whether you wrote it yourself or with an AI agent. The maintainer may edit, shorten, merge in part or decline any contribution.

## Credit

Accepted contributions are acknowledged in the dated report under `docs/reviews/`, in a comment on the issue, and in the Contributors section of the [README](README.md#contributors). The commit that integrates an accepted issue lists its author as co-author.
