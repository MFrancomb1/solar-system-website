# Solar System Explorer

An interactive educational website for the SEIS 622 web development course. Visitors explore an orbital overview of the solar system and select planets to discover interactive points of interest.

## Stack
Angular / TypeScript frontend with Tailwind CSS and custom CSS; Node.js / ExpressJS backend with TypeScript; HTTP / JSON communication.

## Status
Sprint 1 completed December 1, 2026, with backend-supplied planet links, one reusable profile and loading/error handling. At closeout, all 13 Angular tests and both production builds passed; these are historical results, not verification of current Sprint 2 edits. Milestone tag: `sprint-1`. Final course deadline: December 16, 2026.

Sprint 2 is complete as of December 16, 2026, including milestone 2.5. The styled overview includes its title/introduction, eight Express-supplied planets, keyboard/pointer controls, transient tooltips, profile navigation and a row of text links. At final verification, all 29 Angular tests and both production builds passed. Fresh live checks verified all eight summaries/details and exact-ID errors through Express and Angular's proxy. The student accepted the link styling, map sizing and tooltips; browser/visual acceptance is student-reported. Current styling is a development baseline, with final refinements reserved for the polish sprint. Milestone checkpoints: `9d98c0c` (2.1) and `5d09dfc` (2.2); 2.3–2.5 changes remain uncommitted. Next: guided Sprint 3 profile planning.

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

Visit `http://localhost:4200` to see the API-fed orbital map and eight planet links. Profiles use `/planet/:id`, for example `/planet/earth`. Keep Express running for the overview to load. Local milestone 2.2 changes contain all eight planets and have passed live API/proxy checks; the earlier 2.1 commit retains the Earth/Mars backend. Tailwind is imported in `client/src/styles.css` and processed through `client/.postcssrc.json`; basic orbital styling is implemented.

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

Sprint 2 closeout: 29 tests passed across four files, and both production builds passed. Live checks through ports 3000 and 4200 verified two ordered lists, 16 matching detail responses and six exact-ID 404 responses. Angular served its HTML shell for the overview and valid/unknown profile URLs; this checks development-server fallback, not browser rendering. One nonblocking formatting issue remains: trailing spaces on the overview template's opening navigation tag. See PROGRESS.md for verification limits and the student-applied cleanup.

Browser acceptance was performed by the student, including navigation, direct profile entry/refresh, keyboard use, proxy/data responses and failure messages. No browser automation, Express test suite, external API integration or production deployment is included yet. Earlier audits reported 16 moderate client findings in the Angular CLI dependency chain and none on the server; audits were not rerun during closeout and no forced upgrades were applied.
