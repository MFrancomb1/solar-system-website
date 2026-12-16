# Sprint 3 kickoff — Interactive planet profiles

Date: December 16, 2026.

## Instructions to Codex

Read `AGENTS.md`, `README.md`, `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, `docs/PROGRESS.md`, `docs/Sprint-2-kickoff.md` and the submitted PDF in `docs/design/` (especially the profile wireframe on page 2). Inspect current source, configuration and Git status before proposing edits. Reconcile this approved plan with the working application.

Learning Angular is a primary objective. Explain each significant choice and give the student one manageable exercise at a time. Provide application code in chat for the student to copy; do not directly edit application source, templates, stylesheets or configuration without explicit permission. Tests and Markdown may be edited directly after inspecting the relevant source. Review the student's implementation, run relevant checks, explain results and obtain approval before moving to substantial new work. Do not implement the sprint autonomously. Do not introduce dependencies or major architecture changes without approval. Do not commit, tag or push without a new explicit request.

## Starting baseline

Sprint 2 is complete. GitHub's latest commit during planning was `980ef6c`, matching the student's push report. Verify current local and remote state; some README and progress entries still describe the closeout as uncommitted. Historical closeout: 29 Angular tests passed across four files, both production builds passed, and live API/proxy checks verified all eight planets and exact-ID 404 errors. Browser acceptance was student-reported; these are not fresh Sprint 3 results.

Preserve standalone Angular components, Router, `PlanetService`/HttpClient, RxJS/AsyncPipe request states, Tailwind/custom CSS and Express/TypeScript. Keep the current `/planet/:id` route, `paramMap`/`switchMap` request cancellation, error states and overview return link. Angular can reuse the same profile component across planet IDs. The development proxy forwards `/api` from Angular port 4200 to Express port 3000. The detail model currently aliases the summary, and the profile displays only name/description. Do not redesign the completed overview.

## Sprint objective

Build one fully interactive Earth profile using a reusable implementation for all eight planets. Visitors select hotspots on a large planet image, view educational content, dismiss the POI panel and navigate between planets or back to the overview. Topic selection must not reload the page, change the URL or obscure the planet. Keep incomplete profiles usable. Sprint 4 will populate all eight profiles and integrate public APIs; Sprint 5 will polish the design. Focus on the milestones rather than compressing the sprint around the recorded course deadline.

## Confirmed design and architecture

### Layout

- Use the submitted wireframe as a starting point, not a rigid two-column layout. Start with a flexible desktop grid, approximately 40% introduction/panel and 60% planet viewer. Keep the planet dominant.
- Use one continuous outer-space background based on existing colors, without a visible column divider or separate column backgrounds. Preserve the shared shell and plain navigation-link styling.
- Initially show the introduction and planet, with no visible POI panel. Reveal the panel on selection; keep the planet visible and stable while content switches. Handle longer content without pushing the viewer away. Use a usable stacked narrow-screen fallback.
- Do not add pill-shaped POI buttons or a redundant visible topic selector. Hotspots are the primary controls and must be accessible by keyboard.
- Defer dynamic layout expansion, animated panel transitions, background refinements and connecting lines to optional Sprint 5 polish.

### Components and interaction state

Retain the existing routed `PlanetProfile`; introduce two focused children as needed, under its page directory:

- `PlanetProfile`: owns route/HTTP state, layout, selected POI ID, derived selected POI and navigation. Preserve the existing observable request flow.
- `PlanetViewer`: receives typed image/POI inputs and selected ID, renders the SVG image/hotspots and emits a typed `poiSelected` ID. No API calls or routing.
- `PoiPanel`: receives the selected POI, displays title, description, optional media and source/credit, and emits a close event. No API calls or independent selection state.

Use a local nullable signal for selected POI ID, initially `null`. Derive selected content from the current planet rather than duplicating data. Selecting another valid hotspot updates the panel; selecting the same one leaves it open. Close clears the selection. Use `@if` to show the panel only for a valid selection; switching topics must not recreate the viewer. Reset selection on planet ID changes, including Back/Forward and recovery from errors. Keep selection out of the URL, persistent storage and global services.

### SVG viewer

Reuse Sprint 2's native SVG approach, with the planet rendered using `<image>` and POI markers in the same responsive viewBox. No HTML positioning overlay, 3D engine or visualization dependency. Use image-relative X/Y coordinates from 0 to 100 (top-left origin); a square sample can use `viewBox="0 0 100 100"`. Preserve aspect ratio and map coordinates to the actual image rectangle if the asset is not square. Verify alignment while resizing. Positions are thematic interface locations, not scientifically precise geography; keep them tied to the curated image.

Follow existing orbital-map patterns for meaningful labels, focusable SVG button semantics, visible focus, click and Enter/Space activation, preventing unintended Space scrolling and indicating selected state. Provide usable targets, an accessible image/viewer description without hiding interactive descendants, a labeled panel and a named native close button. Ensure focus remains usable after dismissal. All sample POIs require valid hotspots; omit malformed markers gracefully. No separate visible POI controls.

### Data contract and backend

Keep `GET /api/planets` exactly as it is: a direct array of summaries (`id`, `name`, `orbitalOrder`, `description`), ordered Mercury to Neptune; empty collection returns 200 `[]`. Expand `GET /api/planets/:id` to return one detail object including all POIs, image metadata and navigation. Preserve exact case-sensitive lookup and 404 `{ "error": { "code": "PLANET_NOT_FOUND", "message": "Planet not found." } }`. No new JSON endpoint or write API.

Proposed TypeScript shape (coordinate server/client types and fixtures; retain `PlanetSummary`):

```typescript
interface ImageReference {
  url: string;
  alt: string;
  credit?: string;
  sourceUrl?: string;
}
interface HotspotPosition { x: number; y: number; }
interface PointOfInterest {
  id: string;
  title: string;
  description: string;
  position: HotspotPosition;
  image?: ImageReference;
  sourceUrl?: string;
}
interface PlanetReference { id: string; name: string; }
interface PlanetNavigation {
  previous: PlanetReference | null;
  next: PlanetReference | null;
}
interface PlanetDetail extends PlanetSummary {
  image: ImageReference | null;
  pointsOfInterest: PointOfInterest[];
  navigation: PlanetNavigation;
}
```

POI IDs are unique within each planet; coordinates are finite and within range. Use three sample Earth POIs (Atmosphere, Oceans and Exploration are suggested). Incomplete planets have `image: null`, `pointsOfInterest: []` where absent, valid navigation and a graceful content fallback. Missing image or optional media must not break a profile. Start with text, optional image and source link; defer generalized video/media architecture until needed.

The existing `PlanetService.getPlanet(id)` can consume the expanded detail. Topic switching makes no additional JSON requests; images load separately as resources. Sprint 4 can normalize external content behind the same contract. Keep credentials server-side and verify providers, terms and schemas then. Local seed content is not a replacement for the external API requirement.

### Images and navigation

Store fixed imagery in Angular's existing `client/public/images/planets/` (e.g. `earth.jpg`), and optional local POI media in `client/public/images/poi/`. Verify asset configuration. Express supplies URLs such as `/images/planets/earth.jpg` and attribution metadata; the browser requests files from Angular. Do not add Express static middleware or proxy changes solely for fixed assets. Stable imagery keeps hotspots aligned. Select a real NASA Earth image in 3.2; verify its source, rights, required credit, dimensions, crop and file size, and provide meaningful alt text. No specific asset has been approved yet.

Express derives previous/next lightweight references from the existing dataset sorted by `orbitalOrder`, rather than storing duplicate neighbor data or maintaining a second frontend order list. No wraparound: Mercury has no previous, Neptune has no next. Null references omit the corresponding link. Use plain `RouterLink` anchors; preserve the overview return link in all states. Direct entry, refresh and browser history must continue to work.

## Milestones (review between each)

### 3.1 — Flexible profile layout

Restructure the existing success template and scoped CSS around the name/description, reserved viewer space and future panel area. Explain proportional grid columns and responsive fallback. Preserve existing request states and return link. No contract changes or new components yet.

Acceptance: Earth renders existing API text; the viewer area dominates a continuous background; no initial POI panel or extra controls; narrower widths remain usable; existing tests and browser navigation remain intact.

### 3.2 — Extended detail contract and imagery

Coordinate server/client interfaces and fixtures, prepare attributed Earth imagery and three POIs, and derive navigation metadata. Preserve the summary projection, detail route and errors. Verify static asset configuration and URLs, and live direct/proxied API responses.

Acceptance: Earth detail returns image metadata, three valid POIs and neighbors; asset loads; eight summaries remain unchanged and ordered; incomplete profiles and unknown IDs behave correctly. Relevant checks pass or limitations are recorded.

### 3.3 — Reusable SVG PlanetViewer

Build the child incrementally: image and viewBox first, then data-driven markers, typed inputs/output, selection styling and keyboard interaction. Explain parallels to the orbital map.

Acceptance: Earth and all markers render and scale together; markers have accessible names, visible focus and usable click/Enter/Space behavior; emit correct IDs without API calls; missing content is safe. Check visual alignment and target usability in a browser.

### 3.4 — Dynamic PoiPanel

Connect viewer output to the parent's selection signal; derive active POI and conditionally render `PoiPanel`. Display text, optional image/source and credit; implement close, selected marker state and route reset.

Acceptance: no initial panel; selecting opens it, switching updates it, repeat selection leaves it open, closing clears it. Viewer stays visible and is not recreated. No extra JSON requests, route change or reload. Navigating away/back clears selection; missing content is safe.

### 3.5 — Navigation and verification

Render previous/next links from detail navigation metadata, omit unavailable boundaries, verify all eight routes and run regression checks. Update documentation with actual outcomes.

Acceptance: full Earth exploration flow works; all eight routes are usable; correct orbital-order navigation with no wraparound; overview return, 404/network/server errors and recovery work; tests/builds, live API/asset checks and student browser acceptance pass or limitations are documented.

## Verification and documentation

Inspect existing models, service, routes, profile source/tests, solar-system tests and orbital-map patterns, `client/angular.json`, `server/src/index.ts` and `server/src/planets.ts`. Extend existing HTTP testing and RouterTestingHarness coverage rather than adding frameworks. Update detail fixtures separately from summaries (all-eight map tests currently flush summary-shaped detail fixtures). Preserve loading/error/return, route reuse and obsolete-request cancellation tests. Add focused tests for viewer input/output and keyboard events, panel selection/switching/close/reset, no extra JSON requests, missing content and neighbor boundaries.

Run from the appropriate directories:

- `client/`: `node node_modules/@angular/cli/bin/ng.js test --watch=false`
- `client/`: `npm run build`
- `server/`: `npm run build`

Perform read-only live checks on ports 3000/4200: unchanged summaries, rich details, exact-ID 404s, navigation and Angular image asset. Use controlled HTTP tests for failures. Student browser checks cover shared background/layout, scaling, alignment, target size, focus, panel visibility/overflow, navigation, direct URL, refresh and history. DOM tests cannot establish real layout or assistive-technology usability. Record checks actually performed and remaining limitations.

Update `docs/ARCHITECTURE.md` with confirmed decisions, distinguishing planned from implemented; expand Sprint 3 in `docs/ROADMAP.md`; reconcile stale Git status in README/PROGRESS with verified evidence; record progress, changed files, checks, blockers and next steps after meaningful sessions. Preserve history, later sprint scope and recorded deadline. Leave AGENTS, PROJECT and wireframe unchanged unless a real conflict requires approval. Store this kickoff as `docs/Sprint-3-kickoff.md`.

## Definition of done

One reusable profile; Earth has an attributed image and three working accessible SVG POIs; panel is initially absent, dismissible and updates in place; route changes reset selection; all eight profiles remain usable; summary contract and overview preserved; detail contains POIs/image/navigation; static images served by Angular; neighbor links follow orbital order without wraparound; tests/builds and live/manual checks documented. No external integration, unrelated refactoring, new visualization dependencies or optional polish yet.

## First action

Inspect the repository and reconcile documentation. Begin only 3.1: explain the flexible layout and provide a small HTML/CSS exercise for the current profile using existing API text, a reserved planet-viewer area and the shared dark background. Preserve request states and return link. Do not introduce POI data, new components, selection state, media serving or neighbor navigation in the first exercise. Stop for student implementation and review.
