# NoteMaster by FlashFlow 

Turn your PDFs, links and notes into cited answers, study guides, flashcards, quizzes and audio walkthroughs.

Live at [notemaster.flashflowstudy.com](https://notemaster.flashflowstudy.com)

## What it does

- Add sources: PDFs, links or pasted text
- Ask questions that are answered only from your own material, with citations that point at the passage used
- Generate a study guide, flashcards, quiz, FAQ, timeline, briefing or audio overview from the same sources
- Save any answer as a note that lives beside your sources

## Status

Early, and honest about it.

Working today: sources, grounded chat with citations, artifact generation (study guide, flashcards, quiz, FAQ, timeline, briefing, audio overview), notes, and a terms page.

Not built yet: exporting a set to FlashFlow, and any account linking between NoteMaster and FlashFlow. The two products keep separate accounts on purpose.

## How it works

1. A source is ingested and its text is stored in readable chunks, with headings kept, so a citation can point at a real passage rather than a whole document.
2. Questions are answered against those chunks only. Every claim carries the passage behind it.
3. Artifacts are generated on request, one at a time, and cached. Clicking a kind that already exists opens the saved artifact; regenerating is a separate, explicit action that replaces the old one.

## Cost discipline

Generation is expensive, so the pipeline is deliberately frugal: one model call per artifact with a JSON schema, only the relevant passages sent rather than the whole corpus, audio scripts capped at roughly 450 words, and a per-notebook daily generation cap. A duplicate request for the same notebook and kind, while one is already running or within 60 seconds of the last, returns the existing result instead of starting another.

## Tech

- React and Vite front end
- Base44 backend: entities (Notebook, Source, Note, Message, Artifact) plus server functions
- Deployed on Base44

## Repository layout

```
src/                 pages, components, hooks
base44/entities/     entity schemas and access rules
base44/functions/    server functions (ingestion, generation, citations)
```

## Privacy

Private by default. Notebooks are never publicly listed, there are no public notebook links, sharing is by explicit invite only, and the app stores the minimum account data it needs.

## AI accuracy

Generated content can be wrong, incomplete or out of date, and can misattribute a citation. It is a study aid, not a source of truth. Check anything you intend to rely on against your own material. The full wording is on [/terms](https://notemaster.flashflowstudy.com/terms).

## Contributing

Issues and pull requests are welcome. Please open an issue before starting anything large so we can agree the approach first. Contributions are covered by the repository's CLA.

The NoteMaster codebase is licensed under the Apache License 2.0. The NoteMaster name, logo, and custom visual assets are Copyright (c) 2026 FlashFlow-Study, All Rights Reserved.
