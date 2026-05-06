import { C, consoleSans } from "../theme";
import type { CSSProperties } from "react";

export function consoleBtn(primary: boolean): CSSProperties {
  return primary
    ? {
        background: C.ink,
        color: "white",
        border: "none",
        fontFamily: consoleSans,
        fontSize: 12,
        fontWeight: 500,
        padding: "5px 10px",
        borderRadius: 5,
        cursor: "pointer",
      }
    : {
        background: C.surface,
        color: C.ink,
        border: `1px solid ${C.rule}`,
        fontFamily: consoleSans,
        fontSize: 12,
        fontWeight: 500,
        padding: "4px 9px",
        borderRadius: 5,
        cursor: "pointer",
      };
}
