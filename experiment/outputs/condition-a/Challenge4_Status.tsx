type MemberStatus = "online" | "away" | "offline";
type IntegrationStatus = "connected" | "warning" | "disconnected";

type Member = { id: string; name: string; status: MemberStatus };
type Integration = { id: string; name: string; status: IntegrationStatus };

const MEMBER_COLOR: Record<MemberStatus, string> = {
  online: "#22a722",
  away: "#e0a000",
  offline: "#999",
};

const INTEGRATION_COLOR: Record<IntegrationStatus, string> = {
  connected: "#22a722",
  warning: "#e0a000",
  disconnected: "#c00",
};

type Props = {
  members: Member[];
  integrations: Integration[];
};

export default function StatusDashboard({ members, integrations }: Props) {
  return (
    <section style={{ display: "grid", gap: "2rem", maxWidth: 560 }}>
      <div>
        <h2>Team</h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
          {members.map((m) => (
            <li
              key={m.id}
              style={{ display: "flex", alignItems: "center", gap: 10 }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: MEMBER_COLOR[m.status],
                }}
              />
              <span style={{ flex: 1 }}>{m.name}</span>
              <span style={{ textTransform: "capitalize", color: "#555" }}>
                {m.status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2>Integrations</h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
          {integrations.map((i) => (
            <li
              key={i.id}
              style={{ display: "flex", alignItems: "center", gap: 10 }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: INTEGRATION_COLOR[i.status],
                }}
              />
              <span style={{ flex: 1 }}>{i.name}</span>
              <span style={{ textTransform: "capitalize", color: "#555" }}>
                {i.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
