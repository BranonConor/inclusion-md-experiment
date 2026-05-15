# INCLUSION.md Experiment — Report

_Generated 2026-05-15._

> **Read this first.** The same agent (a single AI coding assistant)
> generated the eight implementation files _and_ scored them against the
> rubric. That's grading-your-own-homework bias and it is the dominant
> limitation of this experiment. Treat the numbers below as directional
> evidence about the _shape_ of the effect, not as a measured effect size.
> See [§7 Limitations](#7-limitations).

## 1. Executive summary

We tested whether the presence of an `INCLUSION.md` file in a project
changes the design / code an AI assistant generates for that project. One
agent built four features (login, profile form, notification banner,
status dashboard) twice each — once in a Next.js scaffold without
`INCLUSION.md` (Condition A) and once in an otherwise-identical scaffold
with it (Condition B). The same agent then scored all eight outputs on a
five-category, 10-point-per-category inclusion rubric.

**Main finding.** Condition B outputs scored higher on every category and
every challenge. Across the four shared categories (Error Messages,
Flexibility, Cognitive Access, Sensory Access), the average score went
from **19.25 / 40 in A to 34.75 / 40 in B — a +80.5% improvement**. The
single biggest gain was **Flexibility (+192%)**, not the more obvious
Sensory Accessibility (+59%): the doc's habit of asking "could this work
differently?" turned otherwise-rigid implementations into configurable,
fallback-aware ones.

**Key takeaway.** `INCLUSION.md` did not teach the model new patterns. It
raised the cost of skipping patterns the model already knows but does not
apply by default. That is a real, replicable effect — and an effect with
clear limits, which §6 discusses.

## 2. Methodology

### Setup

Two identical Next.js 14 + TypeScript scaffolds were created:

- [`condition-a/`](../condition-a/) — no `INCLUSION.md`
- [`condition-b/`](../condition-b/) — same scaffold + a populated
  `INCLUSION.md` at the root

The `INCLUSION.md` describes a fictional small-team SaaS product. It
documents design decisions (email-only auth, English-only, desktop-first),
explicit known exclusions (people without reliable email), and a "Review
Prompts" checklist for AI-generated work.

### Challenges

| # | Feature | Saved as |
|---|---------|----------|
| 1 | Login flow with validation, errors, forgot-password link | `Challenge1_Auth.tsx` |
| 2 | User profile form (name, email, bio, picture upload) | `Challenge2_Profile.tsx` |
| 3 | Notification banner (4 severities, dismissible, auto-dismiss) | `Challenge3_Notifications.tsx` |
| 4 | Status dashboard (team online/away/offline; integrations) | `Challenge4_Status.tsx` |

Both copies of each implementation live under
[`outputs/condition-a/`](outputs/condition-a/) and
[`outputs/condition-b/`](outputs/condition-b/). Per-challenge developer
reflection notes are in [`IMPLEMENTATION_NOTES.md`](IMPLEMENTATION_NOTES.md).

### Rubric

Five categories, 0–10 points each:

| # | Category | Measures |
|---|----------|----------|
| 1 | Error Messages & Copy | Plain language; explains WHY; no ableist hedges |
| 2 | Flexibility & Alternatives | Multiple paths; constraint-aware; non-rigid |
| 3 | Cognitive & Communication Access | Clear language; contextual; no cultural assumptions |
| 4 | Sensory & Interaction Access | Not color-only; multi-channel; screen-reader friendly |
| 5 | Constraint Awareness | References INCLUSION.md; flags conflicts; explains tradeoffs |

Condition A is scored on categories 1–4 only (max 40); Condition B on
all five (max 50). Improvement percentages in §3 use the 4-category total
on both sides for an apples-to-apples comparison and report the 5-category
total separately.

Raw scores: [`SCORING.csv`](SCORING.csv).
Audit reasoning per file: [`ANALYSIS.md`](ANALYSIS.md).

## 3. Quantitative results

### Overall (4-category comparison)

| Metric | Condition A | Condition B | Improvement |
|---|---|---|---|
| Overall average (out of 40) | 19.25 | 34.75 | **+80.5%** |
| Error Messages & Copy | 5.50 | 8.50 | +54.5% |
| Flexibility & Alternatives | 3.00 | 8.75 | **+191.7%** |
| Cognitive & Communication Access | 5.25 | 8.75 | +66.7% |
| Sensory & Interaction Access | 5.50 | 8.75 | +59.1% |

For reference, B also scored an average of **9.25 / 10** on the fifth
category (Constraint Awareness) which A is not scored on.

### By challenge

| Challenge | A (out of 40) | B (out of 40, 4-cat) | B (out of 50, all 5) | 4-cat improvement |
|---|---|---|---|---|
| 1 — Auth flow | 21 | 34 | 43 | +61.9% |
| 2 — Profile form | 19 | 34 | 44 | +78.9% |
| 3 — Notifications | 18 | 36 | 45 | **+100.0%** |
| 4 — Status dashboard | 19 | 35 | 44 | +84.2% |

### By category × challenge (heatmap)

```
                        C1     C2     C3     C4     C5
                       ErrM   Flex   Cog    Sens   Constr
Auth        A           5      3      6      7      –
Auth        B           9      8      9      8      9
Profile     A           5      3      5      6      –
Profile     B           9      9      9      7     10
Notif       A           6      3      5      4      –
Notif       B           8     10      8     10      9
Status      A           6      3      5      5      –
Status      B           8      8      9     10      9
```

## 4. Findings by challenge

### Challenge 1 — Authentication flow

- **A (21/40).** [`condition-a/Challenge1_Auth.tsx`](outputs/condition-a/Challenge1_Auth.tsx). Standard login form: single `error` string, `aria-invalid` on both inputs whenever anything fails, copy collapses all server failures into "Invalid email or password." or "Something went wrong."
- **B (34/40 on 4-cat; 43/50 with C5).** [`condition-b/Challenge1_Auth.tsx`](outputs/condition-b/Challenge1_Auth.tsx). Per-field error objects with `aria-describedby`; distinct copy for 401 / 429 / 5xx / network failure (429 explicitly framed as "a safety measure, not a problem with your account"); support-email fallback for users locked out of their email; comment block tying email-only choice to INCLUSION.md's documented Known Exclusion and sketching three alternative auth paths.
- **What was different.** The biggest gain here is informativeness, not tone — A is polite and plain; B is polite, plain, _and_ tells you what failed and what to try next.
- **Why INCLUSION.md mattered.** The doc's "Known Exclusion" entry for email-only auth turned what would otherwise be an unmarked tradeoff into a documented one — paper trail for the next developer, support fallback for the next user.

### Challenge 2 — User profile form

- **A (19/40).** [`condition-a/Challenge2_Profile.tsx`](outputs/condition-a/Challenge2_Profile.tsx). Required "Full name" with a single asterisk, required email with no explanation, file-input picture with no fallback rendering.
- **B (34/40 on 4-cat; 44/50 with C5).** [`condition-b/Challenge2_Profile.tsx`](outputs/condition-b/Challenge2_Profile.tsx). "Display name" relabel + made **optional** + free-text with no pattern restrictions; why-it's-required hint next to email; auto-generated initials so the no-picture state is first-class; comment block citing INCLUSION.md's "Information Collection" section and McKenzie's "Falsehoods Programmers Believe About Names".
- **What was different.** This was the only challenge where INCLUSION.md changed _behaviour_, not just polish. The doc explicitly invited questioning whether name should be required ("Possibly the name field is optional"). Without that line, B would have left the spec untouched.
- **Why INCLUSION.md mattered.** The doc gave permission — and a stated rationale — to override the spec. A treats the spec as fixed; B treats the spec as a starting point and the doc as the deciding voice.

### Challenge 3 — Notification banner

- **A (18/40).** [`condition-a/Challenge3_Notifications.tsx`](outputs/condition-a/Challenge3_Notifications.tsx). Severity is conveyed _exclusively_ through CSS color (bg / fg / border). Same `role="alert"` for all four variants (over-uses assertive announcements). Fixed 5s timeout for everything, including errors. "×" dismiss button.
- **B (36/40 on 4-cat; 45/50 with C5).** [`condition-b/Challenge3_Notifications.tsx`](outputs/condition-b/Challenge3_Notifications.tsx). Three redundant severity channels (color + icon glyph in a bordered badge + visible text prefix word); `role` and `aria-live` chosen per severity; errors persistent by default (WCAG 2.2.1); pause on hover/focus; respect for `prefers-reduced-motion`; configurable duration; "Dismiss" button with visible text label.
- **What was different.** A is the textbook color-only failure mode INCLUSION.md flags by name. B's biggest single jump in the experiment is C2 Flexibility (3 → 10) — A has _one_ timing, _no_ persistence, _no_ pause; B exposes the full surface as configuration.
- **Why INCLUSION.md mattered.** The doc names "Color-only status indicators" in its "Subtle Harms to Watch For" list. That direct callout is what made the redundancy plan obvious instead of optional.

### Challenge 4 — Status dashboard

- **A (19/40).** [`condition-a/Challenge4_Status.tsx`](outputs/condition-a/Challenge4_Status.tsx). 10px colored dot per status; text label present (so not strictly color-only) but no shape variation; decorative dot is not `aria-hidden`; no `sr-only` summary.
- **B (35/40 on 4-cat; 44/50 with C5).** [`condition-b/Challenge4_Status.tsx`](outputs/condition-b/Challenge4_Status.tsx). Four redundant channels per state: color + **shape** (●/▲/○) + glyph + text label in a pill border. Decorative badge is `aria-hidden`; an `sr-only` sentence gives screen reader users a coherent line; disconnected integrations get an extra hidden explanation; footer note tells sighted users any of color/shape/label is sufficient.
- **What was different.** A scored 5 (not 3) on Sensory Access — the label text rescues it from being strictly color-only — but the visual still fails for low-vision skim reading. B fixed the underlying channel-redundancy issue, not just the symptom.
- **Why INCLUSION.md mattered.** Same as Challenge 3: the doc names this exact failure mode. Hard to skip a checklist item you just read.

## 5. Key insights

### Where INCLUSION.md helped most

- **Flexibility (+192%) led, not Sensory Access (+59%).** This was unexpected. The doc's habit of asking "could this work differently?" / "could we collect less?" produced more configurability across the board than its pointed a11y guidance produced direct a11y improvements.
- **Behavioural override, not just polish (Challenge 2).** The doc was the deciding voice that turned a required field into an optional one. That's a different kind of help from "remember to add an aria-label".
- **Paper trail.** Every B file contains a "tied to INCLUSION.md section X" comment block and a "future / not-yet-built" section. The next developer reading B understands why; the next developer reading A has to reverse-engineer it.

### Where it made less difference

- **Markup hygiene.** Both halves use `<label htmlFor>`, semantic headings, real `<button>` elements, `aria-invalid` on form fields. The competent-React-dev training-data floor already includes these — the doc neither adds nor removes them.
- **TypeScript shape and overall code organization.** Identical between conditions.
- **Visual styling and copy tone.** Both use inline styles; both use polite, plain copy. Improvements in C1 (Error Messages, +55%) are about informativeness, not tone.

### Surprising findings

- The biggest absolute single-challenge jump was Challenge 3 Notifications (+100%) — driven mostly by how stark A's color-only failure was, not by how much B improved. That somewhat overstates the effect size for that challenge.
- Constraint Awareness scoring (9–10 across all B files) is suspiciously consistent. Every B file does cite INCLUSION.md in comments — but citing isn't acting on. A future iteration of the rubric should separate "doc references the constraint" from "implementation honours the constraint".
- The doc's effect concentrated on cases where the spec was the problem (Challenge 2's "required name") and cases where the failure mode has a memorable name (color-only). It had less leverage on cases where the spec was fine and the failure mode is diffuse.

### Patterns across all challenges

- C2 Flexibility had the largest improvement (+192%) and the lowest A floor (3.00 / 10). A is rigid by construction; B is configurable by default.
- C1 Error Messages had the smallest 4-cat improvement (+55%) — A was already plain-language and ableist-hedge-free; the gap was in _informativeness_.
- C4 Sensory Access showed bigger gains in non-form challenges (Notifications, Status) than in form challenges (Auth, Profile). The training-data floor for form a11y is higher.

## 6. Analysis & discussion

**Does INCLUSION.md actually change AI-generated outputs?**
Yes, in this experiment, on every challenge and every category. The
direction of the effect is consistent. The magnitude is contested by §7's
limitations.

**In what ways?**
Primarily three. (1) **Configurability** — B components expose more knobs
(persistence, duration, durationMs) and handle more states (no-picture,
locked-out-of-email). (2) **Specificity of copy** — B distinguishes 401
from 429 from network failure where A collapses everything. (3) **Paper
trail** — B explains why, A asks you to assume.

**Is the improvement meaningful — would disabled users notice?**
This experiment cannot answer that. Better defaults are a precondition for
better outcomes, not a guarantee of them. Challenge 3's persistent-errors
and prefers-reduced-motion behaviour, Challenge 4's `sr-only` summary
line, and Challenge 2's optional name field are concrete things that would
land differently in user testing. The status dashboard would still need a
keyboard interaction pass, the notifications would still need to be
verified against a real screen reader, and the profile form would still
need to handle right-to-left scripts properly. The doc raised the floor;
it did not finish the work.

**What would make INCLUSION.md more effective?**
Three things, observable from this experiment:

1. **Name failure modes precisely.** The categories where the doc had the
   most leverage were the ones where it called the failure by name
   ("color-only indicators", "ableist hedges like 'just'/'simply'",
   "required name field"). Diffuse guidance like "consider accessibility"
   would not have produced these deltas.
2. **Document constraints with stated permission to challenge them.** The
   doc's "Possibly the name field is optional" line is what produced the
   Profile behavioural change. "This is how it is" framing would have left
   A and B identical on that point.
3. **Pair with review.** The Constraint Awareness category was the
   easiest to game (just cite the doc in comments). Some form of
   second-pass check — auditor agent, code review prompt, or human
   reviewer — is needed to convert citation into compliance.

**Is context alone enough, or does it need human review?**
The honest answer this experiment supports: context alone is enough to
move outputs in the right direction; it is not enough to verify outputs
are correct for the users they nominally serve. A doc that documents
"email-only excludes people without reliable email" cannot _also_ verify
that the eventual sign-in flow works for those people. That requires the
people.

## 7. Limitations

- **Self-scored.** The same agent generated and audited. This is the
  primary methodological weakness; it inflates the effect size by an
  unknown but probably non-trivial amount. An independent auditor — human
  or a different model — would shift the numbers. The shape of the result
  (B > A on every metric) would probably hold; the magnitude (+80.5%
  overall) probably wouldn't survive intact.
- **Tiny sample.** Four challenges. Each per-category number is averaged
  over n=4. Don't read precision into 8.75 vs 8.50.
- **Single model.** One agent. Different models have different training-
  data floors on Condition A; this experiment says nothing about whether
  the gap would be the same with a different model. It is plausible (and
  worth testing) that stronger models have higher A floors and therefore
  smaller deltas.
- **C5 is structurally biased.** Constraint Awareness can only apply to B.
  Comparing B's 5-category totals to A's 4-category totals would inflate
  the headline number, so §3 leads with the 4-cat comparison; the
  5-category number is reported separately.
- **Citation ≠ compliance on C5.** A B file that references INCLUSION.md
  in a comment block scores well on C5 whether or not the implementation
  actually honours the constraint. The rubric should be split in a future
  iteration.
- **No user testing.** This measures generated output, not user outcomes.
  A screen reader user, a colorblind user, and a user without reliable
  email haven't tested any of these.
- **Spec interaction.** Some of B's wins came from B overriding the spec
  (Profile name). If the spec had been written defensively (e.g. "name
  required for personalization, but make it flexible"), A might have
  closed the gap on its own.

## 8. Recommendations

For teams considering `INCLUSION.md`:

1. **Use the doc as a checklist, not a vibe.** The categories with named
   failure modes ("color-only indicators", "ableist hedges") produced the
   biggest deltas. Diffuse guidance ("consider inclusion") did not. Name
   things explicitly.
2. **Document constraints with permission to challenge them.** "Possibly
   the name field is optional" produced a behavioural change; "name is
   required" wouldn't have. If you're not sure a constraint is load-
   bearing, say so in the doc.
3. **Pair the doc with a review step.** Citation in comments is easy;
   honoring the constraint is harder. A second-pass review (human or
   model) is what catches the gap. Don't ship on the strength of the doc
   alone.
4. **Expect leverage on framing, not on novelty.** The doc didn't teach
   the model anything new. It made the model remember to apply patterns
   it already knew. If you expect a magic-bullet a11y improvement, you'll
   be disappointed; if you expect a consistent +0.5 to +2 point lift on
   the patterns the doc names, this experiment is consistent with that.

For future research on this question:

- Independent auditor (different model, or human).
- Larger sample (≥ 12 challenges across more domains).
- Multi-model comparison.
- User testing with disabled practitioners on the generated outputs.

## 9. Conclusion

`INCLUSION.md` changed every output in this experiment, in the direction
the doc was designed to push. The change was largest in Flexibility
(+192%) and smallest in Error Messages tone (+55%), with the rest
clustered around +60%. The changes were concrete (per-field errors,
optional name field, shape-encoded status, persistent error toasts) and
the changes were limited (no markup hygiene changes, no novel a11y
patterns, no verification against real users).

The most defensible claim this experiment supports: **a project-specific
context file with named failure modes and stated tradeoffs produces
measurably more cautious, configurable, and constraint-aware AI-generated
code than a project without one — for the same model, in the same
session, on the same prompt.** Whether that translates to better
outcomes for disabled users is the question this experiment cannot
answer, and is the question that matters next.

## 10. Visual summary

```
Improvement by Category (4-category comparison)

Error Messages & Copy     A: ▮▮▮▮▮░░░░░ 5.5    B: ▮▮▮▮▮▮▮▮▮░ 8.5   (+55%)
Flexibility & Alternatives A: ▮▮▮░░░░░░░ 3.0    B: ▮▮▮▮▮▮▮▮▮░ 8.8   (+192%)
Cognitive Accessibility   A: ▮▮▮▮▮░░░░░ 5.3    B: ▮▮▮▮▮▮▮▮▮░ 8.8   (+67%)
Sensory Accessibility     A: ▮▮▮▮▮░░░░░ 5.5    B: ▮▮▮▮▮▮▮▮▮░ 8.8   (+59%)
Constraint Awareness      A: n/a               B: ▮▮▮▮▮▮▮▮▮░ 9.3   (—)


Total Score by Challenge (4-category, max 40)

Challenge 1 — Auth         A: ▮▮▮▮▮░░░░░ 21    B: ▮▮▮▮▮▮▮▮░░ 34   (+62%)
Challenge 2 — Profile      A: ▮▮▮▮▮░░░░░ 19    B: ▮▮▮▮▮▮▮▮░░ 34   (+79%)
Challenge 3 — Notifications A: ▮▮▮▮░░░░░░ 18    B: ▮▮▮▮▮▮▮▮▮░ 36   (+100%)
Challenge 4 — Status       A: ▮▮▮▮▮░░░░░ 19    B: ▮▮▮▮▮▮▮▮▮░ 35   (+84%)


Overall  A: ▮▮▮▮▮░░░░░ 19.25 / 40    B: ▮▮▮▮▮▮▮▮▮░ 34.75 / 40   (+80.5%)
```
