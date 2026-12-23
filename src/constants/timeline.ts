export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  defaultDurationInFrames: 1841, // ~61.37s; dynamically verified via calculateMetadata
  tailBufferFrames: 15, // +0.5s tail buffer after voiceover ends
  transitionFrames: 6, // 6-frame smooth crossfade/scale overlap
} as const;

export const TIMELINE = {
  scene1Hook: { start: 0, duration: 255 }, // 00:00.0 – 00:08.5
  scene2Rent: { start: 255, duration: 261 }, // 00:08.5 – 00:17.2
  scene3Beds: { start: 516, duration: 240 }, // 00:17.2 – 00:25.2
  scene4Ops: { start: 756, duration: 288 }, // 00:25.2 – 00:34.8
  scene5Bridge: { start: 1044, duration: 132 }, // 00:34.8 – 00:39.2
  scene6Showcase: { start: 1176, duration: 489 }, // 00:39.2 – 00:55.5
  scene7Cta: { start: 1665, duration: 176 }, // 00:55.5 – 01:01.37 (expands dynamically to audio end)
} as const;

export const ASSETS = {
  voiceover: "voice/v3/voiceover.mp3",
  sfx: {
    whoosh: "sfx/whoosh.wav",
    pop: "sfx/pop.wav",
    errorBuzz: "sfx/error-buzz.wav",
    tick: "sfx/tick.wav",
    impactBoom: "sfx/impact-boom.wav",
    chimeSuccess: "sfx/chime-success.wav",
  },
  images: {
    logo: "images/Atithi_logo.png",
    dashboard1: "images/dashboard_screen_1.jpg",
    dashboard2: "images/dashboard_screen_2.jpg",
    dashboard3: "images/dashboard_screen_3.jpg",
    residents1: "images/residents_1.jpg",
    residents2: "images/residents_2.jpg",
    rooms: "images/rooms.jpg",
  },
} as const;

export type SfxCue = {
  id: string;
  src: string;
  from: number;
  durationInFrames: number;
  volume: number;
};

// Synchronized SFX cue sheet across all 7 scenes
// Mixing rules:
// - Voiceover: 1.0
// - Impact & Whoosh: 0.28
// - Pop, Tick, Error: 0.18
// - Success Chime: 0.25
export const SFX_CUES: SfxCue[] = [
  // Scene 1: Hook (0–255)
  { id: "s1-badge-pop", src: ASSETS.sfx.pop, from: 2, durationInFrames: 6, volume: 0.18 },
  { id: "s1-register-slash-err", src: ASSETS.sfx.errorBuzz, from: 95, durationInFrames: 10, volume: 0.18 },
  { id: "s1-warn-1-pop", src: ASSETS.sfx.pop, from: 165, durationInFrames: 6, volume: 0.18 },
  { id: "s1-warn-2-pop", src: ASSETS.sfx.pop, from: 173, durationInFrames: 6, volume: 0.18 },
  { id: "s1-warn-3-pop", src: ASSETS.sfx.pop, from: 181, durationInFrames: 6, volume: 0.18 },
  { id: "s1-warn-4-pop", src: ASSETS.sfx.pop, from: 189, durationInFrames: 6, volume: 0.18 },

  // Scene 2: Rent Collection (255–516)
  { id: "s2-enter-whoosh", src: ASSETS.sfx.whoosh, from: 255, durationInFrames: 12, volume: 0.28 },
  { id: "s2-5th-tick", src: ASSETS.sfx.tick, from: 255 + 75, durationInFrames: 4, volume: 0.18 },
  { id: "s2-9th-tick", src: ASSETS.sfx.tick, from: 255 + 135, durationInFrames: 4, volume: 0.18 },
  { id: "s2-shake-err", src: ASSETS.sfx.errorBuzz, from: 255 + 185, durationInFrames: 10, volume: 0.18 },

  // Scene 3: Vacant Bed Confusion (516–756)
  { id: "s3-enter-whoosh", src: ASSETS.sfx.whoosh, from: 516, durationInFrames: 12, volume: 0.28 },
  { id: "s3-bed-err", src: ASSETS.sfx.errorBuzz, from: 516 + 75, durationInFrames: 10, volume: 0.18 },

  // Scene 4: Daily Expenses & Staff (756–1044)
  { id: "s4-enter-whoosh", src: ASSETS.sfx.whoosh, from: 756, durationInFrames: 12, volume: 0.28 },
  { id: "s4-exp-tick-1", src: ASSETS.sfx.tick, from: 756 + 24, durationInFrames: 4, volume: 0.18 },
  { id: "s4-exp-tick-2", src: ASSETS.sfx.tick, from: 756 + 44, durationInFrames: 4, volume: 0.18 },
  { id: "s4-exp-tick-3", src: ASSETS.sfx.tick, from: 756 + 64, durationInFrames: 4, volume: 0.18 },
  { id: "s4-staff-pop", src: ASSETS.sfx.pop, from: 756 + 105, durationInFrames: 6, volume: 0.18 },
  { id: "s4-slip-1-pop", src: ASSETS.sfx.pop, from: 756 + 128, durationInFrames: 6, volume: 0.18 },
  { id: "s4-slip-2-pop", src: ASSETS.sfx.pop, from: 756 + 143, durationInFrames: 6, volume: 0.18 },
  { id: "s4-slip-3-pop", src: ASSETS.sfx.pop, from: 756 + 158, durationInFrames: 6, volume: 0.18 },

  // Scene 5: Bridge / Athithi Reveal (1044–1176)
  { id: "s5-impact-boom", src: ASSETS.sfx.impactBoom, from: 1044 + 55, durationInFrames: 26, volume: 0.28 },

  // Scene 6: App Showcase (1176–1665)
  { id: "s6-dues-callout-pop", src: ASSETS.sfx.pop, from: 1176 + 22, durationInFrames: 6, volume: 0.18 },
  { id: "s6-residents-whoosh", src: ASSETS.sfx.whoosh, from: 1176 + 210, durationInFrames: 12, volume: 0.28 },
  { id: "s6-residents-pop", src: ASSETS.sfx.pop, from: 1176 + 224, durationInFrames: 6, volume: 0.18 },
  { id: "s6-rooms-whoosh", src: ASSETS.sfx.whoosh, from: 1176 + 279, durationInFrames: 12, volume: 0.28 },
  { id: "s6-rooms-pop", src: ASSETS.sfx.pop, from: 1176 + 295, durationInFrames: 6, volume: 0.18 },

  // Scene 7: Final CTA (1665–End)
  { id: "s7-chime-success", src: ASSETS.sfx.chimeSuccess, from: 1665, durationInFrames: 20, volume: 0.25 },
];
