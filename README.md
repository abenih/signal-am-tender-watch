# Signal Am Tender Watch

For an Ethiopian SME owner or bid officer who cannot watch e-GP all day:
see which tenders fit the business, what each one demands, and how many
days are left, in English or Amharic.

Core flow: paste or pick a notice, watch it extract into buyer, deadline,
category, bid security and requirements, see it ranked against the SME
profile, land it on the deadline board.

## Run

Open `index.html`, or serve the folder: `python3 -m http.server 8414`.
Parser tests: `node --test tests/parser.test.js` (9 tests, no dependencies).

![Deadline board](shots/fireworks-desktop.png)

![Deadline board on a phone](shots/fireworks-mobile.png)

## Honest state, 14 December 2026

- Started during the Fireworks Ultra-fast Buildathon build week
  (14 to 20 December 2026), Startup track, solo builder Abenezer Habtamu.
- 36 seeded demo notices modelled on e-GP format, labelled on screen.
  No live scraping, no accounts, no payments in this build.
- Amharic summaries are drafts, labelled as awaiting fluent review.
  No fluent reviewer is named yet.
- Nexus: Pass redeemed 15 December 2026 on the registered email, Pro
  free through 22 December, cancelled at period end so the card is not
  charged. Nexus Auto coding-agent work done 15 December: the paste
  parser now reads participation fee, clarification deadline and the
  documents list, accepts numeric dates and ETB-first amounts, and a
  follow-up fix stopped clarification dates being taken as the closing
  date. A third Nexus Auto turn the same day (glm-5p3, 3,595 tokens)
  wrote the 9-case parser test suite in `tests/parser.test.js`; all 9
  pass against the real `app.js` on satira-twin. Code written
  before Nexus activation is disclosed as AI-assisted per the rules.
- Design: Gazette Desk, see DESIGN.md, written 14 December before the
  app code. This public repo was assembled 15 December from the build
  folder; the work itself started 14 December in build week.

## Submission checklist

- [x] Nexus coupon redeemed, Pro active, coding agent connected
- [x] Meaningful Nexus work done and noted for the dashboard proof (retake dashboard screenshot once Analytics aggregates)
- [ ] Public GitHub repo (flagged commitment, prepared not published)
- [x] Demo video: 56 seconds, board, paste, extract, ranked landing,
  reader, Amharic draft label, Nexus test beat, fits filter.
  Frame-checked; the mp4 is delivered with the submission, not in
  this repo. Re-upload fresh for the HackerSquad field on 20 December.
- [ ] Private redacted Nexus dashboard screenshot
- [ ] Amharic fluent review, or ship English-first with draft label
- [ ] Submit on HackerSquad by 21 December 10:59 EAT, target 20 December
