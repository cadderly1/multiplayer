import { BRANCHES, ROOMS } from "../data/fixtures";
import { C, consoleMono, consoleSans } from "../theme";
import Avatar from "./Avatar";

interface LeftSidebarProps {
  activeRoomId: string;
  activeBranchId: string;
  onPickBranch: (id: string) => void;
}

function branchTone(status: string) {
  return (
    ({
      live:    { dot: C.good,   pill: "main",    bg: C.goodBg,   fg: C.good },
      review:  { dot: C.accent, pill: "review",  bg: C.accentSo, fg: C.accent },
      draft:   { dot: C.ink30,  pill: "draft",   bg: C.ruleSoft, fg: C.ink50 },
      failing: { dot: C.bad,    pill: "failing", bg: C.badBg,    fg: C.bad },
    } as Record<string, { dot: string; pill: string; bg: string; fg: string }>)[status]
  );
}

export default function LeftSidebar({ activeRoomId, activeBranchId, onPickBranch }: LeftSidebarProps) {
  const room = ROOMS.find((r) => r.id === activeRoomId) ?? ROOMS[0];
  return (
    <aside
      style={{
        borderRight: `1px solid ${C.rule}`,
        background: C.surface,
        display: "flex",
        flexDirection: "column",
        padding: "12px 8px",
        overflow: "hidden",
      }}
    >
      {/* Logo header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px 12px" }}>
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 5,
            background: `linear-gradient(135deg, ${C.accent}, #8B5BD6)`,
            display: "grid",
            placeItems: "center",
            color: "white",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: -0.3,
          }}
        >
          A
        </div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
          <span style={{ fontWeight: 600, fontSize: 13 }}>Acme · Agents</span>
          <span style={{ fontSize: 10, color: C.ink50, fontFamily: consoleMono }}>workspace</span>
        </div>
        <div style={{ marginLeft: "auto", color: C.ink50, fontSize: 14, lineHeight: 1 }}>⌄</div>
      </div>

      {/* Search */}
      <div style={{ position: "relative", margin: "0 4px 12px" }}>
        <input
          placeholder="Search…"
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "6px 10px 6px 26px",
            background: C.surface2,
            border: `1px solid ${C.rule}`,
            borderRadius: 6,
            fontFamily: consoleSans,
            fontSize: 12,
            color: C.ink,
            outline: "none",
          }}
        />
        <span style={{ position: "absolute", left: 8, top: 6, fontSize: 11, color: C.ink50 }}>⌕</span>
        <span
          style={{
            position: "absolute",
            right: 6,
            top: 5,
            fontFamily: consoleMono,
            fontSize: 9,
            color: C.ink50,
            background: C.surface,
            border: `1px solid ${C.rule}`,
            padding: "1px 5px",
            borderRadius: 3,
          }}
        >
          ⌘K
        </span>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {/* Back + room context card */}
        <div
          style={{
            margin: "2px 4px 10px",
            background: C.surface2,
            border: `1px solid ${C.rule}`,
            borderRadius: 8,
            padding: "10px 10px",
          }}
        >
          <button
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              fontFamily: consoleSans,
              fontSize: 11,
              color: C.ink50,
              marginBottom: 6,
            }}
          >
            ← All rooms
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: 5,
                background: C.accent,
                color: "white",
                display: "grid",
                placeItems: "center",
                fontFamily: consoleMono,
                fontSize: 9.5,
                fontWeight: 700,
              }}
            >
              {room.icon}
            </span>
            <div style={{ lineHeight: 1.15, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{room.name}</div>
              <div style={{ fontSize: 10.5, color: C.ink50, fontFamily: consoleMono }}>
                {room.members} members · {room.branches} branches
              </div>
            </div>
          </div>
        </div>

        {/* Active members */}
        <div
          style={{
            padding: "0 8px 10px",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span
            style={{
              fontSize: 10,
              color: C.ink50,
              fontFamily: consoleMono,
              letterSpacing: 0.4,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            Active
          </span>
          <div style={{ display: "flex", marginLeft: "auto" }}>
            {(["maya", "jules", "ravi", "selin"] as const).map((id, i) => (
              <span key={id} style={{ marginLeft: i === 0 ? 0 : -5 }}>
                <Avatar id={id} size={18} ring ringColor={C.surface} />
              </span>
            ))}
          </div>
        </div>

        {/* Branch list */}
        <div style={{ display: "flex", alignItems: "center", padding: "4px 8px", marginBottom: 4 }}>
          <span
            style={{
              fontSize: 10.5,
              fontWeight: 600,
              color: C.ink50,
              letterSpacing: 0.4,
              textTransform: "uppercase",
            }}
          >
            Branches
          </span>
          <span style={{ marginLeft: "auto", fontFamily: consoleMono, fontSize: 10, color: C.ink30 }}>
            {BRANCHES.length}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {BRANCHES.map((b) => {
            const tone = branchTone(b.status);
            const isActive = b.id === activeBranchId;
            return (
              <div
                key={b.id}
                onClick={() => onPickBranch(b.id)}
                style={{
                  padding: "8px 9px",
                  borderRadius: 6,
                  background: isActive ? C.accentIn : C.surface,
                  border: `1px solid ${isActive ? C.accent + "55" : C.rule}`,
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <span style={{ fontFamily: consoleMono, fontSize: 11, color: C.ink50, flex: "none" }}>⎇</span>
                  <span
                    style={{
                      flex: 1,
                      fontFamily: consoleMono,
                      fontSize: 11.5,
                      color: isActive ? C.accent : C.ink,
                      fontWeight: isActive ? 600 : 500,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {b.name}
                  </span>
                  <span
                    style={{
                      fontFamily: consoleMono,
                      fontSize: 9,
                      fontWeight: 600,
                      color: tone.fg,
                      background: tone.bg,
                      padding: "1px 5px",
                      borderRadius: 3,
                      flex: "none",
                    }}
                  >
                    {tone.pill}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: consoleMono,
                    fontSize: 10,
                    color: C.ink50,
                  }}
                >
                  <span>${b.cost.toFixed(2)}/run</span>
                  <span>·</span>
                  <span>{b.latency.toFixed(1)}s</span>
                  {b.ahead > 0 && (
                    <>
                      <span>·</span>
                      <span style={{ color: C.accent }}>+{b.ahead}</span>
                    </>
                  )}
                  {b.author && (
                    <span style={{ marginLeft: "auto" }}>
                      <Avatar id={b.author} size={14} />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
          <button
            style={{
              background: "transparent",
              border: `1px dashed ${C.ink15}`,
              padding: "7px 9px",
              borderRadius: 6,
              fontFamily: consoleSans,
              fontSize: 12,
              color: C.ink50,
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            + new branch from main
          </button>
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: "8px", display: "flex", alignItems: "center", gap: 8 }}>
        <Avatar id="maya" size={22} ring ringColor={C.surface} />
        <div style={{ lineHeight: 1.1 }}>
          <div style={{ fontWeight: 500, fontSize: 12 }}>Maya Chen</div>
          <div style={{ fontSize: 10, color: C.ink50, fontFamily: consoleMono }}>● online</div>
        </div>
      </div>
    </aside>
  );
}
