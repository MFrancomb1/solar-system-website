# Sprint 4 planning handoff — Content and external API integration

Prepared December 16, 2026, after Sprint 3 closeout. This is planning context, not an approved provider selection, new architecture or implementation kickoff.

Current-status note (December 16, 2026): planning is now approved in [Sprint-4-kickoff.md](Sprint-4-kickoff.md), which supersedes the open questions and first planning action below. Sprint 4 reconciliation verified local main, cached origin/main and GitHub main at `89ccc0f` (`Complete Sprint 3 interactive planet profiles`). The uncommitted-status statements below describe the earlier handoff preparation and are preserved as history. Follow the approved kickoff for implementation; begin only 4.1.

## Request to ChatGPT

Help me plan Sprint 4 of my SEIS 622 Solar System Explorer project. Sprints 1–3 are complete. Review this handoff, the repository documentation and current source before recommending changes. Plan frontend and backend together: populate all eight profiles with meaningful content and points of interest, integrate appropriate external astronomical sources through Express, preserve the existing profile experience and handle unavailable upstream content gracefully.

Learning Angular is a primary objective. Discuss decisions and tradeoffs with me, propose manageable milestones and acceptance criteria, then help prepare an agreed Sprint 4 kickoff for guided implementation. Do not implement the sprint autonomously or treat suggestions below as approved decisions. The recorded course deadline is December 16, 2026; preserve that historical fact and continue using milestone-based work rather than compressing the sprint around it.

## Working preferences and boundaries

- Give one manageable exercise at a time, explain significant Angular/TypeScript choices, review my implementation and wait before substantial new work.
- Supply application code in chat for me to copy. Do not directly edit components, templates, stylesheets, backend source, configuration or assets without explicit permission. Test scripts and Markdown may be edited directly after source inspection.
- Run automated tests/builds at sprint closeout, when troubleshooting something broken, or when I explicitly request them. Routine exercises use focused source review and my browser feedback. Avoid repeated runs after each small change.
- Formatting is not a closeout requirement. Do not run formatting/whitespace checks or spend time on formatting-only cleanup unless I request it. Earlier whitespace notes in session history are not blockers.
- Do not commit, tag or push without a new explicit request. Previous permissions covered completed checkpoints only.
- Preserve the accepted development layout and plain navigation-link styling. Final colors, background treatment and visual polish are Sprint 5. Do not redesign the completed overview or add backlog features.
- Keep `npp-cropped.jpg` and `npp.jpg` until Sprint 5; I want them available for possible layout/resolution changes. Do not delete them during Sprint 4. The displayed image remains `npp-cropped_print.jpg`.
- Explain dependencies or substantial architecture changes before proposing implementation. Keep API credentials on the server and never commit secrets.

## Read first

- [Agent instructions](../AGENTS.md)
- [Project requirements](PROJECT.md)
- [Architecture and current API contract](ARCHITECTURE.md)
- [Roadmap](ROADMAP.md)
- [Progress, verification provenance and history](PROGRESS.md)
- [Startup and verification commands](../README.md)
- [Sprint 3 approved plan](Sprint-3-kickoff.md)
- [Submitted description and wireframes](design/SEIS%20622%20Class%20Project.pdf)

If this ChatGPT conversation has no repository access, attach this handoff and the documents/source relevant to the discussion. Ask for missing files rather than assuming their contents. Sprint 3 is uncommitted: GitHub alone may expose only the Sprint 2 baseline. Share the current working files for accurate planning.

## Completed baseline

The frontend uses standalone Angular/TypeScript components, Router, HttpClient through PlanetService, RxJS/AsyncPipe request states and local signals. Styling uses Tailwind/custom CSS. Express/TypeScript supplies eight local planet records. There is no database, authentication, external API integration or production hosting yet.

The overview at `/` shows the Sun, eight stylized orbital paths/planet controls, transient hover/focus tooltips and text links. The parent owns retrieval/navigation; the map child owns rendering/interaction and emits selected IDs. Preserve this completed experience and its summary contract.

The reusable `/planet/:id` profile now has:

- Introduction and large image in a flexible desktop grid; introduction/viewer/panel order at narrow widths.
- A PlanetViewer child receiving image/POI/selected-ID inputs and emitting `poiSelected` IDs. SVG group buttons support pointer, Tab focus, Enter and Space, with visible focus, enlarged transparent targets and selected state. Invalid coordinates are omitted.
- A PoiPanel child receiving the selected POI and emitting close. It renders text, optional image with alt/credit/source and a topic source link. Long content scrolls within a bounded panel.
- A parent-owned nullable selected-ID signal. Content is derived from the current planet. No initial panel; selecting another topic updates it; repeating selection keeps it open; close clears selection and returns focus to the marker. The viewer stays mounted during topic changes.
- Existing `paramMap`/`switchMap` request cancellation, loading/error/404 handling and overview return. Route emissions reset POI selection. Topic selection makes no new JSON request or URL change.
- Plain previous/next RouterLinks from backend navigation metadata, with no wraparound.
- Safe null/failed-image fallbacks. URL-keyed error signals allow a different image URL to render after an earlier failure.

Earth alone has rich content: the attributed NASA image and Atmosphere, Oceans and Exploration topics. Other planets currently have their introductory text, `image: null`, `pointsOfInterest: []` and valid neighbor references. All eight routes remain usable. Earth's current POIs have text/source only; optional panel images are supported and tested with synthetic fixtures.

## Contract to preserve

GET `/api/planets` returns a direct array of summaries, ordered Mercury through Neptune. Each summary has exactly `id`, `name`, `orbitalOrder` and `description`. An empty collection returns HTTP 200 `[]`.

GET `/api/planets/:id` returns one direct detail object including all POIs and navigation. Preserve the case-sensitive lowercase ID lookup. Unknown IDs return HTTP 404 with:

```json
{
  "error": {
    "code": "PLANET_NOT_FOUND",
    "message": "Planet not found."
  }
}
```

The frontend shapes are:

```typescript
interface PlanetSummary {
  id: string;
  name: string;
  orbitalOrder: number;
  description: string;
}
interface ImageReference {
  url: string;
  alt: string;
  credit?: string;
  sourceUrl?: string;
}
interface PointOfInterest {
  id: string;
  title: string;
  description: string;
  position: { x: number; y: number };
  image?: ImageReference;
  sourceUrl?: string;
}
interface PlanetReference { id: string; name: string; }
interface PlanetDetail extends PlanetSummary {
  image: ImageReference | null;
  pointsOfInterest: PointOfInterest[];
  navigation: {
    previous: PlanetReference | null;
    next: PlanetReference | null;
  };
}
```

Server and client have separate matching declarations. Server `Planet` stores the base fields/image/POIs; `getPlanetDetail(id)` adds navigation from a copy of the dataset sorted by `orbitalOrder`. Do not introduce a second frontend planet-order list or store duplicate neighbor records. Mercury has `previous: null`; Neptune has `next: null`.

Prefer normalizing external responses behind this contract. Any necessary extension should be discussed and coordinated across server/client/fixtures. No new endpoint, generalized media hierarchy or write API has been approved.

## Images and hotspot alignment

Fixed imagery is served by Angular from `client/public/`; Express supplies metadata. The existing public asset glob and `/api` development proxy require no changes solely for local images. Proposed local POI assets can use `client/public/images/poi/` when needed.

Earth uses `/images/planets/npp-cropped_print.jpg`: 1024 × 991, 446,230 bytes, opaque JPEG with black corners. Source: [NASA NPP Blue Marble](https://science.nasa.gov/svs/npp-blue-marble-2/). Credit: **NASA/NOAA/GSFC/Suomi NPP/VIIRS/Norman Kuring**. The source/rights/credit were checked during Sprint 3; retain attribution and verify each new asset's terms and dimensions.

The viewer currently hardcodes the sample's `0 0 1024 991` viewBox, image rectangle and percent-to-coordinate conversion. POIs use image-relative X/Y percentages from the top-left, finite and within 0–100. IDs are unique within a planet. Earth's topic positions are Atmosphere (78,26), Oceans (25,65) and Exploration (48,40).

These are thematic interface locations, not precise geography. When adding other assets, decide how the reusable viewer learns their dimensions/aspect ratios and maps markers to the actual rendered image rectangle. Changing only the image URL can misalign markers when proportions/cropping change. Keep chosen main images stable so curated hotspots remain valid; do not use arbitrary changing search results as the viewer background without a placement strategy.

## Sprint 4 decisions to discuss

1. **Content inventory:** which introductions, topics and optional media will each planet receive? Decide a manageable common depth and which Earth content can stay. Three topics per planet is a candidate based on the Earth example, not a confirmed requirement for every planet.
2. **External integration:** what data/media will actually be fetched by Express from a public provider, and how will its origin be documented? Local text, downloaded files or source links alone do not fulfill the planned external API integration. NASA Image and Video Library and Solar System OpenData are existing candidates, not approved providers. Verify current availability, authentication, terms, attribution, limits and response schemas before selecting one.
3. **Normalization:** map provider identifiers/fields/media into the existing lowercase planet IDs and detail contract. Keep provider-specific retrieval out of Angular components and preserve one-detail-request topic switching. Decide whether summaries need any upstream data or should remain curated.
4. **Stable viewer assets:** choose per-planet imagery, attribution and dimension metadata/placement strategy. Discuss whether main images remain curated local assets while external integration supplies other content. This is an open choice, not an approved approach.
5. **Failure behavior:** agree on timeouts, bounded retries/cache behavior if needed, missing fields/media, rate limits and partial provider outages. Decide how curated fallback content is distinguished from fresh external content without making otherwise usable profiles fail. The current 404 means the planet ID is unknown; preserve that distinction.
6. **Backend structure:** separate provider access and normalization from Express handlers/local content as justified by the implementation. Avoid an unnecessary architecture overhaul, new storage layer or dependency. Keep credentials server-side; decide configuration only after provider requirements are verified.
7. **Verification:** plan focused provider/normalization tests, upstream-failure tests and all-eight content checks. Preserve the current routing/selection/error regressions. Use controlled responses for failures, live read-only checks for actual provider/API/asset behavior and student browser checks for alignment/layout. Do not run the entire suite after every exercise.

Suggested planning sequence: inventory the missing content, verify one candidate provider with a representative response, agree on field mapping/fallbacks and image geometry, then define small implementation milestones. After agreement, prepare `docs/Sprint-4-kickoff.md`; do not treat this sequence as implementation authorization.

## Source locations

```text
client/src/models/planet.ts
client/src/app/services/planet-service.ts
client/src/app/app.routes.ts
client/src/app/pages/planet-profile/planet-profile.{ts,html,css,spec.ts}
client/src/app/pages/planet-profile/planet-viewer/planet-viewer.{ts,html,css,spec.ts}
client/src/app/pages/planet-profile/poi-panel/poi-panel.{ts,html,css,spec.ts}
client/src/app/pages/solar-system/solar-system.spec.ts
client/public/images/planets/
client/angular.json
client/proxy.conf.json
server/src/index.ts
server/src/planets.ts
server/test/planets.test.ts
server/tsconfig.json
```

Braces above abbreviate filenames; inspect actual files before proposing changes.

## Verification and Git provenance

The preceding Sprint 3 verification passed **47 Angular tests across six files**, **four server data tests** and **both production builds**. Commands, from the respective directories:

```powershell
# client/
node node_modules/@angular/cli/bin/ng.js test --watch=false
npm run build

# server/
node --import tsx --test test/planets.test.ts
npm run build
```

Live read-only checks verified two matching ordered summary lists, 16 rich detail responses with correct neighbors, six expected exact-ID 404s, and Angular's Earth JPEG response matching the local file bytes. Three overview/profile URLs returned the Angular HTML shell. Tests cover marker input/output/keyboard/focus, missing/failed images, optional panel media, selection/switch/repeat/close/reset, no extra JSON requests, retaining viewer DOM, neighbor boundaries and existing request errors/cancellation. Server tests cover data helpers; no standalone automated Express HTTP suite was introduced.

These results come from the preceding verification run, not a fresh run for this handoff. Browser acceptance is student-reported. No independent browser automation, screen-reader, CSS geometry/target-size measurement, external-provider integration, deployment or fresh dependency audit is claimed. Historical audit findings remain in PROGRESS.md. Formatting checks were explicitly waived for final closeout; no clean-formatting claim is made.

At handoff preparation, local HEAD remains `980ef6c` (Sprint 2). Sprint 3 application/tests/docs/assets are in the working tree, including new component/test/image files; no Sprint 3 commit, tag or push has been requested or performed. No fresh remote query was made. This is not a clean-checkout handoff: share current working files with ChatGPT, not just the GitHub link.

## First planning action

Review the current Earth flow and identify the content/provider/image-geometry decisions needed to extend it to all eight planets. Propose a small Sprint 4 plan for discussion. Preserve the completed overview/profile behavior, defer final visual decisions and retained-image cleanup to Sprint 5, and keep implementation guided.
