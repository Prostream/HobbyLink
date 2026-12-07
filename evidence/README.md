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
