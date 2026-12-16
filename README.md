# HobbyLink

HobbyLink is a web prototype for small, capacity-limited hobby activities such as a board game morning, a hike or a casual volleyball game. It is for two groups of people: **participants**, especially newcomers who come alone, and **hosts** who have a small, fixed number of places. In our six interviews these activities were arranged in group chats, where the details were vague, a "maybe" was not a real yes, and changes got lost. HobbyLink puts the plan, the sign-ups and every change in one place, so a newcomer can judge an activity, join it or its waitlist, and know where they stand without messaging the host, and a host can see who is really coming.

- **Live prototype:** https://prostream.github.io/HobbyLink/ — no login needed; fictional sample data that resets on reload. This hosted copy is the front end only; to run it with the back end, follow the steps below.
- **Demo video:** `TODO — add the video link here after upload (YouTube unlisted or Google Drive)`
- **Source code:** the front end is in [`docs/`](docs/) and the back end in [`project/backend/`](project/backend/), both on `main`. GitHub Pages publishes `docs/`.
- **Evaluation materials:** [`evaluation/`](evaluation/README.md) — tasks, questions and a summary of results.

## Team
Team 6 — Project F26_6  
CS5340 — Human-Computer Interaction

| Team member | Contribution |
| --- | --- |
| Chunzhang Liu | Designed the six user interviews, wrote the problem statement and put the reports together |
| Mengli Yu | Designed the pages and the interaction flow; made the fixes that came from user feedback |
| Ziyong Liu | Front-end code: the screens, the navigation and the forms |
| Jia Song | Logic code: the data model and the registration rules |

## Screenshots

| Discover: browse and filter activities | Waitlist: "Not confirmed", position and deadline |
| --- | --- |
| ![Discover page with four activity cards](screenshots/discover.png) | ![Volleyball page after joining the waitlist](screenshots/task-1-waitlist-not-confirmed.png) |
| **Promoted: "Confirmed" after an attendee leaves** | **My activities: the confirmed place** |
| ![Volleyball page after promotion](screenshots/task-2-confirmed.png) | ![My activities with volleyball under Confirmed](screenshots/task-4-my-activities-confirmed.png) |

More screens, including the before and after of every design change, are in [evidence/README.md](evidence/README.md).

## Required software

| Software | Version needed | Version we tested with | Needed for |
| --- | --- | --- | --- |
| Git | any recent version | 2.55.0 | Downloading the repository |
| Node.js | 22 or later | 26.9.0 | Runs the back end, which also serves the front end (`npm start`), and the automated tests. Nothing to install with npm |
| Web browser | a current Chrome, Edge, Firefox or Safari | Google Chrome 159 | Running the prototype |
| Python (optional) | 3.7 or later | 3.13.1 | Only for the front-end-only alternative below (`http.server` is built in; nothing to install with pip) |

Tested on macOS 26.7.3. The dependency file is [`package.json`](package.json). It lists **no packages**: neither the front end nor the back end uses a framework or library, so there is no `npm install` step. No API key, `.env` file, account, database, special hardware or paid service is needed.

### Run the interactive prototype from scratch

1. Install Git and Node.js 22 or later, then clone: `git clone https://github.com/Prostream/HobbyLink.git`.
2. Run `cd HobbyLink` and `git switch main`.
3. Start the back end, which also serves the front end: `npm start`.
4. Open `http://127.0.0.1:8767/` in a modern browser. Stop the server with Ctrl+C.

No npm install, API keys, environment file, database or account is needed. While you use the page, the terminal lists every request the front end sends to the back end, for example `POST  /api/sessions/1a2b3c4d/activities/volley/join -> 200`. Automated checks: `npm test` for the rules (the expected output is 14 lines that each start with `PASS`) and `npm run test:api` for the back end (12 lines that each start with `PASS`). There are no package dependencies.

**Front end and back end.** `npm start` runs both with one command on one port. The back end ([`project/backend/server.js`](project/backend/server.js)) keeps the data and applies the registration rules: capacity, waitlist order, automatic promotion, the deadline and cancellation. The front end in [`docs/`](docs/) sends every action to it through the API under `/api/` and draws the screens from the answer. [How it works](#how-it-works) lists the API.

**Front end only (optional).** `python3 -m http.server 8767 --bind 127.0.0.1 --directory docs` (on Windows, use `py -3` in place of `python3`) serves only the front end. When no back end answers, the front end runs the same rules in the browser, and the screens behave the same. The hosted copy works this way, because GitHub Pages cannot run a server.

**Test or demo credentials.** None are needed. There is no login; the prototype opens as the demo user Jamie Davis.

If you do not want to install anything, the front end alone runs at https://prostream.github.io/HobbyLink/.

### The task shown in the video and its expected result

The video follows Jamie, a newcomer who wants to play volleyball on Saturday. Start from a fresh page (reload once) and follow these steps. Button names are written exactly as they appear on screen.

| Step | What to do | What you should see |
| --- | --- | --- |
| 1 | On **Discover**, set **Interest** to **Sports** and open **Saturday, a little volleyball** | The badge **Full · waitlist open** and, in *Your plan at a glance*, **4 of 4 places filled** |
| 2 | Select **Answer 4 quick questions to check your fit**. Choose **Basic experience**, then **Yes, I can bring it** for Sports shoes and for Water, and **No, I cannot bring it** for Sun protection. Select **Save answers & see my fit** | **1 required item missing**. Experience, Sports shoes and Water say **Matches**; Sun protection says **Missing · you can still join**. You are not signed up yet |
| 3 | In the same dialog, select **Join waitlist — no place yet** | A banner: **NOT CONFIRMED — You're #1 on the waitlist. You don't have a place yet.** with the deadline **Fri, Nov 27 at 6:00 PM**, and the badge **Not confirmed · waitlist #1** |
| 4 | Select **Researcher tools** (bottom left), then **Simulate a volleyball attendee leaving** | The banner changes to **CONFIRMED — You're in. See you there!** and the bell (top right) shows **1** |
| 5 | Select the bell | **Your updates** lists **You have a place!** |
| 6 | Close the dialog and select **My activities** | **Saturday, a little volleyball** is listed under **Confirmed — you have a place (1)** |

**The reproduction succeeded if** the volleyball status goes from **Not confirmed · waitlist #1** (step 3) to **Confirmed** (steps 4 to 6) and the bell shows **You have a place!**. The screenshots above show steps 3, 4 and 6; [this one](screenshots/task-3-you-have-a-place.png) shows step 5.

The video also shows these flows. Each one starts from a fresh page unless it says otherwise.

| Flow | What to do | What you should see |
| --- | --- | --- |
| Meeting point change | After step 6: **Researcher tools** → **Simulate a joined activity's location change**, select the bell, then **View latest details** | A **Meeting point changed** update with **Was** Willow Park · Court 2 and **Now** West entrance · demo meeting point, plus **Not changed: the activity itself still takes place at Willow Park · Court 2.** The activity page shows the same change under **Latest update · check before you go** |
| Host creates an activity, with a mistake | **Hosting** → **Create activity**. Fill in Activity name, Meeting point, Exact meeting instructions and Experience or difficulty. Set **Total capacity** to `1` and select **Create activity** | **Please check the highlighted fields. Your entries have been kept.** and, under Total capacity, **Choose a whole number of at least 2, including you.** The other fields keep their text. Change the capacity to `6` and submit again: the roster shows **1 / 6 confirmed, including you** |
| Host cancels an activity | **Hosting** → **Sunday sketch & stroll** → **Manage activity** → **Cancel activity** → **Cancel for everyone** | The dialog lists **Leah Wilson** as the person who will get a notice. After confirming, the roster shows **CANCELLED FOR EVERYONE** and a **Cancellation notice** column |
| A join fails once | **Researcher tools** → **Fail the next join once**, close the dialog, open **A seat at the game table** from Discover and select **Join activity** | **We could not save your request. Nothing changed. Please try again.** Select **Try again**: the banner changes to **You're in. See you there!** and there is no duplicate entry |

To try matching: open the volleyball activity and select **Answer 4 quick questions to check your fit** (it reads **Change my answers** once you have answered). Set Sports experience and equipment answers, then choose **Save answers & see my fit**. Saving never signs you up; the result shows the join button as the next step. An unknown answer is amber; a missing requirement is red; all known requirements met is green. Use **Researcher tools** to simulate promotion, location updates and registration closure.

This is a research prototype, not a finished product. The back end keeps its data in memory: every page load starts a new session with the sample data, so sign-ups and profile answers reset on reload. Dates use a fixed demo clock starting November 26, 2026. Notifications are in-app simulations. There is no database, authentication, external AI matching or real message delivery. Functional checks do not replace testing with real users; see the usability evaluation below.

## How it works

HobbyLink has a front end without a framework and a small Node.js back end without packages. There is no build step.

| File | What it does |
| --- | --- |
| [`docs/index.html`](docs/index.html) | The page shell: sidebar, top bar, main area and one dialog |
| [`docs/styles.css`](docs/styles.css) | The visual design, including the focus outline and the phone layout |
| [`docs/model.js`](docs/model.js) | The sample data and all the rules: capacity, waitlist, deadline, promotion, updates, cancellation and the fit check |
| [`docs/app.js`](docs/app.js) | Draws each screen from the model and handles every click |
| [`docs/api.js`](docs/api.js) | The front end's link to the data: sends each action to the back end, or runs it in the browser when no back end answers |
| [`docs/operations.js`](docs/operations.js) | The list of actions (join, leave, update, cancel, create and the Researcher tools), used by both the back end and the browser |
| [`project/backend/server.js`](project/backend/server.js) | The back end: serves `docs/`, keeps one copy of the data per session and answers the API |
| [`tests/model.test.js`](tests/model.test.js) | 14 automated tests of the rules in `model.js` |
| [`tests/server.test.js`](tests/server.test.js) | 12 automated tests of the back end API |

Data moves in one direction: **click → API request → rules on the server → new data → render**.

1. Every button has a `data-action` attribute. One click listener in `app.js` reads it ([`app.js` line 97](docs/app.js#L97)).
2. For `join`, the listener calls `store.join(id)` ([`app.js` line 106](docs/app.js#L106)), and [`api.js`](docs/api.js) sends `POST /api/sessions/<session>/activities/<id>/join` to the back end.
3. The back end finds that session's data and runs `join` from `model.js`. `join` checks that registration is open and that you are not already signed up. If the activity is full it adds you to the waitlist; if not, you are confirmed ([`model.js` line 21](docs/model.js#L21)).
4. When someone leaves before the deadline, `leave` moves the first person on the waitlist to confirmed and creates the notice "You have a place!" ([`model.js` line 22](docs/model.js#L22)).
5. The back end answers with the result and the new data. `api.js` copies the data into the browser's model, and `app.js` calls `render()`, which redraws the screen from it.

**The API.** Every address below comes after `/api/sessions/<session>`, except the first.

| Request | What it does |
| --- | --- |
| `POST /api/sessions` | Starts a session with its own copy of the sample data. Every page load does this |
| `GET` (the session address itself) | Returns the session's data |
| `POST /activities` | Creates an activity; answers 422 with the field errors if the form is not valid |
| `POST /activities/<id>/join`, `/leave`, `/cancel` | Jamie joins or leaves; the host cancels |
| `PATCH /activities/<id>` | The host changes the time, the activity location or the meeting point |
| `PUT /profile` | Saves the fit answers |
| `POST /notifications/read` | Marks the updates as read |
| `POST /reset` | Restores the sample data |
| `POST` or `PATCH /demo/…` | Researcher tools: another attendee leaves, another host moves the meeting point, the clock passes the deadlines, the next join fails once |

A request that breaks a rule is answered with status 409 and the same message the screen shows, for example `Registration is closed for this activity.`

**Without the back end.** `api.js` asks for a session when the page loads. If nothing answers (GitHub Pages, or the front-end-only command), the same actions from `operations.js` run in the browser on the same `model.js`, so the rules exist once and behave the same in both cases.

**Sample data.** No data file is needed. The sample data is the `seed()` function in [`docs/model.js`](docs/model.js#L4): four activities, the demo user Jamie Davis and a demo clock that starts on Thu, Nov 26, 2026 at 12:00 PM. All names and places are fictional. Reloading the page starts a new session with this data.

## Usability evaluation and fixes (December 8, 2026)

The team ran a discount usability test of the live prototype with four participants who are not team members (three tasks plus a deadline question, SEQ after each task, SUS at the end). Five findings came out of it, and all five are fixed in `docs/`:

| Finding | What participants did | What changed |
| --- | --- | --- |
| F1: a waitlist entry was read as a place | 3 of 4 took or nearly took a waitlist entry for a confirmed place; 1 still expected to play after sign-ups closed | The status is worded as “Not confirmed” or “No place” in the banner, badge, side panel and My activities, with the deadline and what happens next |
| F2: the fit check took extra steps and its button read like a sign-up | 2 of 4 expected something else from the fit buttons; Task 1 had the lowest ease rating | The fit button opens only the questions this activity needs, the button reads “Save answers & see my fit”, and the result offers the join button as the next step |
| F3: “Requirement not met” did not say whether joining was still possible | 2 of 4 hesitated before joining | The result names the missing item and states that it does not stop you from joining |
| F4: activity location and meeting point looked like one field | 2 of 4 needed a second look after the meeting point changed | Two labelled facts (activity location, meeting point), old and new values shown as “Was / Now”, and a note when the activity location has not changed |
| F5: cancelling did not say who was told | 3 of 4 wanted to know whether the other attendee was notified | The confirmation lists who will be notified; the roster shows a “Cancelled for everyone” banner and a cancellation-notice column |

Before and after screenshots, with the steps to reproduce them, are in [evidence/README.md](evidence/README.md#usability-test-fixes--december-8-2026). The cancellation notice is an in-app simulation like every other notification in this prototype; no real message is sent.

**Results in short.** Task 2 (find the new meeting point), Task 3 (cancel as host) and the deadline question met the success criteria we set before testing. Task 1 (judge the fit and join) did not: everyone joined the waitlist, but only one person did it within the time and error limits, and the average ease rating was 4.0 out of 7. The average SUS score was 79.4. The fixes above have not been re-tested with users yet.

The evaluation materials are in the [`evaluation/`](evaluation/README.md) folder:

- [Tasks and questions](evaluation/usability-test-tasks-and-questions.md) — the script, the three tasks as read out, the deadline question, SEQ and SUS.
- [Summary of results](evaluation/usability-test-results.md) — success, time, errors and ratings per task, the five findings and what we changed.
- [Heuristic evaluation (Phase 4)](https://docs.google.com/document/d/1n7py-rU0uZ9KlgfU3iqrnlhi91GiAGYbAvF2m6ehBQI/edit) — five issues found before the user test, with [screenshot evidence](evidence/README.md).

## Design files and reports

- [Project Phase 2 report](https://docs.google.com/document/d/1I1Tvr-16jYxPFGl-Qgn7ffSoedYUzIUIw7triUCJUvc/edit?usp=sharing) — interview questions, research progress, and phase submission materials.
- [Project Phase 3 report](https://docs.google.com/document/d/1ZuVv3fBZP2RGWL79lujePwR0jw9oS7-_4tJ61bXDtZk/edit) — research findings, problem definition, the four candidate ideas, prototype design and the research behind each design decision.
- [Phase 4 heuristic evaluation and before/after screenshots](https://docs.google.com/document/d/1n7py-rU0uZ9KlgfU3iqrnlhi91GiAGYbAvF2m6ehBQI/edit) — five issues, severity, changes and verification notes.
- [Screenshot evidence and reproduction steps](evidence/README.md) — original and revised screens for every design change, preserved in this repository.

The interface was iterated directly in HTML and CSS, so the design source in this repository is [`docs/styles.css`](docs/styles.css) and [`docs/index.html`](docs/index.html).

### Phase 4 prototype and evaluation

The Phase 4 prototype fixes missing-information defaults, closed waitlist messages, cancelled roster labels and generic notifications. It also compares the participant's experience/equipment with explicit activity requirements. Results use green, amber or red plus an icon, a label and a reason. Unknown information is never treated as a match. Participants can edit their profile; hosts can set requirements when creating an activity.

## Known problems

- **Nothing is saved for long.** The back end keeps data in memory, one copy per page load. Reloading the page or restarting the server resets the activities, your sign-ups and your fit answers.
- **One demo user.** There is no login. Jamie Davis acts as both participant and host, and other people's actions are simulated with **Researcher tools**.
- **No database and no shared data.** Each page load gets its own copy of the sample data and there is one demo user, so the prototype does not show two real people asking for the last place at the same time.
- **The hosted copy has no back end.** GitHub Pages serves static files only, so https://prostream.github.io/HobbyLink/ runs the rules in the browser. To see the back end at work, run `npm start` locally and watch the terminal.
- **One expected error line without the back end.** The page first asks whether a back end is there. On GitHub Pages that request is answered with 405, which the browser console shows as an error, and Python's server prints a 501 line for `POST /api/sessions`. Both are normal: the page then runs the rules in the browser.
- **Notifications are simulated.** Updates appear inside the app only; no email or message is sent.
- **Fixed demo clock.** Dates show November 2026 whatever the real date is.
- **Open it through the local server, not by double-clicking.** Opening `docs/index.html` straight from disk shows an empty page, because browsers block ES modules on `file://` addresses.
- **Port 8767 may be in use.** Start on another port and open that port in step 4: `PORT=8768 npm start` on macOS and Linux, or `set PORT=8768 && npm start` in the Windows command prompt. For the optional front-end-only command, note that `python` may not exist on macOS; use `python3` as written.
- **Narrow windows change the layout.** When the page is narrower than 1150 px the **Demo clock** label in the top bar is hidden, and below 760 px the sidebar moves to the top of the page. Browser zoom counts: at 125% zoom the window must be at least 1440 px wide to show the demo clock. Use a wide window to follow the video.
- **Evaluation limits.** We tested with four people. The five fixes have not been re-tested with users, and we have not run a screen-reader or colour-contrast audit.
- **Early skeleton still in the repository.** `project/frontend/` is an earlier role-selection shell that is not connected to the prototype. See [Project history](#project-history-early-records). (`project/backend/` was an empty placeholder until December 15, 2026; it now holds the back end.)

## Reproducibility check

The course asks that someone outside the team runs the project on a different computer using only this README.

| Tester (outside the team) | Date | Computer and browser | Result | Problems found and what we fixed |
| --- | --- | --- | --- | --- |
| `TODO — name and team` | `TODO` | `TODO` | `TODO` | `TODO` |

Team pre-check on December 15, 2026. This was done by a team member on a team computer, so it does **not** count as the outside check. A new copy of the repository was cloned on macOS 26.7.3 with Python 3.13.1 and Chrome 159, the server was started with the command in step 3, `npm test` printed 14 `PASS` lines, and a script replayed the video task and the four other flows and compared the text on screen with the tables above. Problem found and fixed: step 3 used `python`, which does not exist on a default macOS install; it now says `python3`.

The pre-check was repeated on December 15, 2026 after the back end was added (again by the team, so it still does not count as the outside check). A new clone on macOS 26.7.3 with Node.js 26.9.0 and Chrome 159 was started with `npm start`; `npm test` printed 14 and `npm run test:api` printed 12 `PASS` lines; and the same script replayed the video task and the four other flows twice, once with the back end and once with the front-end-only command, with the same text on screen both times.

## Credits and AI use

- **Code.** The prototype code in `docs/` was written by the team. Ziyong Liu wrote the screens, the navigation and the forms; Jia Song wrote the data model and the registration rules; Mengli Yu made the changes that came from the usability test. The team used OpenAI Codex as an AI coding tool while writing it (see the Phase 3 report). The local back end (`project/backend/server.js`, `docs/api.js`, `docs/operations.js` and `tests/server.test.js`) was added on December 15, 2026 by Mengli Yu with Claude Code, an AI coding tool, which wrote most of that code. It runs the team's rules in `docs/model.js` unchanged.
- **AI in the evaluation.** The Phase 4 heuristic evaluation was done by hand by one team member, without an AI tool. After the usability test we gave Claude our anonymized notes and compared its themes with our own findings; the comparison is summarized in the [results](evaluation/usability-test-results.md#ai-comparison).
- **AI in the documentation.** Claude helped organize this README and the evaluation materials from the team's own reports and data.
- **Libraries and assets.** None. There is no framework, package, web font or external image; the illustrations are inline SVG drawn in the code.
- **Data.** All activities, people and places are fictional sample data written for the prototype. No external dataset is used and no participant data is stored in this repository.
- **Methods.** Nielsen's ten usability heuristics, the Single Ease Question (SEQ) and the System Usability Scale (SUS; Brooke, 1996).

## Project history (early records)

The sections below were written in the first weeks of the project. They describe the original plan and the `project/frontend/` skeleton, **not** the final prototype in `docs/`. They are kept as a record. To run the project, use [Run the interactive prototype from scratch](#run-the-interactive-prototype-from-scratch).

### Team Communication

- [Microsoft Teams group chat](https://teams.cloud.microsoft/l/chat/19%3Ac2da5547f6f14932b5d11a576ad2eb50%40thread.v2/conversations?context=%7B%22contextType%22%3A%22chat%22%7D) — team communication and coordination.

### Project Description
HobbyLink explores how people find and coordinate small group activities around shared interests. The team is studying the needs of both participants and organizers before deciding on a final product direction.

### First Demo Flow
The first small demo will show one complete path:

1. An organizer creates an activity with a title, time, location, and capacity.
2. A participant browses activities and joins one.
3. The organizer sees the updated attendee list and count.

This is a working scope for the initial demo and may change as the team learns more.

### Coding Responsibilities

| Team member | Initial coding work |
| --- | --- |
| ZiyongLiu | Set up the frontend app structure, shared navigation and API calls; connect the participant and organizer pages into one runnable demo. |
| Chunzhang Liu | Build the backend endpoints for creating and listing activities, joining an activity, and reading its attendee list; add basic input and capacity checks. |
| Jia Song | Build the participant pages: activity list, activity details, and join action with clear success or error feedback. |
| Mengli Yu | Build the organizer pages: create activity form and attendee list with the current count; keep the page layout and labels consistent. |

The team will agree on the data fields and API responses before implementing the pages and endpoints separately.

### Project Folders

- `project/docs/` — agreed scope and implementation notes
- `project/design/` — screen flows and interface drafts
- `project/frontend/` — participant and organizer interfaces
- `project/backend/` — activity and attendance logic

### Run the frontend foundation locally

Open [project/frontend/index.html](project/frontend/index.html) from your local checkout in a browser. The page runs directly from disk.

The opening postcard asks **“What brings you here?”** Choose **“I’d like to join an activity”** to enter the participant workspace or **“I’d like to host an activity”** to enter the organizer workspace. Each workspace currently shows its heading. Refresh to stay in that workspace, or use the browser Back button to choose again.

### Developer handoff

- **Jia and Mengli** can build inside the `#participant` and `#organizer` sections, respectively, in [index.html](project/frontend/index.html). [styles.css](project/frontend/styles.css) defines the shared layout and postcard design.
- **ZiyongLiu’s frontend foundation** includes role selection and browser history in [navigation.js](project/frontend/navigation.js), plus the shared `HobbyLink.request(path, options)` JSON helper in [api.js](project/frontend/api.js).
- **Next integration step** — once Chunzhang’s endpoints and the two activity views are ready, ZiyongLiu can connect them and verify the create → join → view roster flow.

![HobbyLink campsite illustration](project/frontend/camp.svg)
