# Agent instructions

This repository is an educational solar system website for SEIS 622. Learning Angular is a primary objective, not just producing working code.

## Before working
- Read `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, and `docs/PROGRESS.md` as relevant to the task.
- Inspect existing source and configuration before proposing changes. The submitted design is the baseline; consult `docs/design/` if present.
- Treat confirmed decisions as requirements and proposed decisions as open to discussion. Do not implement backlog features without approval.

## Development guidelines
- Guided editing boundary: provide application code in chat for the student to copy. Directly edit only test scripts and Markdown files unless the student explicitly grants permission to edit other files; this includes component files, templates, stylesheets and application configuration. Read-only inspection and normal build/test verification remain part of the workflow.
- Use Angular and TypeScript for the frontend and ExpressJS for the backend.
- Prefer simple, reusable components, typed data contracts, and clean, non-redundant styles.
- Keep presentation, interaction state, and data retrieval separate. Use a reusable planet profile rather than eight duplicated pages.
- Keep external API credentials on the server; never commit secrets. Do not introduce dependencies or major architecture changes without explaining why.
- For substantial changes, explain the proposed approach and wait for approval before editing. For explicitly requested small changes, keep edits focused.
- Explain Angular concepts and significant implementation choices so the student can understand and maintain the code.
- Run relevant available checks; report actual results and any checks not run. Do not claim unverified success.

## Handoff
At the end of a meaningful implementation session, update `docs/PROGRESS.md` with completed work, changed files, verification, blockers, and next steps. Update architecture or roadmap only when decisions or scope actually change. Do not commit or push unless requested.
