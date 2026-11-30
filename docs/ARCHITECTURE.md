# Architecture

## Confirmed
- Angular + TypeScript frontend; Node.js + ExpressJS backend.
- Frontend and backend communicate over HTTP with JSON.
- One reusable planet profile layout; dynamic point-of-interest content.
- Start with local sample data, then integrate public astronomical sources.
- Standalone Angular components, Angular Router, and HttpClient/shared service for future data access. The scaffold includes Router configuration; the HTTP service is not implemented yet.
- Tailwind CSS plus custom CSS; TypeScript for ExpressJS; separate `client/` and `server/` package manifests and lockfiles.
- Start with the installed Angular CLI 21.2.29, Node.js 22.14.0, and npm 11.21.2 (verified November 30, 2026). Angular 21 supports Node.js 22.14.0 per the [official compatibility table](https://angular.dev/reference/versions).

Initial installed versions: Angular framework 21.2.26, project-local Angular CLI 21.2.31, Tailwind CSS 4.3.5, Express 5.3.0, and server TypeScript 5.9.3. The local CLI patch was resolved from the generated package range; the global generator remains 21.2.29. Tailwind uses its PostCSS plugin, following the [official Angular setup](https://tailwindcss.com/docs/installation/framework-guides/angular). The server uses `tsx watch` for development and `tsc` followed by Node.js for compiled execution.

## Proposed (validate during implementation)
SVG/CSS is a candidate for the orbital visualization. No 3D library needed initially. API contracts and frontend/backend connectivity remain to be implemented in a later step.

## Repository layout
```text
client/   # Angular CLI application
server/   # ExpressJS application
docs/     # Shared planning and design references
AGENTS.md
README.md
```
This layout is now initialized with separate package manifests. Deployment remains open.

## Frontend design
- Application shell: shared header and router outlet.
- Solar system page: orbital diagram, planet markers, hover/focus information and navigation.
- Planet profile page: loads planet by route parameter and owns selected hotspot state.
- Planet viewer: image and selectable hotspots.
- Information panel: renders selected topic content.
- Planet data service: centralizes HTTP requests.

These are conceptual responsibilities, not mandatory component/file names. Avoid premature component splitting.

## Proposed routes
| Browser route | Purpose |
| --- | --- |
| `/` | Solar system overview |
| `/planet/:id` | Reusable planet profile |

Angular owns browser navigation; Express owns API routes. Angular Router is configured with an empty route list in the scaffold; the two page routes above have not been implemented. Whether the deployed frontend is served by Express or separately is undecided.

## Proposed API contract
| Method/path | Purpose |
| --- | --- |
| GET `/api/planets` | List planet summaries |
| GET `/api/planets/:id` | Planet details and initial points of interest |

A separate points-of-interest endpoint can be added if needed; do not require it before the initial slice. Return a 404 for unknown planet IDs. Define response types together before expanding the API.

Illustrative data fields (not a finalized schema):
- Planet summary: stable slug/id, name, orbital order, display color.
- Planet detail: summary fields, introduction, image reference, points of interest.
- Point of interest: id, title, description, normalized image-relative hotspot coordinates, optional media and source link.

Use consistent units for any scientific measurements and keep display coordinates separate from scientific orbital or geographic data. Hotspot placement should not imply precise geography unless verified.

## Data sources
NASA Image and Video Library and Solar System OpenData are candidates; NASA APOD and other services are optional. Verify availability, authentication, usage terms, attribution and response schemas before integrating. Curated local topic descriptions and hotspot coordinates may supplement external data. Keep secrets server-side; handle missing data and upstream failures.

## Open decisions
Exact data schema, external providers, development proxy/CORS, deployment, default panel state and final header destinations. Use keyboard-accessible controls and a usable mobile layout; implementation details remain open.
