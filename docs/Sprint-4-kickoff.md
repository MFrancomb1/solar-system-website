# Sprint 4 kickoff — Content and external API integration

Date: December 16, 2026.

## Instructions to Codex

Read `AGENTS.md`, `README.md`, `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, `docs/PROGRESS.md`, `docs/Sprint-3-kickoff.md`, `docs/Sprint-4-handoff.md`, and the submitted project PDF in `docs/design/`. Inspect current source, configuration, and Git state. Reconcile this approved plan with the working implementation before proposing changes.

Learning Angular remains a primary objective. Give the student one manageable exercise at a time, explain significant TypeScript/Angular/Express choices, provide application code in chat for the student to copy, review the student's implementation, and wait before substantial new work. Do not directly edit application source, templates, stylesheets, backend code, configuration, or assets without explicit permission. Test scripts and Markdown may be edited directly after inspecting the relevant source. Do not add dependencies or substantial architectural changes without discussion and approval.

Use focused source review and student browser feedback for routine exercises. Run automated tests/builds at sprint closeout, when troubleshooting a problem, or when explicitly requested. Formatting/whitespace checks and formatting-only cleanup are not required; do not perform them unless specifically requested.

Do not commit, tag, or push without a new explicit request. Preserve the existing overview, profile interaction, shared colors and plain navigation-link styling. Final visual polish and optional features belong to later work.

## Starting baseline

Sprints 1–3 are complete. During Sprint 4 planning, GitHub exposed commit `89ccc0f` (`Complete Sprint 3 interactive planet profiles`) as the latest repository commit. The older handoff and status entries stating that Sprint 3 was uncommitted predate that push. Verify current local/remote state; preserve historical provenance rather than asserting that today's working tree is clean.

Sprint 3 verification recorded 47 passing Angular tests across six files, four passing server data tests, both production builds and live direct/proxied API and image checks. Browser acceptance was student-reported. These are historical results, not fresh Sprint 4 checks.

The current app has:
- Angular standalone components, Router, HttpClient through `PlanetService`, RxJS/AsyncPipe request states and local signals. Express/TypeScript serves eight curated local planet records. Angular runs on port 4200 and proxies relative `/api` requests to Express on port 3000.
- A completed SVG overview with eight selectable planets. Do not modify the overview unless a genuine regression requires it.
- One routed `PlanetProfile` at `/planet/:id`, with `paramMap`/`switchMap` request cancellation, loading/404/error states, reset on route change, overview return link and nonwrapping previous/next links.
- A `PlanetViewer` child with SVG image/hotspot rendering, named focusable controls, pointer and Enter/Space activation, selected state, enlarged hit targets, focus restoration and image failure fallback.
- A `PoiPanel` child rendering the selected topic's description, optional image, credit, media source link and topic source link. Initially no panel; switching topics retains the viewer and makes no additional JSON request. Close clears selection and restores focus. Preserve these boundaries.
- Earth alone has its attributed main image and three working POIs (Atmosphere, Oceans, Exploration). The other planets retain introductory text, null main image, empty POI collection and valid navigation.
- Viewer geometry is currently hardcoded to Earth's 1024 × 991 asset, including the SVG viewBox, image rectangle and percent-to-coordinate conversion. This is the first implementation issue Sprint 4 addresses.

## Sprint objective and priorities

Complete all eight planet profiles with a curated, attributed primary image and three meaningful, accurately sourced educational POIs per planet (24 total). Integrate at least one remotely retrieved NASA Image and Video Library asset through Express, demonstrating that selection in Angular displays externally sourced educational media. Mars will be the second complete profile and the first external API demonstration.

Required: reusable image geometry, working content across eight planets, the one live external integration, preserved interactions/API behavior, and closeout verification. Additional externally enriched POIs are optional; at least one genuine integrated example is sufficient for this sprint's minimum demonstration. Basic upstream timeout and graceful local fallback are recommended as part of the first integration; advanced caching, retry logic and extensive provider infrastructure are low priority. Do not sacrifice completing the profiles for optional integration breadth.

No numerical-data provider, additional external APIs, generalized video/media system, database, authentication, write API, 3D rendering, or unrelated architecture refactor. Scientific measurements may appear within curated text when verified and useful; a separate structured scientific-data feature is deferred. Final appearance, animations, header destinations and deployment decisions remain later work. The recorded course deadline is December 16, 2026; preserve it as project history and follow the prioritized milestones.

## Confirmed decisions

### Content inventory and sourcing

Retain Earth’s existing topics and descriptive content if accurate and adequately sourced. Start with the following topic candidates for the other planets; refine precise names and copy during their implementation exercises.

| Planet | Topic 1 | Topic 2 | Topic 3 |
| --- | --- | --- | --- |
| Mercury | Cratered surface | Extreme temperatures | MESSENGER mission |
| Venus | Atmosphere | Greenhouse effect | Volcanic surface |
| Earth | Atmosphere | Oceans | Exploration |
| Mars | Olympus Mons | Polar ice caps | Rover exploration |
| Jupiter | Great Red Spot | Atmosphere | Galilean moons |
| Saturn | Rings | Atmosphere | Titan |
| Uranus | Axial tilt | Atmosphere | Rings |
| Neptune | Storms | Atmosphere | Triton |

Keep one concise introduction per planet and roughly two to four sentences per topic as a starting point. Use stable IDs unique within each planet, meaningful titles, and source links that support the actual claims. Verify all educational content and quantitative statements against reliable primary sources before writing it; do not invent facts, asset IDs, measurements or attribution. NASA's planet and mission pages are good starting points:

- https://science.nasa.gov/solar-system/planets/
- https://science.nasa.gov/solar-system/solar-system-facts/

Prefer original concise summaries over copying publisher text. Optional images should illustrate the corresponding topic rather than merely decorate it. Marker positions are thematic interface locations, not precise geography; do not imply geographic accuracy without justification.

### Primary imagery and reusable SVG geometry

Continue storing stable, curated main planet images in `client/public/images/planets/`. Angular serves them using its existing public asset configuration; Express supplies image metadata. No Express static middleware or proxy change is needed. Select full-disk or whole-planet images with useful resolution, reasonable file size, consistent visual treatment and an appropriate view of rings where relevant. Verify each asset's actual file dimensions, source, usage terms, credit and meaningful alt text before use. Preserve the established continuous background, layout and dominant viewer. Reserve visual refinements for Sprint 5.

Keep Earth's displayed `npp-cropped_print.jpg` unchanged (1024 × 991; NASA/NOAA/GSFC/Suomi NPP/VIIRS/Norman Kuring; https://science.nasa.gov/svs/npp-blue-marble-2/). Retain both larger `npp-cropped.jpg` and `npp.jpg` until Sprint 5; do not remove, replace or switch to them during this sprint.

Extend the primary image metadata only, using a shape such as:

```typescript
interface PlanetImageReference extends ImageReference {
    width: number;
    height: number;
}
```

Set `PlanetDetail.image` and server `Planet.image` to `PlanetImageReference | null`; keep optional POI media using the existing `ImageReference`. Coordinate declarations and fixtures. Validate positive finite dimensions and handle absent/invalid geometry safely.

Use the dimensions to derive a responsive SVG viewBox, image rectangle and marker coordinates from a shared geometry calculation. A recommended simple approach is a constant viewBox width of 1024 and derived height `1024 * image.height / image.width`, mapping percentages into that rectangle. This preserves the Earth viewBox and approximately consistent marker sizing while respecting different proportions. The exact implementation can be reviewed in 4.1. Keep the image and markers in the same coordinate space, preserve aspect ratio, and avoid letterboxing/cropping mismatches. Use the existing percentage origin/range (top-left, X right, Y down, both 0–100). Do not hardcode per-planet SVG coordinates or stretch images. Check Saturn's comparatively wide ring imagery and target usability during browser acceptance.

Preserve the viewer's null/failed-image fallback, invalid-coordinate filtering, selected state, named keyboard controls and focus behavior. Avoid new rendering dependencies, redundant topic buttons, or a redesigned panel.

### Existing frontend-facing API

Preserve the direct JSON summary array at `GET /api/planets` containing exactly `id`, `name`, `orbitalOrder`, and `description` in Mercury-through-Neptune order. The overview remains entirely local and independent of NASA. An empty list remains HTTP 200 with `[]`.

Preserve `GET /api/planets/:id` as the single detail response containing all topics, image metadata and lightweight navigation references. Apart from primary image dimensions, keep the existing contract; use optional POI image metadata for the external demonstration. Do not require upstream-specific fields or a new endpoint in Angular. Preserve exact case-sensitive lookup and HTTP 404:

```json
{
  "error": {
    "code": "PLANET_NOT_FOUND",
    "message": "Planet not found."
  }
}
```

Derive navigation from the ordered local dataset: Mercury has no previous; Neptune has no next; no wraparound. Retain `PlanetService.getPlanets()` and `getPlanet(id)`, the profile request-state model and parent-owned local selection. Images remain separate resource requests; switching POIs must not make another JSON request, change the URL, recreate the viewer or reload the page.

### NASA integration and backend organization

Use only the NASA Image and Video Library API (https://images-api.nasa.gov). Reference documentation: https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf. During planning a real unauthenticated exact-ID request returned HTTP 200 for the following candidate:

```bash
curl 'https://images-api.nasa.gov/search?nasa_id=PIA24542&media_type=image'
```

Asset PIA24542, **Perseverance's Selfie with Ingenuity**, is the proposed media for Mars's Rover Exploration POI. The live response contained one matching asset, available size variants, and creator metadata. Official source: https://science.nasa.gov/photojournal/perseverances-selfie-with-ingenuity/; stated credit: NASA/JPL-Caltech/MSSS. Verify the actual response, selected image URL, asset-specific usage conditions/credit, and meaningful alt text during implementation. NASA and JPL usage guidance: https://www.nasa.gov/nasa-brand-center/images-and-media/ and https://www.jpl.nasa.gov/jpl-image-use-policy/. Do not assume all third-party material in NASA's collections is freely reusable. A provider-specific numerical request quota was not verified; avoid unnecessary requests and confirm applicable restrictions before expanding the integration.

Use a predetermined, reviewed NASA ID for each enriched POI rather than a free-text search with unpredictable results. Store the ID and any reviewed attribution/source/alt metadata in server-only configuration or curated records as appropriate; do not expose provider-specific internals in the frontend contract. Express must actually request the external API at runtime and incorporate returned metadata (in particular the selected image URL) into the detail JSON. Merely downloading a NASA image, hardcoding its external URL, or adding a source link does not satisfy the API demonstration.

Keep the backend small:
- `server/src/index.ts`: existing routes and response handling; coordinate detail enrichment in the existing detail handler.
- `server/src/planets.ts`: curated data, types and existing pure `getPlanetDetail(id)` navigation assembly.
- New `server/src/nasa-service.ts`: outgoing requests, validation and normalization into our image-reference shape. Prefer native Node.js `fetch()` and async/await; no Axios or new dependency. A small helper such as `getNasaImage(nasaId): Promise<ImageReference | null>` expresses the intended boundary; discuss passing curated alt/source/credit metadata as needed.

Do not add a separate backend planet-service module yet. Keep the local helper synchronous and preserve its tests; make the detail handler asynchronous only as needed to await the provider. Check the local ID first, so an unknown ID yields the existing 404 without any upstream call. Enrich a request-local detail/POI copy rather than mutating shared seed data. The overview route never depends on NASA.

Explain the difference between Angular's Observable-based HTTP retrieval and Express's Promise-based outgoing request. Validate the response at runtime (HTTP status, JSON shape, matching NASA ID, correct media type, usable HTTPS image link from the provider and verified attribution). Prefer a reasonably sized image variant; don't construct arbitrary URLs or display unreviewed provider HTML. Preserve the curated description and meaningful source link. A missing or invalid optional remote image should not invalidate otherwise usable content.

Use a bounded upstream timeout (approximately five seconds is a suggested starting point), no automatic retries on the profile request, and basic error handling returning local content when enrichment fails. This is a small recommended reliability safeguard for the demonstration, not a mandate for complex resilience infrastructure. Optional success caching with a simple in-memory TTL, further logging, and more NASA assets can be considered only after required content works. No credentials are needed for the observed unauthenticated request; if provider requirements change, keep secrets on the server and out of version control.

## Milestones (review between each)

### 4.1 — Generalize PlanetViewer geometry

Inspect the existing models, `planet-viewer.ts`, template, stylesheet, and related fixtures. Explain the current Earth-specific assumptions. Coordinate the new primary-image dimension metadata in server/client contracts and Earth record first, then replace hardcoded geometry with a shared derived responsive coordinate system. Retain normalized positions and existing interaction behavior. Use a controlled differently proportioned image/fixture to reason about scaling; no real external request yet.

Acceptance: Earth still uses its exact existing asset, image geometry and three valid hotspots; a different aspect ratio renders image and marker positions together. Missing or invalid geometry fails safely, existing selection and focus behavior remains intact, and the student reviews the implementation and browser result.

### 4.2 — Populate Mars as a second vertical slice

Select and verify a curated local Mars primary image (do not assume the illustrative planning thumbnail is a selected asset). Record its dimensions, source, usage terms, credit and alt text. Prepare precisely three sourced Mars POIs and their thematic positions; Olympus Mons, Polar Ice Caps and Rover Exploration are candidates. Integrate the data through the existing endpoint, reusing the same viewer/panel.

Acceptance: Earth and Mars both display attributed local imagery, three accurately sourced interactive topics and existing neighbor links; Mars uses the generalized geometry without creating planet-specific components. Direct profile entry, selection, close, and route reset remain usable. Student verifies the browser layout and hotspot placement before proceeding.

### 4.3 — First external NASA API demonstration

Begin with the reviewed PIA24542 example (or discuss a better verified asset if unavailable). Examine a live representative response and explain normalization. Introduce `nasa-service.ts` in one small exercise; then integrate its output into Mars's Rover Exploration POI using the existing detail handler and `ImageReference`. Prefer a simple timeout/fallback rather than retries or a caching framework. Preserve all local text and other topics. Keep the browser's remote image request separate from Express's JSON retrieval.

Acceptance: a real outgoing request from Express retrieves NASA metadata for the chosen ID, the Mars detail response includes the normalized image reference, and selecting the POI shows the intended external image with credit/source. Demonstrate the runtime integration through direct/proxied API checks and the student browser. Switching POIs makes no further JSON requests. Verify, or document a limitation in, basic provider-unavailable fallback.

### 4.4 — Complete the remaining six planet profiles

Populate Mercury, Venus, Jupiter, Saturn, Uranus and Neptune in manageable batches. For each, choose an attributed stable primary image, verified dimensions, concise sourced introduction and three meaningful sourced POIs with valid positions. Render data through the same reusable layout and validate actual image/crop alignment; review before adding the next batch. Keep all IDs and ordering stable.

Acceptance: all eight planet profiles supply a main image and exactly three valid distinct POIs per planet; all educational claims and images have traceable sources. Viewer and panel work consistently across different image proportions. Existing summary/navigation/selection/error behavior remains intact. Additional API-sourced imagery and lightweight caching are optional only if the required content is complete and time permits.

### 4.5 — Verification and closeout

Review the final data, source and attribution records, upstream integration, viewer geometry, and route interactions. Update the existing tests and run the closeout checks below. Conduct live API/provider/asset checks and student browser review. Record actual evidence, known limitations, and deferred optional scope. Do not rerun formatting checks, commit, tag or push without explicit request.

Acceptance: eight complete profiles, 24 functional POIs, at least one demonstrably API-sourced Mars media item, unchanged ordered summaries and exact-ID errors, nonwrapping neighbors, and existing interaction/error regressions preserved. Tests/builds and live/manual checks pass or actual limitations are documented. The optional caching and broader external media population are not closeout prerequisites.

## Verification plan

Review `client/src/models/planet.ts`, `client/src/app/services/planet-service.ts`, profile/viewer/panel components and specs, overview integration tests, `client/angular.json`, `server/src/index.ts`, `server/src/planets.ts`, `server/test/planets.test.ts`, and relevant configuration. Coordinate summary and detail fixtures separately. Existing server tests assume only Earth has content; update assertions to reflect the new milestone and final all-eight inventory rather than weakening unrelated navigation/identity checks.

At closeout use:
- From `client/`: `node node_modules/@angular/cli/bin/ng.js test --watch=false` and `npm run build`.
- From `server/`: `node --import tsx --test test/planets.test.ts` and `npm run build`. Include the new provider test file(s) in the Node test runner command if added.

Preserve existing route reuse, request cancellation, selection/reset, no-extra-JSON-request, focus/keyboard, optional media and error-state tests. Add focused geometry tests using different aspect ratios and invalid dimensions. Add controlled provider normalization/fallback tests without depending on live NASA responses; use the existing Node test runner, no additional framework. Cover correct asset selection, empty/malformed response and timeout/failure as appropriate. Confirm external enrichment does not mutate local data or delay or alter the summary endpoint.

Live, read-only: verify ordered four-field summary lists on ports 3000/4200, all eight detail responses and neighbor references, exact-ID 404 responses, actual static assets and dimensions, the demonstrated live NASA request and its normalized response, and external image rendering. Use controlled responses to test failure rather than stopping or corrupting a running application. Do not claim an actual network test based on a mock response.

Student browser acceptance: inspect all eight profiles, proportions (especially Saturn), actual hotspot placement and target usability, panel text/media/credit links, selection/switch/close, focus/keyboard navigation, previous/next and overview return, direct URLs/refresh/history, and basic narrow-screen behavior. Document limits: unit tests cannot establish rendered alignment, image decoding, target size or assistive-technology behavior. No independent browser automation or production deployment verification is assumed.

## Documentation reconciliation

Update `docs/ARCHITECTURE.md` with approved geometry, provider, data and failure-handling decisions, distinguishing planned and implemented status. Expand Sprint 4 in `docs/ROADMAP.md` with 4.1–4.5 and the agreed required/optional scope. Preserve later sprint and historical records. Record meaningful session work, changed files, verification actually performed, blockers and next steps in `docs/PROGRESS.md`. Reconcile stale Sprint 3 uncommitted-status references in README/current-status documentation with verified Git evidence. Keep `AGENTS.md`, `docs/PROJECT.md` and the submitted wireframe unchanged unless a real conflict requires approval. Maintain traceable content and asset provenance in the records and, if useful, a small documented credits inventory. Store this approved kickoff as `docs/Sprint-4-kickoff.md`.

## First action

Inspect the current repository and reconcile the approved plan with its actual source. Begin only milestone 4.1: explain why the current Earth-specific SVG coordinate system needs generalizing and propose the small initial exercise of extending the primary image type and adding the current Earth dimensions, coordinating server/client fixtures as needed. Provide application changes in chat for the student to copy. Stop for student implementation and review before completing the viewer geometry exercise. Do not populate Mars, integrate NASA, change the overview or rewrite the app in the first exercise.
