import { useState } from "react";
import type { Branch } from "../data/fixtures";
import { C, consoleMono, consoleSans } from "../theme";
import { consoleBtn } from "./buttons";

interface ComposerProps {
  branch: Branch;
}

const CHIPS = [
  { k: "@", l: "mention" },
  { k: "/", l: "command" },
  { k: "⎇", l: "branch" },
  { k: "✓", l: "test" },
  { k: "▶", l: "run" },
];

export default function Composer({ branch }: ComposerProps) {
  const [text, setText] = useState("");
  return (
    <div
      style={{
        borderTop: `1px solid ${C.rule}`,
        background: C.surface,
        padding: "10px 24px 14px",
      }}
    >
      <div
        style={{
          background: C.surface,
          border: `1px solid ${C.rule}`,
          borderRadius: 8,
          padding: "8px 10px",
          boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
        }}
      >
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Message #support-triage on ${branch.name} · / for commands`}
          rows={2}
          style={{
            width: "100%",
            border: "none",
            outline: "none",
            background: "transparent",
            resize: "none",
            fontFamily: consoleSans,
            fontSize: 13,
            color: C.ink,
            lineHeight: 1.5,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11.5, color: C.ink50 }}>
          {CHIPS.map((c, i) => (
            <button
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "3px 6px",
                borderRadius: 4,
                fontFamily: consoleSans,
                fontSize: 11.5,
                color: C.ink50,
              }}
            >
              <span style={{ fontFamily: consoleMono, color: C.ink70 }}>{c.k}</span>
              {c.l}
            </button>
          ))}
          <span style={{ marginLeft: "auto", fontFamily: consoleMono, fontSize: 10, color: C.ink30 }}>
            ⌘↵ send · ⇧⌘↵ thread
          </span>
          <button style={{ ...consoleBtn(true), marginLeft: 8 }}>Send</button>
        </div>
      </div>
    </div>
  );
}
