import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadNotoSansTelugu } from "@remotion/google-fonts/NotoSansTelugu";
import type { CSSProperties } from "react";

const montserrat = loadMontserrat("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

const notoTelugu = loadNotoSansTelugu("normal", {
  weights: ["600", "700"],
  subsets: ["telugu"],
});

export const FONTS = {
  display: montserrat.fontFamily,
  telugu: notoTelugu.fontFamily,
} as const;

export const THEME_COLORS = {
  obsidian: "#07090F",
  charcoal: "#0B0D14",
  surfaceGlass: "rgba(17, 24, 39, 0.72)",
  surfaceBorder: "rgba(255, 255, 255, 0.12)",
  danger: "#EF4444",
  dangerGlow: "rgba(239, 68, 68, 0.35)",
  amber: "#F59E0B",
  amberGlow: "rgba(245, 158, 11, 0.35)",
  goldLight: "#FDE68A",
  goldMid: "#FBBF24",
  goldDark: "#B45309",
  indigo: "#6366F1",
  indigoGlow: "rgba(99, 102, 241, 0.45)",
  indigoSoft: "#A5B4FC",
  emerald: "#10B981",
  emeraldGlow: "rgba(16, 185, 129, 0.35)",
  emeraldSoft: "#6EE7B7",
  redSoft: "#FCA5A5",
  white: "#F8FAFC",
  muted: "#94A3B8",
} as const;

export const SPRINGS = {
  SNAPPY: { damping: 14, stiffness: 210, mass: 0.75 },
  BOUNCY: { damping: 11, stiffness: 170, mass: 0.75 },
  SMOOTH: { damping: 20, stiffness: 120, mass: 0.9 },
} as const;

export const GLASS_CARD_STYLE: CSSProperties = {
  backgroundColor: THEME_COLORS.surfaceGlass,
  border: `1px solid ${THEME_COLORS.surfaceBorder}`,
  boxShadow:
    "inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 24px 56px rgba(0, 0, 0, 0.55)",
};

export const buildExtrudedText = (
  depthColor: string,
  layers = 6,
  glowColor?: string,
): CSSProperties => {
  const shadows: string[] = [];
  for (let i = 1; i <= layers; i++) {
    shadows.push(`0 ${i * 1.5}px 0 ${depthColor}`);
  }
  shadows.push(`0 ${layers * 2 + 10}px 24px rgba(0, 0, 0, 0.65)`);
  if (glowColor) {
    shadows.push(`0 0 36px ${glowColor}`);
  }
  return {
    textShadow: shadows.join(", "),
  };
};

export const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
