# V4 MASTER BUILD BRIEF — ATHITHI LIGHT-MODE SAAS REEL
## Visual-quality upgrade only | Timeline and voice-over are locked

Act as a senior motion designer, art director, and Remotion engineer. Build V4 of the Athithi PG & Hostel Management App launch reel. Improve visual craft, storytelling clarity, motion quality, and audio-visual polish over the supplied V4/sample specification. This is not permission to rewrite the advertisement or change its timing.

# 0. ABSOLUTE LOCKS — DO NOT CHANGE

These constraints override every other instruction.

1. **Voice-over is immutable:** use the existing `public/voice/voiceover.mp3`. Do not regenerate, rewrite, translate, shorten, extend, time-stretch, reorder, or replace it.
2. **Timeline is immutable:** exactly 1425 frames at 30 FPS (47.5 seconds).
3. **Scene boundaries are immutable:** preserve all seven scene ranges below.
4. **Narration-to-scene assignment is immutable:** keep the Telugu narration assigned to the same scene as the sample.
5. **Format is immutable:** 1080 × 1920, vertical 9:16.
6. Use the authentic app screenshots listed below. Never fabricate app UI, metrics, residents, room status, payment data, or features.
7. Keep the light-mode visual direction. No dark/neon technology aesthetic and no flat all-white canvas.
8. Create a distinct V5 composition. Keep V4 available and do not overwrite it.
9. Do not add, remove, reorder, or move scenes. Transitions must fit inside existing ranges.
10. Do not add narration, paraphrased Telugu captions, or unapproved product claims.

If any implementation choice conflicts with these locks, preserve the locks.

# 1. LOCKED TIMELINE

| Scene | Component | Global frames | Time |
|---|---|---:|---:|
| 1 | `Scene1Hook` | `0–186` | `0.0–6.2s` |
| 2 | `Scene2Problem1Rent` | `186–429` | `6.2–14.3s` |
| 3 | `Scene3Problem2Beds` | `429–654` | `14.3–21.8s` |
| 4 | `Scene4Problem34Ops` | `654–924` | `21.8–30.8s` |
| 5 | `Scene5Bridge` | `924–1032` | `30.8–34.4s` |
| 6 | `Scene6AppShowcase` | `1032–1299` | `34.4–43.3s` |
| 7 | `Scene7FinalCTA` | `1299–1425` | `43.3–47.5s` |

Total: **1425 frames / 47.5 seconds**. Use scene-local frames inside each `Sequence`, but never change global offsets or durations.

Inspect the actual duration of `public/voice/voiceover.mp3`. The sample's metadata formula is `Math.ceil(duration * 30) + 15`. Retain the existing project behavior where possible, but enforce the locked 1425-frame output. If measured audio duration conflicts with 1425 frames, do not silently alter either: report the mismatch and request direction. Voice starts at frame 0, playback speed 1.0, and the final spoken syllable must not be cut off.

# 2. V4 ART DIRECTION — “THE PREMIUM HOSTEL CONTROL EXPERIENCE”

## Creative idea

The film moves from manual operational friction to clear, confident digital control. It should feel like a premium SaaS product launch: editorial, tactile, architectural, calm, precise, and memorable. The seven scenes must share one visual language while retaining distinct visual metaphors.

## Quality targets

- One dominant focal point per moment.
- Intentional negative space; do not fill the screen unnecessarily.
- Strong typography hierarchy and mobile-first legibility.
- Tactile materials: paper, frosted glass, enamel, soft-touch cards, subtle metal, and believable contact shadows.
- Depth through layering, perspective, occlusion, and restrained parallax — not excessive blur.
- Motion with anticipation, impact, settle, and hold.
- Transitions that carry an object, shape, line, or camera movement between scenes.
- Authentic product UI is the hero during the showcase.
- Every visual element must communicate something in the narration.

## Avoid

1. Generic floating cards that merely appear one after another.
2. Excessive pills, badges, tiny labels, and decorative UI.
3. Arbitrary spinning, bouncing, and constant movement.
4. Overusing orange; reserve it for problem/attention accents.
5. Repeating the same horizontal wipe for every transition.
6. Fake phone UI, invented app data, or fabricated product metrics.
7. Tiny Telugu text or unsupported Telugu font rendering.
8. Clutter behind the headline or phone.
9. Important text in Instagram interface overlay zones.
10. Decorative motion that competes with the voice-over.

# 3. DESIGN SYSTEM

Centralize tokens in `src/v5/constants/theme.ts`.

## Canvas
- Base `#F6F8FC` cool alabaster.
- Secondary surface `#EEF2F6`.
- Elevated surface `#FFFFFF` with a fine border; never use flat white as the full-screen canvas.
- Subtle architectural dot texture or fine grain.
- Restrained ambient blue and warm-orange light fields with slow frame-driven movement.
- Optional soft vignette only if it improves focus without making the canvas dark.
- Texture must never reduce text or screenshot clarity.

## Palette
- Primary blue `#2563EB`; deep blue `#1D4ED8`; blue tint `#EFF6FF`.
- Ink `#0F172A`; body slate `#475569`; muted slate `#94A3B8`.
- Border `#E2E8F0`; soft slate surface `#EEF2F6`.
- Accent orange `#F97316`; deep orange `#EA580C`; orange tint `#FFF7ED`.
- Use green sparingly and only where the real app screenshot supports the meaning.

## Typography
- English headlines/numbers: Plus Jakarta Sans, weights 700–800.
- English supporting text: Plus Jakarta Sans, weights 400–600.
- Telugu: Noto Sans Telugu, weights 600–700.
- Use short headline line lengths and deliberate line breaks.
- Negative tracking only on large English headlines; do not force tight tracking on Telugu.
- Essential meaning must never depend on micro-labels.
- Maintain strong contrast and test at phone viewing size.

## Shape, material, and shadows
Use deliberate geometry: architectural frames, paper edges, frosted panels, circles, rails, and precise dividers. Keep corner radii consistent. Use borders and layered shadows to separate planes, not decorate every element. Shadows should share a believable light direction, with contact shadows where objects touch surfaces.

# 4. MOTION RULES

Every animated property must be deterministic and frame-driven using `useCurrentFrame()`, `spring()`, `interpolate()`, or equivalent Remotion calculations.

Never use CSS `@keyframes`, CSS `transition`, Tailwind `animate-*`, timers, random values, DOM measurements, or browser animation APIs.

Use clamped interpolation unless there is a justified reason otherwise. Apply these principles:
- **Anticipation:** small preparatory movement before a reveal.
- **Impact:** decisive contact or landing.
- **Settle:** short, controlled spring settle.
- **Hold:** leave enough stillness to read.
- **Exit:** purposeful removal, not abrupt hiding.
- **Hierarchy:** primary elements move first; supporting details follow.
- **Camera:** restrained scale/translation/perspective; no constant drift.
- **Stagger:** group related elements; do not animate every element independently.

Create reusable presets such as `softReveal`, `editorialRise`, `tactileDrop`, `paperDrag`, `cameraPush`, `focusSnap`, `brandBloom`, and `screenGlide`. Tune each to the action.

Scene boundaries are fixed. Transitions must fit inside the existing ranges and must not change narration assignment. Retain the sample's 6-frame overlap concept where appropriate, but do not force identical transitions everywhere.

# 5. SCENE-BY-SCENE V5 DIRECTION

The following are visual execution upgrades only. Preserve all sample scene content, Telugu narration, global frame ranges, and local timing.

## Scene 1 — `Scene1Hook.tsx`
**Frames 0–186 | 0.0–6.2s**

**Concept: The operational desk**

Create a premium top-down/three-quarter editorial work surface: porcelain desk plane, subtle paper grain, ledger, pen, and a few receipts arranged deliberately. Reveal the headline with a clean masked editorial motion. The ruled ledger should feel tactile, with paper thickness and fine edge shadows. At the “outdated” moment, use one decisive rubber-stamp impact: slight compression on contact, then a controlled settle. Reveal the four problem categories as a connected editorial index or four numbered tabs, not a pile of floating badges.

**Craft notes:** Separate desk and ledger layers for subtle parallax. Use a controlled camera push on the stamp impact. Align the stamp sound to contact. Hold the four labels long enough to read. Keep headline and physical props from competing.

## Scene 2 — `Scene2Problem1Rent.tsx`
**Frames 186–429 | 6.2–14.3s**

**Concept: The promise dates**

Use a premium calendar/ledger composition. Two incoming message notes appear as pinned notes or message cards; do not use WhatsApp branding or logo. Preserve the exact Telugu examples and the `5TH` / `9TH` date concept from the sample. Each physical date marker flips into place with mechanical calendar motion. The dates/statuses are the focal point. The progress meter stalls at the sample's `35% Collected`; do not add other invented financial metrics. End with the manual follow-up burden.

**Craft notes:** Clear left/right relationship between promises. Add restrained depth between message, calendar, and ledger layers. Avoid extra bubbles. Use orange only for date attention. Hold the stalled progress state long enough to read.

## Scene 3 — `Scene3Problem2Beds.tsx`
**Frames 429–654 | 14.3–21.8s**

**Concept: The floor-plan blind spot**

Build an architectural mini floor-plan, not a generic dashboard card. Show `Room 101`, `Room 102`, and `Room 103`, with individual bed modules. A resident exits with a small suitcase; the bed remains ambiguous because the information has not been updated. Show a short, controlled unknown/question state flicker — never a strobe. A new walk-in enquiry arrives as one focal event. A magnifying-glass sweep scans the plan and lands on `No Real-Time Bed Status`.

**Craft notes:** Use subtle isometric/perspective depth, but prioritize readability. Keep room outlines and bed spacing consistent. Add parallax between floor-plan base, rooms, and resident. This is a conceptual illustration, not a fake app screenshot. Do not imply that the problem scene has live status.

## Scene 4 — `Scene4Problem34Ops.tsx`
**Frames 654–924 | 21.8–30.8s**

**Concept: The paperwork pile-up**

Use a top-down editorial tabletop. Problem 3 starts with a compact expense ledger containing `Groceries`, `Vegetables`, and `Repairs`. Preserve `₹48,500` only as the sample's illustrative visual amount; do not represent it as an actual customer metric. Problem 4 introduces three document groups: `Chef Salary`, `Staff Wages`, and `Building Maintenance`. Papers accumulate in a deliberate, readable composition, not a random explosion. At the end, the pile becomes visually unmanageable and pauses under `Impossible to Track Manually`.

**Craft notes:** Slight perspective depth, restrained rotation differences, and gradually increasing stack shadow. No more than three simultaneous moving document groups. Make the expense-to-staff transition feel like one desk becoming overloaded. Hold the warning.

## Scene 5 — `Scene5Bridge.tsx`
**Frames 924–1032 | 30.8–34.4s**

**Concept: From clutter to clarity**

This is the emotional turning point: relief, not a generic logo animation. Freeze the paper clutter briefly. Draw the papers inward along controlled paths as if the chaos is being organized. A royal-blue architectural iris clears the canvas. Reveal the approved Atithi architectural `A` mark; use the actual logo asset if available and do not invent a materially different logo. Reveal `ATHITHI` with deliberate spacing and preserve `All-in-One Smart PG Manager`.

**Craft notes:** Make paper edges flow visually into the blue iris. Avoid excessive glow, particles, lens flares, or metallic 3D effects. Use a controlled spring reveal and a short logo hold. Keep logo crisp and centered.

## Scene 6 — `Scene6AppShowcase.tsx`
**Frames 1032–1299 | 34.4–43.3s**

**Concept: The product is the proof**

The real Atithi app screens are the hero. The phone and motion support the screenshots, never overpower them.

Assets:
- `public/images/dashboard_screen_1.jpg`
- `public/images/dashboard_screen_2.jpg`
- `public/images/dashboard_screen_3.jpg`
- `public/images/residents_1.jpg`
- `public/images/rooms.jpg`

Use a refined silver/titanium phone frame with believable bezel thickness and soft contact shadow. Keep the phone large enough for the screen to be recognized. Use `<Img src={staticFile('images/...')} />`, never raw `<img>`. Preserve screenshot aspect ratio; crop only when necessary. Avoid extreme perspective that makes text unreadable. Use subtle 2.5D tilt, virtual camera zoom, and focus masks. Callouts must not cover the UI area they describe. Do not add fake controls, notifications, or numbers.

**Preserve the sample's phases and timings:**

- **Phase A — Dashboard dues and revenue (local 0–96):** use `dashboard_screen_1.jpg` for dues/pending, then `dashboard_screen_2.jpg` for occupancy/month revenue. `dashboard_screen_3.jpg` may be used only if it fits the existing narration and does not alter phase timing. Preserve `Instant Dues & Overdue`.
- **Phase B — Residents (local 96–162):** use `residents_1.jpg`. Preserve `Complete Resident Profiles`.
- **Phase C — Rooms and beds (local 162–267):** use `rooms.jpg`. Preserve `Live Floor & Bed Status`. Use only status colors/labels supported by the screenshot or sample treatment.

**Craft notes:** Make phone entrance, screen transitions, and callouts one continuous demonstration. Keep phone center of gravity stable. Screen transitions should feel like in-app navigation. Use touch ripples only for meaningful interactions. Callouts should appear, settle, and hold — not float forever. Check screenshot legibility at final output size.

## Scene 7 — `Scene7FinalCTA.tsx`
**Frames 1299–1425 | 43.3–47.5s**

**Concept: A confident product signature**

The phone scales down and docks upper-center as in the sample, showing `payments_1.jpg`. Preserve `Cash & UPI Tracked` and `Zero Paperwork`. Reveal the actual Atithi logo and wordmark. Use one restrained glass sheen sweep. Preserve the CTA `Try Athithi App Today` and secondary line `Link in Description 👇`. Use one subtle heartbeat/pulse, not continuous bouncing. Keep all essential content above the bottom safe area. Do not add fake app-store badges, QR codes, phone numbers, URLs, or unapproved claims.

**Craft notes:** Treat the final frame as a finished brand end card. Align phone, logo, CTA, and supporting label to one vertical grid. CTA should be prominent but not oversized. Hold the final composition clearly through the last frame.

# 6. SOUND DESIGN — VOICE MUST REMAIN UNCHANGED

Generate the six required WAV files using `scripts/generate-sfx.mjs`:

1. `public/sfx/paper-swipe.wav` — airy crisp swipe, approx. 0.28s.
2. `public/sfx/ui-pop.wav` — soft rounded pop, approx. 0.10s.
3. `public/sfx/alert-thud.wav` — muted tactile double-thump, approx. 0.22s.
4. `public/sfx/counter-click.wav` — clean mechanical tick, approx. 0.04s.
5. `public/sfx/brand-swell.wav` — smooth harmonic swell/chime, approx. 0.75s.
6. `public/sfx/cta-sparkle.wav` — optimistic two-note chime, approx. 0.55s.

Use SFX only for meaningful contact, state change, reveal, or transition. Align transients to visual contact frames. Do not mask Telugu syllables. Do not click every tiny element. Add background music only if a licensed track is already available or can be sourced with verified usage rights; otherwise do not invent a music asset.

Voice volume remains 1.0. Use sample SFX volumes as starting points, then listen and adjust:
- paper swipe 0.26
- brand swell 0.26
- UI pop 0.18
- alert thud 0.18
- counter click 0.18
- CTA sparkle 0.24

Prevent clipping. Inspect peaks and listen to the entire mix. A few well-timed effects are more premium than constant sound.

Cue SFX to the sample's visual events:
- Scene 1: opening reveal, paper movement, stamp contact, problem index.
- Scene 2: message arrival, calendar flips, progress stall.
- Scene 3: resident exit, unknown bed status, enquiry arrival, focus sweep.
- Scene 4: expense rows, paper accumulation, staff documents, warning.
- Scene 5: paper pull-in, iris expansion, logo reveal.
- Scene 6: phone entrance, meaningful screen navigation, selected callouts.
- Scene 7: phone docking, brand lockup, CTA chime.

# 7. TECHNICAL IMPLEMENTATION

Inspect the repository before editing. Create V5 in a separate namespace, preferably `src/v5/`, and register a new composition ID such as `AthithiReelV5`. Keep V4 intact.

Suggested structure (adapt to repository conventions; do not duplicate existing reusable components):

```text
src/
  v5/
    AthithiReelV5.tsx
    scenes/
      Scene1Hook.tsx
      Scene2Problem1Rent.tsx
      Scene3Problem2Beds.tsx
      Scene4Problem34Ops.tsx
      Scene5Bridge.tsx
      Scene6AppShowcase.tsx
      Scene7FinalCTA.tsx
    components/
      LightCanvasBackground.tsx
      PhoneFrameLight.tsx
      PaperStack.tsx
      CalendarDateFlip.tsx
      FloorPlan.tsx
      BrandMark.tsx
      SceneTransition.tsx
    constants/
      theme.ts
      timeline.ts
      motion.ts
    utils/
      audio.ts
      animation.ts
```

Use `<Sequence>` with exact scene offsets/durations. Use the project's established Remotion audio approach for voice and SFX. Use `staticFile()` for public assets and `<Img>` for images. Keep `calculateMetadata` behavior consistent with the source project while enforcing the locked frame count; report any duration conflict. Avoid unnecessary dependencies and component duplication. Use `pnpm` only.

Design for the fixed vertical canvas:
- Keep the main focal area in a comfortable central region.
- Keep essential bottom content at least 260 px above the bottom edge.
- Keep important top content clear of platform overlays.
- Do not shrink everything to fit excessive content.
- Prioritize mobile legibility over desktop density.

# 8. REQUIRED QA BEFORE DELIVERY

## Timeline and narration
- [ ] Output is 1080 × 1920 at 30 FPS.
- [ ] Total is exactly 1425 frames.
- [ ] All seven scene boundaries match the locked table.
- [ ] Original `public/voice/voiceover.mp3` is used.
- [ ] Voice starts at frame 0 and playback speed is 1.0.
- [ ] No spoken words/syllables are cut off.
- [ ] No scene has shifted.
- [ ] No new narration has been added.

## Visuals
- [ ] Porcelain/light-mode canvas; not flat white or dark.
- [ ] Clear mobile-first hierarchy.
- [ ] Each scene has a distinct visual metaphor.
- [ ] No generic card parade or visual clutter.
- [ ] No excessive glow, blur, particles, or random motion.
- [ ] Typography and Telugu glyphs render correctly.
- [ ] Real screenshots used; no invented UI/data.
- [ ] Product UI remains legible.
- [ ] CTA is inside the safe area.

## Motion and audio
- [ ] All animation is deterministic and frame-driven.
- [ ] No CSS keyframes, transitions, or Tailwind animate utilities.
- [ ] Major visual impacts align with SFX.
- [ ] SFX do not mask narration.
- [ ] No clipping or abrupt audio cuts.
- [ ] Final frame holds the brand and CTA clearly.

## Build and render
- [ ] Run `pnpm exec tsc --noEmit`; fix all errors.
- [ ] Run the repository lint command if configured.
- [ ] Run `node scripts/generate-sfx.mjs`.
- [ ] Confirm all six WAV files exist.
- [ ] Preview representative stills from every scene.
- [ ] Render the complete V5 composition.
- [ ] Watch the full render and listen to the complete audio.
- [ ] Confirm V4 remains available and unchanged.

## Final deliverables
1. V5 composition ID and exact render command.
2. Rendered MP4.
3. Files created/modified.
4. Confirmation of frame count and scene boundaries.
5. Confirmation that the original voice-over was used unchanged.
6. Any unresolved asset, font, or audio-license limitations.

# 9. FINAL AGENT INSTRUCTION

**Improve the craft, not the content.** The supplied sample defines the voice-over, scene order, timing, core visuals, and product claims. V5 must preserve those exactly.

Make the reel more premium through art direction, composition, material realism, motion choreography, typography, transitions, screenshot presentation, and sound synchronization. Do not add complexity for its own sake. Every movement must clarify the story or increase product trust.

When in doubt: preserve the timeline, preserve the original Telugu voice-over, preserve the real screenshots, prefer clarity over decoration, prefer a few excellent animations over many average ones, and keep V4 intact.
