# Architecture

## Confirmed
- Angular + TypeScript frontend; Node.js + ExpressJS backend.
- Frontend and backend communicate over HTTP with JSON.
- One reusable planet profile layout; dynamic point-of-interest content.
- Start with local sample data, then integrate public astronomical sources.

## Proposed (validate during implementation)
Use TypeScript for ExpressJS as well, Angular Router for navigation, HttpClient and a shared data service for API access. Prefer standalone Angular components if compatible with the generated project and course conventions. CSS or SCSS is open; SVG/CSS is a candidate for the orbital visualization. No 3D library needed initially.

## Repository layout
```text
client/   # Angular CLI application
server/   # ExpressJS application
docs/     # Shared planning and design references
AGENTS.md
README.md
```
Separate package manifests are a simple starting option. Exact folder names, build tooling and deployment remain open.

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

Angular owns browser navigation; Express owns API routes. Whether the deployed frontend is served by Express or separately is undecided. Angular client-side routing is a proposed implementation, not a course requirement.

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
Angular/Node versions, CSS vs SCSS, exact data schema, external providers, development proxy/CORS, deployment, default panel state and final header destinations. Use keyboard-accessible controls and a usable mobile layout; implementation details remain open.
