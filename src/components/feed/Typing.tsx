import type { FeedEvent } from "../../data/fixtures";
import { C } from "../../theme";
import Avatar from "../Avatar";

interface TypingProps {
  ev: FeedEvent;
}

export default function Typing({ ev }: TypingProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Avatar id="claude" size={28} />
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "5px 12px",
          background: C.surface,
          border: `1px solid ${C.rule}`,
          borderRadius: 14,
          fontSize: 12.5,
          color: C.ink70,
        }}
      >
        <span className="console-dots">
          <span />
          <span />
          <span />
        </span>
        {ev.text}
      </div>
    </div>
  );
}
