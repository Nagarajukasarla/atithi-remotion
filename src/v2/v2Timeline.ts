import { FONTS, VIDEO } from "../constants/timeline";

export const V2_VIDEO = {
  width: VIDEO.width,
  height: VIDEO.height,
  fps: VIDEO.fps,
  defaultDurationInFrames: 2722,
  tailBufferFrames: VIDEO.tailBufferFrames,
} as const;

export const V2_FONTS = FONTS;

// Instagram Reel safe area (px)
export const V2_SAFE = {
  top: 180,
  bottom: 260,
  left: 70,
  right: 70,
} as const;

// V2 Creative Palette: "The Hostel Owner's Control Room"
export const V2_COLORS = {
  ink: "#111827",
  inkSoft: "#1F2937",
  nightSky: "#0F172A",
  nightMid: "#1E293B",
  paper: "#F5F1E8",
  paperWarm: "#EDE5D5",
  paperEdge: "#D6CBB6",
  wood: "#4A3222",
  woodDark: "#2F1E13",
  woodLight: "#654632",
  corridorWall: "#EAE3D2",
  corridorShade: "#D3C8B2",
  corridorFloor: "#574636",
  indigo: "#4F46E5",
  indigoBright: "#818CF8",
  indigoPale: "#EEF2FF",
  indigoTint: "#E0E7FF",
  red: "#EF4444",
  redSoft: "#FEE2E2",
  amber: "#F59E0B",
  amberSoft: "#FEF3C7",
  green: "#10B981",
  greenSoft: "#D1FAE5",
  white: "#FFFFFF",
  slate: "#64748B",
  slateLight: "#CBD5E1",
  stageTop: "#F8FAFC",
  stageBottom: "#E0E7FF",
} as const;

// Exact Master Timeline (30 FPS) — synchronized to public/voice/voiceover.mp3
export const V2_TIMELINE = {
  openingHook: { start: 0, duration: 270 }, // 00:00:00 – 00:09:00
  rentChaos: { start: 270, duration: 556 }, // 00:09:00 – 00:27:16
  vacancyMystery: { start: 826, duration: 410 }, // 00:27:16 – 00:41:06
  expenseStaffOverload: { start: 1236, duration: 708 }, // 00:41:06 – 01:04:24
  worldTransformation: { start: 1944, duration: 148 }, // 01:04:24 – 01:09:22
  productControlRoom: { start: 2092, duration: 496 }, // 01:09:22 – 01:26:08
  finalDownloadCTA: { start: 2588 }, // 01:26:08 – End
} as const;

export const V2_SPRINGS = {
  tactile: { damping: 16, stiffness: 200, mass: 0.78 },
  paper: { damping: 15, stiffness: 165, mass: 0.85 },
  calm: { damping: 22, stiffness: 115, mass: 0.95 },
  crisp: { damping: 18, stiffness: 230, mass: 0.7 },
} as const;

export const V2_ASSETS = {
  voiceover: "voice/voiceover.mp3",
  bgProblem: "audio/v2/bg-problem-tension.wav",
  bgSolution: "audio/v2/bg-solution-uplift.wav",
  dashboard1: "images/dashboard_screen_1.jpg",
  dashboard2: "images/dashboard_screen_2.jpg",
  residents1: "images/residents_1.jpg",
  rooms: "images/rooms.jpg",
} as const;

export const V2_CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
