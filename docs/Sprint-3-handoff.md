# Sprint 3 planning handoff

Prepared December 16, 2026. This document is context for planning, not approval of a new architecture or implementation plan.

> Historical planning handoff: the approved [Sprint 3 kickoff](Sprint-3-kickoff.md) supersedes the open questions and suggested discussion sequence below. Retain this document for the baseline and planning history; use the kickoff, architecture, roadmap and current progress for guided implementation.

## Request to ChatGPT

Help me plan Sprint 3 of my SEIS 622 Solar System Explorer project. Sprint 2 is complete. Start by reviewing this handoff, the repository documentation and the submitted planet-profile wireframe. Reconcile proposals with the working application before recommending changes. Discuss the frontend and backend together, identify decisions we need to make, and propose small milestones with acceptance criteria. Do not implement the sprint autonomously. After we agree on the plan, help prepare a Sprint 3 kickoff document for guided implementation.

## Learning and editing workflow

- Learning Angular is a primary objective. Explain concepts and significant choices, provide one manageable exercise at a time, and review my implementation before proceeding.
- Supply component, template, stylesheet and other application changes as code in chat for me to copy. Do not directly edit those files unless I explicitly grant permission.
- Test scripts and Markdown may be edited directly. Inspect existing source first and run relevant checks after implementation. Explain what tests establish and what still needs browser verification.
- Do not commit, tag or push without a new explicit request. Earlier permissions applied to completed checkpoints only.
- Prefer simple components, typed contracts, reusable layouts and clean styles. Explain any proposed dependencies or substantial architecture changes before seeking approval.
- I accepted the current visuals for development and may revise them in Sprint 5. I prefer plain navigation links over pill-shaped button styling. Do not redesign the completed overview as part of Sprint 3.

## Read first

- [Agent instructions](../AGENTS.md)
- [Project requirements](PROJECT.md)
- [Architecture and contracts](ARCHITECTURE.md)
- [Roadmap](ROADMAP.md)
- [Progress and verification history](PROGRESS.md)
- [Startup and checks](../README.md)
- [Submitted description and wireframes](design/SEIS%20622%20Class%20Project.pdf), especially the planet-profile wireframe on page 2
- [Sprint 2 decisions](Sprint-2-kickoff.md), for established component and API boundaries

If this handoff is used in a chat without repository access, attach these documents and the relevant source files. Ask for missing source rather than assuming an implementation.

## Completed baseline

The Angular/TypeScript frontend uses standalone components, Angular Router, HttpClient through PlanetService, RxJS/AsyncPipe for request states, local signals/computed for map interaction, and Tailwind/custom CSS. Express/TypeScript supplies a local eight-planet dataset. No database, authentication, external API integration or production hosting is implemented.

The overview at `/` has the shared header, centered title/introduction, a native SVG orbital map with a centered Sun and eight ordered paths/markers, and a wrapping row of planet links. Frontend ID-keyed settings own orbital radius, marker radius, color and initial angle. Positions are stylized and explicitly not to scale. Animation is not implemented.

The parent retrieves data, handles loading/empty/error states and navigates to profiles. The map child receives summaries through a required input, computes render records, owns hover/focus/dismissal state and emits a selected ID. Tooltips show API names/descriptions without extra requests, support Escape and pointer travel into the box, and use anchored edge-aware placement. Controls support click, Enter and Space with visible focus.

One reusable profile at `/planet/:id` currently displays the backend name/description and a return link. It uses ActivatedRoute.paramMap, switchMap and AsyncPipe so changing route IDs reloads data and cancels obsolete requests. It distinguishes missing planets from server/network failures and retains a way home on errors. Rich profile layout, images, hotspots, topic panels and previous/next navigation are not implemented.

## Current contract and source locations

Both `PlanetSummary` and the current `PlanetDetail` alias have `id`, `name`, `orbitalOrder` and `description`. The summary is consumed by the overview; avoid requiring rich profile data there. When detail gains new fields, reconsider its alias deliberately and coordinate server, client models and fixtures.

- GET `/api/planets`: direct JSON array of eight summaries, ordered Mercury through Neptune (orbitalOrder 1 through 8).
- GET `/api/planets/:id`: direct JSON detail object, exact case-sensitive lookup.
- Unknown IDs: HTTP 404 with `{ "error": { "code": "PLANET_NOT_FOUND", "message": "Planet not found." } }`.
- Empty collection contract: HTTP 200 with `[]`.
- Angular requests relative `/api` URLs; its development proxy forwards to Express on localhost:3000. Angular runs on localhost:4200.

Inspect these files before proposing changes:

```text
client/src/models/planet.ts
client/src/app/services/planet-service.ts
client/src/app/app.routes.ts
client/src/app/pages/planet-profile/planet-profile.ts
client/src/app/pages/planet-profile/planet-profile.html
client/src/app/pages/planet-profile/planet-profile.css
client/src/app/pages/planet-profile/planet-profile.spec.ts
client/src/app/pages/solar-system/solar-system.spec.ts
server/src/index.ts
server/src/planets.ts
```

## Sprint 3 requirements

Follow the submitted profile design: planet name/introduction on the left, large planet image on the right, selectable points of interest and a content panel. Selecting a topic updates the panel without leaving the profile or scrolling away from the planet. Keep one reusable implementation for all eight planets. Include previous/next planet navigation and a way back to the overview.

Sprint 3 acceptance in the roadmap is a sample profile that can switch topics without a page reload or losing sight of the planet. Sprint 4 covers populating all eight profiles and integrating external content; Sprint 5 covers final polish and verification. Temporary local content can support development, but does not replace the eventual external-source requirement.

## Decisions to discuss before implementation

1. Component boundaries: what belongs in the routed profile, planet viewer and topic panel? Keep retrieval, presentation and interaction state separate without unnecessary fragmentation.
2. Detail contract: image reference/alt text, topic IDs/titles/descriptions, optional media/source links and missing-content behavior. Should topics arrive with detail or need a separate endpoint? No schema or new endpoint is approved yet.
3. Hotspots: how will positions be represented and anchored to the rendered image? Normalized coordinates are a candidate, not a confirmed contract. Clarify whether markers select general topics or represent actual geography; do not imply scientific placement without evidence.
4. State and interaction: initial topic/panel state, topic selection and deselection, keyboard focus/activation, and resetting topic state when the route changes. Decide whether topic state belongs in the URL or remains local based on actual needs.
5. Layout: preserve the planet while switching topics, handle varying panel content lengths, and define a sensible narrow-screen fallback. Establish an accessible topic-selection alternative where needed.
6. Navigation: derive previous/next order from orbitalOrder, decide endpoint wraparound behavior, and preserve existing return/error behavior. Avoid duplicating planet order across components.
7. Images/media: choose a development sample and asset strategy, with attribution and error/loading handling. External-provider availability, credentials and schema must be verified when integration is planned; keep any secrets on the server.
8. Testing: route reuse and state reset, topic switching/content, keyboard behavior, navigation boundaries and missing data. Keep existing overview and error-state regressions passing.

Suggested discussion sequence, not an approved milestone plan: agree on the sample profile and layout, settle the minimum detail contract, identify component/state boundaries, then divide implementation into small reviewed exercises.

## Verification and Git handoff

Sprint 2 closeout passed 29 Angular tests across four files, the Angular production build and Express's TypeScript build. Live checks through ports 3000/4200 verified two matching ordered lists, 16 matching details and six expected exact-ID 404 responses. Direct overview/profile requests returned the Angular HTML shell. Empty/failure states are covered with controlled HTTP tests; the running backend was not mutated or stopped.

Browser navigation, keyboard controls, link styling, map sizing and tooltip acceptance were reported by the student. No independent browser automation, pixel/layout or minimum-target-size measurements, external integration or deployment verification is claimed. Historical dependency audit findings remain in PROGRESS.md; no fresh audit was run.

The student confirms Sprint 2 was pushed. Local inspection shows HEAD and cached origin/main at `980ef6c` (`Complete Sprint 2 interactive orbital review`), with a clean working tree before this handoff was added. This is local evidence plus the student's report, not a fresh remote query. Earlier checkpoints are `9d98c0c` (2.1) and `5d09dfc` (2.2). The handoff/documentation updates made after that checkpoint require separate commit authorization.
