import type { FeedEvent } from "../../data/fixtures";
import { PEOPLE } from "../../data/fixtures";
import { C, consoleMono } from "../../theme";

interface SysEventProps {
  ev: FeedEvent;
  icon: string;
}

export default function SysEvent({ ev, icon }: SysEventProps) {
  const p = PEOPLE[ev.who];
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
        {icon}
      </span>
      <span style={{ color: C.ink70 }}>{p.name}</span>
      <span>{ev.text}</span>
      <span style={{ marginLeft: "auto", color: C.ink30 }}>{ev.t}</span>
    </div>
  );
}
