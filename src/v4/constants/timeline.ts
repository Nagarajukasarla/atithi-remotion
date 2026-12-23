export const V4_FPS = 30;
export const V4_WIDTH = 1080;
export const V4_HEIGHT = 1920;
export const V4_TAIL_BUFFER_FRAMES = 15;
export const V4_DEFAULT_DURATION_IN_FRAMES = 1841;
export const V4_SCENE_OVERLAP = 8;

export const V4_SCENES = {
  scene1Hook: { start: 0, duration: 255 },
  scene2Rent: { start: 255, duration: 261 },
  scene3Beds: { start: 516, duration: 240 },
  scene4Ops: { start: 756, duration: 288 },
  scene5Bridge: { start: 1044, duration: 132 },
  scene6Showcase: { start: 1176, duration: 489 },
  scene7Cta: { start: 1665, duration: 176 },
} as const;

export const V4_ASSETS = {
  voiceover: "voice/v3/voiceover.mp3",
  logo: "images/Atithi_logo.png",
  screens: {
    dashboard1: "images/dashboard_screen_1.jpg",
    dashboard2: "images/dashboard_screen_2.jpg",
    dashboard3: "images/dashboard_screen_3.jpg",
    residents1: "images/residents_1.jpg",
    rooms: "images/rooms.jpg",
  },
  sfx: {
    paperSwipe: "sfx/v4/paper-swipe.wav",
    uiPop: "sfx/v4/ui-pop.wav",
    alertThud: "sfx/v4/alert-thud.wav",
    counterClick: "sfx/v4/counter-click.wav",
    brandSwell: "sfx/v4/brand-swell.wav",
    ctaSparkle: "sfx/v4/cta-sparkle.wav",
  },
} as const;

export interface V4SfxCue {
  id: string;
  frame: number;
  src: string;
  volume: number;
}

export const V4_SFX_CUES: readonly V4SfxCue[] = [
  // Scene 1: Hook — Desk reveal, OUTDATED stamp impact, 4-tab index
  { id: "s1-ledger", frame: 18, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },
  { id: "s1-stamp", frame: 95, src: V4_ASSETS.sfx.alertThud, volume: 0.22 },
  { id: "s1-tab-1", frame: 165, src: V4_ASSETS.sfx.uiPop, volume: 0.15 },
  { id: "s1-tab-2", frame: 173, src: V4_ASSETS.sfx.uiPop, volume: 0.15 },
  { id: "s1-tab-3", frame: 181, src: V4_ASSETS.sfx.uiPop, volume: 0.15 },
  { id: "s1-tab-4", frame: 189, src: V4_ASSETS.sfx.uiPop, volume: 0.15 },

  // Scene 2: Problem 1 Rent — Swipe in, 5th flip, 9th flip, stalled alert
  { id: "s2-enter", frame: 255, src: V4_ASSETS.sfx.paperSwipe, volume: 0.24 },
  { id: "s2-note1", frame: 292, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },
  { id: "s2-flip5", frame: 330, src: V4_ASSETS.sfx.counterClick, volume: 0.2 },
  { id: "s2-note2", frame: 356, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },
  { id: "s2-flip9", frame: 390, src: V4_ASSETS.sfx.counterClick, volume: 0.2 },
  { id: "s2-stall", frame: 432, src: V4_ASSETS.sfx.alertThud, volume: 0.18 },

  // Scene 3: Problem 2 Beds — Swipe in, vacate pop, enquiry pop, missing-status thud
  { id: "s3-enter", frame: 516, src: V4_ASSETS.sfx.paperSwipe, volume: 0.24 },
  { id: "s3-vacate", frame: 575, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },
  { id: "s3-enquiry", frame: 625, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },
  { id: "s3-alert", frame: 685, src: V4_ASSETS.sfx.alertThud, volume: 0.2 },

  // Scene 4: Problem 3 & 4 Ops — Swipe in, expense counter ticks, 3 salary cards, manual limit alert
  { id: "s4-enter", frame: 756, src: V4_ASSETS.sfx.paperSwipe, volume: 0.24 },
  { id: "s4-tick-1", frame: 798, src: V4_ASSETS.sfx.counterClick, volume: 0.16 },
  { id: "s4-tick-2", frame: 814, src: V4_ASSETS.sfx.counterClick, volume: 0.16 },
  { id: "s4-tick-3", frame: 830, src: V4_ASSETS.sfx.counterClick, volume: 0.16 },
  { id: "s4-staff-1", frame: 865, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },
  { id: "s4-staff-2", frame: 882, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },
  { id: "s4-staff-3", frame: 899, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },
  { id: "s4-overload", frame: 958, src: V4_ASSETS.sfx.alertThud, volume: 0.2 },

  // Scene 5: Bridge — Clean collapse, #2563EB iris swell, Athithi brand bloom
  { id: "s5-pull", frame: 1046, src: V4_ASSETS.sfx.paperSwipe, volume: 0.2 },
  { id: "s5-swell", frame: 1082, src: V4_ASSETS.sfx.brandSwell, volume: 0.28 },
  { id: "s5-wordmark", frame: 1108, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },

  // Scene 6: App Showcase — Dashboard Dues -> Revenue -> Residents -> Rooms
  { id: "s6-phone-in", frame: 1180, src: V4_ASSETS.sfx.paperSwipe, volume: 0.22 },
  { id: "s6-dues-pill", frame: 1204, src: V4_ASSETS.sfx.uiPop, volume: 0.17 },
  { id: "s6-dash2", frame: 1296, src: V4_ASSETS.sfx.uiPop, volume: 0.16 },
  { id: "s6-residents-swipe", frame: 1386, src: V4_ASSETS.sfx.paperSwipe, volume: 0.24 },
  { id: "s6-residents-pill", frame: 1406, src: V4_ASSETS.sfx.uiPop, volume: 0.17 },
  { id: "s6-rooms-swipe", frame: 1468, src: V4_ASSETS.sfx.paperSwipe, volume: 0.24 },
  { id: "s6-rooms-pill", frame: 1490, src: V4_ASSETS.sfx.uiPop, volume: 0.17 },

  // Scene 7: Final CTA — Phone dock + sparkle + CTA pop
  { id: "s7-sparkle", frame: 1668, src: V4_ASSETS.sfx.ctaSparkle, volume: 0.24 },
  { id: "s7-cta-pop", frame: 1742, src: V4_ASSETS.sfx.uiPop, volume: 0.17 },
] as const;
