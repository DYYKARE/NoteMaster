# Contributing to NoteMaster

Thanks for looking. NoteMaster is a small, independently run study app, so the fastest way to get a change merged is to keep it small and say clearly what it fixes.

## Before you start

- Open an issue first for anything larger than a bug fix: new features, schema changes, anything touching generation, permissions or the citation flow. Agreeing the approach first saves a rewrite.
- Small fixes, typos, tests and accessibility improvements can go straight to a pull request.
- Security issues do not belong in a public issue. See [SECURITY.md](SECURITY.md).

## Setting up

The repository holds the full Base44 app: the React front end in `src/`, entity schemas and access rules in `base44/entities/`, and server functions in `base44/functions/`.

```
npm install
npm run dev
```

The front end runs locally against a Base44 app. Backend functions, entities and auth run on Base44, so a fork needs its own Base44 project with the same entity schemas before the functions will work. Say so in your PR if you tested the front end only.

## The rules this project cares about

These are the constraints most pull requests get asked to change, so it saves time to design around them.

1. Privacy comes first. Notebooks are private by default, there are no public notebook links, and nothing may expose one user's notebooks, sources, notes or generated content to another. Do not widen access rules in a PR. If you think a rule is wrong, open an issue rather than loosening it.
2. Generation costs real money per call. One model call per artifact, using a JSON schema, sending only the relevant passages. Never auto-generate on upload, always cache and reuse an existing artifact, keep audio scripts capped, and respect the per-notebook daily cap. A PR that adds model calls without a guard will be asked to add one.
3. Answers stay grounded. Every claim should be traceable to a passage in the user's own sources, with the citation attached. Do not add generation that invents content outside the sources.
4. Mobile first, and accessible. Most people use this on a phone. Tap targets of at least 40px, real labels on icon buttons, visible focus states, sensible heading order.
5. This repository is NoteMaster only. FlashFlow is a separate app with its own repository; do not add FlashFlow code here.

## Code style

- Match the file you are editing rather than reformatting it. A diff full of style changes hides the actual fix.
- TypeScript in server functions, with the existing `entry.test.ts` pattern for tests.
- No new dependencies without discussing it in an issue first, especially anything that adds telemetry or a client-side tracker.
- No analytics, no tracking pixels, no third-party scripts that collect user data.

## Tests

Server function changes need tests. Run the existing suite before opening a pull request and keep CI green; a red check will block the merge.

## Pull requests

- One concern per pull request. Two unrelated fixes belong in two PRs.
- Describe what changed, why, and what you tested. Link the issue it closes.
- Include a screenshot or short recording for anything visual.
- Small PRs get reviewed and merged far quicker than large ones.

Commit messages follow the existing style: `fix(area): ...`, `test(area): ...`, `feat(area): ...`.

## Contributor licence agreement

Contributions are covered by the repository's CLA. The bot will ask you to sign on your first pull request; the check has to pass before a merge.

## Conduct

Be straightforward and decent. Disagreement about code is fine and useful; anything aimed at a person is not. Off-topic or promotional pull requests will be closed.
