# Architecture

## Confirmed
- Angular + TypeScript frontend; Node.js + ExpressJS backend.
- Frontend and backend communicate over HTTP with JSON.
- One reusable planet profile layout; dynamic point-of-interest content.
- Start with local sample data, then integrate public astronomical sources.
- Standalone Angular components, Angular Router, and HttpClient through PlanetService for API access. The shared shell, overview and reusable profile routes are implemented.
- Tailwind CSS plus custom CSS; TypeScript for ExpressJS; separate `client/` and `server/` package manifests and lockfiles.
- Native SVG/CSS for the top-down orbital overview, with a centered Sun, eight circular orbital paths and eight planet markers. Distances and sizes are stylized and explicitly labeled not to scale. No visualization or state-management dependencies are needed.
- Start with the installed Angular CLI 21.2.29, Node.js 22.14.0, and npm 11.21.2 (verified November 30, 2026). Angular 21 supports Node.js 22.14.0 per the [official compatibility table](https://angular.dev/reference/versions).

Initial installed versions: Angular framework 21.2.26, project-local Angular CLI 21.2.31, Tailwind CSS 4.3.5, Express 5.3.0, and server TypeScript 5.9.3. The local CLI patch was resolved from the generated package range; the global generator remains 21.2.29. Tailwind uses its PostCSS plugin, following the [official Angular setup](https://tailwindcss.com/docs/installation/framework-guides/angular). The server uses `tsx watch` for development and `tsc` followed by Node.js for compiled execution.

Sprint 2 decisions were established in [the kickoff](Sprint-2-kickoff.md). Approved design choices below describe the implementation target; current implementation status is recorded separately.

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
- Application shell: shared header and router outlet, with dark global styling and shell spacing (implemented).
- Solar system page: centered title/introduction before the API state block and wrapping backend-supplied planet navigation (implemented); owns API loading/success/empty/error handling and profile navigation. The student accepted their link-border styling as a development baseline, with final visual refinements reserved for Sprint 5.
- Orbital-map child: `client/src/app/pages/solar-system/orbital-map/`. Milestones 2.1–2.5 are complete. The child receives API summaries through a required signal input; computed render records combine summaries with ID-keyed frontend display settings and calculated positions. SVG loops render paths and named, focusable planet controls; click/Enter/Space emit a typed planetSelected ID. Local hover/focus signals and a dismissal flag drive the HTML tooltip, with SVG-relative placement, side flipping, width clamping, a cancellable close delay and Escape dismissal. Pending close timers are canceled on destruction. The parent mounts the map only for successful nonempty results, preserving request states and profile links. Its handler injects Router and navigates to `/planet/:id`; all-eight marker/profile/return integration tests pass, and the student confirmed browser Back, keyboard selection, direct URLs and missing-ID behavior. Records without display configuration are skipped. The map scales within a viewport-aware width cap; the student accepted current sizing and tooltip behavior. Browser layout and target sizes have not been independently measured.
- Planet profile page: reads route IDs through paramMap/switchMap and displays the name/description (implemented); selected-hotspot state is later work.
- Planet viewer and information panel: images, hotspots and topic switching are planned for Sprint 3.
- PlanetService: centralizes typed HTTP requests (implemented); components own loading/success/error view states and templates render them through AsyncPipe.

Development requests use relative /api URLs. Angular's development server forwards /api/** to Express on localhost:3000 through client/proxy.conf.json. Production hosting and connectivity are still open.

Page tests use provideHttpClientTesting/HttpTestingController for controlled responses and provideRouter with the real route definitions. Profile tests use RouterTestingHarness to verify route parameters, reuse, errors and recovery without a live backend. client/tsconfig.app.json explicitly sets rootDir to ./src.

Overview routing integration tests use RouterTestingHarness and all-eight typed fixtures to dispatch real marker clicks through the child output and parent handler. They assert the resulting Router URL, detail HTTP request, profile content and return-link navigation back to all eight controls. These are controlled Angular routing/HTTP tests, not live browser history or refresh checks.

Orbital-map tests supply the required input through fixture.componentRef.setInput before first rendering. A focused regression verifies a supplied subset, preservation of API fields, corresponding SVG paths/markers and reactive removal when the input is replaced with an empty list.

Interaction tests dispatch pointer, focus and keyboard events through the DOM to verify tooltip content/ARIA association, Escape dismissal while retaining focus, and click/Enter/Space output IDs. Vitest's fake clock checks delayed close cancellation during pointer travel into the box. Visual placement and clipping rely on the student's browser acceptance rather than unit-test layout measurements.

Keep the existing pages/services/models layout and avoid additional component splitting until needed.

### Orbital-map responsibilities (confirmed Sprint 2 design)

- The page passes planet data to the child through an Angular input. The child emits a selected planet ID through an output; the page uses Angular Router to open `/planet/:id`. The child owns SVG rendering and local hover/focus state, without making HTTP requests or owning route navigation.
- Use one fixed SVG viewBox; `0 0 1000 1000` is the starting coordinate system, with the Sun at `(500, 500)`. Basic CSS scaling supports different viewport widths. Development starts with static positions.
- Keep frontend display configuration keyed by planet ID: orbital radius, visual radius, initial angle and color. Calculate marker coordinates with cosine and sine, converting degrees to radians when needed. These are display choices, not scientific distances, sizes or current astronomical positions.
- Milestone 2.1 uses temporary typed development records to learn and verify rendering. Milestone 2.2 removes those records and connects the API data, retaining only display configuration on the frontend.
- Show transient name/description tooltips on hover and keyboard focus. Provide named, keyboard-operable planet controls with visible focus. Tooltips must not obstruct activation or clip at the diagram edges. The Sun is visual only; there is no persistent selection panel.
- Preserve the existing RxJS/AsyncPipe request states and profile paramMap/switchMap behavior. Use Angular inputs/outputs, `@for`/`@if`, and local signals/computed where useful, without a wholesale state refactor.
- Start with the desktop layout from the submitted wireframe. A dedicated vertical mobile visualization is deferred. Animation is optional only after core acceptance and student approval.

## Implemented browser routes
| Browser route | Purpose |
| --- | --- |
| `/` | Solar system overview |
| `/planet/:id` | Reusable planet profile |

Angular owns browser navigation; Express owns API routes. Both browser routes are implemented in app.routes.ts. Whether the deployed frontend is served by Express or separately is undecided.

## Sprint 1 API contract (implemented baseline)

This contract describes the verified Sprint 1 closeout using local Earth/Mars records and is retained as the milestone 2.1 checkpoint baseline. The student implemented the API and Angular connection/views with guided review. The current working tree implements the Sprint 2 extension described below, including coordinated frontend updates and live verification. External data integration is deferred to Sprint 4.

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

An empty collection returns HTTP 200 with `[]`. No write endpoints or database are needed for this step. Keep one local array of detail records and derive summaries from it to avoid duplicated data. These API paths are distinct from Angular's implemented `/planet/:id` browser route.

## Sprint 2 API extension (implemented and verified)

- The local dataset contains Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune, with orbitalOrder values 1 through 8. The list remains sorted by ascending orbitalOrder.
- The existing `description` field is required in list summaries as well as details. A Sprint 2 summary contains `id`, `name`, `orbitalOrder` and `description`, without a separate `summary` field. Descriptions are available for later tooltips without per-hover HTTP requests.
- Frontend PlanetSummary requires `description: string`, and summary test fixtures include it. PlanetDetail is a named alias of PlanetSummary while both shapes match; the detail response shape does not change.
- Preserve direct JSON responses, HTTP 200 with `[]` for an empty list, exact case-sensitive ID lookup, and the existing HTTP 404 error shape. The detail endpoint and browser routes remain unchanged.
- Verified December 3: all eight ordered summaries and matching detail records returned through Express on port 3000 and Angular's proxy on port 4200. Unknown/case-mismatched IDs returned the agreed JSON error with HTTP 404. The list route preserves the local array's existing order. The student reports successful API-fed map/list rendering; source review, controlled HTTP tests and the child-input regression cover the preserved request states and input updates.
- Milestone 2.2 is complete; its implementation and verification are included in the milestone 2.2 checkpoint. The earlier milestone 2.1 checkpoint retains the verified Sprint 1 backend contract.
- Refreshed at Sprint 2 closeout December 16: both ordered eight-planet lists matched through ports 3000/4200, all 16 detail responses matched their summaries, and six unknown/case-mismatched ID requests returned the agreed 404 JSON. The Angular tests (29) and both production builds passed. Live empty/failure states were not induced; controlled HTTP tests cover those paths.

## Future contract extensions (not implemented)

Image references, points of interest, media and source links are deferred. Orbital display colors and coordinates belong to the confirmed frontend rendering configuration, rather than a new API extension. A point of interest may later include id, title, description, normalized image-relative hotspot coordinates, and optional media/source links. A separate points-of-interest endpoint can be added if needed. Prefer additive extensions; renaming existing fields or changing their types requires coordinated server/client updates.

Use consistent units for any scientific measurements and keep display coordinates separate from scientific orbital or geographic data. Hotspot placement should not imply precise geography unless verified.

## Data sources
NASA Image and Video Library and Solar System OpenData are candidates; NASA APOD and other services are optional. Verify availability, authentication, usage terms, attribution and response schemas before integrating. Curated local topic descriptions and hotspot coordinates may supplement external data. Keep secrets server-side; handle missing data and upstream failures.

## Open decisions
Profile/media schema extensions, external providers, deployment/production connectivity, default profile topic-panel state and final header destinations remain open. Development connectivity uses Angular's proxy. SVG, the orbital-map component boundary, frontend display configuration and the list-description extension are confirmed. Sprint 2 includes basic SVG scaling and keyboard accessibility; a dedicated vertical mobile visualization remains deferred.
