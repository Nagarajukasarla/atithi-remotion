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

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  defaultDurationInFrames: 1350, // 45s fallback before calculateMetadata resolves
  tailBufferFrames: 15, // 0.5s buffer after voiceover ends
  transitionFrames: 9, // 8–10 frame overlapping cross-fade/wipe
} as const;

export const COLORS = {
  bg: "#0B0D14",
  bgElevated: "#111524",
  glass: "rgba(18, 22, 36, 0.78)",
  glassStrong: "rgba(15, 19, 32, 0.90)",
  glassBorder: "rgba(255, 255, 255, 0.11)",
  glassBorderWarm: "rgba(245, 158, 11, 0.35)",
  glassBorderIndigo: "rgba(99, 102, 241, 0.42)",
  amber: "#F59E0B",
  goldLight: "#FDE68A",
  goldMid: "#FBBF24",
  goldDark: "#B45309",
  red: "#EF4444",
  redSoft: "#FCA5A5",
  redDark: "#7F1D1D",
  indigo: "#6366F1",
  indigoDeep: "#4F46E5",
  indigoSoft: "#A5B4FC",
  emerald: "#10B981",
  emeraldSoft: "#6EE7B7",
  white: "#F8FAFC",
  muted: "#94A3B8",
  dim: "#64748B",
} as const;

export const TIMELINE = {
  scene1Hook: { start: 0, duration: 270 }, // 00:00:00 – 00:09:00
  scene2Rent: { start: 270, duration: 556 }, // 00:09:00 – 00:27:16 (Nov 5 @ 16.6s, Nov 9 @ 19.12s, Register @ 23.07s)
  scene3Beds: { start: 826, duration: 410 }, // 00:27:16 – 00:41:06 (Grid @ 29.01s, Pop X/? @ 30.27s, New Admission @ 35s)
  scene4Ops: { start: 1236, duration: 708 }, // 00:41:06 – 01:04:24 (Expenses @ 42.9s, Staff @ 49.8s, Owner @ 56.9s)
  scene5Bridge: { start: 1944, duration: 148 }, // 01:04:24 – 01:09:22 (0.6s fade-out into showcase)
  scene6Showcase: { start: 2092, duration: 496 }, // 01:09:22 – 01:26:08 (Dash -> Residents @ 01:14:18 -> Rooms @ 01:17:03)
  scene7Cta: { start: 2588 }, // 01:26:08 – End (Logo + Download CTA only)
} as const;

export const SPRING_CONFIGS = {
  snappy: { damping: 14, stiffness: 190, mass: 0.8 },
  bouncy: { damping: 11, stiffness: 165, mass: 0.75 },
  smooth: { damping: 20, stiffness: 120, mass: 0.9 },
  heavy: { damping: 16, stiffness: 110, mass: 1.15 },
} as const;

export const buildExtrudedTextStyle = (
  depthColor: string,
  layers = 6,
  glowColor?: string,
): CSSProperties => {
  const shadows: string[] = [];
  for (let i = 1; i <= layers; i++) {
    shadows.push(`0 ${i * 1.5}px 0 ${depthColor}`);
  }
  shadows.push(`0 ${layers * 2 + 12}px 28px rgba(0, 0, 0, 0.65)`);
  if (glowColor) {
    shadows.push(`0 0 42px ${glowColor}`);
  }
  return {
    textShadow: shadows.join(", "),
  };
};

export const VOICEOVER_SRC = "voice/voiceover.mp3";

export const APP_SCREENSHOTS = {
  dashboard1: "images/dashboard_screen_1.jpg",
  dashboard2: "images/dashboard_screen_2.jpg",
  residents1: "images/residents_1.jpg",
  rooms: "images/rooms.jpg",
  payments1: "images/payments_1.jpg",
} as const;
