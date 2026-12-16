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

Completed December 16, 2026. The student implemented controls, typed selection output, local hover/focus state, anchored tooltips, Escape dismissal and cancellable pointer-close behavior, and reports these working in the browser. The December 15 tooltip-container CSS correction passed the Angular production build. At closeout, all 21 Angular tests passed, including six new interaction cases for pointer content/ARIA association, focus retention with Escape, pointer travel/close delay and click/Enter/Space selection. Visual placement and clipping acceptance are student-reported; unit tests do not measure browser layout. Milestone 2.3 remains uncommitted. Parent routing is next in 2.4, and overall sizing/wireframe refinement remains 2.5.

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

Completed December 16, 2026. The student applied shared dark styling, shell spacing, viewport-aware map sizing, a centered title/introduction and wrapping planet navigation, with their preferred link borders. They accepted link activation/hover/focus, map sizing and tooltip behavior as the development baseline; final visual refinements remain Sprint 5 work. All 29 Angular tests across four files, Angular's production build and Express's TypeScript build passed against the final source. Fresh live direct/proxied checks verified both eight-planet lists, 16 matching details and six exact-ID 404 responses; three overview/profile URL requests returned the Angular HTML shell. Loading/empty/failure behavior is covered by controlled HTTP tests, without mutating or stopping the live backend. Browser acceptance is student-reported; no independent browser layout, minimum target-size measurements or browser automation were performed. One nonblocking trailing-whitespace issue remains for student cleanup in the overview template. Sprint 2 is closed; changes for 2.3–2.5 remain uncommitted. Continue with guided Sprint 3 planning.

Sprint acceptance: the Sun, eight ordered orbital paths and eight Express-supplied planets are visible, labeled not to scale, and selectable by pointer and keyboard with visible focus, transient tooltips and correct profile navigation. Existing request/error behavior is preserved; relevant checks pass or limitations are recorded.

Desktop layout and basic SVG scaling are in scope. A dedicated vertical mobile visualization is deferred. Consider animation only with approval after core acceptance. Imagery, hotspots, external providers, deployment and final header destinations remain later work.

## Sprint 3 — Planet profiles
Implement reusable profile layout, planet imagery, selectable hotspots, dynamic media/text panel, and previous/next navigation. Acceptance: a sample profile supports switching topics without page reload or scrolling away from the planet.

## Sprint 4 — Content and external API integration
Populate all eight profiles and their points of interest. Verify and integrate appropriate external sources, normalize responses, attribute media, and handle upstream errors. Acceptance: all profiles show meaningful API-supplied content; missing content is handled gracefully.

## Sprint 5 — Polish and verification
Refine styling against submitted wireframes, responsive layout, keyboard accessibility, loading/error states, and appropriate animations. Test navigation, data and interaction across all planets. Acceptance: submitted functionality works without unexpected errors; known limitations are documented.

## Backlog (not required)
Quizzes, prediction challenges, user photo gallery/uploads, accounts, favorites, 3D models, expanded astronomical topics. Reassess only after core requirements are working.
