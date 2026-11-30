# Project definition

## Purpose
Build an interactive educational/informational website about the solar system for SEIS 622. Emphasize visual presentation and interaction over text-heavy layouts, while learning frontend development with Angular.

## Submitted baseline
The submitted two-page class project PDF (summary on page 1, wireframes on page 2) defines the following core experiences.

### Homepage
- Display the Sun, eight planets and orbital paths in an interactive overview.
- Hovering over a planet displays a tooltip with brief information.
- Clicking a planet opens its profile.
- Header, title and short introduction follow the submitted layout.

### Planet profile
- Use the same layout for every planet: name and introduction on the left, large planet image on the right, selectable points of interest, and an information panel.
- Selecting a point of interest changes the panel content without leaving the profile. Content may include descriptions, images, videos and links.
- Keep the planet visible while switching topics; do not require scrolling back to a hero to select another topic.
- Provide previous/next planet navigation and a way back to the solar system.

### Backend
ExpressJS provides data for the frontend, with public astronomical APIs as sources for information and media. The submitted description mentions NASA APIs. Local seed data is an agreed development starting point, not a replacement for the planned external integration.

## Grading criteria
Match the submitted summary and wireframes; write clean, non-redundant styles; ensure JavaScript works without errors; use the API to retrieve/modify data as necessary. The current informational scope does not inherently require writes.

## Scope decisions
- Angular is confirmed; use TypeScript.
- No separate planet gallery is required for the MVP. The orbital overview is the main browsing interface.
- No accounts, favorites, quizzes, uploads, database or 3D simulation are required for the MVP.
- Header Planets/About destinations remain undecided; avoid dead links in the finished application.
- Orbital visualization may be stylized rather than scientifically to scale; label it accordingly.

## Future ideas (not commitments)
Educational quizzes/games, astronomical gallery with user photo uploads (both mentioned in the submission), prediction challenges, advanced animations, 3D planets, additional astronomical topics and comparisons.

## Success
A visitor can select any of the eight planets, view its profile, switch points of interest, and navigate between planets or back home. The finished experience resembles the submitted wireframes and uses ExpressJS-provided content.
