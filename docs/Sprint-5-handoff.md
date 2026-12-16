# Sprint 5 planning handoff - Polish and final delivery decisions

Prepared December 16, 2026, after Sprint 4 closeout. This is planning context for ChatGPT, not an approved Sprint 5 implementation kickoff.

## Request to ChatGPT

Help me plan the remaining work for my SEIS 622 Solar System Explorer. Sprints 1-4 are complete. Review this handoff, repository documentation, current implementation and submitted wireframes before recommending changes. Prioritize useful final improvements and delivery requirements within the time I actually have available; ask about current time constraints rather than assuming the previous session's approximately 45-minute window is still available. The recorded course deadline is December 16, 2026; preserve it as project history.

Learning Angular remains a primary objective. Discuss a small prioritized Sprint 5 plan, explain tradeoffs and produce an agreed kickoff before substantial implementation. Preserve working functionality and the accepted profile layout. Do not implement backlog ideas or assume deployment is authorized. If repository access is unavailable, use the current files I provide and identify missing context.

## Workflow and permissions

- Follow [AGENTS.md](../AGENTS.md). Explain significant Angular/TypeScript/Express choices and provide application code for me to copy. Directly edit only Markdown and test scripts unless I explicitly grant an exception. Sprint 4's one-time permission to create a temporary SVG was specific to that file and is not general application-edit permission.
- Normally give one manageable exercise at a time and wait for implementation/review. I waived intermediate reviews for Sprint 4's six-planet content batch to conserve usage; that was a task-specific preference, not a permanent waiver of guided work.
- Use focused source review and my browser feedback between routine edits. Tests/builds belong at sprint closeout, troubleshooting or explicit requests. Do not repeatedly rerun passing checks without new changes or concerns.
- Formatting/whitespace checks and formatting-only cleanup are explicitly excluded unless I request them. They are not closeout gates.
- Do not commit, tag, push or deploy without a new explicit instruction. I intend to commit/push Sprint 4 myself after this handoff; verify Git state at the next session rather than assuming that happened.
- Keep the displayed Earth asset and both larger Earth JPEGs until we discuss their Sprint 5 disposition. No automatic deletion, replacement or resolution change.
- Explain dependencies/architecture changes before proposing them. No secrets in the frontend or repository.

## Read first

- [Project requirements](PROJECT.md), [architecture](ARCHITECTURE.md), [roadmap](ROADMAP.md) and [progress/evidence](PROGRESS.md).
- [README](../README.md) for startup/test commands.
- [Approved Sprint 4 kickoff](Sprint-4-kickoff.md) and [content/asset batch](Sprint-4-content-batch.md) for source provenance. The batch's implementation-pending language describes its preparation stage; all six records have since been applied.
- [Submitted project PDF](design/SEIS%20622%20Class%20Project.pdf), especially the shared header, orbital overview and dominant profile viewer with adjacent topic panel.

## Completed application

Angular standalone components, Router, HttpClient via PlanetService, RxJS/AsyncPipe request states and local signals form the frontend. Express/TypeScript provides curated local content plus runtime NASA image metadata enrichment. Angular runs on port 4200 and proxies relative `/api` requests to Express on 3000. No database, authentication, write API, 3D rendering or production hosting is implemented.

The overview at `/` displays the Sun, eight stylized orbital paths, eight selectable planets, transient hover/focus tooltips and text navigation. It is explicitly not to scale. Preserve its established parent retrieval/navigation and child rendering/interaction boundaries.

One reusable `/planet/:id` profile supports all eight planets:

- Eight attributed local primary images and exactly three sourced educational POIs per planet (24 total), stable lowercase IDs and concise introductions.
- PlanetViewer uses primary-image dimensions to derive a width-1024 SVG coordinate system and proportional height. The image rectangle and percentage-based marker coordinates use the same geometry. Invalid dimensions/positions and missing/failed images fail safely. Positions are thematic interface locations, not precise geography; a topic may describe a moon or rings absent from the main image.
- Named focusable SVG controls support click, Enter and Space, enlarged transparent hit regions and selected state. Parent-owned selection starts empty, switches locally, and clears on close/route changes. Closing restores marker focus. The viewer remains mounted during topic switching.
- PoiPanel orders heading/Close, optional image/credit, description, then topic source. Optional image failure retains text/source. Switching topics makes no additional JSON request or URL change; the browser loads image resources separately.
- `paramMap`/`switchMap` retains request cancellation and loading/not-found/error handling. Neighbor links are derived by the server without wraparound: Mercury has no previous, Neptune has no next.

## Accepted final Sprint 4 layout/navigation

The student accepted these changes after finding the earlier layout too small on a fullscreen display:

- Full-viewport flex application shell with a remaining-height scrollable main region.
- Desktop profile grid uses available height, with a larger responsive viewer instead of the earlier 40rem width cap. SVG fitting preserves proportions and marker alignment.
- Previous/next links occupy a stable bottom row rather than moving with panel length. They are normal navigation, not fixed overlays covering content.
- Panel height is bounded relative to available grid/viewport height, with internal scrolling. Media is placed above description and independently height-limited, reducing the initially clipped-image problem.
- Narrow screens use stacked introduction/viewer/panel flow and page scrolling, with a relative panel cap.
- The shared **Solar System Explorer** heading is a RouterLink to `/`. The redundant profile-local Back to the solar system text was removed; home navigation remains available in loading/error states through the shared shell.
- The final `h1 a:focus-visible` selector correction is applied and source-verified. At the student's explicit request, builds/tests were not repeated after that one-line correction. Earlier tests/builds passed; no independent focus-style measurement is claimed.

Do not restore the earlier unbounded panel experiment, local return link or fixed 40rem viewer cap merely because older documents/tests mention them.

## API/provider contract to preserve

`GET /api/planets` returns a direct ordered summary array with exactly `id`, `name`, `orbitalOrder`, `description`; an empty list is HTTP 200 `[]`. It remains local and never depends on NASA.

`GET /api/planets/:id` returns a direct detail object with primary image, all topics and lightweight previous/next references. Lookup is exact/case-sensitive. Unknown IDs return HTTP 404:

```json
{"error":{"code":"PLANET_NOT_FOUND","message":"Planet not found."}}
```

Primary images use `PlanetImageReference extends ImageReference` with required positive finite width/height. Optional POI media retains the smaller ImageReference shape: URL, alt, optional credit/source. Separate matching client/server declarations are intentional.

`server/src/nasa-service.ts` contains:

- `fetchNasaMetadata(nasaId): Promise<unknown>`: native fetch, exact-ID/image query, five-second AbortSignal timeout, HTTP/JSON/network fallback to null, no retries.
- `normalizeNasaImage(payload, nasaId, details): ImageReference | null`: object/array guards, exact asset/image/creator matching and selection of a returned 1280-wide JPEG on the HTTPS NASA asset origin with matching asset path. Returns reviewed alt/credit/source and the provider-returned URL. Does not render provider HTML or construct a guessed image URL.

The existing async detail handler first checks the local ID. For Mars's `rover-exploration` only, it awaits the provider and enriches a request-local detail/POI copy. Shared seed records are not modified. Null retrieval/normalization leaves the local topic content usable. `getPlanetDetail` remains synchronous; no additional backend planet-service module or frontend endpoint was introduced.

Live example: **PIA24542, Perseverance's Selfie with Ingenuity**, credit **NASA/JPL-Caltech/MSSS**, source https://science.nasa.gov/photojournal/perseverances-selfie-with-ingenuity/ . The actual medium image was visually inspected and decoded as 1280 x 941, 166,854 bytes. Express performs the metadata request at runtime; Angular's separate image request displays the returned URL. This is the required external API demonstration.

No provider-specific numerical quota was established. Success caching, extra remote imagery, retries and additional APIs were not required or implemented. Keep any future secrets server-side; the current request is unauthenticated.

## Asset/content provenance

Fixed images live in `client/public/images/planets/` and are served by Angular's existing public asset glob. No Express static middleware or proxy change was needed.

| Planet | Displayed file | Dimensions | Source/identifier |
| --- | --- | --- | --- |
| Mercury | mercury-globe.jpg | 1024 x 1024 | PIA15162 |
| Venus | venus-globe.jpg | 1280 x 1280 | PIA00271 |
| Earth | npp-cropped_print.jpg | 1024 x 991 | NASA NPP Blue Marble |
| Mars | mars-globe.jpg | 1280 x 1280 | NASA Mars Planet Globe |
| Jupiter | jupiter-globe.jpg | 1024 x 1280 | PIA04866 |
| Saturn | saturn-globe.jpg | 1280 x 619 | PIA11141 |
| Uranus | uranus-globe.jpg | 1280 x 1280 | PIA18182 |
| Neptune | neptune-globe.jpg | 1280 x 1278 | PIA01492 |

All have meaningful alt text and credit/source metadata. Venus is explicitly a radar-based, color-coded surface visualization with clouds removed. Neptune is an enhanced-color historical Voyager view, not a natural-color claim. Retain those explanations. Topic sources are stored on each record; remaining-six provenance is collected in the content batch.

NASA/JPL educational media guidance and asset-specific credit records were consulted. Do not assume every third-party image hosted by NASA is public domain. Mercury's legacy MESSENGER image-use-policy link was inaccessible during browsing; this limitation is preserved in PROGRESS.md. Both larger unused Earth JPEGs, npp-cropped.jpg and npp.jpg, are intentionally retained and copied into production assets; they are not automatically downloaded by the page. Reassess them only with the student.

## Verification evidence and limits

Final Sprint 4 checks on December 16, before the one-line focus-selector correction:

- **52 Angular tests across six files passed.** Coverage includes request/error/cancellation states, all-eight routing, viewer geometry/invalid inputs/keyboard/focus/selection, optional media and failure recovery, panel media-before-description order, no-extra-JSON/viewer-retention behavior and real shared-title navigation from loading/success/not-found states.
- **10 server tests passed** across planets.test.ts and nasa-service.test.ts: all-eight inventory/navigation, identity/errors/sorting, normalization/selection/nonmutation, malformed response rejection, exact-ID query, HTTP/JSON/network fallback, no retries and configured timeout/simulated abort.
- **Both production builds passed.** Angular initial bundle: 270.40 kB raw, 72.76 kB estimated transfer.
- Fresh live checks passed through ports 3000/4200: ordered four-field summaries, sixteen rich details with three topics/correct neighbors, six exact-ID 404s and Mars normalized remote media metadata. All eight served JPEGs matched local SHA-256 bytes and their actual dimensions matched metadata. Overview/Mars/unknown-profile URLs returned Angular's HTML shell.
- Student reports the final layout and their browser checks look great. No independent browser automation, screen-reader assessment, precise viewport/target-size measurement or production deployment verification is included. HTML-shell responses do not establish rendered UI behavior.
- Provider failure tests use mocks and an aborted signal; they do not measure an actual five-second network timeout or inject a full Express upstream outage. Route copy behavior is source-reviewed; there is no standalone Express HTTP failure suite. No fresh dependency audit was performed; historical audit notes remain in PROGRESS.md.

The student explicitly declined rerunning tests/builds after the final selector typo fix. Do not present the verification above as a fresh run against that correction, or rerun checks solely for this handoff. Formatting checks were not performed.

Commands for a later authorized verification run:

```powershell
# client/
node node_modules/@angular/cli/bin/ng.js test --watch=false
npm run build

# server/
node --import tsx --test test/planets.test.ts test/nasa-service.test.ts
npm run build
```

## Git/session provenance

At handoff preparation, local HEAD is `89ccc0f` (Sprint 3). Sprint 4 application/test/documentation changes and seven new planet JPEGs are present in the working tree, including untracked files. The student intends to commit and push after this document is prepared. Codex did not stage, commit, tag or push; no fresh remote query is claimed for this handoff. A GitHub-only view may still show Sprint 3 until the student's push is verified. At the next session, inspect current local/remote evidence and preserve historical notes rather than asserting a clean checkout or successful push.

## Sprint 5 decisions to discuss

1. Confirm time remaining and submission/delivery expectations. Prefer a short final checklist over broad redesign if time is limited.
2. Compare accepted overview/profile against the PDF and identify only material remaining visual/responsive/keyboard issues. Preserve working layout and plain navigation styling unless a specific change is agreed.
3. Decide whether the shared title is the complete final header or whether additional destinations are needed. Do not add dead Planets/About links or invent pages without agreement.
4. Decide whether local demonstration is sufficient or deployment is required, and choose hosting/connectivity only then. No production setup has been selected or authorized.
5. Reassess the intentionally retained larger Earth files and any final image sizing only with approval. Preserve hotspot alignment when changing assets.
6. Treat animations, broader NASA imagery, caching, quizzes, galleries/uploads, authentication, databases and 3D as optional/backlog; do not implement merely to fill a sprint.

First action: review the current repository and wireframes, distinguish completed Sprint 4 requirements from remaining delivery decisions, and propose a small Sprint 5 plan for discussion. Do not restart Sprint 4 or implement Sprint 5 autonomously.
