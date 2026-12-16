# Solar System Explorer

An interactive educational website for the SEIS 622 web development course. Visitors explore an orbital overview of the solar system and select planets to discover interactive points of interest.

## Stack
Angular / TypeScript frontend with Tailwind CSS and custom CSS; Node.js / ExpressJS backend with TypeScript; HTTP / JSON communication.

## Status
Sprint 1 completed December 1, 2026, with backend-supplied planet links, one reusable profile and loading/error handling. At closeout, all 13 Angular tests and both production builds passed; these are historical Sprint 1 results. Milestone tag: `sprint-1`. Final course deadline: December 16, 2026.

Sprint 2 is complete as of December 16, 2026, including milestone 2.5. The styled overview includes its title/introduction, eight Express-supplied planets, keyboard/pointer controls, transient tooltips, profile navigation and a row of text links. At final verification, all 29 Angular tests and both production builds passed; live checks verified all eight summaries/details and exact-ID errors through Express and Angular's proxy. The student accepted the link styling, map sizing and tooltips; browser/visual acceptance is student-reported. Current styling is a development baseline, with final refinements reserved for Sprint 5. Checkpoints: `9d98c0c` (2.1), `5d09dfc` (2.2) and `980ef6c` (Sprint 2 closeout). During Sprint 3 reconciliation, local main, cached origin/main and GitHub's current main all resolved to `980ef6c`.

Sprint 3 is complete and closed as of December 16, 2026, following [the kickoff](docs/Sprint-3-kickoff.md). One reusable profile displays an attributed Earth image, three keyboard-operable SVG hotspots, a dismissible topic panel with selected-marker state and optional media/failure handling, and backend-derived previous/next links without wraparound. Other planets retain text/navigation and a missing-image fallback. The preceding verification passed all 47 Angular tests across six files, four server data tests, both production builds and live API/proxy/image checks; browser acceptance is student-reported. The student waived formatting checks for final closeout; tests/builds were not repeated for the documentation handoff. Final visuals and the retained larger Earth JPEGs remain Sprint 5 decisions. Sprint 4 reconciliation verified local main, cached origin/main and GitHub's current main at `89ccc0f` (`Complete Sprint 3 interactive planet profiles`); older uncommitted-status notes describe the earlier handoff. No new commit, tag or push is authorized.

Sprint 4 is complete and closed December 16, 2026: eight attributed primary images, 24 sourced topics, reusable SVG geometry and live NASA Mars media enrichment. The student accepted the final viewport profile layout, bounded media-first panel, bottom neighbor navigation and shared title home link. Final verification passed 52 Angular tests, 10 server tests, both production builds and live direct/proxied API/error/asset checks. The final title focus selector is corrected; tests/builds were explicitly not rerun after that one-line correction. See [PROGRESS.md](docs/PROGRESS.md) for evidence and limits.

Use [the Sprint 5 planning handoff](docs/Sprint-5-handoff.md) for the next ChatGPT conversation. Sprint 5 implementation is not yet approved. The student will commit/push Sprint 4 after this documentation handoff; Codex has not done so. Verify current Git evidence in the next session.

## Documentation
- [Project requirements](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Progress and handoffs](docs/PROGRESS.md)
- [Sprint 2 kickoff](docs/Sprint-2-kickoff.md)
- [Sprint 3 approved kickoff](docs/Sprint-3-kickoff.md)
- [Sprint 3 planning handoff](docs/Sprint-3-handoff.md)
- [Sprint 4 planning handoff](docs/Sprint-4-handoff.md)
- [Sprint 4 approved kickoff](docs/Sprint-4-kickoff.md)
- [Sprint 5 planning handoff](docs/Sprint-5-handoff.md)
- [Coding agent instructions](AGENTS.md)

## Local development
Prerequisites: Node.js 22.14.0 and npm 11.21.2 (the versions used for initialization). The global Angular CLI used to generate the client was 21.2.29; npm scripts use the project's local CLI. Each application has its own package manifest and lockfile.

Open two terminals in the repository root. In the first, start Angular:

```powershell
cd client
npm ci
npm start
```

Visit `http://localhost:4200` to see the API-fed orbital map and eight planet links. Profiles use `/planet/:id`, for example `/planet/earth`. Keep Express running for the overview to load. The committed Sprint 2 baseline contains all eight planets and passed live API/proxy checks; the earlier 2.1 checkpoint retains the Earth/Mars backend. Tailwind is imported in `client/src/styles.css` and processed through `client/.postcssrc.json`; basic orbital styling is implemented.

In the second terminal, start Express:

```powershell
cd server
npm ci
npm run dev
```

Express listens on `http://localhost:3000` by default (`PORT` can override it). `GET /api/planets` returns four-field summaries (`id`, `name`, `orbitalOrder`, `description`). `GET /api/planets/:id` adds `image`, `pointsOfInterest` and `navigation`, or returns the agreed JSON error with HTTP 404 for unknown IDs. Angular serves fixed image URLs from `client/public/`; Express supplies their metadata. See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for the contract. Express does not serve the homepage; requesting its `/` returns HTTP 404. `tsx watch` runs the TypeScript entry point and restarts it after changes.

Angular's `proxy.conf.json`, registered under `serve.options` in `angular.json`, forwards `/api/**` requests from port 4200 to port 3000. Keep both applications running. Restart Angular after editing the proxy. This proxy is for local development; production hosting remains undecided.

Dependencies are already installed in the current workspace; `npm ci` is for a fresh checkout or reinstall.

Verification commands:

- In `client/`: `npm run build` (production is the default configuration) and `node node_modules/@angular/cli/bin/ng.js test --watch=false` for a single test run. `npm test` is also available for interactive testing.
- In `server/`: `npm run build`, then `npm start` to run compiled JavaScript from `dist/`.
- In `server/`: `node --import tsx --test test/planets.test.ts` runs the four data/navigation tests using the existing tsx dependency and Node's built-in test runner. It needs no running API.

Per the student's workflow preference, run tests/builds at sprint closeout, when troubleshooting a problem, or on explicit request. Routine guided exercises use source review and student browser feedback.

Sprint 1 closeout: 13 Angular tests passed across three test files; Angular's explicit production build and Express's TypeScript build passed. Page tests use Angular's HTTP testing backend and Router harness, so no running Express server is needed for them. Coverage includes loading/success/empty/error states, route changes, recovery from a missing planet and cancellation of an obsolete request.

Sprint 2 closeout: 29 tests passed across four files, and both production builds passed. Live checks through ports 3000 and 4200 verified two ordered lists, 16 matching detail responses and six exact-ID 404 responses. Angular served its HTML shell for the overview and valid/unknown profile URLs; this checks development-server fallback, not browser rendering. The subsequent whitespace check passed after student cleanup. See PROGRESS.md for verification limits.

Sprint 3 closeout: all 47 Angular tests and four server data tests passed, along with both production builds. Coverage includes viewer input/coordinate validation, click/Enter/Space output, selected state and focus, panel media/error recovery, topic switching without extra JSON requests or viewer recreation, close/focus return, route reset/error recovery and navigation boundaries. Live checks verified two matching summary lists, 16 rich details, six expected 404s, the exact local Earth JPEG bytes served by Angular and three Angular HTML fallback URLs. Controlled failures are tested without stopping or modifying the running API.

Browser acceptance was performed by the student, including panel selection/switch/repeat/close, selected markers, route resets, neighbor boundaries and history. No independent browser automation, assistive-technology or CSS target-size/layout measurements, external API integration or production deployment verification is included. Server tests cover data helpers; there is no standalone automated Express HTTP suite. Earlier audits reported 16 moderate client findings in the Angular CLI chain and none on the server; no fresh audit or forced upgrade was performed. See PROGRESS.md for cleanup details and verification limits.
