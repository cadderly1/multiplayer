import type { Branch } from "../data/fixtures";
import { BRANCHES, SPARK_APPROVAL, SPARK_COST, SPARK_LATENCY } from "../data/fixtures";
import { C, consoleMono, consoleSans } from "../theme";
import Sparkline from "../components/Sparkline";

interface CompareProps {
  branch: Branch;
}

export default function Compare({ branch }: CompareProps) {
  const main = BRANCHES[0];
  const rows = [
    { label: "Cost / run",    v: branch.cost,     m: main.cost,     fmt: (x: number) => `$${x.toFixed(2)}`,        good: "down" as const, spark: SPARK_COST },
    { label: "Latency p50",   v: branch.latency,  m: main.latency,  fmt: (x: number) => `${x.toFixed(1)}s`,        good: "down" as const, spark: SPARK_LATENCY },
    { label: "Approval rate", v: branch.approval, m: main.approval, fmt: (x: number) => `${(x * 100).toFixed(0)}%`, good: "up"   as const, spark: SPARK_APPROVAL },
  ];
  return (
    <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 10.5,
          color: C.ink50,
          fontFamily: consoleMono,
          letterSpacing: 0.5,
        }}
      >
        <span>VS MAIN · 84 RUNS</span>
        <span
          style={{ marginLeft: "auto", fontFamily: consoleSans, color: C.accent, cursor: "pointer", fontWeight: 500 }}
        >
          full report ↗
        </span>
      </div>
      {rows.map((r, i) => {
        const delta = r.v - r.m;
        const isGood = (r.good === "down" && delta < 0) || (r.good === "up" && delta > 0);
        const color = Math.abs(delta) < 0.001 ? C.ink50 : isGood ? C.good : C.bad;
        const bg    = Math.abs(delta) < 0.001 ? C.ruleSoft : isGood ? C.goodBg : C.badBg;
        const deltaLabel =
          r.good === "up"
            ? `${delta > 0 ? "+" : ""}${(delta * 100).toFixed(0)}pp`
            : r.label.startsWith("Cost")
            ? `$${delta.toFixed(2)}`.replace("$-", "−$")
            : `${delta > 0 ? "+" : ""}${delta.toFixed(1)}s`;
        return (
          <div
            key={i}
            style={{
              border: `1px solid ${C.rule}`,
              borderRadius: 6,
              padding: "10px 12px",
              background: C.surface,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontSize: 11.5, fontWeight: 500, color: C.ink70 }}>{r.label}</span>
              <span
                style={{
                  marginLeft: "auto",
                  fontFamily: consoleMono,
                  fontSize: 10,
                  fontWeight: 600,
                  color,
                  background: bg,
                  padding: "1px 5px",
                  borderRadius: 3,
                }}
              >
                {deltaLabel}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
              <div style={{ flex: "none" }}>
                <div
                  style={{
                    fontFamily: consoleMono,
                    fontSize: 22,
                    color: C.ink,
                    fontWeight: 500,
                    lineHeight: 1,
                  }}
                >
                  {r.fmt(r.v)}
                </div>
                <div style={{ fontFamily: consoleMono, fontSize: 9.5, color: C.ink50, marginTop: 4 }}>
                  main {r.fmt(r.m)}
                </div>
              </div>
              <div style={{ flex: 1, color: C.accent }}>
                <Sparkline data={r.spark} color={C.accent} fill={C.accentSo} w={140} h={32} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
