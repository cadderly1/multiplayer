import type { FeedEvent } from "../../data/fixtures";
import { PEOPLE } from "../../data/fixtures";
import { C, consoleMono } from "../../theme";
import Avatar from "../Avatar";

interface MessageProps {
  ev: FeedEvent;
}

export default function Message({ ev }: MessageProps) {
  const p = PEOPLE[ev.who];
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <Avatar id={ev.who} size={28} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 1 }}>
          <span style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</span>
          <span style={{ fontFamily: consoleMono, fontSize: 10, color: C.ink30 }}>{ev.t}</span>
        </div>
        <div style={{ fontSize: 13.5, color: C.ink, lineHeight: 1.5 }}>{ev.text}</div>
        {(ev.reacts || ev.thread) && (
          <div style={{ display: "flex", gap: 5, marginTop: 5, alignItems: "center" }}>
            {ev.reacts?.map((r, i) => (
              <span
                key={i}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  background: C.surface,
                  border: `1px solid ${C.rule}`,
                  padding: "1px 6px",
                  borderRadius: 11,
                  fontSize: 11,
                  color: C.ink70,
                }}
              >
                {r.e}
                <span style={{ fontFamily: consoleMono, fontSize: 10, color: C.ink50 }}>{r.n}</span>
              </span>
            ))}
            {ev.thread && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 11,
                  color: C.accent,
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                <span style={{ display: "inline-flex" }}>
                  <Avatar id="ravi" size={14} />
                  <span style={{ marginLeft: -4 }}>
                    <Avatar id="claude" size={14} />
                  </span>
                </span>
                {ev.thread} replies · last 4m ago
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
