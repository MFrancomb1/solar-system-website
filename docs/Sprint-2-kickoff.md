# Sprint 2 kickoff — Interactive solar system

Date: December 2, 2026. Course deadline: December 16, 2026.

## Instructions to Codex

Read AGENTS.md, docs/PROJECT.md, docs/ARCHITECTURE.md, docs/ROADMAP.md, docs/PROGRESS.md, README.md and the submitted wireframe in docs/design/. Inspect existing source and git status before proposing edits. The student reports Sprint 1 was pushed to GitHub; verify repository state locally rather than assuming the remote or tag state. Preserve the learning-first workflow: explain each milestone, give the student an opportunity to implement it, review their work, and wait for approval before substantial changes. Do not implement the entire sprint autonomously. Do not commit or push without authorization.

Sprint 1 closeout recorded 13 passing Angular tests and both production builds. Browser acceptance was student-reported. No automated Express suite or browser E2E suite exists. Historical audit findings are not fresh results.

## Confirmed planning decisions

- Native SVG/CSS top-down orbital map following the submitted homepage wireframe. Sun centered, eight circular orbital paths, eight selectable planets, transient hover/focus tooltips and direct profile navigation. No persistent selection panel. Sun is visual only.
- Stylized, explicitly not-to-scale distances and sizes; fixed SVG viewBox (1000 x 1000 suggested), frontend-owned rendering configuration keyed by planet ID, containing orbital radius, visual radius, initial angle and color. Compute coordinates using cosine and sine. Static positions first; no claim of real ephemerides.
- One dedicated orbital-map child of the existing solar-system page; retain current pages/services/models layout. Page owns existing API request states and navigation; child receives planet data and emits selected ID, owns rendering and local interaction state. Keep existing RxJS/AsyncPipe and profile paramMap/switchMap behavior. Angular inputs/outputs, @for/@if, and local signals/computed are appropriate where useful; no wholesale refactor.
- Backend: expand existing local Planet[] dataset to eight planets. Student intends to add existing description to GET /api/planets response; coordinate frontend types and tests. No new summary field. List remains sorted by orbitalOrder; detail GET /api/planets/:id and browser /planet/:id remain unchanged. Preserve direct JSON, empty-list and exact-ID 404 behavior.
- Use existing Angular proxy, PlanetService, Tailwind/custom CSS and tooling. No new visualization or state-management dependencies.
- Desktop-first. Basic SVG scaling; dedicated vertical mobile visualization deferred. Animation optional after core acceptance; imagery, hotspots, external providers, deployment and final header destinations remain later work.

## Documentation reconciliation

Update ARCHITECTURE.md to move SVG from proposed to confirmed, record the component boundary and rendering configuration, and distinguish the implemented Sprint 1 contract from the approved Sprint 2 extension (description required in list). Do not claim it is implemented until verified. Correct the stale reference to the future browser route. Expand Sprint 2 in ROADMAP.md using the milestones below, keeping later sprints intact. Leave AGENTS.md and PROJECT.md unchanged unless an actual conflict is identified. Record planning in PROGRESS.md, preserving history; update implementation status only after work and checks. The uploaded progress snapshot still describes the push as pending; reconcile with actual git evidence and student report.

## Milestones (review between each)

1. Static SVG foundation: create child component in existing structure, fixed viewBox, center Sun, eight circular paths and markers using temporary typed development data. Explain SVG attributes, Angular bindings and coordinate math.
2. API integration: student expands local data and list description; verify both API endpoints, update frontend types and fixtures, connect child to existing page success state. Remove temporary planet records; retain display-only config. Preserve empty/loading/error handling.
3. Interactivity: hover and keyboard focus show brief name/description tooltip; pointer and focus styling; accessible named controls, keyboard activation and direct selection output. Ensure tooltips do not obstruct activation or clip at edges. Keep interaction local to the child.
4. Navigation: parent uses existing /planet/:id route, verify all eight profile destinations, direct entry, back navigation and missing ID behavior. Preserve profile implementation.
5. Styling and verification: match wireframe with header, title, intro, centered map and clean styles. Adjust visual spacing and target sizes. Run relevant checks and document actual results. Consider animation only with approval after acceptance.

## Definition of done

- Sun and eight correctly ordered orbital paths and planetary markers visible; labeled not to scale.
- All eight planets sourced from Express; name/description tooltips need no per-hover HTTP request.
- All eight selectable by pointer and keyboard, with visible focus and correct profile navigation.
- Existing loading, empty, network/error and unknown-ID behavior preserved.
- Existing and new relevant Angular tests pass; both production builds pass; manual live API/proxy and browser acceptance performed or limitations recorded. Test fixtures reflect the revised list contract; test rendering, interaction and navigation as appropriate.
- No unnecessary dependencies, no unrelated refactors, no later-sprint features. Update PROGRESS.md with files, decisions, verification, blockers and next steps.

## First action

Inspect the repository, reconcile these decisions with the current implementation, propose the documentation changes and a small first SVG exercise for milestone 1. Explain how to generate/place the component and render the initial SVG. Stop for student review before substantial edits.
