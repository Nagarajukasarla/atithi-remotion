export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  defaultDurationInFrames: 1425, // 47.5s fallback; overridden by calculateMetadata
  tailBufferFrames: 15, // +0.5s tail buffer after voiceover ends
  transitionFrames: 6, // 6-frame smooth crossfade/scale overlap
} as const;

export const TIMELINE = {
  scene1Hook: { start: 0, duration: 186 }, // 0.0s – 6.2s
  scene2Rent: { start: 186, duration: 243 }, // 6.2s – 14.3s
  scene3Beds: { start: 429, duration: 225 }, // 14.3s – 21.8s
  scene4Ops: { start: 654, duration: 270 }, // 21.8s – 30.8s
  scene5Bridge: { start: 924, duration: 108 }, // 30.8s – 34.4s
  scene6Showcase: { start: 1032, duration: 267 }, // 34.4s – 43.3s
  scene7Cta: { start: 1299, duration: 126 }, // 43.3s – 47.5s+ (expands dynamically to audio end)
} as const;

export const ASSETS = {
  voiceover: "voice/voiceover.mp3",
  sfx: {
    whoosh: "sfx/whoosh.wav",
    pop: "sfx/pop.wav",
    errorBuzz: "sfx/error-buzz.wav",
    tick: "sfx/tick.wav",
    impactBoom: "sfx/impact-boom.wav",
    chimeSuccess: "sfx/chime-success.wav",
  },
  images: {
    dashboard1: "images/dashboard_screen_1.jpg",
    dashboard2: "images/dashboard_screen_2.jpg",
    dashboard3: "images/dashboard_screen_3.jpg",
    residents1: "images/residents_1.jpg",
    residents2: "images/residents_2.jpg",
    rooms: "images/rooms.jpg",
    payments1: "images/payments_1.jpg",
    payments2: "images/payments_2.jpg",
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
  // Scene 1: Hook (0–186)
  { id: "s1-badge-pop", src: ASSETS.sfx.pop, from: 2, durationInFrames: 6, volume: 0.18 },
  { id: "s1-register-slash-err", src: ASSETS.sfx.errorBuzz, from: 65, durationInFrames: 10, volume: 0.18 },
  { id: "s1-warn-1-pop", src: ASSETS.sfx.pop, from: 105, durationInFrames: 6, volume: 0.18 },
  { id: "s1-warn-2-pop", src: ASSETS.sfx.pop, from: 111, durationInFrames: 6, volume: 0.18 },
  { id: "s1-warn-3-pop", src: ASSETS.sfx.pop, from: 117, durationInFrames: 6, volume: 0.18 },
  { id: "s1-warn-4-pop", src: ASSETS.sfx.pop, from: 123, durationInFrames: 6, volume: 0.18 },

  // Scene 2: Rent Collection (186–429)
  { id: "s2-enter-whoosh", src: ASSETS.sfx.whoosh, from: 186, durationInFrames: 12, volume: 0.28 },
  { id: "s2-5th-tick", src: ASSETS.sfx.tick, from: 186 + 96, durationInFrames: 4, volume: 0.18 },
  { id: "s2-9th-tick", src: ASSETS.sfx.tick, from: 186 + 126, durationInFrames: 4, volume: 0.18 },
  { id: "s2-shake-err", src: ASSETS.sfx.errorBuzz, from: 186 + 175, durationInFrames: 10, volume: 0.18 },

  // Scene 3: Vacant Bed Confusion (429–654)
  { id: "s3-enter-whoosh", src: ASSETS.sfx.whoosh, from: 429, durationInFrames: 12, volume: 0.28 },
  { id: "s3-bed-err", src: ASSETS.sfx.errorBuzz, from: 429 + 75, durationInFrames: 10, volume: 0.18 },

  // Scene 4: Daily Expenses & Staff (654–924)
  { id: "s4-enter-whoosh", src: ASSETS.sfx.whoosh, from: 654, durationInFrames: 12, volume: 0.28 },
  { id: "s4-exp-tick-1", src: ASSETS.sfx.tick, from: 654 + 28, durationInFrames: 4, volume: 0.18 },
  { id: "s4-exp-tick-2", src: ASSETS.sfx.tick, from: 654 + 46, durationInFrames: 4, volume: 0.18 },
  { id: "s4-exp-tick-3", src: ASSETS.sfx.tick, from: 654 + 64, durationInFrames: 4, volume: 0.18 },
  { id: "s4-staff-pop", src: ASSETS.sfx.pop, from: 654 + 110, durationInFrames: 6, volume: 0.18 },
  { id: "s4-slip-1-pop", src: ASSETS.sfx.pop, from: 654 + 135, durationInFrames: 6, volume: 0.18 },
  { id: "s4-slip-2-pop", src: ASSETS.sfx.pop, from: 654 + 150, durationInFrames: 6, volume: 0.18 },
  { id: "s4-slip-3-pop", src: ASSETS.sfx.pop, from: 654 + 165, durationInFrames: 6, volume: 0.18 },

  // Scene 5: Bridge / Athithi Reveal (924–1032)
  { id: "s5-impact-boom", src: ASSETS.sfx.impactBoom, from: 924 + 35, durationInFrames: 26, volume: 0.28 },

  // Scene 6: App Showcase (1032–1299)
  { id: "s6-dues-callout-pop", src: ASSETS.sfx.pop, from: 1032 + 22, durationInFrames: 6, volume: 0.18 },
  { id: "s6-residents-whoosh", src: ASSETS.sfx.whoosh, from: 1032 + 96, durationInFrames: 12, volume: 0.28 },
  { id: "s6-residents-pop", src: ASSETS.sfx.pop, from: 1032 + 112, durationInFrames: 6, volume: 0.18 },
  { id: "s6-rooms-whoosh", src: ASSETS.sfx.whoosh, from: 1032 + 162, durationInFrames: 12, volume: 0.28 },
  { id: "s6-rooms-pop", src: ASSETS.sfx.pop, from: 1032 + 180, durationInFrames: 6, volume: 0.18 },

  // Scene 7: Final CTA (1299–End)
  { id: "s7-chime-success", src: ASSETS.sfx.chimeSuccess, from: 1299, durationInFrames: 20, volume: 0.25 },
];
