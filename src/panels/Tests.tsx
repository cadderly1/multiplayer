import { TESTS } from "../data/fixtures";
import type { Test } from "../data/fixtures";
import { C, consoleMono, consoleSans } from "../theme";

type TestStatus = "pass" | "fail" | "warn";

function palette(s: TestStatus) {
  return ({
    pass: { dot: C.good, bg: C.goodBg, fg: C.good, label: "pass" },
    fail: { dot: C.bad,  bg: C.badBg,  fg: C.bad,  label: "fail" },
    warn: { dot: C.warn, bg: C.warnBg, fg: C.warn, label: "warn" },
  } as const)[s];
}

function TestRow({ t }: { t: Test }) {
  const main   = palette(t.main);
  const branch = palette(t.branch);
  const failed = t.status === "fail";
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto auto",
        alignItems: "center",
        gap: 10,
        padding: "8px 10px",
        background: failed ? C.badBg : C.surface,
        border: `1px solid ${failed ? C.bad + "40" : C.rule}`,
        borderRadius: 6,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
        <span style={{ width: 7, height: 7, borderRadius: 999, background: branch.dot, flex: "none" }} />
        <span
          style={{
            fontFamily: consoleMono,
            fontSize: 11.5,
            color: C.ink,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {t.name}
        </span>
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        <span
          style={{
            fontFamily: consoleMono,
            fontSize: 9,
            fontWeight: 600,
            background: main.bg,
            color: main.fg,
            padding: "1px 5px",
            borderRadius: 3,
          }}
        >
          main · {main.label}
        </span>
        <span
          style={{
            fontFamily: consoleMono,
            fontSize: 9,
            fontWeight: 600,
            background: branch.bg,
            color: branch.fg,
            padding: "1px 5px",
            borderRadius: 3,
          }}
        >
          branch · {branch.label}
        </span>
      </div>
      <span style={{ fontFamily: consoleMono, fontSize: 10, color: C.ink50 }}>
        {t.fixtures}fx · {(t.ms / 1000).toFixed(1)}s
      </span>
    </div>
  );
}

export default function Tests() {
  const passCount = TESTS.filter((t) => t.status === "pass").length;
  const failCount = TESTS.filter((t) => t.status === "fail").length;
  return (
    <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 6 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontFamily: consoleMono,
          fontSize: 10.5,
          letterSpacing: 0.5,
          color: C.ink50,
        }}
      >
        <span>GUARDRAIL TESTS</span>
        <span
          style={{
            background: C.goodBg,
            color: C.good,
            padding: "1px 5px",
            borderRadius: 3,
            fontWeight: 600,
          }}
        >
          {passCount} PASS
        </span>
        <span
          style={{
            background: C.badBg,
            color: C.bad,
            padding: "1px 5px",
            borderRadius: 3,
            fontWeight: 600,
          }}
        >
          {failCount} FAIL
        </span>
        <span
          style={{
            marginLeft: "auto",
            fontFamily: consoleSans,
            fontSize: 11,
            color: C.accent,
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          run all ▶
        </span>
      </div>
      {TESTS.map((t) => (
        <TestRow key={t.id} t={t} />
      ))}
      <button
        style={{
          marginTop: 6,
          background: "transparent",
          border: `1px dashed ${C.ink15}`,
          borderRadius: 6,
          padding: "8px 10px",
          fontFamily: consoleSans,
          fontSize: 12,
          color: C.ink50,
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        + new test from a fixture
      </button>
    </div>
  );
}
