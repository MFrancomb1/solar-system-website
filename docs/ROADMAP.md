# Development roadmap

Milestone-based sprints, not fixed calendar weeks. Final course deadline: December 16, 2026 (confirmed by the user). Prioritize the submitted requirements over optional polish. Sprint 1 closed December 1, 2026; milestone tag: `sprint-1`.

## Sprint 1 — Foundation and first vertical slice
Goal: navigate from a basic Angular homepage to a sample planet profile populated by ExpressJS.

- [x] Initialize Angular client and ExpressJS server in the repository.
- [x] Document prerequisites and startup commands.
- [x] Establish shared application shell and two page routes.
- [x] Create small local sample dataset (Earth and Mars).
- [x] Implement planet list and detail GET endpoints.
- [x] Connect Angular data service to backend and configure development proxy.
- [x] Add simple clickable planet names and render selected planet name/description.
- [x] Verify routing, valid JSON, unknown IDs, and browser/server errors; commit and tag the requested milestone.

Acceptance: documented startup works; both views render; clicking a sample planet opens its profile with backend-supplied data; relevant checks pass or limitations are recorded. No detailed graphics or external APIs required yet.

Closeout evidence: 13 Angular tests passed; Angular production and Express TypeScript builds passed. The student reported passing browser acceptance, including missing-planet and unavailable-server messages. Tests use controlled HTTP responses and real Angular routing; no Express test suite or browser automation was added. Existing dependency audit findings remain documented in PROGRESS.md. Later sprint objectives are unchanged.

## Sprint 2 — Interactive solar system
Goal: build the native SVG/CSS orbital overview established in [the Sprint 2 kickoff](Sprint-2-kickoff.md), using the submitted homepage wireframe. Work through each milestone with explanation, student implementation and review before continuing. No new visualization dependencies are needed.

### 2.1 — Static SVG foundation (complete)
- [x] Render the orbital-map child inside the existing solar-system page.
- [x] Establish a fixed viewBox, centered Sun, eight circular paths and eight planet markers using temporary typed development data.
- [x] Keep display configuration keyed by planet ID, with orbital radius, visual radius, initial angle and color; compute marker coordinates using cosine and sine.
- [x] Explain SVG attributes, Angular bindings and coordinate math. Label sizes and distances not to scale and provide basic CSS scaling.

Acceptance: the static diagram shows the Sun and all eight correctly ordered orbits and markers, with no claim of current astronomical positions. Begin with a Sun-and-one-orbit exercise, then review before expanding it.

Completed December 3, 2026. The student implemented the static map and confirmed it meets the planned milestone. Codex reviewed the final source and supplied screenshot; all 14 Angular tests across four files and the Angular production build passed. The orbital-map test is a creation smoke test; visual acceptance is based on the student's browser result and screenshot, without independent browser automation. API integration remains milestone 2.2. Component sizing, screen coverage and closer visual matching to the wireframe remain milestone 2.5.

### 2.2 — API integration (complete)
- [x] Review and verify the student's existing backend additions: eight local planet records and required description in list responses. Preserve sorted summaries, detail responses, exact-ID 404 behavior and the empty-list contract.
- [x] Coordinate frontend summary types and test fixtures with the revised contract.
- [x] Pass API data from the page's success state to the child. Remove temporary planet records while retaining frontend display configuration.
- [x] Preserve loading, empty and request-failure handling. Verify both endpoints and the live development proxy.

Acceptance: all eight markers use Express-supplied planet data, including descriptions available without per-hover requests.

Completed December 3, 2026. The student implemented the required signal input, computed rendering, revised contract/fixtures and success-state mounting. All 15 Angular tests passed at closeout, including a regression test for input-driven subset rendering, API content preservation and input replacement. Both builds and live direct/proxied API checks passed during the preceding integration review; application runtime code was unchanged for this test/documentation closeout. All eight ordered summaries and detail records matched through both ports, and exact-ID 404 responses were verified. The student reported the SVG and eight links rendering with both apps running. Empty-list behavior is supported by source review and controlled HTTP tests; no live server dataset mutation or independent interactive browser check was performed. Milestone 2.3 is next.

### 2.3 — Interactivity (complete)
- [x] Show transient name/description tooltips on pointer hover and keyboard focus, with suitable pointer and focus styling.
- [x] Provide accessible named controls, keyboard activation and an output emitting the selected planet ID. Keep interaction state local to the child; the Sun is visual only.
- [x] Prevent tooltip clipping and obstruction of planet activation. Do not add a persistent selection panel.

Acceptance: every planet can be focused and activated by keyboard or pointer, and its brief information is readable.

Completed December 16, 2026. The student implemented controls, typed selection output, local hover/focus state, anchored tooltips, Escape dismissal and cancellable pointer-close behavior, and reports these working in the browser. The December 15 tooltip-container CSS correction passed the Angular production build. At closeout, all 21 Angular tests passed, including six new interaction cases for pointer content/ARIA association, focus retention with Escape, pointer travel/close delay and click/Enter/Space selection. Visual placement and clipping acceptance are student-reported; unit tests do not measure browser layout. This work was subsequently included in Sprint 2 checkpoint `980ef6c`, together with parent routing (2.4) and overall sizing/wireframe refinement (2.5).

### 2.4 — Navigation (complete)
- [x] Have the parent navigate using the existing `/planet/:id` route when the child emits a selected ID.
- [x] Verify all eight destinations, direct profile entry, back navigation and missing-ID behavior. Preserve the reusable profile and paramMap/switchMap implementation.

Acceptance: every selectable planet opens its matching backend-supplied profile and the visitor can return to the overview.

Completed December 16, 2026. The student connected Router in the parent. All 29 Angular tests and the Angular production build passed during the routing review. Eight RouterTestingHarness cases verify actual marker clicks, matching profile URLs/detail requests/content, and return-link navigation. Existing direct-entry and unknown-ID/error/recovery tests also pass. The student then confirmed browser Back, Enter/Space selection, direct URLs and the missing-planet message. Browser acceptance is student-reported; application files were not edited by Codex.

### 2.5 — Styling and verification (complete)
- [x] Match the submitted homepage layout with header, title, introduction, centered map and clean styles. Adjust component size and screen coverage, visual spacing and target sizes. The student explicitly deferred these refinements at milestone 2.1 acceptance.
- [x] Run relevant Angular tests, adding rendering/interaction/navigation coverage as appropriate, and both production builds. Summary fixtures must reflect the revised contract.
- [x] Perform manual live API/proxy and browser acceptance checks, or record any checks not performed. Confirm loading, empty, network/error and unknown-ID behavior remains usable.
- [x] Update PROGRESS.md with actual results, limitations and next steps.

Completed December 16, 2026. The student applied shared dark styling, shell spacing, viewport-aware map sizing, a centered title/introduction and wrapping planet navigation, with their preferred link borders. They accepted link activation/hover/focus, map sizing and tooltip behavior as the development baseline; final visual refinements remain Sprint 5 work. All 29 Angular tests across four files, Angular's production build and Express's TypeScript build passed against the final source. Fresh live direct/proxied checks verified both eight-planet lists, 16 matching details and six exact-ID 404 responses; three overview/profile URL requests returned the Angular HTML shell. Loading/empty/failure behavior is covered by controlled HTTP tests, without mutating or stopping the live backend. Browser acceptance is student-reported; no independent browser layout, minimum target-size measurements or browser automation were performed. The student subsequently removed the trailing whitespace and the Git whitespace check passed. Sprint 2 is closed in checkpoint `980ef6c`; local main, cached origin/main and GitHub main matched during Sprint 3 reconciliation. Continue with the approved Sprint 3 kickoff.

Sprint acceptance: the Sun, eight ordered orbital paths and eight Express-supplied planets are visible, labeled not to scale, and selectable by pointer and keyboard with visible focus, transient tooltips and correct profile navigation. Existing request/error behavior is preserved; relevant checks pass or limitations are recorded.

Desktop layout and basic SVG scaling are in scope. A dedicated vertical mobile visualization is deferred. Consider animation only with approval after core acceptance. Imagery, hotspots, external providers, deployment and final header destinations remain later work.

## Sprint 3 — Interactive planet profiles

Goal: build one fully interactive Earth profile using a reusable implementation for all eight planets, as approved in [the kickoff](Sprint-3-kickoff.md). Preserve existing Angular/RxJS request handling, routes, error states, overview and plain-link styling. Work through one manageable student-applied exercise at a time, with explanation and review between milestones. The recorded course deadline remains unchanged; follow milestone order rather than compressing the sprint around it.

### 3.1 — Flexible profile layout (complete)

- [x] Restructure only the existing success template and profile CSS around the API name/description, reserved viewer space and future panel area.
- [x] Use an approximately 40/60 desktop grid on the continuous shared background, with a dominant viewer area and stacked narrow-screen fallback.
- [x] Preserve loading/error handling and the overview return link. No new components, detail fields, POI state, imagery or neighbor links yet.

Acceptance: Earth renders existing API text; reserved viewer space dominates; no initial POI panel or extra controls; narrow widths remain usable and existing navigation/tests are preserved. Completed December 16: source review confirms the paragraph/viewer selector correction, 2:3 grid, square viewer reservation and single-column breakpoint; the student reports the result looks good and requested continuing. All 29 Angular tests and the production build passed before the final CSS correction and were not repeated under the student's revised verification cadence. Visual acceptance is student-reported; narrow-screen geometry was not independently measured. No contract, state or component changes were introduced.

### 3.2 — Extended detail contract and imagery (complete)

- [x] Coordinate backend/frontend detail types and fixtures, retaining the four-field summary projection and existing detail/error endpoints.
- [x] Prepare one attributed NASA Earth image and three POIs with unique IDs and finite image-relative coordinates within 0–100. Verify the asset's source, rights, credit, dimensions, crop, file size and meaningful alt text.
- [x] Include image metadata, all POIs and navigation in the detail response. Missing content uses `image: null` and `pointsOfInterest: []` where absent, with a graceful fallback.
- [x] Derive lightweight previous/next references from the dataset sorted by `orbitalOrder`, with no wraparound. Use Angular's existing public asset handling; no static middleware or proxy change is needed for fixed imagery.

Acceptance: Earth detail has image metadata, three valid POIs and Venus/Mars neighbors; the image loads; all eight ordered summaries remain unchanged; incomplete profiles and exact-ID 404s behave correctly. Verify direct/proxied API responses and relevant checks.

Completed December 16. Selected image: npp-cropped_print.jpg, 1024 x 991, 446,230 bytes, with full NASA credit/source. Three thematic Earth POIs match the contract. Student accepted image/credit rendering. At sprint closeout, both direct/proxied ordered summaries matched, all 16 rich details had the correct neighbors/content, six exact-ID errors returned the agreed 404 JSON, and Angular served the exact local JPEG bytes. Four isolated server data tests passed, including sorting a copy and boundary navigation. Live outages/empty datasets were not induced; controlled Angular tests cover those view states.

### 3.3 — Reusable SVG PlanetViewer (complete)

- [x] Introduce the focused child under the profile directory: typed image/POI/selected-ID inputs and a typed `poiSelected` output; no HTTP retrieval or routing.
- [x] Render SVG image/viewBox first, then data-driven thematic markers in the same coordinate system; preserve aspect ratio and image-relative alignment.
- [x] Provide accessible names, visible focus, usable targets, click/Enter/Space activation, prevention of Space scrolling, selected-state styling and safe missing/malformed-content handling. No redundant visible topic selector.

Acceptance: image/markers scale together and emit correct IDs without JSON requests; keyboard behavior is verified. Student browser checks establish alignment, resizing and target usability.

Completed December 16. Typed inputs/output, valid coordinate mapping, focusable named SVG buttons, pointer/Enter/Space activation, parent-controlled selected state, focus queries and null/failed-image fallbacks are implemented. Nine viewer tests cover these behaviors and input changes. Student accepts browser behavior and development visuals; no independent layout, assistive-technology or minimum target-size measurement is claimed. The sample coordinate rectangle is 1024 x 991; other imagery must preserve/map its actual aspect ratio in Sprint 4. Current colors/background refinements remain Sprint 5.

### 3.4 — Dynamic PoiPanel (complete)

- [x] Keep a nullable selected-POI-ID signal in the routed parent; derive active content from the current planet and conditionally render the focused panel child.
- [x] Show text, optional image/source and credit; emit close to clear selection. Keep selection out of the URL, storage and global services.
- [x] Keep the viewer visible and mounted while topics switch. Handle longer content without pushing it away; retain usable focus after dismissal.
- [x] Reset selection on planet ID changes, including history navigation and error recovery.

Acceptance: no initial panel; selecting opens it, switching updates it, repeated selection keeps it open and close clears it. No additional JSON request, route change or reload; missing content remains safe. Verify switching/close/reset and viewer retention with focused tests and browser acceptance.

Completed December 16. Local selection/derivation, conditional panel, viewer retention, focus return, route reset, optional media/credits and the corrected failure fallback are implemented. Four PoiPanel tests cover text, close, optional media and failed-image recovery; parent integration tests verify switch/repeat/close, selected markers, viewer DOM retention, no extra JSON requests, route-reset/error recovery and focus return. Student reports browser checks pass. DOM tests do not measure scrolling, geometry or assistive-technology usability; optional POI media uses synthetic fixtures because the three curated Earth topics currently supply text/source only.

### 3.5 — Navigation and verification (complete)

- [x] Render plain previous/next `RouterLink` anchors from backend navigation metadata; omit null boundaries, preserving the overview return link in all states.
- [x] Verify all eight usable routes, Mercury/Neptune boundaries without wraparound, direct entry/refresh/history, errors and recovery.
- [x] Run relevant Angular regression tests and both production builds; perform read-only live API/asset checks and student browser acceptance, documenting actual results and limits.
- [x] Update progress and implementation status. No commit, tag or push without a new explicit request.

Sprint 3 closed December 16. The preceding verification passed all 47 Angular tests across six files, four server data tests, Angular production and Express TypeScript builds. Student reports neighbor/boundary/history and earlier panel browser checks succeed. Live checks verified two matching summary lists, 16 rich details, six exact-ID 404s, exact Earth asset bytes and three Angular HTML fallback URLs. No runtime source edits by Codex during closeout. The student explicitly waived formatting checks as a closeout requirement; no new formatting, test or build run was performed for the final handoff, and no clean-formatting claim is made. No functional acceptance failure remains. Retain the two larger JPEGs until Sprint 5 for layout/resolution decisions. The Sprint 4 planning handoff is prepared.

Sprint acceptance: one reusable profile supports a fully interactive Earth with attributed imagery and three accessible SVG POIs; the panel starts absent, switches in place and can close; route changes reset selection. All eight profiles remain usable, summary/overview behavior is preserved, detail includes image/POIs/navigation and neighbors follow orbital order without wraparound. Tests/builds and live/manual results pass or limitations are recorded.

Milestones 3.1–3.5 are complete. Sprint 4 reconciliation verified local main, cached origin/main and GitHub main at `89ccc0f` (`Complete Sprint 3 interactive planet profiles`); earlier uncommitted-status entries predate that checkpoint. No new commit, tag or push is authorized. Per the student's revised cadence in AGENTS.md, reserve automated tests/builds for sprint closeout, troubleshooting or explicit requests; use source review and student browser feedback between routine exercises. No new dependencies, external integration, generalized video architecture or optional animation/layout polish were added in Sprint 3. Final visual refinements remain Sprint 5.

## Sprint 4 — Content and external API integration

Goal: complete eight profiles with attributed stable local primary images and three sourced educational POIs each (24 total), plus at least one NASA Image and Video Library asset retrieved by Express at runtime. Decisions and topic candidates are approved in [the Sprint 4 kickoff](Sprint-4-kickoff.md), superseding the open questions in [the historical planning handoff](Sprint-4-handoff.md). Preserve the overview, frontend request/selection behavior, summary contract and nonwrapping navigation. Review each manageable student-applied exercise before continuing.

### 4.1 — Generalize PlanetViewer geometry (source reviewed; browser checks pending)

- [x] Add matching primary-image dimension types to client/server, Earth's actual 1024 × 991 metadata and the viewer input; coordinate existing fixtures. Student-applied changes source-reviewed December 16; no application edit performed by Codex. No tests/builds rerun.
- [x] Replace hardcoded viewBox/image/marker dimensions with one shared derived rectangle (width 1024, height from image aspect ratio). Student-applied geometry and bindings source-reviewed December 16; existing interaction handlers/filtering retained. Browser behavior remains to be confirmed.
- [x] Handle missing/invalid geometry safely; source reviewed and controlled preview provided. Student accepted moving on; temporary preview/asset removal verified. Detailed browser subchecks were not individually reported; automated tests/builds remain deferred to sprint closeout.

Completed December 16 at the student's explicit request to finish 4.1 and begin 4.2. Metadata, shared validated geometry, SVG bindings and marker mapping are source-reviewed. Controlled 800 ? 400 preview was reported to appear working after its serving issue resolved; HTTP 200 and exact SVG bytes were verified. Cleanup is verified. Browser acceptance is student-reported with individual alignment/resize/invalid-width/focus results not separately recorded. Two geometry regression tests are added but unrun; execute at sprint closeout. Earth asset/content preserved.

### 4.2 — Populate Mars as a second vertical slice (pending)

- [x] Verify a stable local Mars primary image, actual dimensions, source, rights, credit and alt text. Student-applied 1280 ? 1280 JPEG/metadata reviewed with Earth/Mars screenshots; three-topic exercise supplied next. Tests/builds deferred.
- [x] Add precisely three sourced topics (Olympus Mons, Polar Ice Caps, Rover Exploration) and thematic positions through the existing detail contract. Source and direct/proxied detail responses reviewed.
- [x] Review Earth/Mars rendering and controls: student screenshots and explicit confirmation cover topic open/switch/close, keyboard focus return and Earth/Mars selection reset. Source/API checks verify data and neighbors; no independent browser measurements.

Acceptance: Earth and Mars each have attributed imagery and three working topics using the same generalized viewer/panel. No planet-specific component or arbitrary image selection.

### 4.3 - First external NASA API demonstration (complete; automated verification deferred)

- [x] Verified PIA24542 live metadata, selected medium image, source/credit and educational-use guidance.
- [x] Student implemented native fetch, runtime normalization, five-second timeout/no retries and null fallback in nasa-service.ts.
- [x] Existing async detail handler enriches a request-local Mars POI copy after local ID lookup; summary route remains local and the pure data helper remains synchronous.
- [x] Direct/proxied live checks return the normalized NASA image; student screenshot/report confirms panel rendering. Source review confirms POI switching remains local; no fresh browser Network trace was supplied.

Closed December 16 at the student's request. Both ports returned ordered four-field summaries, enriched Mars detail/three topics/neighbors and exact Earth/pluto 404 JSON. Five controlled provider tests are prepared in server/test/nasa-service.test.ts but unrun. Fallback/timeout/nonmutation paths are source-reviewed; simulated failure execution and full regression/build checks remain 4.5. No outage was induced on the running application. This documents the remaining verification limit, rather than claiming demonstrated failure recovery. The panel-sizing issue remains a high-priority 4.5 fix.

### 4.4 — Complete the remaining six planet profiles (complete)

- [x] Populate Mercury, Venus, Jupiter, Saturn, Uranus and Neptune with attributed local primary images and exactly three distinct sourced topics. Student-applied batch source/API-reviewed; all eight local file dimensions match metadata.
- [x] Preserve IDs/order, concise introductions, source provenance and finite in-range thematic positions. All-eight inventory/navigation tests pass.
- [x] Provide varied image proportions including wide Saturn; implementation/data review complete. Student waived per-planet intermediate reviews; final rendered alignment/target-usability review across all eight remains a 4.5 browser check.

Acceptance: all eight profiles contain their main imagery and 24 total functional topics, reusing the existing layout/viewer/panel and interaction/error behavior.

Completed December 16: student applied the entire [content batch](Sprint-4-content-batch.md). Source/live review confirms all eight attributed images, 24 sourced POIs, valid coordinates and boundary navigation. Forty-nine Angular tests and ten server tests pass; server build passes. Final browser placement/target usability and remaining production-build/panel-sizing checks belong to 4.5. No independent rendered-browser acceptance is inferred from API/unit results.

### 4.5 - Verification and closeout (complete)

- [x] High priority, requested by the student: improve profile/panel sizing so available desktop viewport height is used and topic media does not require unnecessary internal scrolling. Review the current `max-height: min(28rem, 50svh)` cap and full-width panel-image sizing together; preserve the dominant viewer, topic switching/focus and usable narrow-screen overflow. Address before Sprint 4 closeout; general visual polish remains Sprint 5. Do not implement during current integration exercises.
- [x] Confirmed refinement: enlarge the viewer using available profile height; keep previous/next in a stable bottom row; restore a relative panel maximum with internal scrolling; move optional media before description. Make the shared title link to `/` and remove the profile's redundant return text. Update shell/return-navigation tests after student application; check overview and loading/error recovery as well as narrow-screen layout.
- [x] Preserve and extend existing geometry, routing/selection/focus/media/error and server data/navigation tests; use controlled provider normalization/failure fixtures without new test dependencies.
- [x] At closeout run Angular tests/production build and Node server tests/TypeScript build using the commands in the kickoff; include test/nasa-service.test.ts in the server test command.
- [x] Verify live ordered four-field summaries, eight rich details/neighbors, exact-ID 404s, static assets/dimensions and actual NASA runtime enrichment through direct/proxied requests.
- [x] Record student browser acceptance for all profiles, resizing/target usability, media/credits, selection/switch/close/focus, route/history/reset and error behavior; document actual limitations and update progress.

Closed December 16 at the student's explicit request. Final verification passed 52 Angular tests, 10 server tests, both production builds and fresh all-eight direct/proxied API/error/NASA/asset checks. Student accepts the final profile layout/browser behavior. The title focus selector is corrected to h1 a:focus-visible and source-verified; the student explicitly waived test/build repetition after that one-line fix. No functional Sprint 4 issue remains identified; independent layout/accessibility measurements and production deployment were not performed. The student will commit/push separately.

Sprint acceptance: eight complete profiles, 24 sourced POIs, reusable geometry, at least one demonstrable runtime NASA media integration and preserved existing API/interactions. Record actual checks; historical Sprint 3 passes are not new evidence. No formatting checks, commit, tag or push without explicit request.

Required scope takes priority over extra remote imagery or simple success caching; these are optional only after the profiles work. A basic bounded timeout and graceful local fallback are recommended for the first integration. Advanced retries/caching infrastructure, numerical-data providers, additional external APIs, new dependencies, database/authentication/write APIs, generalized video, 3D and unrelated refactors are outside this sprint. Keep both larger Earth JPEGs and final visuals for Sprint 5. Milestones 4.1-4.5 are closed. The earlier approximately 45-minute window was session context, not a new deadline. Sprint 5 remains planned; use the handoff to confirm current time and delivery priorities.

## Sprint 5 — Polish and verification
Start with [the Sprint 5 planning handoff](Sprint-5-handoff.md). No Sprint 5 kickoff or implementation plan is approved yet.

Refine styling against submitted wireframes, responsive layout, keyboard accessibility, loading/error states, and appropriate animations. Test navigation, data and interaction across all planets. Acceptance: submitted functionality works without unexpected errors; known limitations are documented.

Retain the two larger NASA Earth JPEGs through Sprint 4, per the student's decision. Reassess image resolution, layout and unused-asset removal during Sprint 5.

## Backlog (not required)
Quizzes, prediction challenges, user photo gallery/uploads, accounts, favorites, 3D models, expanded astronomical topics. Reassess only after core requirements are working.
