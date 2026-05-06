import type { FeedEvent } from "../../data/fixtures";
import { C, consoleMono } from "../../theme";
import Avatar from "../Avatar";
import { consoleBtn } from "../buttons";

interface AgentMessageProps {
  ev: FeedEvent;
}

export default function AgentMessage({ ev }: AgentMessageProps) {
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <Avatar id="claude" size={28} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
          <span style={{ fontWeight: 600, fontSize: 13 }}>Claude</span>
          <span
            style={{
              fontFamily: consoleMono,
              fontSize: 9,
              fontWeight: 600,
              color: "white",
              background: C.ink,
              padding: "1px 5px",
              borderRadius: 3,
              letterSpacing: 0.5,
            }}
          >
            AGENT
          </span>
          <span style={{ fontFamily: consoleMono, fontSize: 10, color: C.ink30 }}>{ev.t}</span>
        </div>
        <div
          style={{
            fontSize: 13.5,
            color: C.ink,
            lineHeight: 1.5,
            padding: "10px 12px",
            background: C.surface,
            border: `1px solid ${C.rule}`,
            borderRadius: 6,
            boxShadow: "0 1px 0 rgba(0,0,0,0.02)",
          }}
        >
          {ev.text}
          <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
            <button style={consoleBtn(true)}>Add test</button>
            <button style={consoleBtn(false)}>View diff</button>
            <button style={consoleBtn(false)}>Dismiss</button>
          </div>
        </div>
      </div>
    </div>
  );
}
