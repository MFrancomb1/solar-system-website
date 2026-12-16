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

Sprint 2 decisions were established in [its kickoff](Sprint-2-kickoff.md); Sprint 3 decisions are established in [the approved profile kickoff](Sprint-3-kickoff.md). Sprint 4 decisions are approved in [the content/API kickoff](Sprint-4-kickoff.md). Approved design choices below describe the implementation target; current implementation status is recorded separately.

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
- Planet profile page: implemented flexible grid, route/HTTP states, local nullable selected-POI-ID signal, derived selected content and backend-supplied previous/next RouterLinks. The existing paramMap/switchMap resets selection on route emissions and cancels obsolete requests. Topic changes make no JSON request and retain the viewer; close clears selection and restores marker focus.
- PlanetViewer and PoiPanel: implemented under the profile directory. Viewer has typed image/POI/selected-ID inputs and ID output, image/markers in the sample's 1024 x 991 viewBox, valid-coordinate filtering and named click/Enter/Space controls. Signal view queries support focus return. Panel has a required POI input and close output, text/source and optional image/credit rendering. Both use URL-keyed failed-image signals; changing to a different image URL recovers rendering. Missing main images show a fallback without markers.
- PlanetService: centralizes typed HTTP requests (implemented); components own loading/success/error view states and templates render them through AsyncPipe.

Development requests use relative /api URLs. Angular's development server forwards /api/** to Express on localhost:3000 through client/proxy.conf.json. Production hosting and connectivity are still open.

Page tests use provideHttpClientTesting/HttpTestingController for controlled responses and provideRouter with the real route definitions. Profile tests use RouterTestingHarness to verify route parameters, reuse, errors and recovery without a live backend. client/tsconfig.app.json explicitly sets rootDir to ./src.

Overview routing integration tests use RouterTestingHarness and all-eight typed fixtures to dispatch real marker clicks through the child output and parent handler. They assert the resulting Router URL, detail HTTP request, profile content and return-link navigation back to all eight controls. These are controlled Angular routing/HTTP tests, not live browser history or refresh checks.

Orbital-map tests supply the required input through fixture.componentRef.setInput before first rendering. A focused regression verifies a supplied subset, preservation of API fields, corresponding SVG paths/markers and reactive removal when the input is replaced with an empty list.

Interaction tests dispatch pointer, focus and keyboard events through the DOM to verify tooltip content/ARIA association, Escape dismissal while retaining focus, and click/Enter/Space output IDs. Vitest's fake clock checks delayed close cancellation during pointer travel into the box. Visual placement and clipping rely on the student's browser acceptance rather than unit-test layout measurements.

Keep the existing pages/services/models layout. Sprint 3 introduces only the focused profile children described below, when their milestones need them.

### Planet-profile responsibilities (implemented Sprint 3 design)

Verified December 16: 47 Angular tests across six files, four server data tests and both production builds passed. The student accepted the core viewer/panel/navigation browser flow. Desktop grid places introduction/panel beside the viewer; narrow layout orders introduction, viewer and panel. The panel scrolls within a bounded height. The main JPEG's black background and current colors are accepted development styling, with refinements deferred to Sprint 5. Independent layout/target-size/accessibility measurements remain outstanding.

- Build one fully interactive Earth profile using a reusable layout for all eight planets. Start with an approximately 40% introduction/panel and 60% viewer desktop grid, a continuous background inherited from the shared dark shell, and a usable stacked narrow-screen fallback. Preserve plain navigation links. No visible column divider or separate column backgrounds.
- The introduction and dominant planet viewer appear first; the POI panel is initially absent. Selecting topics reveals or updates the panel without obscuring, moving away from or recreating the viewer. Accommodate longer content without pushing the viewer away. No redundant visible topic selector or pill-shaped POI controls.
- Retain the routed `PlanetProfile` as owner of route/HTTP states, layout, selected POI ID, derived selected content and navigation. Preserve `paramMap`/`switchMap`, request cancellation, `AsyncPipe`, errors and the overview return link in every state.
- `PlanetViewer` receives typed image/POI inputs and the selected ID, renders the SVG image and hotspots, and emits a typed `poiSelected` ID. It makes no JSON requests and owns no routing; the browser loads the image resource separately.
- `PoiPanel` receives the selected POI, renders text, optional image and source/credit, and emits a close event. It owns neither HTTP retrieval nor independent selection state.
- Keep the selected POI ID in a local nullable signal, initially `null`; derive the selected POI from the current planet. Another valid hotspot switches content, repeated selection leaves the panel open, and close clears selection. Render the panel with `@if` only for a valid selection. Reset selection on planet ID changes, including browser history and recovery after errors. Keep selection out of URLs, storage and global services.
- Use native SVG `<image>` and markers within one responsive viewBox. The current Earth viewer uses `0 0 1024 991`, matching the curated JPEG rectangle; normalized X/Y percentages map to that rectangle. Preserve its aspect ratio. New imagery with other aspect ratios must map markers to its actual rendered image rectangle in Sprint 4. Positions are thematic interface locations, not precise geography.
- Hotspots are the keyboard-accessible primary controls: meaningful labels, focusable SVG button semantics, visible focus, click/Enter/Space activation, prevention of unintended Space scrolling, usable targets and selected-state indication. Give the viewer an accessible description without hiding interactive descendants. Label the panel, use a named native close button and retain usable focus after dismissal. Omit malformed markers gracefully.
- Milestones were student-applied and reviewed incrementally: layout, detail contract/content, viewer controls, panel/state and navigation. The existing RxJS/AsyncPipe request flow was retained. Selected content is derived by a small parent method from the current view-state planet and selection signal, without duplicating planet data or adding a subscription.

Dynamic layout expansion, panel transitions, background refinements and connecting lines remain optional Sprint 5 polish. No new visualization/state dependencies or generalized video architecture are needed for Sprint 3.

Sprint 4 priority update, December 16: the student requests a focused panel/viewport sizing fix before Sprint 4 closeout. The current `max-height: min(28rem, 50svh)` and width-scaled media can require internal scrolling despite unused viewport space. Review usable panel height and media sizing together, preserving the dominant viewer, selection/focus behavior and narrow-screen overflow. Implementation is deferred to 4.5 at the student's request; broader visual refinements remain Sprint 5.

Confirmed 4.5 refinement after the initial panel-height exercise: use the available viewport height for the desktop profile, enlarge the viewer beyond its previous 40rem width cap, and reserve a stable bottom navigation row. Bound the topic panel relative to its available grid space/viewport with internal scrolling; put optional media after the heading and before descriptive text. Make the shared Solar System Explorer title a RouterLink to `/` and remove the redundant profile return link, including in loading/error states where the shared header remains available. Implement with shell/profile flex/grid sizing and preserved SVG aspect ratio/coordinate mapping; use stacked natural flow at narrow widths. These user-requested changes supersede the earlier always-present profile return-link requirement and the interim unbounded-panel exercise. Update navigation tests for the shared title link; no fixed-position overlay navigation or new rendering dependency is needed.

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

This contract describes the verified Sprint 1 closeout using local Earth/Mars records and is retained as the milestone 2.1 checkpoint baseline. The student implemented the API and Angular connection/views with guided review. Sprint 2 and Sprint 3 extensions are described below, with coordinated frontend updates and live verification. External data integration is deferred to Sprint 4.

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
- Frontend PlanetSummary requires `description: string`, and summary test fixtures include it. At the Sprint 2 checkpoint, PlanetDetail was a named alias of PlanetSummary while both shapes matched; Sprint 3 deliberately replaces that alias with the extended interface below.
- Preserve direct JSON responses, HTTP 200 with `[]` for an empty list, exact case-sensitive ID lookup, and the existing HTTP 404 error shape. The detail endpoint and browser routes remain unchanged.
- Verified December 3: all eight ordered summaries and matching detail records returned through Express on port 3000 and Angular's proxy on port 4200. Unknown/case-mismatched IDs returned the agreed JSON error with HTTP 404. The list route preserves the local array's existing order. The student reports successful API-fed map/list rendering; source review, controlled HTTP tests and the child-input regression cover the preserved request states and input updates.
- Milestone 2.2 is complete; its implementation and verification are included in the milestone 2.2 checkpoint. The earlier milestone 2.1 checkpoint retains the verified Sprint 1 backend contract.
- Refreshed at Sprint 2 closeout December 16: both ordered eight-planet lists matched through ports 3000/4200, all 16 detail responses matched their summaries, and six unknown/case-mismatched ID requests returned the agreed 404 JSON. The Angular tests (29) and both production builds passed. Live empty/failure states were not induced; controlled HTTP tests cover those paths.

## Sprint 3 detail extension (implemented and verified)

Milestone 3.2 expands only GET `/api/planets/:id`, preserving the direct object response, exact case-sensitive lookup and existing 404 JSON. GET `/api/planets` stays a direct array of the four existing summary fields, ordered by `orbitalOrder`; empty collections remain HTTP 200 `[]`. No new JSON endpoint, write API or database is planned.

Frontend `PlanetDetail` now extends `PlanetSummary`; backend types and detail fixtures agree with it. Server `Planet` stores the four base fields plus image/POIs; `PlanetDetail` adds derived navigation. The separate packages maintain their own declarations without importing client source into the server. `PlanetService.getPlanet(id)` retains its existing request. Current shape:

| Detail field/type | Current contract |
| --- | --- |
| `image: ImageReference \| null` | Main image metadata or explicit absence |
| `pointsOfInterest: PointOfInterest[]` | All topics included in the detail response; empty when absent |
| `navigation: PlanetNavigation` | Nullable `previous` and `next` lightweight planet references |
| `ImageReference` | Required `url` and meaningful `alt`; optional `credit` and `sourceUrl` |
| `PointOfInterest` | Required `id`, `title`, `description` and `position: { x: number; y: number }`; optional `image` and `sourceUrl` |
| `PlanetReference` | Required `id` and `name` |

POI IDs are unique within a planet; positions are finite and within 0–100. Earth has Atmosphere (78,26), Oceans (25,65) and Exploration (48,40), with curated descriptions and verified NASA source links. Other planets retain existing text, `image: null`, `pointsOfInterest: []`, valid navigation and a graceful fallback. Missing main images or optional media do not break a profile. Topic switching makes no additional JSON requests; images load separately as resources.

Express derives neighbors from the existing dataset sorted by `orbitalOrder`, without duplicating neighbor data or maintaining a frontend order list. No wraparound: Mercury has `previous: null`; Neptune has `next: null`. Render plain `RouterLink` anchors only for available references in 3.5. Preserve direct entry, refresh, browser history and the overview return link.

Fixed imagery is stored in `client/public/images/planets/`; optional local POI images can later use `client/public/images/poi/`. Angular's existing public asset glob supports these paths. Express supplies `/images/planets/npp-cropped_print.jpg` and attribution metadata; Angular serves the file. No Express static middleware or proxy changes were added. The student explicitly chose to retain the two larger source JPEGs until Sprint 5 to preserve options for final layout/resolution decisions. Do not remove them during Sprint 3 cleanup or Sprint 4. They are also copied into production assets; revisit their disposition during Sprint 5 polish.

Selected NASA Earth image: npp-cropped_print.jpg, 1024 x 991, 446,230 bytes, from [NPP Blue Marble](https://science.nasa.gov/svs/npp-blue-marble-2/). Full credit: NASA/NOAA/GSFC/Suomi NPP/VIIRS/Norman Kuring, verified against [SVS](https://svs.gsfc.nasa.gov/30002); educational use was checked against NASA's media guidelines during asset selection. This is a VIIRS/Suomi NPP composite using observations from January 4, 2012. Alt text and source URL are supplied in the response. The JPEG has opaque black corners. Stable imagery keeps curated hotspots aligned. Text/source and optional image rendering are implemented; generalized video handling remains deferred. Sprint 4 can normalize external content behind the same contract.

Existing overview/request-state/route-reuse/cancellation coverage is preserved. Detail fixtures are separate from summary fixtures, including the all-eight routing tests. New viewer/panel tests cover typed data rendering, malformed coordinates, click/Enter/Space, selected state, focus restoration, optional media, missing images and failed-image recovery. Parent integration covers selection/switch/repeat/close/reset, no extra JSON requests, retaining viewer DOM, error recovery and navigation boundaries. Four Node/tsx server tests cover all-eight neighbors, Earth data validity, exact IDs and sorting a copy. Live closeout verified two unchanged matching summary lists, 16 matching rich details and neighbors, six exact-ID 404s, and exact Earth JPEG bytes through Angular. Three browser URLs returned the HTML shell. These do not establish browser layout, image/marker alignment, target usability or panel overflow; browser acceptance is student-reported.

Orbital display configuration remains frontend-owned and separate from API content. Use consistent units for scientific measurements and keep thematic hotspot positions separate from scientific geographic data.

## Sprint 4 approved design and implementation status

Implemented and closed December 16: all eight attributed primary images, 24 sourced topics, shared validated image/marker geometry and runtime NASA enrichment for Mars Rover Exploration. The student applied and accepted the viewport shell/profile/viewer layout, bounded panel with media before description, stable bottom navigation and shared RouterLink title replacing the local return text. The title focus selector is corrected and source-verified. Final verification passed 52 Angular tests, 10 server tests, both production builds and live all-eight direct/proxied API/error/NASA/asset checks; the student explicitly declined rerunning tests/builds after the final one-line CSS selector correction. Earlier exercise stages are recorded in PROGRESS.md. No functional Sprint 4 blocker remains identified; Sprint 5 planning context is in Sprint-5-handoff.md.

### Primary imagery and geometry

- Keep stable, attributed main images in `client/public/images/planets/`, served by Angular using its existing asset configuration. Express provides metadata; no static middleware or proxy change is needed. Preserve Earth's exact `npp-cropped_print.jpg` (1024 × 991) and retain both larger JPEGs through Sprint 4.
- Add `PlanetImageReference extends ImageReference` with required numeric `width` and `height`. Use it only for client `PlanetDetail.image`, server `Planet.image` and the viewer's primary-image input (all nullable). Optional `PointOfInterest.image` remains `ImageReference`, without required geometry. Keep separate matching declarations in the client/server packages and coordinate fixtures.
- Derive one shared SVG rectangle: width 1024, height `1024 * image.height / image.width`. Use it for viewBox, image rectangle and normalized marker mapping (`x / 100 * width`, `y / 100 * height`). The origin remains top-left, X right and Y down. Preserve aspect ratio without stretching, cropping or internal letterboxing that would separate marker and image coordinates. This retains Earth's existing geometry and approximately consistent marker sizing across assets.
- Validate positive finite dimensions and the derived geometry at runtime; TypeScript does not validate HTTP JSON. Missing/invalid geometry uses a safe fallback without markers. Preserve failed-image handling, coordinate filtering, keyboard controls, selection and focus return. Browser review must check actual alignment and target usability, especially wide Saturn imagery. Positions remain thematic, not geographic claims.

### Content and frontend contract

Complete eight attributed main images and exactly three distinct sourced topics per planet (24 total); retain Earth's topics if accurate. Mars is the second complete profile. The approved topic inventory is in the kickoff; verify concise original summaries, quantitative claims and asset-specific rights/credit against reliable primary sources during each content exercise. No new content is approved for implementation in the first 4.1 exercise.

Keep the ordered, exactly four-field summary array independent of upstream providers, HTTP 200 `[]`, exact case-sensitive detail lookup/404 JSON and derived nonwrapping navigation. Apart from primary-image dimensions, preserve the frontend contract, service methods and single detail retrieval. Topic switching remains parent-owned local state with no new JSON request, URL change or viewer recreation. Preserve the completed overview and current development styling.

### Provider boundary and failure handling

Implementation status December 16: nasa-service.ts now provides native fetch plus pure runtime normalization; the async detail handler composes them for Mars Rover Exploration using request-local copies. Live direct/proxied details contain the returned NASA image URL and student screenshot confirms rendering. Local summary/error behavior is preserved. Milestone 4.3 is closed; controlled provider tests are prepared but unrun, including failure/abort cases. Five-second timeout/null-fallback behavior is source-reviewed; executed controlled failure verification remains 4.5. No wrapper/extra planet-service module was needed. Remaining content expansion is 4.4.

- Use only the NASA Image and Video Library (`https://images-api.nasa.gov`) for this sprint's live external integration. At least one Express runtime retrieval must supply a returned image URL to a POI's existing optional image reference. Downloaded assets or hardcoded URLs alone do not satisfy this requirement. Mars Rover Exploration candidate: reviewed exact ID `PIA24542`, subject to implementation-time response, image, credit and usage verification. Planning evidence in the kickoff is historical, not a fresh provider check.
- Keep provider IDs and reviewed alt/source/credit metadata server-side. Introduce only `server/src/nasa-service.ts` for native `fetch`, runtime validation and normalization to `ImageReference | null`; no new dependency or separate planet-service module. Explain Promise/async-await on Express versus Angular's Observable-based HTTP retrieval when integrating.
- Keep `getPlanetDetail(id)` synchronous and pure in `planets.ts`. Make the existing detail handler asynchronous when needed: reject unknown local IDs before any upstream call, then enrich a request-local detail/POI copy without mutating shared records. The summary endpoint never calls NASA. No new frontend endpoint or provider-specific contract fields.
- Validate HTTP success, JSON shape, matching exact ID, image media type, usable provider HTTPS image URL and reviewed attribution. Select a reasonable image size; do not construct arbitrary URLs or render provider HTML. Verify actual responses and provider restrictions in 4.3 before expanding use.
- Use a bounded timeout (about five seconds) and graceful local-content fallback as the approved recommended starting safeguard. No automatic profile-request retries. Missing/invalid optional imagery must leave curated descriptions and source links usable. Simple success caching, additional logging and further remote assets are optional after required content; advanced resilience infrastructure is deferred. No credentials were needed in planning; any future secrets stay server-side.

No numerical-data provider, additional external APIs, database, authentication, write API, generalized video system, 3D rendering or unrelated refactor is in scope. Geometry/provider tests use controlled fixtures; live API/asset checks and student browser acceptance are recorded at closeout. Reserve automated tests/builds for closeout, troubleshooting or explicit requests; skip formatting checks unless requested.

## Data sources
NASA Image and Video Library is the approved external provider for Sprint 4. Curated primary imagery and educational descriptions use verified NASA/mission and other reliable primary sources with traceable attribution. Solar System OpenData, APOD and other API integrations are outside this sprint. Detailed sourcing and rights checks occur when content/assets are selected; no fresh provider availability or terms verification is claimed by this documentation reconciliation.

## Open decisions
Provider choice, primary-image storage/geometry, three-topics-per-planet scope and backend boundaries are approved above. Exact remaining assets/copy/positions and the NASA variant still need verification during their exercises; optional caching remains undecided. Deployment/production connectivity and final header destinations remain open. Sprint 3 component boundaries, rich detail, initially closed local selection, Angular-served imagery and nonwrapping navigation are implemented. Sprint 4 geometry/content/provider implementation remains pending. Development connectivity uses Angular's proxy. Final visuals and a dedicated vertical mobile overview remain deferred.
