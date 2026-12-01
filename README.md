# Solar System Explorer

An interactive educational website for the SEIS 622 web development course. Visitors explore an orbital overview of the solar system and select planets to discover interactive points of interest.

## Stack
Angular / TypeScript frontend with Tailwind CSS and custom CSS; Node.js / ExpressJS backend with TypeScript; HTTP / JSON communication.

## Status
Sprint 1 complete (December 1, 2026). The homepage lists Earth and Mars from Express; selecting a planet opens one reusable profile with its description and a return link. Both pages handle loading and request failures. Views are intentionally unstyled. All 13 Angular tests and both production builds pass. Milestone tag: `sprint-1`. Final course deadline: December 16, 2026.

## Documentation
- [Project requirements](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Progress and handoffs](docs/PROGRESS.md)
- [Coding agent instructions](AGENTS.md)

## Local development
Prerequisites: Node.js 22.14.0 and npm 11.21.2 (the versions used for initialization). The global Angular CLI used to generate the client was 21.2.29; npm scripts use the project's local CLI. Each application has its own package manifest and lockfile.

Open two terminals in the repository root. In the first, start Angular:

```powershell
cd client
npm ci
npm start
```

Visit `http://localhost:4200` to see Earth and Mars links. Profiles are available at `/planet/earth` and `/planet/mars`. Tailwind is imported in `client/src/styles.css` and processed through `client/.postcssrc.json`; custom styling is deferred.

In the second terminal, start Express:

```powershell
cd server
npm ci
npm run dev
```

Express listens on `http://localhost:3000` by default (`PORT` can override it). `GET /api/planets` returns planet summaries; `GET /api/planets/:id` returns details including `description`, or a JSON error with HTTP 404 for unknown IDs. Express does not serve the homepage; requesting its `/` returns HTTP 404. `tsx watch` runs the TypeScript entry point and restarts it after changes.

Angular's `proxy.conf.json`, registered under `serve.options` in `angular.json`, forwards `/api/**` requests from port 4200 to port 3000. Keep both applications running. Restart Angular after editing the proxy. This proxy is for local development; production hosting remains undecided.

Dependencies are already installed in the current workspace; `npm ci` is for a fresh checkout or reinstall.

Verification commands:

- In `client/`: `npm run build` (production is the default configuration) and `node node_modules/@angular/cli/bin/ng.js test --watch=false` for a single test run. `npm test` is also available for interactive testing.
- In `server/`: `npm run build`, then `npm start` to run compiled JavaScript from `dist/`.

Sprint 1 closeout: 13 Angular tests passed across three test files; Angular's explicit production build and Express's TypeScript build passed. Page tests use Angular's HTTP testing backend and Router harness, so no running Express server is needed for them. Coverage includes loading/success/empty/error states, route changes, recovery from a missing planet and cancellation of an obsolete request.

Browser acceptance was performed by the student, including navigation, direct profile entry/refresh, keyboard use, proxy/data responses and failure messages. No browser automation, Express test suite, external API integration or production deployment is included yet. Earlier audits reported 16 moderate client findings in the Angular CLI dependency chain and none on the server; audits were not rerun during closeout and no forced upgrades were applied.
