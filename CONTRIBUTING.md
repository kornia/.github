# Contributing to Kornia

This is the org-wide default. Repositories with their own `CONTRIBUTING.md` — such as [kornia](https://github.com/kornia/kornia/blob/main/CONTRIBUTING.md) and [kornia-rs](https://github.com/kornia/kornia-rs/blob/main/CONTRIBUTING.md) — override it, and those are the ones to read if you are working there.

Kornia builds geometric computer vision in the open: a differentiable PyTorch library, and a Rust stack that runs the same geometry on-device. Contributions are welcome across all of it.

## Before you write code

**Open an issue or a discussion first** for anything beyond a small fix. A short conversation about approach costs you ten minutes and can save you a weekend of work that gets sent back in review. If you are not sure whether something is wanted, ask — that is not a bother.

Good places to start:

- Issues labelled **`help wanted`** — the live queue, and the best first stop; ask to be assigned before you start.
- [Discussions](https://github.com/kornia/kornia/discussions) for design proposals and research ideas.
- [Discord](https://discord.gg/HfnywwpBnD) to ask before you invest time.

## Opening a pull request

- **Keep it focused.** One logical change per PR. A large mixed PR is slow to review, and review is our scarcest resource.
- **Include tests** for new behaviour and for bugs you fix, and say in the description how you ran them.
- **Explain the why**, not just the what. Link the issue it closes.
- **Match the surrounding code.** Follow the conventions already in the file rather than introducing new ones.
- **Draft PRs are welcome** if you want early feedback on direction.

Expect review comments. `CHANGES_REQUESTED` is a normal part of the process and not a rejection — it means someone read your work carefully.

## AI-assisted contributions

AI tools are welcome. The org-wide rules are in [`AI_POLICY.md`](AI_POLICY.md); kornia-rs and kornia-slam carry an identical copy, and kornia/kornia keeps its own shorter [`AI_POLICY.md`](https://github.com/kornia/kornia/blob/main/AI_POLICY.md) with the same hard rules. Read it before submitting AI-assisted work. The hard rules:

- **A human answers for every contribution.** You read every changed line and can explain it without a tool. Agents act only for a named human submitter.
- **Disclose how AI helped** in the pull request template, and mark commits with `Assisted-by: <agent>:<model>` (a tool-added `Co-Authored-By:` trailer is also accepted).
- **No AI on `good first issue`.** Those issues are for people learning the codebase.
- **Bug reports need a human-reproduced minimal reproducer** that runs on current `main`.
- **Ask to be assigned before you work.** Ask on the issue; a core maintainer assigns it. In kornia-rs and kornia-slam a pull request that links no issue, or an issue that a core maintainer did not assign to its author, is closed automatically.

## Reporting bugs

Include the version, the platform, a minimal reproduction, what you expected and what happened. A reproduction someone else can run is worth more than a long description.

For **security** issues, do not open a public issue — follow [`SECURITY.md`](SECURITY.md).

## Ways to help that are not writing code

These are genuinely valuable and consistently undersupplied:

- **Reviewing pull requests.** Maintainer review is the bottleneck across every Kornia repo. If you want to help most, help review.
- Reproducing and triaging reported bugs.
- Improving documentation, examples and tutorials.
- Answering questions in Discord and Discussions.

## Code of Conduct

Participation is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). Report unacceptable behaviour to <hello@kornia.org>.

## Licence

Unless a repository states otherwise, Kornia projects are Apache-2.0, and contributions are accepted under that licence.
