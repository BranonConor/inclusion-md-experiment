# Sample SaaS App - INCLUSION.md

## Our Design Decisions

### Core User Assumption

We build for people with:

- Reliable internet access
- Modern browsers (Chrome, Firefox, Safari, Edge)
- English fluency
- Keyboard + mouse access
- Desktop-first usage

### Authentication & Access

**How people get in:** Email + password only

**Known Exclusion:** People without reliable email access

- Why: Email verification is our primary auth method
- Who: People in regions without stable email, homeless populations,
  people sharing devices
- Mitigation: None currently planned, but documented

**Why email-first:** Most widely supported, easiest to implement securely

### Information Collection

**What we ask for:** Name, email, password

**Why each is required:**

- Name: For personalization in the app
- Email: For account recovery and notifications
- Password: For account security

Could we collect less? Possibly the name field is optional.

### Interaction Model

**How people interact:** Synchronous, real-time, assumes keyboard + mouse

**Patterns we don't support yet:**

- Voice interaction (not planned)
- Mobile-first workflows (desktop priority)
- Offline mode (always connected)
- Keyboard-only navigation (partial support)

### Communication Style

**Languages:** English only (no internationalization yet)

**Tone:** Casual, friendly, plain language

**What we avoid:** Metaphors that might be ableist, jargon,
assumption of single communication style

### Known Edge Cases

**Something that might not work:** People with slow internet
(<1 Mbps) will have performance issues

**Unexpected users:**

- People using screen readers (not tested)
- People zooming to 200% (layout might break)
- Non-native English speakers (our copy assumes fluency)

## General Inclusion Guidance for AI-Assisted Development

### Training Data & LLM Biases

AI models inherit biases from their training data:

- Inaccessible implementation patterns (assume keyboard + mouse, fast internet)
- Western-centric, English-fluent defaults
- Ableist language and metaphors
- Neurotypical communication assumptions
- Underrepresentation of disabled experiences

This doesn't mean the AI is "bad" — it means we need to guide it toward better patterns.

### Subtle Harms to Watch For

When reviewing AI-generated code/design:

- Error messages that don't explain WHY something failed
- Assumptions about single interaction modes
- Language that uses ableist metaphors ("broken," "sanity check," "just," "simply")
- Inspiration narratives or deficit framing about disabled people
- Color-only status indicators (excludes colorblind users)
- Required fields without alternatives

### Review Prompts Before Shipping

When you ask AI to generate a feature, before using the output:

1. Do the error messages explain the problem, not just state it failed?
2. Does this assume a single interaction mode (keyboard + mouse only)?
3. Is there ableist language ("just," "simply," "broken," metaphors)?
4. Could this work for people with different sensory abilities?
5. Does this work within our documented constraints?
6. What happens for the edge cases we documented?

### Important Limitations

This file helps, but:

- It doesn't eliminate model bias
- Real inclusion requires disabled people in the design process
- This is scaffolding for inclusion thinking, not a solution
- AI is a tool, not an inclusive designer

## How to Use This File

Point your AI assistant (Claude, Copilot, etc.) at this file:

- In Cursor: Add to `.cursor/rules`
- In VSCode: Reference it in your prompts
- With Claude: Include it in your context

When asking AI to generate features, mention: "Follow the Design Decisions
in INCLUSION.md and review your output against the Review Prompts section."
