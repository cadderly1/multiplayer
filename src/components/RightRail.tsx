import { useState } from "react";
import type { Branch } from "../data/fixtures";
import { C, consoleMono, consoleSans } from "../theme";
import { consoleBtn } from "./buttons";
import Compare from "../panels/Compare";
import Steering from "../panels/Steering";
import Tests from "../panels/Tests";
import Ideas from "../panels/Ideas";

interface RightRailProps {
  branch: Branch;
}

const TABS = [
  { id: "compare",  label: "Compare", count: null },
  { id: "steering", label: "Steering", count: null },
  { id: "tests",    label: "Tests", count: "5/6" },
  { id: "ideas",    label: "Ideas", count: "6" },
] as const;

type TabId = typeof TABS[number]["id"];

export default function RightRail({ branch }: RightRailProps) {
  const [tab, setTab] = useState<TabId>("compare");
  return (
    <aside
      style={{
        borderLeft: `1px solid ${C.rule}`,
        background: C.surface,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Branch summary header */}
      <div style={{ padding: "14px 18px 12px", borderBottom: `1px solid ${C.rule}` }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 6,
            flexWrap: "nowrap",
          }}
        >
          <span
            style={{
              fontSize: 10.5,
              fontWeight: 600,
              color: C.ink50,
              letterSpacing: 0.4,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            Branch
          </span>
          <span
            style={{
              fontFamily: consoleMono,
              fontSize: 9,
              fontWeight: 500,
              color: C.accent,
              background: C.accentSo,
              padding: "1px 5px",
              borderRadius: 3,
              whiteSpace: "nowrap",
              flex: "none",
            }}
          >
            IN REVIEW
          </span>
          <button style={{ marginLeft: "auto", ...consoleBtn(false), padding: "2px 6px", flex: "none" }}>
            ···
          </button>
        </div>
        <div
          style={{
            fontFamily: consoleMono,
            fontSize: 15,
            color: C.ink,
            marginBottom: 6,
            fontWeight: 500,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {branch.name}
        </div>
        <div style={{ fontSize: 12, color: C.ink70, lineHeight: 1.45, marginBottom: 12 }}>
          Stricter refund eligibility · human-in-the-loop above $200. Owned by{" "}
          <span style={{ color: C.ink, fontWeight: 500 }}>Maya</span>, reviewing: Jules, Ravi.
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button
            style={{ ...consoleBtn(true), background: C.accent, padding: "5px 12px", whiteSpace: "nowrap" }}
          >
            Approve &amp; merge
          </button>
          <button style={{ ...consoleBtn(false), whiteSpace: "nowrap" }}>Request changes</button>
        </div>
      </div>

      {/* Tab strip */}
      <div
        style={{
          display: "flex",
          borderBottom: `1px solid ${C.rule}`,
          padding: "0 12px",
          gap: 2,
        }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontFamily: consoleSans,
              fontSize: 12,
              fontWeight: 500,
              padding: "9px 10px",
              color: tab === t.id ? C.ink : C.ink50,
              borderBottom: `2px solid ${tab === t.id ? C.accent : "transparent"}`,
              marginBottom: -1,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            {t.label}
            {t.count && (
              <span
                style={{
                  fontFamily: consoleMono,
                  fontSize: 9,
                  fontWeight: 600,
                  background: C.surface2,
                  color: C.ink70,
                  padding: "1px 5px",
                  borderRadius: 3,
                }}
              >
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {tab === "compare"  && <Compare branch={branch} />}
        {tab === "steering" && <Steering />}
        {tab === "tests"    && <Tests />}
        {tab === "ideas"    && <Ideas />}
      </div>
    </aside>
  );
}
