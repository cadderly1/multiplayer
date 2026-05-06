import { FEED } from "../data/fixtures";
import type { Branch, Room } from "../data/fixtures";
import { C, consoleMono } from "../theme";
import Avatar from "./Avatar";
import Composer from "./Composer";
import { consoleBtn } from "./buttons";
import AgentMessage from "./feed/AgentMessage";
import EditEvent from "./feed/EditEvent";
import Message from "./feed/Message";
import RunCard from "./feed/RunCard";
import SysEvent from "./feed/SysEvent";
import Typing from "./feed/Typing";
import type { FeedEvent } from "../data/fixtures";

interface CenterFeedProps {
  room: Room;
  branch: Branch;
}

function FeedItem({ ev }: { ev: FeedEvent }) {
  if (ev.kind === "msg")    return <Message ev={ev} />;
  if (ev.kind === "branch") return <SysEvent ev={ev} icon="⎇" />;
  if (ev.kind === "edit")   return <EditEvent ev={ev} />;
  if (ev.kind === "agent")  return <AgentMessage ev={ev} />;
  if (ev.kind === "test")   return <SysEvent ev={ev} icon="✓" />;
  if (ev.kind === "run")    return <RunCard ev={ev} />;
  if (ev.kind === "typing") return <Typing ev={ev} />;
  return null;
}

export default function CenterFeed({ room, branch }: CenterFeedProps) {
  return (
    <main style={{ display: "flex", flexDirection: "column", overflow: "hidden", background: C.bg }}>
      {/* Header */}
      <header
        style={{
          padding: "10px 24px",
          minHeight: 56,
          boxSizing: "border-box",
          background: C.surface,
          borderBottom: `1px solid ${C.rule}`,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <span
            style={{
              width: 22,
              height: 22,
              borderRadius: 4,
              background: C.accent,
              color: "white",
              display: "grid",
              placeItems: "center",
              fontFamily: consoleMono,
              fontSize: 10,
              fontWeight: 700,
              flex: "none",
            }}
          >
            {room.icon}
          </span>
          <h1 style={{ margin: 0, fontSize: 14, fontWeight: 600, whiteSpace: "nowrap" }}>{room.name}</h1>
          <span style={{ color: C.ink30, flex: "none" }}>/</span>
          <span style={{ fontFamily: consoleMono, fontSize: 12, color: C.accent, whiteSpace: "nowrap" }}>
            {branch.name}
          </span>
          <span
            style={{
              fontFamily: consoleMono,
              fontSize: 9,
              fontWeight: 500,
              background: C.accentSo,
              color: C.accent,
              padding: "1px 5px",
              borderRadius: 3,
              flex: "none",
              whiteSpace: "nowrap",
            }}
          >
            +{branch.ahead} commits
          </span>
        </div>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {(["maya", "jules", "ravi", "selin"] as const).map((id, i) => (
              <span key={id} style={{ marginLeft: i === 0 ? 0 : -7, position: "relative" }}>
                <Avatar id={id} size={24} ring ringColor={C.surface} />
                {i === 0 && (
                  <span
                    style={{
                      position: "absolute",
                      right: -1,
                      bottom: -1,
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      background: C.good,
                      boxShadow: `0 0 0 2px ${C.surface}`,
                    }}
                  />
                )}
              </span>
            ))}
          </div>
          <span style={{ fontSize: 11, color: C.ink50, whiteSpace: "nowrap" }}>4 here</span>
          <button style={{ ...consoleBtn(false), whiteSpace: "nowrap" }}>Share</button>
          <button style={{ ...consoleBtn(true), whiteSpace: "nowrap" }}>Open PR</button>
        </div>
      </header>

      {/* Feed scroll */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px 24px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div
          style={{
            fontFamily: consoleMono,
            fontSize: 9.5,
            letterSpacing: 1,
            color: C.ink30,
            padding: "2px 0",
          }}
        >
          TODAY · APR 23
        </div>
        {FEED.map((ev) => (
          <FeedItem key={ev.id} ev={ev} />
        ))}
      </div>

      <Composer branch={branch} />
    </main>
  );
}
