import { useState } from "react";
import { IDEAS, PEOPLE } from "../data/fixtures";
import type { Idea, IdeaStatus } from "../data/fixtures";
import { C, consoleMono, consoleSans } from "../theme";
import Avatar from "../components/Avatar";
import { consoleBtn } from "../components/buttons";

const STATUS_COLS: { id: IdeaStatus; label: string; color: () => string; bg: () => string }[] = [
  { id: "idea",     label: "Ideas",    color: () => C.ink50,  bg: () => C.ruleSoft },
  { id: "planned",  label: "Planned",  color: () => C.warn,   bg: () => C.warnBg },
  { id: "building", label: "Building", color: () => C.accent, bg: () => C.accentSo },
  { id: "done",     label: "Shipped",  color: () => C.good,   bg: () => C.goodBg },
];

type Filter = "all" | "active" | "done";

function IdeaRow({ idea }: { idea: Idea }) {
  const isDone     = idea.status === "done";
  const isBuilding = idea.status === "building";
  const author     = PEOPLE[idea.author];
  const [voted,   setVoted]   = useState(false);
  const [checked, setChecked] = useState(isDone);

  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        padding: "8px 8px",
        background: isBuilding ? C.accentIn : "transparent",
        border: `1px solid ${isBuilding ? C.accent + "30" : "transparent"}`,
        borderRadius: 6,
      }}
    >
      <button
        onClick={() => setChecked((c) => !c)}
        style={{
          flex: "none",
          marginTop: 1,
          width: 16,
          height: 16,
          borderRadius: 4,
          border: `1.5px solid ${checked ? C.good : C.ink15}`,
          background: checked ? C.good : C.surface,
          color: "white",
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          padding: 0,
          fontSize: 10,
          lineHeight: 1,
        }}
      >
        {checked ? "✓" : ""}
      </button>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 13,
            color: checked ? C.ink50 : C.ink,
            lineHeight: 1.4,
            textDecoration: checked ? "line-through" : "none",
            fontWeight: 500,
          }}
        >
          {idea.title}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginTop: 4,
            fontFamily: consoleMono,
            fontSize: 10,
            color: C.ink50,
          }}
        >
          <Avatar id={idea.author} size={14} />
          <span style={{ color: C.ink70 }}>{author.name.split(" ")[0].toLowerCase()}</span>
          {idea.comments > 0 && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
              <span style={{ fontFamily: consoleSans }}>💬</span>
              {idea.comments}
            </span>
          )}
          {idea.branch && isBuilding && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: C.accent, fontWeight: 600 }}>
              ⎇ {idea.branch}
            </span>
          )}
          {isDone && (
            <span>
              shipped {idea.doneOn} by <span style={{ color: C.ink70 }}>{idea.doneBy}</span>
            </span>
          )}
          <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 4 }}>
            <button
              onClick={() => setVoted((v) => !v)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 3,
                background: voted ? C.accentSo : "transparent",
                border: `1px solid ${voted ? C.accent + "55" : C.rule}`,
                borderRadius: 999,
                padding: "1px 7px",
                color: voted ? C.accent : C.ink50,
                fontFamily: consoleMono,
                fontSize: 10,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ▲ {idea.votes + (voted ? 1 : 0)}
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}

function IdeaGroup({
  col,
  items,
  defaultCollapsed,
}: {
  col: (typeof STATUS_COLS)[number];
  items: Idea[];
  defaultCollapsed: boolean;
}) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const fg = col.color();
  const bg = col.bg();
  return (
    <div style={{ marginBottom: 10 }}>
      <div
        onClick={() => setCollapsed((c) => !c)}
        style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 18px", cursor: "pointer" }}
      >
        <span style={{ fontSize: 9, color: C.ink50, width: 8, textAlign: "center" }}>
          {collapsed ? "▸" : "▾"}
        </span>
        <span style={{ width: 7, height: 7, borderRadius: 999, background: fg, flex: "none" }} />
        <span
          style={{
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: 0.4,
            color: fg,
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          {col.label}
        </span>
        <span
          style={{
            fontFamily: consoleMono,
            fontSize: 9,
            color: fg,
            background: bg,
            padding: "1px 5px",
            borderRadius: 3,
            fontWeight: 600,
          }}
        >
          {items.length}
        </span>
      </div>
      {!collapsed && (
        <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "2px 12px 0" }}>
          {items.map((idea) => (
            <IdeaRow key={idea.id} idea={idea} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Ideas() {
  const [filter, setFilter]     = useState<Filter>("all");
  const [draftOpen, setDraft]   = useState(false);
  const [draft, setDraftText]   = useState("");

  const openCount    = IDEAS.filter((i) => i.status !== "done").length;
  const shippedCount = IDEAS.filter((i) => i.status === "done").length;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Toolbar */}
      <div
        style={{
          padding: "10px 18px 8px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          borderBottom: `1px solid ${C.rule}`,
        }}
      >
        <span style={{ fontFamily: consoleMono, fontSize: 10, letterSpacing: 0.4, color: C.ink50 }}>
          {openCount} OPEN · {shippedCount} SHIPPED
        </span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
          {(["all", "active", "done"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? C.surface2 : "transparent",
                border: `1px solid ${filter === f ? C.rule : "transparent"}`,
                borderRadius: 5,
                cursor: "pointer",
                fontFamily: consoleSans,
                fontSize: 11,
                fontWeight: 500,
                padding: "3px 8px",
                color: filter === f ? C.ink : C.ink50,
              }}
            >
              {f === "all" ? "All" : f === "active" ? "Open" : "Shipped"}
            </button>
          ))}
        </div>
      </div>

      {/* Compose */}
      <div style={{ padding: "10px 18px", borderBottom: `1px solid ${C.rule}` }}>
        {!draftOpen ? (
          <button
            onClick={() => setDraft(true)}
            style={{
              width: "100%",
              textAlign: "left",
              background: C.surface2,
              border: `1px dashed ${C.ink15}`,
              borderRadius: 6,
              padding: "8px 10px",
              fontFamily: consoleSans,
              fontSize: 12,
              color: C.ink50,
              cursor: "pointer",
            }}
          >
            + Capture an idea…
          </button>
        ) : (
          <div
            style={{
              background: C.surface,
              border: `1px solid ${C.accent}55`,
              borderRadius: 6,
              padding: "8px 10px",
            }}
          >
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder="What should this agent do that it doesn't yet?"
              style={{
                width: "100%",
                boxSizing: "border-box",
                background: "transparent",
                border: "none",
                outline: "none",
                fontFamily: consoleSans,
                fontSize: 13,
                color: C.ink,
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginTop: 6,
                fontFamily: consoleMono,
                fontSize: 10,
                color: C.ink50,
              }}
            >
              <span>
                posts to <span style={{ color: C.ink }}>#support-triage</span> ideas
              </span>
              <button
                onClick={() => { setDraft(false); setDraftText(""); }}
                style={{ marginLeft: "auto", ...consoleBtn(false), padding: "3px 8px", fontSize: 11 }}
              >
                Cancel
              </button>
              <button
                onClick={() => { setDraft(false); setDraftText(""); }}
                style={{ ...consoleBtn(true), background: C.accent, padding: "3px 10px", fontSize: 11 }}
              >
                Add idea
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Groups */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 0 12px" }}>
        {STATUS_COLS.map((col) => {
          const items = IDEAS.filter((i) => i.status === col.id);
          if (filter === "active" && col.id === "done") return null;
          if (filter === "done" && col.id !== "done")   return null;
          if (items.length === 0) return null;
          return (
            <IdeaGroup
              key={col.id}
              col={col}
              items={items}
              defaultCollapsed={col.id === "done"}
            />
          );
        })}
      </div>
    </div>
  );
}
