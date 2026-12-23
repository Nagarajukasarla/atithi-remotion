import { loadFont as loadNotoSansTelugu } from "@remotion/google-fonts/NotoSansTelugu";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";

const plusJakarta = loadPlusJakartaSans("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const notoTelugu = loadNotoSansTelugu("normal", {
  weights: ["600", "700"],
  subsets: ["telugu"],
});

export const FONT_DISPLAY = plusJakarta.fontFamily;
export const FONT_TELUGU = notoTelugu.fontFamily;

export const V4_COLORS = {
  // Light-Mode Editorial Canvas ("Porcelain / Alabaster")
  canvasBase: "#F6F8FC",
  canvasSecondary: "#EEF2F6",
  surface: "#FFFFFF",
  surfaceMuted: "#F8FAFC",
  surfaceWarm: "#FFFDF7",

  // Architectural Borders
  borderHairline: "#E2E8F0",
  borderStrong: "#CBD5E1",

  // Typography Inks
  inkPrimary: "#0F172A",
  inkSecondary: "#475569",
  inkMuted: "#94A3B8",

  // Primary Brand Accent (Athithi Blue)
  brandBlue: "#2563EB",
  brandBlueDeep: "#1D4ED8",
  brandBlueSoft: "#EFF6FF",
  brandBlueBorder: "#BFDBFE",

  // Secondary Operational / Pain Accent (Editorial Coral Orange)
  accentOrange: "#F97316",
  accentOrangeDeep: "#EA580C",
  accentOrangeSoft: "#FFF7ED",
  accentOrangeBorder: "#FED7AA",

  // Semantic Indicators (Soft Editorial Tones)
  statusSuccess: "#15803D",
  statusSuccessSoft: "#F0FDF4",
  statusSuccessBorder: "#BBF7D0",

  statusWarning: "#B45309",
  statusWarningSoft: "#FFFBEB",
  statusWarningBorder: "#FDE68A",

  statusAlert: "#BE123C",
  statusAlertSoft: "#FFF1F2",
  statusAlertBorder: "#FECDD3",
} as const;

export const V4_SHADOWS = {
  cardSoft:
    "0 10px 28px -8px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04)",
  cardElevated:
    "0 24px 48px -12px rgba(15, 23, 42, 0.12), 0 6px 16px -4px rgba(15, 23, 42, 0.05)",
  cardFloating:
    "0 18px 36px -10px rgba(15, 23, 42, 0.13), 0 4px 12px -2px rgba(15, 23, 42, 0.05)",
  phoneShadow:
    "0 36px 72px -18px rgba(15, 23, 42, 0.22), 0 12px 28px -8px rgba(37, 99, 235, 0.12)",
  ctaBlue:
    "0 18px 34px -8px rgba(37, 99, 235, 0.36), 0 4px 10px -2px rgba(29, 78, 216, 0.18)",
} as const;

export const V4_SAFE_ZONE = {
  top: 130,
  bottom: 260,
  horizontal: 64,
} as const;
