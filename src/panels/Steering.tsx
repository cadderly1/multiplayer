import type { ReactNode } from "react";
import { STEERING_FILE } from "../data/fixtures";
import { C, consoleMono } from "../theme";

function colorizeYaml(src: string): ReactNode[] {
  const NEW_LINES = /(auto_approve_under|require_human_above|run test:refund_cap_200)/;
  return src.split("\n").map((ln, i) => {
    const isComment = /^\s*#/.test(ln);
    if (isComment) {
      return (
        <span key={i} style={{ color: C.ink30 }}>
          {ln}
          {"\n"}
        </span>
      );
    }
    const m = ln.match(/^(\s*)([\w_-]+)(:)(.*)$/);
    if (m) {
      const isNew = NEW_LINES.test(ln);
      return (
        <span
          key={i}
          style={isNew ? { background: C.accentIn, display: "inline-block", width: "100%" } : undefined}
        >
          {m[1]}
          <span style={{ color: C.accent, fontWeight: 500 }}>{m[2]}</span>
          <span style={{ color: C.ink50 }}>{m[3]}</span>
          <span style={{ color: C.ink }}>{m[4]}</span>
          {"\n"}
        </span>
      );
    }
    return (
      <span key={i}>
        {ln}
        {"\n"}
      </span>
    );
  });
}

export default function Steering() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          padding: "8px 18px",
          borderBottom: `1px solid ${C.rule}`,
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontFamily: consoleMono,
          fontSize: 11,
          color: C.ink70,
          background: C.surface2,
        }}
      >
        <span>agents/support-triage.md</span>
        <span style={{ marginLeft: "auto", color: C.good }}>+14</span>
        <span style={{ color: C.bad }}>−6</span>
      </div>
      <pre
        style={{
          margin: 0,
          flex: 1,
          overflow: "auto",
          padding: "12px 18px",
          fontFamily: consoleMono,
          fontSize: 11,
          lineHeight: 1.65,
          color: C.ink,
          background: C.surface,
          whiteSpace: "pre",
        }}
      >
        {colorizeYaml(STEERING_FILE)}
      </pre>
    </div>
  );
}
