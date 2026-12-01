# Architecture

## Confirmed
- Angular + TypeScript frontend; Node.js + ExpressJS backend.
- Frontend and backend communicate over HTTP with JSON.
- One reusable planet profile layout; dynamic point-of-interest content.
- Start with local sample data, then integrate public astronomical sources.
- Standalone Angular components, Angular Router, and HttpClient through PlanetService for API access. The shared shell, overview and reusable profile routes are implemented.
- Tailwind CSS plus custom CSS; TypeScript for ExpressJS; separate `client/` and `server/` package manifests and lockfiles.
- Start with the installed Angular CLI 21.2.29, Node.js 22.14.0, and npm 11.21.2 (verified November 30, 2026). Angular 21 supports Node.js 22.14.0 per the [official compatibility table](https://angular.dev/reference/versions).

Initial installed versions: Angular framework 21.2.26, project-local Angular CLI 21.2.31, Tailwind CSS 4.3.5, Express 5.3.0, and server TypeScript 5.9.3. The local CLI patch was resolved from the generated package range; the global generator remains 21.2.29. Tailwind uses its PostCSS plugin, following the [official Angular setup](https://tailwindcss.com/docs/installation/framework-guides/angular). The server uses `tsx watch` for development and `tsc` followed by Node.js for compiled execution.

## Proposed (validate during implementation)
SVG/CSS is a candidate for the orbital visualization. No 3D library needed initially. The initial API contract and frontend/backend connection are implemented; external providers and richer content remain later work.

## Repository layout
```text
client/   # Angular CLI application
server/   # ExpressJS application
docs/     # Shared planning and design references
AGENTS.md
README.md
```
This layout is now initialized with separate package manifests. Deployment remains open.

## Frontend implementation and planned extensions
- Application shell: shared header and router outlet (implemented).
- Solar system page: backend-supplied planet links (implemented); orbital diagram, markers and hover/focus information are Sprint 2 work.
- Planet profile page: reads route IDs through paramMap/switchMap and displays the name/description (implemented); selected-hotspot state is later work.
- Planet viewer and information panel: images, hotspots and topic switching are planned for Sprint 3.
- PlanetService: centralizes typed HTTP requests (implemented); components own loading/success/error view states and templates render them through AsyncPipe.

Development requests use relative /api URLs. Angular's development server forwards /api/** to Express on localhost:3000 through client/proxy.conf.json. Production hosting and connectivity are still open.

Page tests use provideHttpClientTesting/HttpTestingController for controlled responses and provideRouter with the real route definitions. Profile tests use RouterTestingHarness to verify route parameters, reuse, errors and recovery without a live backend. client/tsconfig.app.json explicitly sets rootDir to ./src.

These are conceptual responsibilities, not mandatory component/file names. Avoid premature component splitting.

## Implemented browser routes
| Browser route | Purpose |
| --- | --- |
| `/` | Solar system overview |
| `/planet/:id` | Reusable planet profile |

Angular owns browser navigation; Express owns API routes. Both browser routes are implemented in app.routes.ts. Whether the deployed frontend is served by Express or separately is undecided.

## Initial API contract (confirmed)

This Sprint 1 contract is implemented using local Earth/Mars records. The student implemented the API and Angular connection/views with guided review. External data integration is deferred to Sprint 4.

| Method/path | Purpose |
| --- | --- |
| GET `/api/planets` | List planet summaries |
| GET `/api/planets/:id` | Retrieve one planet's details |

Both endpoints require no request body, query parameters or authentication. Successful responses use HTTP 200 and JSON. Return the array/object directly, without a `data` wrapper.

| Field | Type | Summary | Detail | Meaning |
| --- | --- | --- | --- | --- |
| `id` | string | Required | Required | Unique, stable lowercase slug, initially `earth` or `mars`; URL lookup uses an exact match |
| `name` | string | Required | Required | Nonempty display name, initially `Earth` or `Mars` |
| `orbitalOrder` | number | Required | Required | Unique integer 1–8, counting outward from the Sun; Earth is 3 and Mars is 4 |
| `description` | string | Omitted | Required | Nonempty plain-text introductory description; the JSON field is `description`, not `introduction` |

GET `/api/planets` returns summaries sorted by ascending `orbitalOrder`:

```json
[
  { "id": "earth", "name": "Earth", "orbitalOrder": 3 },
  { "id": "mars", "name": "Mars", "orbitalOrder": 4 }
]
```

GET `/api/planets/earth` returns one detail object, for example:

```json
{
  "id": "earth",
  "name": "Earth",
  "orbitalOrder": 3,
  "description": "Earth is the third planet from the Sun."
}
```

Descriptions are sample content and can be edited without changing the contract. GET `/api/planets/mars` returns the corresponding Mars object. An ID absent from the current dataset (including `Earth`, `pluto`, or a not-yet-populated planet) returns HTTP 404 with:

```json
{
  "error": {
    "code": "PLANET_NOT_FOUND",
    "message": "Planet not found."
  }
}
```

An empty collection returns HTTP 200 with `[]`. No write endpoints or database are needed for this step. Keep one local array of detail records and derive summaries from it to avoid duplicated data. These API paths are distinct from Angular's future `/planet/:id` browser route.

## Future contract extensions (not implemented)

Display colors, image references, points of interest, media and source links are deferred. A point of interest may later include id, title, description, normalized image-relative hotspot coordinates, and optional media/source links. A separate points-of-interest endpoint can be added if needed. Prefer additive extensions; renaming existing fields or changing their types requires coordinated server/client updates.

Use consistent units for any scientific measurements and keep display coordinates separate from scientific orbital or geographic data. Hotspot placement should not imply precise geography unless verified.

## Data sources
NASA Image and Video Library and Solar System OpenData are candidates; NASA APOD and other services are optional. Verify availability, authentication, usage terms, attribution and response schemas before integrating. Curated local topic descriptions and hotspot coordinates may supplement external data. Keep secrets server-side; handle missing data and upstream failures.

## Open decisions
Future data-schema extensions, external providers, deployment/production connectivity, default topic-panel state and final header destinations. Development connectivity is resolved through Angular's proxy. Use keyboard-accessible controls and a usable mobile layout; further implementation details remain open. These status updates introduce no new architecture or sprint scope.
