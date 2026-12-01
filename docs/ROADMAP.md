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
Implement all eight planet markers, orbital paths, hover/focus tooltips, and direct navigation. Use stylized spacing and accessible controls. Acceptance: all eight planets can be selected and route correctly. Animation is optional at this stage.

## Sprint 3 — Planet profiles
Implement reusable profile layout, planet imagery, selectable hotspots, dynamic media/text panel, and previous/next navigation. Acceptance: a sample profile supports switching topics without page reload or scrolling away from the planet.

## Sprint 4 — Content and external API integration
Populate all eight profiles and their points of interest. Verify and integrate appropriate external sources, normalize responses, attribute media, and handle upstream errors. Acceptance: all profiles show meaningful API-supplied content; missing content is handled gracefully.

## Sprint 5 — Polish and verification
Refine styling against submitted wireframes, responsive layout, keyboard accessibility, loading/error states, and appropriate animations. Test navigation, data and interaction across all planets. Acceptance: submitted functionality works without unexpected errors; known limitations are documented.

## Backlog (not required)
Quizzes, prediction challenges, user photo gallery/uploads, accounts, favorites, 3D models, expanded astronomical topics. Reassess only after core requirements are working.
