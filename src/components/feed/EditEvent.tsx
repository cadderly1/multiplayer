import type { FeedEvent } from "../../data/fixtures";
import { PEOPLE } from "../../data/fixtures";
import { C, consoleMono } from "../../theme";

interface EditEventProps {
  ev: FeedEvent;
}

export default function EditEvent({ ev }: EditEventProps) {
  const diff = ev.diff!;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        paddingLeft: 38,
        fontFamily: consoleMono,
        fontSize: 11,
        color: C.ink50,
      }}
    >
      <span
        style={{
          width: 14,
          height: 14,
          borderRadius: 3,
          background: C.surface2,
          color: C.ink70,
          display: "grid",
          placeItems: "center",
          fontSize: 9,
        }}
      >
        ✎
      </span>
      <span style={{ color: C.ink70 }}>{PEOPLE[ev.who].name}</span>
      <span>edited</span>
      <span style={{ color: C.accent }}>refund_policy.md</span>
      <span
        style={{
          background: C.goodBg,
          color: C.good,
          padding: "0 4px",
          borderRadius: 2,
          fontSize: 10,
          fontWeight: 600,
        }}
      >
        +{diff.add}
      </span>
      <span
        style={{
          background: C.badBg,
          color: C.bad,
          padding: "0 4px",
          borderRadius: 2,
          fontSize: 10,
          fontWeight: 600,
        }}
      >
        −{diff.del}
      </span>
      <span style={{ marginLeft: "auto", color: C.ink30 }}>{ev.t}</span>
    </div>
  );
}
