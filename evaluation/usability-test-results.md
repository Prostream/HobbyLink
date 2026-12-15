# Usability test: summary of results

December 8, 2026 · four participants · the tasks and questions are in [usability-test-tasks-and-questions.md](usability-test-tasks-and-questions.md)

## Participants

Four students outside the team who take part in small hobby activities. They are identified only as P1 to P4.

| Participant | Background and why they fit |
| --- | --- |
| P1 | Graduate student who plays sports regularly and likes organizing group activities, so they see HobbyLink as both a joiner and a host |
| P2 | College student who likes strategy and co-op board games and casual sports. Has browsed Luma, but usually organizes through friends and group chats |
| P3 | College student who likes hiking and photography and sometimes plays volleyball. Browses Meetup, but mostly joins through school group chats |
| P4 | College student who likes badminton, running and films and sometimes joins campus activities. Has looked at Eventbrite and Meetup, but rarely signs up there |

## Results by task

We met our criteria for Task 2, Task 3 and the deadline question, but not for Task 1.

| Task | Success rate | Median time | Average errors | Average SEQ (1–7) | Met the criteria? |
| --- | --- | --- | --- | --- | --- |
| Task 1 — Judge and join | 87.5% | about 180 s | 1.0 | 4.0 | **No.** All 4 joined the waitlist and named the missing sunscreen, but only P4 did everything within 3 minutes and with no more than 1 error, and P1 did not realize they were not confirmed. The average SEQ of 4.0 also missed our target of 5 |
| Task 2 — Find the new meeting point | 100% | 59 s | 0.25 | 6.0 | **Yes.** 3 of 4 found it within 90 s (P1 took about 120 s) |
| Deadline question | 75% | — | — | — | **Yes.** 3 of 4 said there was no chance left (P1 said there still was) |
| Task 3 — Host calls it off | 100% | 73.5 s | 0.25 | 5.75 | **Yes.** 4 of 4 cancelled and said nobody was coming, all within 2 minutes |

**SUS:** 79.4 on average, above the benchmark of 68.

### Per participant

Each cell shows time · errors · SEQ. P1's times come from the recording and are approximate.

| | P1 | P2 | P3 | P4 |
| --- | --- | --- | --- | --- |
| Task 1 | about 180 s · 3 · 1 (success 0.5) | 185 s · 0 · 5 | 214 s · 1 · 4 | 156 s · 0 · 6 |
| Task 2 | about 120 s · 0 · 7 | 42 s · 0 · 6 | 67 s · 1 · 5 | 51 s · 0 · 6 |
| Task 3 | about 60 s · 0 · 6 | 78 s · 0 · 6 | 112 s · 1 · 5 | 69 s · 0 · 6 |
| Deadline question | Wrong | Right | Right | Right |
| SUS answers, items 1–10 | 4, 2, 5, 1, 4, 1, 5, 2, 5, 2 | 4, 2, 4, 1, 4, 2, 4, 2, 4, 2 | 4, 3, 4, 2, 3, 3, 4, 2, 3, 2 | 4, 1, 5, 2, 5, 2, 4, 2, 5, 1 |
| SUS score | 87.5 | 77.5 | 65.0 | 87.5 |

## Findings

We put each observation on its own note, grouped the notes into themes and wrote a problem statement for each theme. Severity uses a scale from 0 (not a problem) to 4 (critical).

| # | Problem | Heuristic | Severity and why | Evidence |
| --- | --- | --- | --- | --- |
| F1 | 3 of 4 users (P1, P2, P3) took or nearly took a waitlist entry for a confirmed place, because the status after joining did not stand out. P1 also thought there was still a chance after sign-ups closed | Visibility of system status | 3, major. It is the core thing the app needs people to understand, and getting it wrong means planning around a place you do not have. P3 recovered by re-reading; P1 never did | P3: "Oh, I almost treated the waitlist like a booking. Let me read that again." P1 never mentioned being waitlisted and said they "still had a chance" after the deadline. P2 skipped past the status message after joining |
| F2 | 2 of 4 users (P1, P2) expected something else from the fit-check buttons. P1 expected "Save profile & check fit" to sign them up. P2 expected "Check requirements & my profile" to open the questions, but got a summary and had to select "Edit" first | Match between system and the real world | 3, major. Task 1 is the only task that missed our criteria: median about 180 s, average SEQ 4.0, and P1 rated it 1 with 3 errors | P2: "I expected to answer the questions straight away. Instead, I saw another summary and had to click Edit first." |
| F3 | 2 of 4 users (P2, P4) hesitated at "Requirement not met", because it did not say whether they could still join | Help users recognize, diagnose and recover from errors | 2, minor. Both worked it out on their own and joined. It cost a pause, not the task | P2: "It says I don't meet a requirement, but I can still join the waitlist. I guess I need to sort out the sunscreen myself." |
| F4 | 2 of 4 users (P3, P4) needed a second look to tell the activity location from the new meeting point, because the page showed both as one field. P3 first took the court for the meeting point | Match between system and the real world | 2, minor. All four found the West entrance, but P3 backtracked and P4 named this as the one thing to change | P3: "Okay, the court is where we play, but the West entrance is where we meet. Those are different." |
| F5 | 3 of 4 users (P2, P3, P4) were not sure the other attendee would hear about the cancellation, because the app never said who was notified | Visibility of system status | 2, minor. All four cancelled correctly, so it did not hurt the task. But it was the most widely shared concern, and P3 planned a workaround | P3: "I'd still message Leah myself just to be safe." P2's one change: "a clear message saying whether everyone who signed up has been notified." |

## What we changed

All five fixes are in the live prototype (commit `d0fe470`). Changes 1 and 2 address the two major findings. Before and after screenshots are in [evidence/README.md](../evidence/README.md#usability-test-fixes--december-8-2026).

| Change | Fixes | What changed |
| --- | --- | --- |
| 1 | F1, waitlist read as a confirmed place | The banner leads with "Not confirmed", gives the deadline and stays on the activity page on every visit. The badge, the side panel and My activities use the same words. After sign-ups close it says "You did not get a place" |
| 2 | F2, fit-check steps and button label | The fit button opens the questions directly: 4 for volleyball, down from 11. The button reads "Save answers & see my fit" with a note that saving does not sign you up, and the result ends with the join button |
| 3 | F3, "Requirement not met" and joining | The result names the missing item and says it does not stop you from joining |
| 4 | F4, activity location versus meeting point | Activity location and meeting point are two labelled facts. A change shows "Was" and "Now" and notes that the activity location has not moved |
| 5 | F5, who was told about the cancellation | The confirmation asks "Cancel this activity for everyone?" and lists who gets a notice. The roster then shows who was notified. The notice is an in-app simulation, like every notification in the prototype |

## AI comparison

We removed names and gave Claude the raw session notes (not our themes) with the assignment's prompt, then compared its themes with ours. P1's notes and the notes for P2 to P4 were given in separate runs.

| Run | AI theme | AI's count | Heuristic | AI severity |
| --- | --- | --- | --- | --- |
| P1 | Requirements show up only after the user acts | 1 of 1 | Visibility; error prevention | 3 |
| P1 | Unclear what the waitlist means | 1 of 1 | Match with the real world | 2–3 |
| P1 | Unclear what closing sign-ups means | 1 of 1 | Visibility | Not rated ("only a lead to check") |
| P1 | Plan changes are easy to find (positive) | 1 of 1 | Visibility | 0 |
| P1 | Host cancellation works (positive) | 1 of 1 | Recognition over recall | 0 |
| P2–P4 | Cancelling doesn't say whether sign-ups were notified, or that the whole event is cancelled | 3 of 3 | Visibility | 3 |
| P2–P4 | Activity location and meeting point are hard to tell apart | 3 of 3 | Match with the real world | 2 |
| P2–P4 | Waitlist status can read like a confirmed booking | 2 of 3 | Visibility | 3 |
| P2–P4 | "Requirement not met" is shown while "Join waitlist" stays available | 2 of 3 | Recover from errors | 2 |
| P2–P4 | "Check requirements & my profile" needs a further "Edit" click | 1 of 3 | Flexibility and efficiency | 1 |
| P2–P4 | Attendee names remain visible after cancellation | 1 of 3 | Visibility | 1 |

- **Found by both.** All five of our findings appear in the AI's themes, mostly under the same heuristic (for F2, the AI chose flexibility and efficiency where we chose match with the real world).
- **Missed or misjudged by the AI.** It rated the extra "Edit" click as cosmetic. It did not know our 3-minute target and saw P1 and P2 in separate runs, so it could not link that click to P1's trouble with the fit button. We merged both into F2 and rated it major.
- **Invented or over-generalized by the AI.** In the P1 run it claimed that requirements show up only after the user acts; no note says that, and the page lists them up front. It also counted 3 of 3 for location versus meeting point, but P2's pause was about the old versus the new place.
- **What it changed in our analysis.** Its error-prevention tag on the fit check pushed us toward clearer labels up front. It ranked the missing cancellation notice first, which made us look at F5 again: three of four participants had raised that worry, so we fixed it now, although nobody failed Task 3. It also counted two of P2–P4 under the waitlist theme; we had missed P2, so F1 now covers 3 of 4.

## Limits of this evaluation

- Four participants, all students.
- The five fixes were checked with the automated tests and by replaying the tasks in a browser. They have **not** been re-tested with users.
- One session (P1) had a single person as both moderator and note-taker, and its times are approximate.
- We have not run a screen-reader or colour-contrast audit.
