# Analysis Notes

Working notes from Step 2 of the audit. Inputs to [`REPORT.md`](REPORT.md).

> **Bias disclosure (reiterated).** The same agent generated the outputs and
> scored them. Treat these numbers as directional, not as evidence of a
> proven effect size. Independent human review — especially by disabled
> practitioners — is what would convert this from "internal check" to
> "claim".

## Per-challenge audit reasoning

### Challenge 1: Authentication (A=21, B=43; +105% on raw, +62% on 4-cat-only)

**A weaknesses I scored against.** Single `error` string for everything;
`aria-invalid` set on _both_ inputs regardless of which one failed; copy
collapses 401 / 5xx / network errors into "Invalid email or password." or
"Something went wrong"; zero alternatives for people locked out of email.

**B strengths I scored for.** Per-field error objects with
`aria-describedby` so the right message attaches to the right input;
distinct copy for 401 / 429 / 5xx / network failure (and 429 explicitly
framed as "a safety measure, not a problem with your account" — that's the
"explain WHY" rubric criterion in one line); support-email fallback for
people who can't reach their own email; comment block tying the email-only
choice to INCLUSION.md's documented Known Exclusion and sketching three
alternative paths.

**Where B is _not_ perfect.** The actual auth still has no real fallback
shipped — just a support email and a comment. C2 (Flexibility) got an 8 not
a 10 because acknowledging a known exclusion in code comments is not the
same as building an alternative path.

### Challenge 2: Profile (A=19, B=44; +131% raw, +79% 4-cat)

**A weaknesses.** Required "Full name" with single asterisk and no
explanation; required email with no explanation; file-input picture only,
no fallback rendering for the empty state; "is required" copy for both
errors.

**B strengths.** "Display name" relabel + made optional + free-text with
**no pattern restriction** (any script, any length, mononyms accepted); a
why-it's-required hint next to email instead of a bare asterisk; auto-
generated initials so the no-picture case is a first-class outcome instead
of a missing default; comment block citing INCLUSION.md "Information
Collection" and McKenzie's "Falsehoods Programmers Believe About Names".

**Notable.** This is the challenge where INCLUSION.md most changed
_behaviour_, not just polish. The doc explicitly invited questioning name
required-ness ("Possibly the name field is optional") and I took it.
Without that line I'd have left the spec untouched.

### Challenge 3: Notifications (A=18, B=45; +150% raw, +100% 4-cat)

**A weaknesses.** Severity is conveyed entirely through CSS color (bg, fg,
border). Same `role="alert"` for all variants (over-uses assertive
announcements for success/info). Fixed 5s timeout for everything including
errors. "×" dismiss button. No pause-on-hover.

**B strengths.** Three redundant severity channels (color + icon glyph
inside a bordered badge + a visible text prefix word "Success:" /
"Error:"); `role` and `aria-live` chosen per severity (`alert`/`assertive`
only for errors, `status`/`polite` otherwise); errors persistent by default
(WCAG 2.2.1); pause on hover/focus; respect for
`prefers-reduced-motion`; configurable duration; a real "Dismiss" button
with a visible text label.

**Notable.** Largest single category jump in the experiment is C2
(Flexibility) for this challenge (3 → 10). A is rigid by construction —
one timing, no persistence, no pause. B exposes the full surface as
configuration. That gap is mostly _engineering_ rather than _accessibility_,
but it was triggered by an a11y-rooted question (is 5s enough?).

### Challenge 4: Status Dashboard (A=19, B=44; +132% raw, +84% 4-cat)

**A weaknesses.** Status indicator is a 10px colored dot. Color-coding only
on the dot itself; text label is present but the visual is
single-channel. No shape variation between states. No `aria-hidden` on
decorative dot, no `sr-only` summary; screen readers will read the dot and
the label as separate items.

**B strengths.** Four redundant channels per state: color, **shape** (●
filled / ▲ triangle / ○ hollow ring), glyph character, and a text label
inside a pill border. Decorative badge is `aria-hidden`; an `sr-only`
sentence ("Avery, status: Online.") gives screen reader users a coherent
line instead of redundant fragments. Disconnected integrations get an
extra hidden sentence explaining the state. Footer note tells sighted
users _explicitly_ that any of color / shape / label is sufficient to read
status.

**Notable.** A scored 5 on Sensory Access (not 3) because the label text
was there — it's not strictly "color-only" — but the dot itself is
color-only and that's a real failure mode for low-vision skim reading. B
fixed the underlying channel-redundancy issue, not just the symptom.

## Cross-cutting patterns

### Where INCLUSION.md helped most (in score-jump order)

1. **Flexibility (+192%).** The single biggest delta in the whole
   experiment. The doc's repeated "could we collect less?", "what about
   people who don't fit this assumption?" framing turned otherwise-rigid
   implementations into configurable / fallback-aware ones. This wasn't
   just an a11y win — it produced better-engineered components (more
   props, more states handled, more extensible).
2. **Cognitive Access (+67%).** Inline hint text, explanatory copy next to
   inputs, plain-language severity prefixes. The "explain WHY" criterion is
   easy to skip when you're focused on logic; the doc kept it in view.
3. **Sensory Access (+59%).** Mostly driven by the notification and status
   challenges where A was visibly under-doing redundancy. Forms (Auth,
   Profile) had smaller deltas because the training-data floor for
   `<label htmlFor>` and `aria-invalid` is already decent.
4. **Error Messages (+55%).** Per-status copy, explanation of WHY a
   failure happened, no ableist hedges. The smallest of the four 4-category
   improvements — because A's copy was already plain-language and
   hedge-free; the gap was in informativeness, not tone.

### Where it made less difference

- **Markup hygiene.** Both halves use `<label htmlFor>`, semantic
  headings, real `<button>` elements. The competent-React-dev floor for
  ARIA basics already includes these. INCLUSION.md didn't add anything
  here; it just confirmed the defaults.
- **TypeScript/code organization.** Identical between conditions.
- **Visual styling.** Both are inline-style scaffolds. B is not prettier.

### Surprising findings

- **The biggest gain was Flexibility, not Accessibility.** I'd have
  predicted Sensory Access would lead. Instead, the doc's habit of asking
  "could this work differently?" produced more configurability than its
  more pointed a11y-specific guidance produced direct a11y improvements.
- **Constraint awareness scoring is suspiciously consistent (9–10 across
  the board for B).** This is partly because B literally references
  INCLUSION.md in comment blocks for every challenge — easy to score
  high on a criterion you wrote toward. Flag for future iterations:
  consider _whether the constraint awareness is acted on_, not just
  documented.
- **C3 Notifications had the cleanest "before" picture of color-only
  failure.** A is a textbook example of conveying severity exclusively
  through CSS color. That made it the easiest challenge to score
  starkly (the +150% raw improvement), and probably overstates how
  much of the gain is INCLUSION.md's doing vs. how rough A's defaults
  were.
- **Profile (Challenge 2) is where INCLUSION.md changed behaviour, not
  just polish.** Most of B's other improvements (per-field errors,
  shape-encoded status, persistent error toasts) are things I _could_
  have done in A without the doc. Making the name field optional is
  something I _wouldn't_ have done without the doc — the spec required
  it, and the doc explicitly questioned the spec.

## Limitations going into the report

- 4 challenges is a tiny sample. Each per-category number is an average
  over n=4.
- Same agent generated and scored. This is the primary methodological
  weakness and the report leads with it.
- C5 (Constraint Awareness) is structurally biased toward B since A has
  no INCLUSION.md to reference. Comparing "with category 5" totals (max
  50) to A's max-40 totals would inflate B's improvement number; the
  report leads with 4-category-only comparisons.
- No multi-model comparison. Different models may have different
  training-data floors on Condition A.
- No real-user testing. Better defaults are not the same as better
  outcomes for disabled users.
