import type { FeedEvent } from "../../data/fixtures";
import { C, consoleMono } from "../../theme";
import Avatar from "../Avatar";

interface RunCardProps {
  ev: FeedEvent;
}

export default function RunCard({ ev }: RunCardProps) {
  const m = ev.runMeta!;
  const dims = [
    { k: "Fixtures", v: String(m.fixtures),                   sub: "evaluated",           color: undefined, delta: undefined },
    { k: "Pass",     v: String(m.pass),                        sub: `of ${m.fixtures}`,    color: C.good,    delta: undefined },
    { k: "Fail",     v: String(m.fail),                        sub: "review",              color: C.bad,     delta: undefined },
    { k: "$ / run",  v: `$${m.cost.toFixed(2)}`,               sub: "vs $0.42",            color: undefined, delta: m.vs.cost },
    { k: "p50",      v: `${(14.2 + m.vs.latency).toFixed(1)}s`, sub: "vs 14.2s",           color: undefined, delta: m.vs.latency },
  ];

  return (
    <div style={{ display: "flex", gap: 10 }}>
      <Avatar id="claude" size={28} />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 5 }}>
          <span style={{ fontWeight: 600, fontSize: 13 }}>Claude</span>
          <span
            style={{
              fontFamily: consoleMono,
              fontSize: 9,
              fontWeight: 600,
              color: C.good,
              background: C.goodBg,
              padding: "1px 5px",
              borderRadius: 3,
              letterSpacing: 0.5,
            }}
          >
            RUN · 96% PASS
          </span>
          <span style={{ fontFamily: consoleMono, fontSize: 10, color: C.ink30 }}>{ev.t}</span>
        </div>
        <div
          style={{
            background: C.surface,
            border: `1px solid ${C.rule}`,
            borderRadius: 6,
            overflow: "hidden",
            boxShadow: "0 1px 0 rgba(0,0,0,0.02)",
          }}
        >
          <div style={{ padding: "10px 14px", fontSize: 13, borderBottom: `1px solid ${C.ruleSoft}` }}>
            {ev.text}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", background: C.surface2 }}>
            {dims.map((d, i) => (
              <div
                key={i}
                style={{
                  padding: "10px 12px",
                  borderRight: i < dims.length - 1 ? `1px solid ${C.rule}` : "none",
                }}
              >
                <div
                  style={{
                    fontSize: 9,
                    fontWeight: 600,
                    letterSpacing: 0.6,
                    color: C.ink50,
                    textTransform: "uppercase",
                  }}
                >
                  {d.k}
                </div>
                <div
                  style={{
                    fontFamily: consoleMono,
                    fontSize: 16,
                    color: d.color ?? C.ink,
                    marginTop: 3,
                    fontWeight: 500,
                  }}
                >
                  {d.v}
                  {d.delta !== undefined && (
                    <span
                      style={{
                        fontSize: 10,
                        marginLeft: 4,
                        fontWeight: 600,
                        color: d.delta < 0 ? C.good : d.delta > 0 ? C.bad : C.ink50,
                      }}
                    >
                      {d.delta < 0 ? "↓" : "↑"}
                      {Math.abs(d.delta).toFixed(2).replace(/\.?0+$/, "")}
                    </span>
                  )}
                </div>
                <div style={{ fontFamily: consoleMono, fontSize: 9.5, color: C.ink50, marginTop: 1 }}>
                  {d.sub}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              padding: "8px 14px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderTop: `1px solid ${C.rule}`,
              fontSize: 11.5,
              color: C.ink50,
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: C.bad }} />
              3 failures · all{" "}
              <span style={{ fontFamily: consoleMono, color: C.ink70 }}>gift_card_*</span>
            </span>
            <span
              style={{
                marginLeft: "auto",
                color: C.accent,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              open report ↗
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
