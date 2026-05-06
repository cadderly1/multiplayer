import { PEOPLE } from "../data/fixtures";

interface AvatarProps {
  id: string;
  size?: number;
  ring?: boolean;
  ringColor?: string;
}

export default function Avatar({ id, size = 22, ring = false, ringColor = "white" }: AvatarProps) {
  const p = PEOPLE[id] ?? { initials: "?", hue: 0, name: "?" };
  const bg = p.agent ? `oklch(0.92 0.04 ${p.hue})` : `oklch(0.78 0.10 ${p.hue})`;
  const fg = p.agent ? `oklch(0.30 0.06 ${p.hue})` : `oklch(0.22 0.04 ${p.hue})`;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: p.agent ? 6 : 999,
        background: bg,
        color: fg,
        fontSize: size * 0.42,
        fontWeight: 600,
        letterSpacing: 0,
        flex: "none",
        boxShadow: ring ? `0 0 0 2px ${ringColor}` : "none",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {p.initials}
    </span>
  );
}
