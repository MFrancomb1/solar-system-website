# Solar System Explorer

An interactive educational website for the SEIS 622 web development course. Visitors explore an orbital overview of the solar system and select planets to discover interactive points of interest.

## Stack
Angular / TypeScript frontend with Tailwind CSS and custom CSS; Node.js / ExpressJS backend with TypeScript; HTTP / JSON communication.

## Status
Sprint 1 scaffolding complete. `client/` contains the generated Angular starter and Tailwind configuration; `server/` contains a minimal Express bootstrap. Planet pages, API endpoints, data and frontend/backend connectivity are not implemented. Final course deadline: December 16, 2026.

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

Visit `http://localhost:4200` to see Angular's generated starter page. Tailwind is imported in `client/src/styles.css` and processed through `client/.postcssrc.json`; component CSS files are available for custom styles.

In the second terminal, start Express:

```powershell
cd server
npm ci
npm run dev
```

Express listens on `http://localhost:3000` by default (`PORT` can override it). It has no routes yet, so requesting `/` returns HTTP 404. `tsx watch` runs the TypeScript entry point and restarts it after changes. A development proxy has not been configured.

Dependencies are already installed in the current workspace; `npm ci` is for a fresh checkout or reinstall.

Verification commands:

- In `client/`: `npm run build` and `npm test` (press Ctrl+C if tests remain in watch mode).
- In `server/`: `npm run build`, then `npm start` to run compiled JavaScript from `dist/`.

Initial checks: both builds and the two generated Angular tests passed; compiled and TypeScript Express startup were verified. The client dependency audit reports 16 moderate findings in the Angular CLI dependency chain; the server installation audit reports none. No forced dependency upgrades were applied.
