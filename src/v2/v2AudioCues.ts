export type V2SfxCue = {
  id: string;
  src: string;
  from: number; // global frame @ 30 FPS
  durationInFrames: number;
  volume: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
};

// Carefully ducked, voice-led SFX cue sheet aligned to V2 visual events
export const V2_SFX_CUES: V2SfxCue[] = [
  // Scene 1: Opening Hook (0–270)
  { id: "s1-opening-impact", src: "audio/v2/sfx/opening-impact.wav", from: 0, durationInFrames: 27, volume: 0.22 },
  { id: "s1-light-switch", src: "audio/v2/sfx/light-switch.wav", from: 12, durationInFrames: 4, volume: 0.18 },
  { id: "s1-disrupt-swish", src: "audio/v2/sfx/paper-swish.wav", from: 105, durationInFrames: 10, volume: 0.15 },
  { id: "s1-rent-stamp", src: "audio/v2/sfx/paper-stamp.wav", from: 120, durationInFrames: 9, volume: 0.20 },
  { id: "s1-vacancy-door", src: "audio/v2/sfx/door-open-close.wav", from: 150, durationInFrames: 17, volume: 0.14 },
  { id: "s1-expense-print", src: "audio/v2/sfx/receipt-printer.wav", from: 180, durationInFrames: 20, volume: 0.14 },
  { id: "s1-staff-note", src: "audio/v2/sfx/notification-soft.wav", from: 210, durationInFrames: 14, volume: 0.12 },

  // Scene 2: Rent Chaos (270–826)
  { id: "s2-ledger-slam", src: "audio/v2/sfx/paper-stamp.wav", from: 270, durationInFrames: 9, volume: 0.20 },
  { id: "s2-markers-rustle", src: "audio/v2/sfx/paper-rustle-stack.wav", from: 315, durationInFrames: 18, volume: 0.15 },
  { id: "s2-count-50", src: "audio/v2/sfx/success-chime.wav", from: 390, durationInFrames: 23, volume: 0.10 },
  { id: "s2-nov5-flip", src: "audio/v2/sfx/calendar-flip.wav", from: 450, durationInFrames: 7, volume: 0.20 },
  { id: "s2-promise-1", src: "audio/v2/sfx/notification-soft.wav", from: 498, durationInFrames: 14, volume: 0.13 },
  { id: "s2-nov9-flip", src: "audio/v2/sfx/calendar-flip.wav", from: 570, durationInFrames: 7, volume: 0.18 },
  { id: "s2-promise-2", src: "audio/v2/sfx/notification-soft.wav", from: 600, durationInFrames: 14, volume: 0.13 },
  { id: "s2-register-unfold", src: "audio/v2/sfx/register-pages.wav", from: 690, durationInFrames: 26, volume: 0.21 },
  { id: "s2-paper-wipe", src: "audio/v2/sfx/paper-swish.wav", from: 765, durationInFrames: 10, volume: 0.18 },

  // Scene 3: Vacancy Mystery (826–1236)
  { id: "s3-corridor-in", src: "audio/v2/sfx/corridor-whoosh.wav", from: 826, durationInFrames: 19, volume: 0.16 },
  { id: "s3-resident-door", src: "audio/v2/sfx/door-open-close.wav", from: 900, durationInFrames: 17, volume: 0.19 },
  { id: "s3-suitcase", src: "audio/v2/sfx/suitcase-roll.wav", from: 930, durationInFrames: 29, volume: 0.14 },
  { id: "s3-note-drop", src: "audio/v2/sfx/paper-swish.wav", from: 975, durationInFrames: 10, volume: 0.12 },
  { id: "s3-new-visitor-door", src: "audio/v2/sfx/door-open-close.wav", from: 1020, durationInFrames: 17, volume: 0.14 },
  { id: "s3-search-whoosh", src: "audio/v2/sfx/corridor-whoosh.wav", from: 1080, durationInFrames: 19, volume: 0.14 },
  { id: "s3-exit-whip", src: "audio/v2/sfx/final-whoosh.wav", from: 1218, durationInFrames: 21, volume: 0.18 },

  // Scene 4: Expense & Staff Overload (1236–1944)
  { id: "s4-thermal-print", src: "audio/v2/sfx/receipt-printer.wav", from: 1260, durationInFrames: 20, volume: 0.14 },
  { id: "s4-veg-drop", src: "audio/v2/sfx/grocery-drop.wav", from: 1320, durationInFrames: 10, volume: 0.16 },
  { id: "s4-grocery-drop", src: "audio/v2/sfx/grocery-drop.wav", from: 1380, durationInFrames: 10, volume: 0.15 },
  { id: "s4-wrench-clink", src: "audio/v2/sfx/tool-clink.wav", from: 1440, durationInFrames: 12, volume: 0.17 },
  { id: "s4-chef-envelope", src: "audio/v2/sfx/envelope-slide.wav", from: 1530, durationInFrames: 11, volume: 0.16 },
  { id: "s4-worker-notes", src: "audio/v2/sfx/paper-rustle-stack.wav", from: 1590, durationInFrames: 18, volume: 0.15 },
  { id: "s4-maint-stamp", src: "audio/v2/sfx/paper-stamp.wav", from: 1650, durationInFrames: 9, volume: 0.15 },
  { id: "s4-overload-rustle", src: "audio/v2/sfx/paper-rustle-stack.wav", from: 1770, durationInFrames: 18, volume: 0.19 },
  { id: "s4-funnel-reverse", src: "audio/v2/sfx/paper-freeze-reverse.wav", from: 1890, durationInFrames: 26, volume: 0.18 },

  // Scene 5: World Transformation / Atithi Reveal (1944–2092)
  { id: "s5-transform-rise", src: "audio/v2/sfx/transformation-rise.wav", from: 1944, durationInFrames: 38, volume: 0.24 },
  { id: "s5-brand-impact", src: "audio/v2/sfx/brand-reveal-impact.wav", from: 1980, durationInFrames: 42, volume: 0.26 },
  { id: "s5-wordmark-chime", src: "audio/v2/sfx/success-chime.wav", from: 2010, durationInFrames: 23, volume: 0.15 },

  // Scene 6: Product Control Room (2092–2588)
  { id: "s6-open-ui", src: "audio/v2/sfx/ui-transition-soft.wav", from: 2092, durationInFrames: 10, volume: 0.16 },
  { id: "s6-focus-dues", src: "audio/v2/sfx/ui-focus-tick.wav", from: 2170, durationInFrames: 4, volume: 0.11 },
  { id: "s6-to-residents", src: "audio/v2/sfx/ui-transition-soft.wav", from: 2200, durationInFrames: 10, volume: 0.13 },
  { id: "s6-to-rooms", src: "audio/v2/sfx/ui-transition-soft.wav", from: 2300, durationInFrames: 10, volume: 0.13 },
  { id: "s6-focus-beds", src: "audio/v2/sfx/ui-focus-tick.wav", from: 2400, durationInFrames: 4, volume: 0.10 },
  { id: "s6-unified-chime", src: "audio/v2/sfx/success-chime.wav", from: 2520, durationInFrames: 23, volume: 0.14 },

  // Scene 7: Final Download CTA (2588–End)
  { id: "s7-final-whoosh", src: "audio/v2/sfx/final-whoosh.wav", from: 2588, durationInFrames: 21, volume: 0.16 },
  { id: "s7-logo-impact", src: "audio/v2/sfx/brand-reveal-impact.wav", from: 2598, durationInFrames: 42, volume: 0.21 },
  { id: "s7-cta-chime", src: "audio/v2/sfx/success-chime.wav", from: 2640, durationInFrames: 23, volume: 0.16 },
];
