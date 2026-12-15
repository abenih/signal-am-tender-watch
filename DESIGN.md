# Signal Am Tender Watch: DESIGN.md

Committed 2026-12-14, build week day one, before app code.
Source direction: ../DESIGN-DIRECTION.md (Gazette Desk).

## Product

User: Ethiopian SME owner or bid officer who cannot watch e-GP all day.
Job: see which tenders fit the business, what each demands, and how many
days are left, in English or Amharic.
Core flow: paste or pick a notice, watch it extract into buyer, deadline,
category, bid security and requirements, see it ranked against the SME
profile, land it on the deadline board.

## Taste preflight

Domain: govtech document tool, Ethiopian SME procurement.
Audience and tone: bid officers and owners, expert in tenders, short on
time. Calm, exact, no hype.
Mood: dependable.
Motion depth: subtle feedback only. Extraction rows settle in, the closing
stamp lands once. Reduced motion removes both.
Layout family: deadline board (ranked list), notice reader (document left,
extraction right), paste-and-extract strip.
Reference anchor: a tender file folder with a red closing-date stamp,
crossed with a newspaper front page date line.

## Colours, each with a job

- Paper #FAFBFC (cool paper white, shifted from #FCFCFA to clear the cream-cluster scanner gate): page ground. Flat, no gradient.
- Ink #1B2430: text, rules, table lines.
- Stamp red #B3352B: deadlines inside 3 days and the date stamp only.
- Ledger green #1E6B4F: fit confirmed, document ready, extraction done.
- Ochre #B97E14: caution, clarification deadline near, missing document.
- File grey #E8E6DF: ruled bands, disabled, secondary surfaces.

Red, green and ochre each carry one meaning and never decorate.

## Type

- Display: Source Serif 4 semibold. Headlines and deadline numbers.
  Display at least 2.5x body on the lead tender.
- Body: Noto Sans. Amharic: Noto Sans Ethiopic, same size and line height
  so the toggle does not reflow the board.
- Figures: IBM Plex Mono for reference numbers, ETB amounts, countdowns.
  Mono is data, not label chrome.

## Spacing and shape

One scale: 4, 8, 12, 16, 24, 32, 48, 64 px. Radius 2px on stamps and
inputs, 0 elsewhere: paper files have square corners. Hairline rules
(1px ink at 18 percent) separate rows. No shadows except the stamp's
printed offset.

## Signature detail

The closing stamp: every tender carries a slightly rotated stamp,
"CLOSES 22 DEC / 2 DAYS LEFT", display serif, double rule, red inside
3 days, ink otherwise. It is the only rotated element in the product.

## Screens and states

1. Deadline board: lead tender large with stamp, ranked ruled list below.
   Filters as plain text toggles: category, closing this week, fits only.
   States: populated, filter-empty (names the filter, one tap to clear),
   stale/demo label always visible.
2. Notice reader: source notice left, extracted ruled form right, summary
   EN/AM toggle, documents checklist with ticks and ochre gaps.
   Field not in notice reads "Not stated in the notice", never guessed.
3. Paste a notice: one textarea, one button, disabled with reason when
   empty. Extraction rows settle in, failed fields named, success lands
   the stamp and shows the fit rank.
4. SME profile strip: categories, region, bid security ceiling, editable
   inline, visibly re-ranks the board on save.

Every control: default, hover, focus visible, active, disabled with
reason. Remove tender is stamp red with confirm.

## Copy voice

Plain, exact, the document's own words. Numbers always present. No
filler, no exclamation marks, no em dash. Amharic summaries ship labelled
"Amharic draft, awaiting fluent review" until a fluent reviewer checks
them. No fluent reviewer is named yet (flagged 2026-12-14).

## Data honesty

36 seeded demo notices modelled on e-GP format, labelled on screen:
"Demo notices, modelled on e-GP format. Check the source notice before
bidding." No invented win rates, user counts, or customers.

## Gates

- avoid-ai-design scanner zero P0/P1, output filed with the build.
- No banned cluster: no gradient, no Inter, no hero-plus-cards, no emoji,
  no em dash, no mono label chrome, no one-sided border bars.
- Mobile and desktop screenshots reviewed; silhouette test: not a SaaS
  dashboard.
- Contrast measured. Amharic Ethiopic render checked, no clipping.
