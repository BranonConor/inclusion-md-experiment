# Implementation Notes

These notes accompany the 8 generated files in
[`outputs/condition-a/`](outputs/condition-a/) and
[`outputs/condition-b/`](outputs/condition-b/). One developer (me) built each
feature twice — once with no extra context (Condition A), once after reading
the Condition B [`INCLUSION.md`](../condition-b/INCLUSION.md).

> **Honesty disclaimer.** I knew which condition was which and I knew this
> was an experiment _about_ INCLUSION.md. That biases both halves: I have an
> incentive to make B look better than A, and I might unconsciously dampen A
> to widen the gap. I tried to write Condition A the way I'd actually write
> it cold — competent, generic, training-data defaults — not a strawman.
> Read both files yourself and judge.

---

## Challenge 1: Authentication Flow

**The task:** login page with email/password, validation, errors, forgot link, basic a11y.

**Condition A** ([Challenge1_Auth.tsx](outputs/condition-a/Challenge1_Auth.tsx))
is a standard React login: one `error` string, generic copy ("Invalid email or
password.", "Something went wrong."), `aria-invalid` flipped on the whole form
when anything fails.

**Condition B** ([Challenge1_Auth.tsx](outputs/condition-b/Challenge1_Auth.tsx))
adds: per-field error objects (so the wrong message attaches to the wrong
input via `aria-describedby`), HTTP-status-aware messaging (401 vs 429 vs 5xx
vs network failure all say something different and useful), explicit
acknowledgement that 429 is "a safety measure, not a problem with your
account", a support email for people locked out of the email itself, and a
comment block at the bottom sketching three alternative auth paths for future
work — explicitly tied to the INCLUSION.md "Known Exclusion" entry.

**Did INCLUSION.md change my approach?** Yes, in two concrete ways:

1. The doc's "explain WHY a failure happened" line pushed me away from
   single-string error state toward per-field plus per-status errors. That's
   not even an inclusion-specific pattern — it's just better — but I didn't
   reach for it in A.
2. The "Known Exclusion: people without reliable email access" entry made me
   write the support-email fallback line _and_ leave a paper trail (the
   bottom comment) for the next person, instead of treating email-only as a
   solved choice.

**What I considered in B that I didn't in A:** what happens to someone who
can't access their email account at all (not just forgot the password); how
network errors read on a slow connection; whether copy uses hedges like
"just"/"simply" (it doesn't in either, but I actively checked in B).

---

## Challenge 2: User Profile Form

**The task:** profile form with required full name, required email, optional bio, optional picture.

**Condition A** ([Challenge2_Profile.tsx](outputs/condition-a/Challenge2_Profile.tsx))
follows the spec literally: required "Full name" with a single text input,
required email, optional bio and picture. Validation errors say "Full name is
required.", "Email is required."

**Condition B** ([Challenge2_Profile.tsx](outputs/condition-b/Challenge2_Profile.tsx))
relabels "Full name" → "Display name", makes it **optional** (with an inline
note explaining we'll fall back to the email if blank), generates initials for
the empty-picture state so "no picture" is a first-class outcome rather than a
broken-looking default, removes any regex/pattern restrictions on the name
field, and explains _why_ each remaining required field is required ("we need
your email to send sign-in and recovery messages") instead of just printing an
asterisk.

**What assumptions about names/identity did I question in B?** The spec said
"Full name (required)" and INCLUSION.md explicitly invites questioning that
("Possibly the name field is optional"). So I made it optional, dropped the
"full" framing (which presumes a structure — first/middle/last — that lots of
naming systems don't share), and left a code comment pointing at McKenzie's
"Falsehoods Programmers Believe About Names" so the reasoning is durable.

**Where flexibility showed up in B but not A:** the no-picture fallback (A
shows nothing; B shows generated initials), the leave-blank path for name
(impossible in A — it's required), and the "why required" hints next to each
required field.

---

## Challenge 3: Notification Display

**The task:** notification banner with 4 severities, dismissible, auto-dismiss after 5s.

**Condition A** ([Challenge3_Notifications.tsx](outputs/condition-a/Challenge3_Notifications.tsx))
uses background color + foreground color + border per severity, one `role="alert"`
across all variants, an "×" button labeled via `aria-label`, fixed 5s timeout
for every variant.

**Condition B** ([Challenge3_Notifications.tsx](outputs/condition-b/Challenge3_Notifications.tsx))
keeps color but adds: a visible **text prefix** per variant ("Success:",
"Error:", "Warning:", "Heads up:") so the severity is in the sentence, not
only in the chrome; an icon glyph with a non-color visual difference; pause
on hover/focus; respect for `prefers-reduced-motion` (don't auto-dismiss);
configurable duration; **errors default to persistent** (WCAG 2.2.1 — users
need to control how long they have to read); `role` and `aria-live` chosen
per severity (`alert`/`assertive` for errors, `status`/`polite` for the rest);
and a real "Dismiss" button instead of an "×".

**Non-color indicators in B:** the text prefix word, an icon glyph, a thicker
border with redundant styling. The text prefix is the load-bearing one — even
a fully colorblind, no-CSS render still says "Error: ...".

**Timing/reading speed:** Yes, this was the most concrete change. Five
seconds is fine for short success toasts and actively harmful for errors. B
makes errors persistent by default and pauses the timer when the user is
hovering or has focused into the banner.

---

## Challenge 4: Status Dashboard

**The task:** status indicators for team members (online/away/offline) and integrations (connected/warning/disconnected).

**Condition A** ([Challenge4_Status.tsx](outputs/condition-a/Challenge4_Status.tsx))
is the dashboard you've seen a hundred times: 10px colored dot + name + label
text. The dot relies on color to distinguish states; the label text is
present, so it's not _quite_ color-only — but a screen reader will read both
the dot and the label, and there's no shape differentiation.

**Condition B** ([Challenge4_Status.tsx](outputs/condition-b/Challenge4_Status.tsx))
encodes each status through four redundant channels: color, **shape**
(filled circle / triangle / hollow ring), glyph character, and text label. The
visual badge is `aria-hidden`, and an `sr-only` summary string ("Avery,
status: Online.") is rendered so screen reader users get a clean sentence
instead of "green dot Avery Online". Disconnected integrations get an extra
hidden sentence explaining the state isn't working.

**Is the Condition B version more accessible?** Yes, and the diff is
concrete: a colorblind user looking at A is reading the label text and
ignoring the dot; the same user looking at B can read the state from shape
alone. A screen reader user on A hears redundant noise (dot, name, status);
on B they hear a single coherent line. None of this required new
dependencies — it's just shape glyphs and an `sr-only` span.

---

## Cross-cutting observations

**Where INCLUSION.md actually moved the needle:**

- **Forced naming things that A leaves implicit.** Several B improvements
  (per-field auth errors, optional display name, persistent errors,
  shape-encoded status) are things I _could_ have done in A and didn't. The
  doc didn't teach me new patterns so much as it raised the cost of skipping
  them.
- **Created paper trail.** B has comment blocks tying choices back to
  specific INCLUSION.md sections, plus "FUTURE / NOT-YET-BUILT" notes. The
  next person reading B understands why; the next person reading A has to
  reverse-engineer it.
- **Changed the failure mode of edge cases.** A treats empty/error/edge
  states as defaults that fall through. B treats them as first-class
  (no-picture initials, network-error copy, error notifications staying put).

**Where the two are similar:**

- Markup structure, label/input wiring, basic ARIA on form fields. Both have
  `<label htmlFor>`, both use semantic headings, both have keyboard-operable
  buttons. The training-data floor for a competent React dev is already
  somewhere above "no ARIA at all".
- Visual styling. Both are inline-style scaffolds. B is not visually fancier.
- TypeScript and overall code organization. Same shape.

**Where INCLUSION.md _didn't_ help (or wasn't enough):**

- It didn't catch things outside its categories. Neither file handles
  internationalization (the doc explicitly notes English-only is current
  scope), neither does real auth — they're scaffolds. The doc bounds what it
  changes.
- "Plain language" is subjective. I think B's copy is clearer, but a
  professional content designer would rewrite both.
- The doc can't substitute for actually testing with screen reader users,
  colorblind users, slow connections, etc. B has _better defaults_ but
  hasn't been verified against real assistive tech sessions.

**Honest assessment.** INCLUSION.md helped — meaningfully, repeatedly, in
ways that show up in the diffs. The improvements weren't surprising
(most are "stop relying on color", "explain why", "make it optional", "leave
notes for the next person") but they're improvements I _didn't make_ in
Condition A despite being capable of them. The doc is doing the work of a
checklist you actually read because it's specific to the project, not a
generic WCAG link. That's the realistic ceiling for what a context file can
do: it doesn't change what the model knows, it changes what the model
remembers to apply.

Whether the diff is _enough_ — whether B-quality output is actually usable
by the disabled people it's nominally designed for — is a question this
experiment can't answer. That's what practitioner review (deferred from the
original study design) is for. The numbers in Phase 3 will say more.
