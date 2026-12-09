# HobbyLink

## Team
Team 6 — Project F26_6  
CS5340 — Human-Computer Interaction

- Chunzhang Liu
- ZiyongLiu
- Jia Song
- Mengli Yu

## Team Communication and Project Documents

- [Microsoft Teams group chat](https://teams.cloud.microsoft/l/chat/19%3Ac2da5547f6f14932b5d11a576ad2eb50%40thread.v2/conversations?context=%7B%22contextType%22%3A%22chat%22%7D) — team communication and coordination.
- [Project Phase 2 report](https://docs.google.com/document/d/1I1Tvr-16jYxPFGl-Qgn7ffSoedYUzIUIw7triUCJUvc/edit?usp=sharing) — interview questions, research progress, and phase submission materials.

- [Project Phase 3 report](https://docs.google.com/document/d/1ZuVv3fBZP2RGWL79lujePwR0jw9oS7-_4tJ61bXDtZk/edit) — research findings, problem definition, prototype design, and development progress.
- [Live interactive demo](https://prostream.github.io/HobbyLink/) — open in a browser; no login required. Uses sample data that resets on reload.
- [Prototype source code](https://github.com/Prostream/HobbyLink/tree/main/docs) — the `docs/` folder on `main`; GitHub Pages publishes this folder.

## Phase 4 prototype and evaluation

- [Heuristic evaluation and before/after screenshots](https://docs.google.com/document/d/1n7py-rU0uZ9KlgfU3iqrnlhi91GiAGYbAvF2m6ehBQI/edit) — five issues, severity, changes and verification notes.
- [Screenshot evidence and reproduction steps](evidence/README.md) — original and revised screens, preserved in this repository.
- [Live prototype](https://prostream.github.io/HobbyLink/) — no login needed; fictional sample data.

The Phase 4 prototype fixes missing-information defaults, closed waitlist messages, cancelled roster labels and generic notifications. It also compares the participant's experience/equipment with explicit activity requirements. Results use green, amber or red plus an icon, a label and a reason. Unknown information is never treated as a match. Participants can edit their profile; hosts can set requirements when creating an activity.

### Run the interactive prototype from scratch

1. Install Git and Python 3, then clone: `git clone https://github.com/Prostream/HobbyLink.git`.
2. Run `cd HobbyLink` and `git switch main`.
3. Start a local server: `python -m http.server 8767 --bind 127.0.0.1 --directory docs` (on Windows, `py -3` can replace `python`).
4. Open `http://127.0.0.1:8767/` in a modern browser. Stop the server with Ctrl+C.

No npm install, API keys, environment file, database or account is needed. HTML, CSS and browser ES modules are served directly. Optional logic checks require Node.js 22 or later: `node tests/model.test.js` (or `npm test`). There are no package dependencies.

To try matching: open the volleyball activity and select **Answer 4 quick questions to check your fit** (it reads **Change my answers** once you have answered). Set Sports experience and equipment answers, then choose **Save answers & see my fit**. Saving never signs you up; the result shows the join button as the next step. An unknown answer is amber; a missing requirement is red; all known requirements met is green. Use **Researcher tools** to simulate promotion, location updates and registration closure.

This is a frontend prototype, not the completed full-stack system. State and profile answers are stored only in memory and reset on reload. Dates use a fixed demo clock starting November 26, 2026. Notifications are in-app simulations. There is no backend, authentication, external AI matching or real message delivery. `project/backend/` is still a placeholder. Functional checks do not replace testing with real users; see the usability evaluation below.

## Usability evaluation and fixes (December 8, 2026)

The team ran a discount usability test of the live prototype with four participants who are not team members (three tasks plus a deadline question, SEQ after each task, SUS at the end). Five findings came out of it, and all five are fixed in `docs/`:

| Finding | What participants did | What changed |
| --- | --- | --- |
| F1: a waitlist entry was read as a place | 2 of 4 treated or nearly treated the waitlist as a booking; 1 still expected to play after sign-ups closed | The status is worded as “Not confirmed” or “No place” in the banner, badge, side panel and My activities, with the deadline and what happens next |
| F2: the fit check took extra steps and its button read like a sign-up | 2 of 4 expected something else from the fit buttons; Task 1 had the lowest ease rating | The fit button opens only the questions this activity needs, the button reads “Save answers & see my fit”, and the result offers the join button as the next step |
| F3: “Requirement not met” did not say whether joining was still possible | 2 of 4 hesitated before joining | The result names the missing item and states that it does not stop you from joining |
| F4: activity location and meeting point looked like one field | 2 of 4 needed a second look after the meeting point changed | Two labelled facts (activity location, meeting point), old and new values shown as “Was / Now”, and a note when the activity location has not changed |
| F5: cancelling did not say who was told | 3 of 4 wanted to know whether the other attendee was notified | The confirmation lists who will be notified; the roster shows a “Cancelled for everyone” banner and a cancellation-notice column |

Before and after screenshots, with the steps to reproduce them, are in [evidence/README.md](evidence/README.md#usability-test-fixes--december-8-2026). The cancellation notice is an in-app simulation like every other notification in this prototype; no real message is sent.

## Project Description
HobbyLink explores how people find and coordinate small group activities around shared interests. The team is studying the needs of both participants and organizers before deciding on a final product direction.

## First Demo Flow
The first small demo will show one complete path:

1. An organizer creates an activity with a title, time, location, and capacity.
2. A participant browses activities and joins one.
3. The organizer sees the updated attendee list and count.

This is a working scope for the initial demo and may change as the team learns more.

## Coding Responsibilities

| Team member | Initial coding work |
| --- | --- |
| ZiyongLiu | Set up the frontend app structure, shared navigation and API calls; connect the participant and organizer pages into one runnable demo. |
| Chunzhang Liu | Build the backend endpoints for creating and listing activities, joining an activity, and reading its attendee list; add basic input and capacity checks. |
| Jia Song | Build the participant pages: activity list, activity details, and join action with clear success or error feedback. |
| Mengli Yu | Build the organizer pages: create activity form and attendee list with the current count; keep the page layout and labels consistent. |

The team will agree on the data fields and API responses before implementing the pages and endpoints separately.

## Project Folders

- `project/docs/` — agreed scope and implementation notes
- `project/design/` — screen flows and interface drafts
- `project/frontend/` — participant and organizer interfaces
- `project/backend/` — activity and attendance logic

## Run the frontend foundation locally

Open [project/frontend/index.html](project/frontend/index.html) from your local checkout in a browser. The page runs directly from disk.

The opening postcard asks **“What brings you here?”** Choose **“I’d like to join an activity”** to enter the participant workspace or **“I’d like to host an activity”** to enter the organizer workspace. Each workspace currently shows its heading. Refresh to stay in that workspace, or use the browser Back button to choose again.

## Developer handoff

- **Jia and Mengli** can build inside the `#participant` and `#organizer` sections, respectively, in [index.html](project/frontend/index.html). [styles.css](project/frontend/styles.css) defines the shared layout and postcard design.
- **ZiyongLiu’s frontend foundation** includes role selection and browser history in [navigation.js](project/frontend/navigation.js), plus the shared `HobbyLink.request(path, options)` JSON helper in [api.js](project/frontend/api.js).
- **Next integration step** — once Chunzhang’s endpoints and the two activity views are ready, ZiyongLiu can connect them and verify the create → join → view roster flow.

![HobbyLink campsite illustration](project/frontend/camp.svg)

