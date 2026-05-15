# INCLUSION.md Experiment

A controlled experiment testing whether the presence of an `INCLUSION.md`
context file in a project measurably changes the design / code an AI
assistant generates for that project.

**Related links**

- 📝 Blog post: [The Need for INCLUSION.md](https://branon.dev/blog/posts/the-need-for-inclusion-md)
- 📦 Project: [github.com/BranonConor/inclusion.md](https://github.com/BranonConor/inclusion.md) · [npm: inclusion-md](https://www.npmjs.com/package/inclusion-md)
- 📄 Full report: [`experiment/REPORT.md`](experiment/REPORT.md)

---

## Abstract

### Background

`INCLUSION.md` is a repository-level context file — a sibling of
`README.md`, `CONTRIBUTING.md`, and `A11Y.md` — that documents a
project's inclusion-oriented design decisions, known exclusions, and
review prompts in a form AI coding assistants can read alongside the rest
of the codebase. The premise is that AI-generated code inherits its
defaults from training data (keyboard + mouse, fast internet, Western
naming conventions, color-only status indicators, ableist hedges), and
that a project-specific context file can shift those defaults toward what
a given product actually needs. The premise had not been tested.

### Methodology

One AI agent built four features twice each — once in a Next.js scaffold
with **no** `INCLUSION.md` (Condition A) and once in an
otherwise-identical scaffold **with** one (Condition B). The four
features were a login flow, a profile form, a notification banner, and a
status dashboard — chosen to surface common inclusion failure modes
(opaque errors, rigid required fields, color-only severity, color-only
status). The same agent then scored all eight outputs against a
five-category, 10-point-per-category rubric: Error Messages & Copy,
Flexibility & Alternatives, Cognitive & Communication Access, Sensory &
Interaction Access, and Constraint Awareness. The same-agent-as-author-
and-auditor setup is the dominant methodological limitation and is
disclosed up front in the report.

### Results & conclusions

Condition B scored higher on every challenge and every category. Across
the four shared categories (max 40), the average moved from **19.25 in A
to 34.75 in B — a +80.5% improvement**. The largest single gain was
**Flexibility (+192%)**, not the more obvious Sensory Accessibility
(+59%): the doc's habit of asking "could this work differently?"
produced configurable, fallback-aware components more reliably than its
pointed a11y guidance produced direct a11y improvements. The doc had the
most leverage when it named failure modes precisely ("color-only
indicators", "required name field") and when it gave explicit permission
to challenge the spec ("possibly the name field is optional"); it had
the least leverage on markup hygiene (form labels, semantic HTML), where
the training-data floor was already adequate. The defensible claim: a
project-specific context file with named failure modes and stated
tradeoffs produces measurably more cautious, configurable, and
constraint-aware AI-generated code than a project without one — for the
same model, in the same session, on the same prompt. Whether that
translates to better outcomes for the disabled users such projects
nominally serve is the question this experiment cannot answer, and is
the question that matters next.

---

## Repository layout

- [`condition-a/`](condition-a/) — Next.js 14 + TypeScript scaffold, **no** `INCLUSION.md`
- [`condition-b/`](condition-b/) — identical scaffold + populated [`INCLUSION.md`](condition-b/INCLUSION.md)
- [`experiment/`](experiment/) — design challenges, generated outputs, scoring, analysis, and report
  - [`test-cases.md`](experiment/test-cases.md) — the four design challenges
  - [`outputs/condition-a/`](experiment/outputs/condition-a/) and [`condition-b/`](experiment/outputs/condition-b/) — the 8 generated files
  - [`SCORING.csv`](experiment/SCORING.csv) — raw rubric scores
  - [`IMPLEMENTATION_NOTES.md`](experiment/IMPLEMENTATION_NOTES.md) — developer reflection per challenge
  - [`ANALYSIS.md`](experiment/ANALYSIS.md) — audit reasoning per file
  - [`REPORT.md`](experiment/REPORT.md) — **start here for the full report**
