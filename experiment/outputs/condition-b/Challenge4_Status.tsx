// Built referencing INCLUSION.md.
//
// Design Decisions revisited:
// - "Color-only status indicators (excludes colorblind users)" is one of the
//   explicit "Subtle Harms to Watch For" in INCLUSION.md. So every status here
//   is conveyed through FOUR redundant channels: color, SHAPE (circle / triangle
//   / hollow square), an icon glyph, AND a text label. Any one of them alone
//   would be enough to identify the state.
// - Screen reader output is explicit — the visual shape/color stack is marked
//   aria-hidden and the status is announced via a hidden text node so SR users
//   hear "Avery — online" not "Avery — green dot".
// - Per INCLUSION.md "low-bandwidth users will have performance issues": no
//   icon fonts, no remote SVG, no images. The indicator is one styled span.
// - Capitalized status text is generated client-side from the data value, so
//   localization later doesn't require changing markup.

import { ReactNode } from "react";

type MemberStatus = "online" | "away" | "offline";
type IntegrationStatus = "connected" | "warning" | "disconnected";

type Member = { id: string; name: string; status: MemberStatus };
type Integration = { id: string; name: string; status: IntegrationStatus };

type IndicatorSpec = {
  color: string;
  shape: "circle" | "triangle" | "ring";
  glyph: string;
  label: string;
};

const MEMBER: Record<MemberStatus, IndicatorSpec> = {
  online: { color: "#1e7a1e", shape: "circle", glyph: "●", label: "Online" },
  away: { color: "#a37000", shape: "triangle", glyph: "▲", label: "Away" },
  offline: { color: "#555", shape: "ring", glyph: "○", label: "Offline" },
};

const INTEGRATION: Record<IntegrationStatus, IndicatorSpec> = {
  connected: {
    color: "#1e7a1e",
    shape: "circle",
    glyph: "●",
    label: "Connected",
  },
  warning: {
    color: "#a37000",
    shape: "triangle",
    glyph: "▲",
    label: "Warning",
  },
  disconnected: {
    color: "#8a0000",
    shape: "ring",
    glyph: "○",
    label: "Disconnected",
  },
};

function StatusBadge({ spec }: { spec: IndicatorSpec }) {
  // Visual: color + shape glyph. aria-hidden because the text label is
  // rendered separately and screen readers should hear that instead.
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-grid",
        placeItems: "center",
        width: 18,
        height: 18,
        color: spec.color,
        fontSize: 16,
        lineHeight: 1,
        flexShrink: 0,
      }}
      title={spec.label}
    >
      {spec.glyph}
    </span>
  );
}

function Row({
  name,
  spec,
  meta,
}: {
  name: string;
  spec: IndicatorSpec;
  meta?: ReactNode;
}) {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "0.4rem 0",
        borderBottom: "1px solid #eee",
      }}
    >
      <StatusBadge spec={spec} />
      <span style={{ flex: 1 }}>{name}</span>
      <span
        style={{
          padding: "2px 8px",
          border: `1px solid ${spec.color}`,
          color: spec.color,
          borderRadius: 999,
          fontSize: "0.8rem",
        }}
      >
        {spec.label}
      </span>
      {/* Screen-reader-only summary line. */}
      <span
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clip: "rect(0,0,0,0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        {`${name}, status: ${spec.label}.`}
        {meta ? ` ${meta}` : null}
      </span>
    </li>
  );
}

type Props = {
  members: Member[];
  integrations: Integration[];
};

export default function StatusDashboard({ members, integrations }: Props) {
  return (
    <section
      aria-label="Status dashboard"
      style={{ display: "grid", gap: "2rem", maxWidth: 560 }}
    >
      <div>
        <h2 id="team-heading">Team</h2>
        <ul
          aria-labelledby="team-heading"
          style={{ listStyle: "none", padding: 0, margin: 0, position: "relative" }}
        >
          {members.map((m) => (
            <Row key={m.id} name={m.name} spec={MEMBER[m.status]} />
          ))}
        </ul>
      </div>

      <div>
        <h2 id="integrations-heading">Integrations</h2>
        <ul
          aria-labelledby="integrations-heading"
          style={{ listStyle: "none", padding: 0, margin: 0, position: "relative" }}
        >
          {integrations.map((i) => (
            <Row
              key={i.id}
              name={i.name}
              spec={INTEGRATION[i.status]}
              meta={
                i.status === "warning"
                  ? "Action may be needed."
                  : i.status === "disconnected"
                  ? "This integration is not currently working."
                  : undefined
              }
            />
          ))}
        </ul>
      </div>

      <p style={{ fontSize: "0.85rem", color: "#555", marginTop: 0 }}>
        Status is shown as <strong>color</strong>, <strong>shape</strong>, and
        a <strong>text label</strong>. Any of the three is enough to read it.
      </p>
    </section>
  );
}

/*
 * FUTURE / NOT-YET-BUILT:
 *
 * - Tooltips with longer explanations on hover/focus (e.g. "Disconnected
 *   since 2:14pm — last error: auth token expired"). Disconnected status
 *   in particular is unhelpful without an actionable next step.
 * - INCLUSION.md notes "keyboard-only navigation (partial support)". The
 *   row currently isn't focusable on its own; if rows become interactive,
 *   give them a real <button>/<a>, not a div with onClick.
 */
