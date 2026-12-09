# Phase 4 change evidence — December 7, 2026

[Evaluation document](https://docs.google.com/document/d/1n7py-rU0uZ9KlgfU3iqrnlhi91GiAGYbAvF2m6ehBQI/edit) | [Live prototype](https://prostream.github.io/HobbyLink/)

Before images are the original review captures from `codex/prototype-pages` (reference commit `8f416e0ef104306adbea2594a7c8d4bf8771bda1`). After images were captured from the revised source in a local browser before release. They show simulated tasks, not real-user research. Original screenshots are preserved without retouching.

| Issue | Before | After | Reproduction and observed result |
| --- | --- | --- | --- |
| H01: invented defaults | [Before](before/S16-optional-fields-defaults.jpg) | [After](after/H01-missing-information.jpg) | Create an activity with required fields only. Preparation and newcomer guidance say “not provided”; unspecified matching requirements stay unknown. |
| H02: closed waitlist | [Details before](before/S04-waitlist-after-deadline.jpg), [list before](before/S05-my-activities-closed.jpg) | [Details after](after/H02-closed-waitlist.jpg), [list after](after/H02-closed-list.jpg) | Join the full volleyball waitlist; use Researcher tools to advance the clock. Both screens show closure and no confirmed place. Leaving remains available. |
| H03: cancelled roster | [Before](before/S12-cancelled-roster.jpg) | [After](after/H03-cancelled-roster.jpg) | Hosting → Sunday sketch & stroll → Cancel activity. Names remain as historical registrations; active confirmation and promotion language is removed. |
| H04: generic notifications | [Before](before/S06-notifications.jpg) | [After](after/H04-detailed-notifications.jpg) | Join volleyball, simulate a vacancy, then a location change. Updates show actual old/new fields and demo timestamps. The detail link remains available. |
| H05: text-only suitability | [Before](before/S02-full-activity.jpg) | [Unknown](after/H05-unknown-fit.jpg), [mixed](after/H05-mixed-fit.jpg), [match](after/H05-matching-fit.jpg) | Start with no profile. Set Sports to beginner, shoes/water to yes, sun protection unknown: red experience, green equipment, amber unconfirmed item. Change Sports to basic and sun protection to yes: overall green. |

## Matching rules

Only explicit structured requirements are compared. Experience is compared within the activity category (beginner, basic, experienced). Equipment answers are yes, no or unknown. Any unmet requirement makes the overall result red; otherwise any unknown is amber; only all matches are green. Missing host requirements also remain amber. Colors always include text and symbols. Joining is not automatically blocked.

## Validation

- 11 Node state tests passed: attendance, FIFO promotion, closure, retries, validation, authorization, cancellation, unknown/matching/mismatching profiles, host requirements, changed-field notifications and reset.
- Browser checks covered the five changed flows, editing profile answers, host requirement validation and successful creation, and desktop/mobile layout.
- Narrow viewport had 375 px client and scroll width (no horizontal page overflow). [Mobile fit](after/H05-mobile-fit.jpg) and [full mobile details](after/mobile-details.jpg).
- Browser error log was empty in the checked session. No independent second-evaluator review or real-user usability session has been conducted.

The changes address the observed interface defects and implement the team's fit guidance suggestion. Whether they improve users' understanding must still be checked with 2–3 real target users.

# Usability test fixes — December 8, 2026

Four participants who are not team members used the live Phase 4 prototype described above. The “before” images were captured from commit `a60c1a0`, the build that was live when the fixes were made, and the “after” images from the fixed source, both served locally with `python -m http.server --directory docs` and driven through the same steps in a browser. They show the screens, not the test sessions; nothing here is participant data.

| Finding | Before and after | Steps to reproduce |
| --- | --- | --- |
| F1: waitlist entry read as a place | [Side by side](usability/pairs/F1-waitlist-is-not-a-place.jpg) · [before](usability/before/F1-1-just-joined-the-waitlist.jpg), [after](usability/after/F1-1-just-joined-the-waitlist.jpg) · closed: [before](usability/before/F1-3-sign-ups-closed.jpg), [after](usability/after/F1-3-sign-ups-closed.jpg) · My activities: [before](usability/before/F1-2-my-activities-waitlisted.jpg), [after](usability/after/F1-2-my-activities-waitlisted.jpg) | Open the volleyball activity and join the waitlist. Then Researcher tools → Move clock past registration deadlines, and reopen the activity. |
| F2: fit check steps and button label | [Side by side](usability/pairs/F2-fit-check-steps-and-button.jpg) · [before 1](usability/before/F2-1-after-pressing-fit-button.jpg), [before 2](usability/before/F2-2-questions-answered.jpg), [before 3](usability/before/F2-3-result-after-saving.jpg) · [after 1](usability/after/F2-2-questions-answered.jpg), [after 2](usability/after/F2-3-result-after-saving.jpg) | On the volleyball activity, press the fit button in the plan panel. Answer Sports: basic, shoes: yes, water: yes, sun protection: no. Save. |
| F3: missing item and joining | [Side by side](usability/pairs/F3-missing-item-does-not-block-joining.jpg) · [before](usability/before/F3-fit-result-next-to-join-button.jpg), [after](usability/after/F3-fit-result-next-to-join-button.jpg) | Same answers as F2, then look at the plan panel above the join button. |
| F4: activity location and meeting point | [Side by side](usability/pairs/F4-activity-location-vs-meeting-point.jpg) · notice: [before](usability/before/F4-1-update-notice.jpg), [after](usability/after/F4-1-update-notice.jpg) · panel: [before](usability/before/F4-2-plan-panel-after-change.jpg), [after](usability/after/F4-2-plan-panel-after-change.jpg) · update box: [before](usability/before/F4-3-update-box-on-activity-page.jpg), [after](usability/after/F4-3-update-box-on-activity-page.jpg) | After joining the waitlist: Researcher tools → Simulate a joined activity’s location change. Open the bell, then View latest details. |
| F5: host cancellation feedback | [Side by side](usability/pairs/F5-host-cancellation-feedback.jpg) · dialog: [before](usability/before/F5-1-cancel-dialog.jpg), [after](usability/after/F5-1-cancel-dialog.jpg) · roster: [before](usability/before/F5-2-roster-after-cancelling.jpg), [after](usability/after/F5-2-roster-after-cancelling.jpg) | Hosting → Sunday sketch & stroll → Manage activity → Cancel activity, then confirm. |

## What changed in the rules

- Each activity has an activity location (`venue`) separate from its meeting point (`place`). The simulated change moves only the meeting point, and the notice says the activity location is unchanged.
- Cancelling records who received the cancellation notice (everyone confirmed or waitlisted except the host) and when.
- A fit result has one sentence that states what it means for joining. A missing item or lower experience never blocks joining.
- Opened from an activity, the profile dialog asks only that activity's requirements and leaves other saved answers untouched.

## Validation

- 14 Node state tests pass (`npm test`): the 11 earlier tests plus missing-item advice, cancellation recipients and moving the activity location separately from the meeting point.
- The three test tasks were replayed in a browser on both builds with an empty error log, and the changed pages have no sideways scrolling at 375 px width.
- The fixes have not been re-tested with participants yet.

