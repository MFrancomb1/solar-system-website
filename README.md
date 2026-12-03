# Solar System Explorer

An interactive educational website for the SEIS 622 web development course. Visitors explore an orbital overview of the solar system and select planets to discover interactive points of interest.

## Stack
Angular / TypeScript frontend with Tailwind CSS and custom CSS; Node.js / ExpressJS backend with TypeScript; HTTP / JSON communication.

## Status
Sprint 1 completed December 1, 2026, with backend-supplied planet links, one reusable profile and loading/error handling. At closeout, all 13 Angular tests and both production builds passed; these are historical results, not verification of current Sprint 2 edits. Milestone tag: `sprint-1`. Final course deadline: December 16, 2026.

Sprint 2 milestone 2.1 is complete (December 3, 2026). The student implemented a static SVG overview with a centered Sun, eight orbital paths and eight markers, typed display configuration, Angular bindings, `@for` loops and basic scaling. All 14 Angular tests and the Angular production build passed at this checkpoint; the student accepted the supplied browser screenshot. Component sizing and closer wireframe styling remain milestone 2.5. Local uncommitted milestone 2.2 backend work adds all eight planets and description in list responses; the 2.1 checkpoint retains the Sprint 1 Earth/Mars backend. Frontend summary types/fixtures, map API integration and live verification remain milestone 2.2 work.

## Documentation
- [Project requirements](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Progress and handoffs](docs/PROGRESS.md)
- [Sprint 2 kickoff](docs/Sprint-2-kickoff.md)
- [Coding agent instructions](AGENTS.md)

## Local development
Prerequisites: Node.js 22.14.0 and npm 11.21.2 (the versions used for initialization). The global Angular CLI used to generate the client was 21.2.29; npm scripts use the project's local CLI. Each application has its own package manifest and lockfile.

Open two terminals in the repository root. In the first, start Angular:

```powershell
cd client
npm ci
npm start
```

Visit `http://localhost:4200` to see the static orbital map and the planet links returned by Express. Profiles use `/planet/:id`, for example `/planet/earth`. The committed 2.1 backend contains Earth and Mars; local uncommitted 2.2 edits expand it to all eight planets. Live verification of the expanded dataset is part of milestone 2.2. Tailwind is imported in `client/src/styles.css` and processed through `client/.postcssrc.json`; basic orbital styling is implemented.

In the second terminal, start Express:

```powershell
cd server
npm ci
npm run dev
```

Express listens on `http://localhost:3000` by default (`PORT` can override it). `GET /api/planets` returns planet summaries; the Sprint 2 extension includes `description` in those summaries. `GET /api/planets/:id` returns details including `description`, or a JSON error with HTTP 404 for unknown IDs. See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for the baseline contract and current integration status. Express does not serve the homepage; requesting its `/` returns HTTP 404. `tsx watch` runs the TypeScript entry point and restarts it after changes.

Angular's `proxy.conf.json`, registered under `serve.options` in `angular.json`, forwards `/api/**` requests from port 4200 to port 3000. Keep both applications running. Restart Angular after editing the proxy. This proxy is for local development; production hosting remains undecided.

Dependencies are already installed in the current workspace; `npm ci` is for a fresh checkout or reinstall.

Verification commands:

- In `client/`: `npm run build` (production is the default configuration) and `node node_modules/@angular/cli/bin/ng.js test --watch=false` for a single test run. `npm test` is also available for interactive testing.
- In `server/`: `npm run build`, then `npm start` to run compiled JavaScript from `dist/`.

Sprint 1 closeout: 13 Angular tests passed across three test files; Angular's explicit production build and Express's TypeScript build passed. Page tests use Angular's HTTP testing backend and Router harness, so no running Express server is needed for them. Coverage includes loading/success/empty/error states, route changes, recovery from a missing planet and cancellation of an obsolete request.

Browser acceptance was performed by the student, including navigation, direct profile entry/refresh, keyboard use, proxy/data responses and failure messages. No browser automation, Express test suite, external API integration or production deployment is included yet. Earlier audits reported 16 moderate client findings in the Angular CLI dependency chain and none on the server; audits were not rerun during closeout and no forced upgrades were applied.
