import type { IconKey } from "@/lib/services";

type P = { size?: number; color?: string; strokeWidth?: number };

const servicePaths: Record<IconKey, string> = {
  check: "M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  tooth: "M7 4c-2 0-3.5 1.6-3.5 3.8 0 2 .9 3.4 1.4 5.3.5 2 .7 6.4 2.5 6.4 1.6 0 1.4-4 3.1-4h1c1.7 0 1.5 4 3.1 4 1.8 0 2-4.4 2.5-6.4.5-1.9 1.4-3.3 1.4-5.3C18.5 5.6 17 4 15 4c-1.7 0-2.3 1-4 1S8.7 4 7 4z",
  root: "M12 21v-8M12 13c0-3-2.5-5-5-5M12 13c0-3 2.5-5 5-5M7 8c0-2.5 2-5 5-5s5 2.5 5 5",
  braces: "M3 12h18M6 8v8M10 8v8M14 8v8M18 8v8",
  gum: "M4 14c2-4 5-6 8-6s6 2 8 6M7 14v4M12 14v5M17 14v4",
  smile: "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9 11h.01M15 11h.01M9 15c1.5 1.5 4.5 1.5 6 0",
  surgery: "M8 3h8l-1 5H9zM10 8v5M14 8v5M7 21l5-8 5 8",
  xray: "M4 3h16v18H4zM8 7h8M8 11h8M10 15h4",
  emergency: "M12 3v18M3 12h18M7 7l10 10M17 7 7 17",
  implant: "M8 3h8l-1 6H9zM10 9v4h4V9M11 13v8M13 13v8M9 16h6M9 19h6",
  star: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z",
};

const base = (size: number, color: string, sw: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: color,
  strokeWidth: sw,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function ServiceIcon({ name, size = 24, color = "#7E6034", strokeWidth = 1.5 }: P & { name: IconKey }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d={servicePaths[name]} />
    </svg>
  );
}

const paths = {
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  pin: "M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  calendar: "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18",
  instagram: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01",
  shield: "M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM8.5 12l2.5 2.5 4.5-5",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4M9 10l2 2 4-4",
  expert: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-7 8-7s8 3 8 7M12 14v4M10 16h4",
  heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z",
  photo: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM9 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM21 16l-5-5-9 8",
  person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-7 8-7s8 3 8 7",
  plus: "M12 2v6M12 16v6M2 12h6M16 12h6",
  menu: "M4 7h16M4 12h16M4 17h16",
};

export type UiIconName = keyof typeof paths;

export function Icon({ name, size = 20, color = "currentColor", strokeWidth = 1.8 }: P & { name: UiIconName }) {
  return (
    <svg {...base(size, color, strokeWidth)}>
      <path d={paths[name]} />
    </svg>
  );
}

export function Divider({ color = "#B38F5A" }: { color?: string }) {
  return (
    <svg width="120" height="14" viewBox="0 0 120 14" fill="none" stroke={color} strokeWidth="1.2" aria-hidden="true">
      <path d="M0 7h48M72 7h48" />
      <path d="M60 1l3 6-3 6-3-6z" />
    </svg>
  );
}
