# Development roadmap

Milestone-based sprints, not fixed calendar weeks. Final course deadline: December 16, 2026 (confirmed by the user). As of November 30, there are 16 days until that date. Prioritize the submitted requirements over optional polish.

## Sprint 1 — Foundation and first vertical slice
Goal: navigate from a basic Angular homepage to a sample planet profile populated by ExpressJS.

- [x] Initialize Angular client and ExpressJS server in the repository.
- [x] Document prerequisites and startup commands.
- [ ] Establish shared application shell and two page routes.
- [ ] Create small local sample dataset (Earth and Mars suggested).
- [ ] Implement planet list and detail GET endpoints.
- [ ] Connect Angular data service to backend; configure development proxy or CORS as appropriate.
- [ ] Add simple clickable planet placeholders and render selected planet name/introduction.
- [ ] Verify routing, valid JSON, unknown IDs, and browser/server errors; commit milestone when requested.

Acceptance: documented startup works; both views render; clicking a sample planet opens its profile with backend-supplied data; relevant checks pass or limitations are recorded. No detailed graphics or external APIs required yet.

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
