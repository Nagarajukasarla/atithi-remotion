# `remotion-video-gen.md` — AthithiReel Complete Frame-by-Frame Technical Specification

> **Purpose:** This document is the single source of truth for the `AthithiReel` Remotion composition. It maps **every scene, every visual beat, every animation delay, every duration, every exact frame number (global & local), and every `MM:SS:FF` timestamp** at `30 FPS`.
>
> **For AI Coding Agents:** Read **Section 10 (Surgical Edit Guardrails)** before modifying any file. When asked to change a specific frame, element, text, delay, or visual inside one scene, edit **only** that scene's local constant/JSX and **never** modify `TIMELINE` start/duration values or other scenes unless the user explicitly asks to shift scene boundaries.

---

## 1. Global Composition Configuration

| Property | Value | Source File |
| --- | --- | --- |
| **Composition ID** | `AthithiReel` | `src/Root.tsx` |
| **Resolution** | `1080 × 1920` (9:16 vertical reel) | `src/constants/timeline.ts` (`VIDEO`) |
| **Frame Rate** | `30 FPS` (`1 sec = 30 frames`, `0.10 sec = 3 frames`) | `src/constants/timeline.ts` (`VIDEO.fps`) |
| **Timecode Notation** | `MM:SS:FF` (at `30 FPS`, `FF` runs `00–29`) | — |
| **Default Duration Fallback** | `1350` frames (`45.0s`) | `VIDEO.defaultDurationInFrames` |
| **Dynamic Duration Formula** | `Math.ceil(audioDurationInSeconds * 30) + 15` (`+0.5s` tail buffer) | `src/Root.tsx` (`calculateAthithiMetadata`) |
| **Actual Audio Duration** | `~01:30` (`~2700` frames; with `+15` tail ≈ **`2715–2745` frames**) | `public/voice/voiceover.mp3` |
| **Master Transition Overlap** | `9` frames (`0.30s`) | `VIDEO.transitionFrames` |
| **Root Offset (Studio edit)** | `style={{ translate: "-3px 0px" }}` on `<AbsoluteFill>` *(preserve unless asked)* | `src/AthithiReel.tsx` |
| **Audio Component** | `<Audio src={staticFile("voice/voiceover.mp3")} />` (from `remotion`) | `src/AthithiReel.tsx` |
| **Image Rule** | Always `<Img src={staticFile(...)} />` (from `remotion`), never raw `<img>` | All scenes |
| **Animation Rule** | **100% frame-driven** via `useCurrentFrame()`, `interpolate(..., { extrapolateLeft: "clamp", extrapolateRight: "clamp" })`, and `spring()`. **Zero CSS `@keyframes` / transitions / Tailwind `animate-*`.** | All scenes |

### Fonts (`src/constants/timeline.ts`)
- **`FONTS.display`**: `Montserrat` (Google Font via `@remotion/google-fonts/Montserrat`, weights `600, 700, 800, 900`, subset `latin`).
- **`FONTS.telugu`**: `Noto Sans Telugu` (Google Font via `@remotion/google-fonts/NotoSansTelugu`, weights `600, 700`, subset `telugu`).

### Spring Presets (`SPRING_CONFIGS` in `src/constants/timeline.ts`)
| Preset | Config |
| --- | --- |
| `snappy` | `{ damping: 14, stiffness: 190, mass: 0.8 }` |
| `bouncy` | `{ damping: 11, stiffness: 165, mass: 0.75 }` |
| `smooth` | `{ damping: 20, stiffness: 120, mass: 0.9 }` |
| `heavy` | `{ damping: 16, stiffness: 110, mass: 1.15 }` |

### Color Palette (`COLORS` in `src/constants/timeline.ts`)
- Background: `bg: "#0B0D14"`, `bgElevated: "#111524"`
- Surfaces: `glass: "rgba(18, 22, 36, 0.78)"`, `glassStrong: "rgba(15, 19, 32, 0.90)"`
- Borders: `glassBorder: "rgba(255, 255, 255, 0.11)"`, `glassBorderWarm: "rgba(245, 158, 11, 0.35)"`, `glassBorderIndigo: "rgba(99, 102, 241, 0.42)"`
- Accents: `amber: "#F59E0B"`, `goldLight: "#FDE68A"`, `goldMid: "#FBBF24"`, `goldDark: "#B45309"`, `red: "#EF4444"`, `redSoft: "#FCA5A5"`, `redDark: "#7F1D1D"`, `indigo: "#6366F1"`, `indigoDeep: "#4F46E5"`, `indigoSoft: "#A5B4FC"`, `emerald: "#10B981"`, `emeraldSoft: "#6EE7B7"`
- Text: `white: "#F8FAFC"`, `muted: "#94A3B8"`, `dim: "#64748B"`

### Assets (`public/`)
- Audio: `public/voice/voiceover.mp3` (`VOICEOVER_SRC = "voice/voiceover.mp3"`)
- Images (all `591 × 1280`, exact aspect ratio `0.4617` ≈ phone screen):
  - `APP_SCREENSHOTS.dashboard1`: `"images/dashboard_screen_1.jpg"` *(used in Scene 6)*
  - `APP_SCREENSHOTS.dashboard2`: `"images/dashboard_screen_2.jpg"` *(used in Scene 6)*
  - `APP_SCREENSHOTS.residents1`: `"images/residents_1.jpg"` *(used in Scene 6)*
  - `APP_SCREENSHOTS.rooms`: `"images/rooms.jpg"` *(used in Scene 6)*
  - `APP_SCREENSHOTS.payments1`: `"images/payments_1.jpg"` *(not currently rendered; removed from Scene 7 per user request)*

---

## 2. Master Timeline Overview (30 FPS)

All `<Sequence>` bounds are driven strictly by `TIMELINE` in `src/constants/timeline.ts`.

| # | Scene Component | `<Sequence from>` | `TIMELINE.duration` | `<Sequence durationInFrames>` | Global Frame Window | Timestamp (`MM:SS:FF`) | On-Screen Duration | Synced Telugu Voiceover Segment |
| --- | --- | ---: | ---: | ---: | --- | --- | ---: | --- |
| BG | `TechBackground` | `0` | Full comp | Full comp | `0 – End` | `00:00:00 – End` | Full video | Persistent background across entire video |
| 1 | `Scene1Hook` | `0` | `270` | `270 + 9 = 279` | `0 – 270` *(fade out `268–279`)* | `00:00:00 – 00:09:00` | `9.00s` | *"PG లేదా హాస్టల్ నడుపుతున్నారా? అయితే ప్రతి నెలా మీకు ఈ నాలుగు తలనొప్పులు తప్పవు!"* |
| 2 | `Scene2Problem1Rent` | `270` | `556` | `556 + 9 = 565` | `270 – 826` *(fade out `824–835`)* | `00:09:00 – 00:27:16` | `18.53s` | *"మొదటిది రెంట్ కలెక్షన్. మీ హాస్టల్లో ఓ 50 బెడ్లు ఉన్నాయనుకోండి. ఒకరు 'అన్నా, 5వ తారీఖు ఇస్తా' అంటారు, ఇంకొకరు '9వ తారీఖు ఇస్తా' అంటారు. ఇక ప్రతి ఒక్కరి దగ్గర రిజిస్టర్ పట్టుకొని తిరగడమే సరిపోతుంది."* |
| 3 | `Scene3Problem2Beds` | `826` | `410` | `410 + 9 = 419` | `826 – 1236` *(fade out `1234–1245`)* | `00:27:16 – 00:41:06` | `13.67s` | *"రెండోది ఖాళీ బెడ్ల అప్‌డేట్. ఎవరైనా రూమ్ ఖాళీ చేసి వెళ్ళిపోతే ఆ విషయం వెంటనే తెలియదు. తీరా కొత్తవాళ్ళు అడ్మిషన్ కోసం వస్తే, ఏ బెడ్ ఖాళీగా ఉందో వెతుక్కోవాల్సి వస్తుంది."* |
| 4 | `Scene4Problem34Ops` | `1236` | `708` | `708 + 9 = 717` | `1236 – 1944` *(fade out `1942–1953`)* | `00:41:06 – 01:04:24` | `23.60s` | *"మూడోది రోజువారీ ఖర్చులు. కూరగాయలు, కిరాణా, చిన్న చిన్న రిపేర్ల లెక్కలు. ఇక నాలుగోది స్టాఫ్ మేనేజ్‌మెంట్—చెఫ్ శాలరీ, వర్కర్ల జీతాలు, బిల్డింగ్ మెయింటెనెన్స్... ఇవన్నీ గుర్తుపెట్టుకోవడం అంటే మామూలు విషయం కాదు."* |
| 5 | `Scene5Bridge` | `1944` | `148` | **`148`** *(no `+9` tail)* | `1944 – 2092` *(0.6s fade out `2074–2092`)* | `01:04:24 – 01:09:22` | `4.93s` | *"ఈ తలనొప్పులన్నింటికీ మనకున్న ఒకే ఒక్క బెస్ట్ ఆప్షన్—'అతిథి' యాప్!"* |
| 6 | `Scene6AppShowcase` | `2092` | `496` | `496 + 9 = 505` | `2092 – 2588` *(fade out `2586–2597`)* | `01:09:22 – 01:26:08` | `16.53s` | *"యాప్ ఓపెన్ చేయగానే మొదటి స్క్రీన్‌లోనే ఎవరి దగ్గర ఎంత పెండింగ్ మరియు ఓవర్‌డ్యూ బ్యాలెన్స్, ప్రతి ఒక్కరి పూర్తి వివరాలు, ఇంకా ఫ్లోర్ల వారీగా ఏ రూమ్‌లో ఎన్ని బెడ్లు ఖాళీగా ఉన్నాయి, ఏవి ఫుల్ అయ్యాయో అన్న ఇన్ఫర్మేషన్ అంతా మీ చేతిలోనే ఉంటుంది."* |
| 7 | `Scene7FinalCTA` | `2588` | Dynamic | `max(120, durationInFrames - 2588)` | `2588 – End` | `01:26:08 – End` | `~5s+` (to end of audio) | *"ఇంకెందుకు ఆలస్యం? ఇప్పుడే 'అతిథి' యాప్ డౌన్‌లోడ్ చేసుకోండి!"* |

> **Formula:** `Global Frame = Scene Sequence from + Local Frame`. Inside each scene component, `useCurrentFrame()` returns the **Local Frame** starting at `0`.

---

## 3. Persistent Layer — `TechBackground.tsx`

- **File:** `src/components/TechBackground.tsx`
- **Active Range:** Global frames `0 – End` (`00:00:00 – End`)
- **Frame-Driven Behavior:**
  - Deep charcoal `#0B0D14` base with radial depth gradient (`#171B2C → #0D101B → #07080D`).
  - **Ambient Theme Blend (`solutionBlend`)**: Smoothly interpolates `0 → 1` over global frames **`1929 – 1989`** (`TIMELINE.scene5Bridge.start - 15` to `+ 45`, i.e., `01:04:09 – 01:06:09`). Shifts top glow and floor grid color from warm amber/crimson (Problem Acts 1–4) to royal indigo/gold (Solution Acts 5–7).
  - **Rotating Volumetric Radial Light Rays**: `rotate` interpolates `-14deg → 34deg` over frames `0 – 2700`.
  - **Upper Dot Matrix**: Static `54×54` subtle radial dots with linear vertical fade mask.
  - **Floor Perspective Grid**: `perspective(680px) rotateX(68deg)`, grid opacity `0.28`, scrolls continuously via `(frame * 1.15) % 88` (`88×88` cell size).
  - **Floating Dust Particles**: `34` deterministic seeded particles drifting upward continuously with sinusoidal X sway and opacity twinkle.
  - **Ambient Pulse**: `0.88 + Math.sin(frame * 0.045) * 0.12`.
  - **Vignette**: Soft dark radial edge framing.

---

## 4. Scene 1 — `Scene1Hook.tsx` (`00:00:00 – 00:09:00`)

- **File:** `src/components/Scene1Hook.tsx`
- **Sequence Bounds:** `from = 0`, `duration = 270`, rendered `279` frames (includes `9`-frame overlap).
- **Local vs Global:** Identical (`local === global`).

### Exact Element Schedule

| Element | Local / Global Frame | Timestamp (`MM:SS:FF`) | Delay / Trigger | Animation & Behavior | Visible Until | On-Screen Duration |
| --- | --- | --- | --- | --- | --- | ---: |
| Top Pill Badge (`@athithi.app • 4 PROBLEMS`) | `0 → ~18` | `00:00:00 – 00:00:18` | `0` | `spring(snappy)` drops from `y: -40`, scales `0.85 → 1` | `279` | `9.30s` |
| 3D Extruded Headline (`PG` / `OWNERS!`) | `8 → ~28` | `00:00:08 – 00:00:28` | `8` | `spring(bouncy)` drops from `y: -120`, scales `0.76 → 1` (gold/white 7-layer extrusion) | `279` | `9.03s` |
| Subtitle (`Facing these daily tensions?` / `ప్రతి నెలా ఇదే సమస్య!`) | `20 → 36` | `00:00:20 – 00:01:06` | `20` | `interpolate` opacity `0 → 1`, `translateY: 18 → 0` | `279` | `8.63s` |
| PG Hostel Building SVG (`PG HOSTEL`, 3×3 lit windows) + Radar Rings | `26 → ~52` | `00:00:26 – 00:01:22` | `26` | `spring(smooth)` scales `0 → 1`; floats continuously `sin(frame * 0.08) * 7px`; 2 expanding radar pulse rings (`60f` cycle) | `279` | `8.43s` |
| **Badge 1: `RENT`** (`Wallet`, Red, `x: -315, y: -175`) | `60` | `00:02:00` | `WARNING_BADGES[0].delay = 60` | `spring(bouncy)` pops out + animated dashed SVG connector line. Spotlight glow peaks `60–96` (`+0.09` scale boost) | `279` | `7.30s` |
| **Badge 2: `EMPTY BED`** (`BedDouble`, Amber, `x: 315, y: -145`) | `96` | `00:03:06` | `WARNING_BADGES[1].delay = 96` | `spring(bouncy)` pops out + dashed connector line. Spotlight glow peaks `96–132` | `279` | `6.10s` |
| **Badge 3: `EXPENSES`** (`IndianRupee`, Amber, `x: -305, y: 165`) | `132` | `00:04:12` | `WARNING_BADGES[2].delay = 132` | `spring(bouncy)` pops out + dashed connector line. Spotlight glow peaks `132–164` | `279` | `4.90s` |
| **Badge 4: `SALARIES`** (`Users`, Red, `x: 305, y: 185`) | `164` | `00:05:14` | `WARNING_BADGES[3].delay = 164` | `spring(bouncy)` pops out + dashed connector line. Spotlight glow peaks `164–196` | `279` | `3.83s` |
| Bottom Teaser Pill (`LET'S BREAK THEM DOWN →`) | `176 → 192` | `00:05:26 – 00:06:12` | `176` | `interpolate` opacity `0 → 1`, `translateY: 24 → 0` | `279` | `3.43s` |
| All 4 Badges Hold Together | `196 – 268` | `00:06:16 – 00:08:28` | — | Gentle unified floating bob + window light twinkle + pulse | `268` | `2.40s` |
| Scene 1 Exit Fade | `268 → 279` | `00:08:28 – 00:09:09` | `totalDur - 11` | Opacity `1 → 0`, scale `1 → 0.92`, `translateY: 0 → -40px` | `279` | `0.37s` |

---

## 5. Scene 2 — `Scene2Problem1Rent.tsx` (`00:09:00 – 00:27:16`)

- **File:** `src/components/Scene2Problem1Rent.tsx`
- **Helper Component:** `src/components/EscapingHuman2D.tsx`
- **Sequence Bounds:** `from = 270`, `duration = 556`, rendered `565` frames (`+9` overlap).
- **Important Rules Active:**
  - **NO** `UNTRACKED DUES` bottom summary card (removed).
  - **`MANUAL REGISTER`** stays completely **hidden (`opacity: 0`)** until local frame `427` (`00:23:07`).

### Exact Element & Constant Schedule

| Element / Constant | Local Frame | Global Frame | Timestamp (`MM:SS:FF`) | Delay / Trigger | Animation & Behavior | Visible Until (Global) | On-Screen Duration |
| --- | ---: | ---: | --- | --- | --- | --- | ---: |
| Scene Enter Cross-Fade | `0 → 10` | `270 → 280` | `00:09:00 – 00:09:10` | `0` | Opacity `0 → 1` | — | `0.33s` |
| Watermark `"1"` + `PROBLEM 1` Red Pill | `0 → ~18` | `270 → 288` | `00:09:00 – 00:09:18` | `0` | `spring(snappy)` scale `0.75 → 1`, drop from `y: -30` | `835` | `18.83s` |
| **`RENT COLLECTION`** 3D Headline | `2 → ~24` | `272 → 294` | `00:09:02 – 00:09:24` | `frame - 3` | Delayed pop-up: opacity `0 → 1` (`2–16`), `spring(bouncy)` scale `0.86 → 1` | `835` | `18.77s` |
| 50-Bed Grid Container (`0 / 50`) | `0` | `270` | `00:09:00` | `0` | Shows empty faint slots immediately | `835` | `18.83s` |
| **Bed #1 → Bed #50 One-by-One Printing** (`BED_START_FRAME = 18`, `FRAMES_PER_BED = 3`) | `18 → 165` | `288 → 435` | `00:09:18 – 00:14:15` | `18 + i * 3` | Each bed pops in individually (`spring`, neutral slate). Live pill counts `1 / 50 → 50 / 50`. Bed `#i` appears at global `288 + i * 3`. | `835` | Prints over `4.90s`; all stay visible |
| **`5 NOV` `PENDING` Card** (`NOV_5_FRAME = 228`) + Grid Color Reveal | `228` | `498` | `00:16:18` *(16.6s)* | `frame - 228` | `spring(bouncy)` pops tilted `-8deg` red calendar card. Simultaneously switches all 50 beds from slate to scattered Paid (green) / Late (amber) / Due (red blinking) colors. | `835` | `11.23s` |
| **2D Escaping Human #1** (`HUMAN_1_START = 246`, `HUMAN_1_END = 297`) | `246 → 297` | `516 → 567` | `00:17:06 – 00:18:27` *(~18.9s)* | `EscapingHuman2D` | Indigo shirt (`#6366F1`), red accent, walks/escapes **right** touching head with sweat drop + bubble **`"5వ తారీఖు ఇస్తా అన్నా!"`** / `"AVOIDING RENT..."`. Quick fade-in `6f`, fade-out last `8f`. | `571` *(hard unmount at `> endFrame + 4`)* | `1.70s` |
| **`9 NOV` `PENDING` Card** (`NOV_9_FRAME = 312`) | `312` | `582` | `00:19:12` | `frame - 312` | `spring(bouncy)` pops tilted `+8deg` amber-header calendar card with red `PENDING` tag. | `835` | `8.43s` |
| **2D Escaping Human #2** (`HUMAN_2_START = 330`, `HUMAN_2_END = 369`) | `330 → 369` | `600 → 639` | `00:20:00 – 00:21:09` | `EscapingHuman2D` | Amber shirt (`#F59E0B`), amber accent, walks/escapes **left** touching head + bubble **`"9వ తారీఖు ఇస్తా అన్నా!"`** / `"AVOIDING RENT..."`. | `643` *(hard unmount at `> endFrame + 4`)* | `1.30s` |
| **`MANUAL REGISTER`** Icon + Sparks + **Hectic Banner** (`REGISTER_FRAME = 427`) | `427` | `697` | `00:23:07` | `frame - 427` | `spring(bouncy)` pops center book/register between `5 NOV` & `9 NOV`, shaking intensely (`shakeX ±11px`, `shakeY ±4px`, `shakeRot ±7deg`) with pulsing `Zap` sparks. Bottom banner fades in (`433–449`): **`HECTIC REGISTER TRACKING!`** / **`రిజిస్టర్ పట్టుకొని తిరగడమే సరిపోతుంది!`** | `835` | `4.60s` |
| Scene 2 Exit Fade | `554 → 565` | `824 → 835` | `00:27:14 – 00:27:25` | `totalDur - 11` | Opacity `1 → 0`, `translateX: 0 → -70px`, scale `1 → 0.95` | `835` | `0.37s` |

### `EscapingHuman2D` Props (`src/components/EscapingHuman2D.tsx`)
- `frame`, `startFrame`, `endFrame`: local frame coordinates inside `Scene2Problem1Rent`.
- `bubbleText`: Telugu string inside speech bubble.
- `shirtColor`, `accentColor`: hex colors.
- `direction`: `"right"` (walks `x: -110 → +180`) or `"left"` (flips horizontally `scaleX(-1)`, walks `x: +110 → -180`).
- Walk cycle uses `frame * 0.42`, head scratch uses `Math.sin(frame * 0.55) * 6`, sweat drop loops every `22px`.

---

## 6. Scene 3 — `Scene3Problem2Beds.tsx` (`00:27:16 – 00:41:06`)

- **File:** `src/components/Scene3Problem2Beds.tsx`
- **Sequence Bounds:** `from = 826`, `duration = 410`, rendered `419` frames (`+9` overlap).
- **Text Naming Rule:** Uses **`EMPTY BED`** (never `KHAALI BED`).

### Exact Element & Constant Schedule

| Element / Constant | Local Frame | Global Frame | Timestamp (`MM:SS:FF`) | Delay / Trigger | Animation & Behavior | Visible Until (Global) | On-Screen Duration |
| --- | ---: | ---: | --- | --- | --- | --- | ---: |
| Scene Enter Cross-Fade | `0 → 10` | `826 → 836` | `00:27:16 – 00:27:26` | `0` | Opacity `0 → 1`, slides `translateX: 60 → 0` | — | `0.33s` |
| **Text-Only Intro** (`PROBLEM 2`, **`EMPTY BED UPDATE`**, subtitle, Watermark `"2"`) | `0 → 44` | `826 → 870` | `00:27:16 – 00:29:00` | `0` | `spring(snappy)` enters title; **30-day grid is completely hidden** (`opacity: 0`) | `1245` | `13.97s` |
| `1 BED • 30 DAYS` Scanner Pill | `18` | `844` | `00:28:04` | `frame - 18` | `spring(bouncy)` scales in; `ScanSearch` icon gently rocks | `1245` | `13.37s` |
| **30-Day Occupancy Matrix** (`GRID_START_FRAME = 45`, `6×5` days `01–30`) + Laser Scanner | `45` | `871` | `00:29:01` | `frame - 45` | Card springs up from `y: +40`; each cell staggers `0.9f`; cells blink pseudo-randomly every `6f` between red `X`, amber `?`, and idle `—`; horizontal laser scanner sweeps vertically (`1.45% / frame`) | `1245` | `12.47s` |
| **Pop-Out Red `X` Box (`Day 08`)** (`POP_X_INDEX = 7`, `POP_X_FRAME = 101`) | `101` | `927` | `00:30:27` | `frame - 101` | Locks cell `08` to red `X`, pops to `zIndex: 20`, scales `+34%` (`spring(bouncy)`), rotates `-4deg`, white border, glowing red shadow, tiny bottom pill **`FULL?`** | `1245` | `10.60s` |
| **Pop-Out Amber `?` Box (`Day 16`)** (`POP_Q_INDEX = 15`, `POP_Q_FRAME = 104`) | `104` | `930` | `00:31:00` *(+`0.10s` = +`3f` after `X`)* | `frame - 104` | Locks cell `16` to amber `?`, pops to `zIndex: 20`, scales `+34%`, rotates `+4deg`, white border, glowing amber shadow, tiny bottom pill **`EMPTY?`** *(spaced cleanly away from Day `08`)* | `1245` | `10.50s` |
| **New Admission Blocked Strip** (`NEW_ADMISSION_FRAME = 224`) | `224` | `1050` | `00:35:00` | `frame - 224` | `spring(bouncy)` slides in bottom card: `UserPlus` icon + **`NEW ADMISSION?`** / **`ఏ బెడ్ ఖాళీగా ఉందో తెలియదు!`** + red **`X NO UPDATE`** badge. Horizontal rejection shake (`±9px`) begins at `local 234` | `1245` | `6.50s` |
| Scene 3 Exit Fade | `408 → 419` | `1234 → 1245` | `00:41:04 – 00:41:15` | `totalDur - 11` | Opacity `1 → 0`, `translateX: 0 → -60px`, scale `1 → 0.95` | `1245` | `0.37s` |

---

## 7. Scene 4 — `Scene4Problem34Ops.tsx` (`00:41:06 – 01:04:24`)

- **File:** `src/components/Scene4Problem34Ops.tsx`
- **Helper Component:** `src/components/StressedOwner2D.tsx`
- **Sequence Bounds:** `from = 1236` (`41.2s`), `duration = 708`, rendered `717` frames (`+9` overlap).

### Exact Element & Constant Schedule

| Element / Constant | Local Frame | Global Frame | Timestamp (`MM:SS:FF`) | Delay / Trigger | Animation & Behavior | Visible Until (Global) | On-Screen Duration |
| --- | ---: | ---: | --- | --- | --- | --- | ---: |
| Scene Enter Cross-Fade + Header (`OPERATIONS CHAOS` / **`WHERE IS THE MONEY GOING?`**) | `0 → 10` | `1236 → 1246` | `00:41:06 – 00:41:16` *(41.2s)* | `0` | Opacity `0 → 1`, header `spring(snappy)` drops from `y: -30` | `1953` | `23.90s` |
| **Problem 3 Card (`DAILY EXPENSES`)** (`CARD_3_FRAME = 51`) | `51` | `1287` | `00:42:27` *(42.9s)* | `frame - 51` | Card shell springs down from `y: -56` with watermark `"3"` and live `THIS MONTH` total (`₹0 → ₹34,500`) | `1953` | `22.20s` |
| **Row 1: `Vegetables`** (`₹9,200`, `VEG_FRAME = 122`) | `122` | `1358` | `00:45:08` | `frame - 122` | Slides in from `x: -45`; counter & proportional bar (`46%`) animate over `38f` (`122 → 160`) | `1953` | `19.83s` |
| **Row 2: `Groceries`** (`₹18,450`, `GROC_FRAME = 143`) | `143` | `1379` | `00:45:29` | `frame - 143` | Slides in from `x: -45`; counter & proportional bar (`92%`) animate over `38f` (`143 → 181`) | `1953` | `19.13s` |
| **Row 3: `Repairs`** (`₹6,850`, `REPAIR_FRAME = 184`) | `184` | `1420` | `00:47:10` | `frame - 184` | Slides in from `x: -45`; counter & proportional bar (`34%`) animate over `38f` (`184 → 222`) | `1953` | `17.77s` |
| **Problem 4 Card — Outline ONLY** (`CARD_4_OUTLINE_FRAME = 258`) | `258` | `1494` | `00:49:24` *(49.80s)* | `frame - 258` | Empty translucent card with crisp red border outline springs up from `y: +70`. Inner text/icons remain **hidden** | `1953` | `15.30s` |
| **Problem 4 Inner Header (`STAFF & SALARIES`)** + Icons + Watermark `"4"` (`CARD_4_TEXT_FRAME = 284`) | `284` | `1520` | `00:50:20` | `frame - 284` | Card fills with dark glass gradient; `PROBLEM 4`, `STAFF & SALARIES`, and floating `ChefHat`/`Users`/`Wrench` icons fade/slide up | `1953` | `14.43s` |
| **Salary Slip #1: `Chef`** (`₹14,000`, `DUE`, `CHEF_FRAME = 365`) | `365` | `1601` | `00:53:11` | `frame - 365` | `spring(bouncy)` drops to top slot (`y: -116`, tilt `-1.4deg`), Amber border | `1953` | `11.73s` |
| **Salary Slip #2: `Housekeeping`** (`₹11,500`, `PENDING`, `HOUSEKEEPING_FRAME = 380`) | `380` | `1616` | `00:53:26` | `frame - 380` | `spring(bouncy)` drops to middle slot (`y: 0`, tilt `+1.2deg`), Red border | `1953` | `11.23s` |
| **Salary Slip #3: `Maintenance`** (`₹9,000`, `UNTRACKED`, `MAINTENANCE_FRAME = 421`) | `421` | `1657` | `00:55:07` | `frame - 421` | `spring(bouncy)` drops to bottom slot (`y: +116`, tilt `-0.7deg`), Indigo border | `1953` | `9.87s` |
| **2D Stressed Hostel Owner (`StressedOwner2D`)** (`OWNER_FRAME = 471`) | `471` | `1707` | `00:56:27` *(56.9s)* | `frame - 471` | Dual cards smoothly dim (`opacity: 1 → 0.44`) & shrink (`scale: 1 → 0.92`, `y: -28px`) over `16f`. Owner springs into lower foreground hitting both temples w/ impact sparks, rising `? ? ?`, 4 swirling thought bubbles (`RENT?`, `BEDS?`, `SALARY?`, `REPAIR?`), and Telugu caption **`ఇవన్నీ గుర్తుపెట్టుకోవడం అంటే మామూలు విషయం కాదు!`** | `1953` | `8.20s` |
| Scene 4 Implosion Exit | `706 → 717` | `1942 → 1953` | `01:04:22 – 01:05:03` | `totalDur - 11` | Opacity `1 → 0`, whole scene shrinks (`scale: 1 → 0.58`), cards pull toward center | `1953` | `0.37s` |

---

## 8. Scene 5 — `Scene5Bridge.tsx` (`01:04:24 – 01:09:22`)

- **File:** `src/components/Scene5Bridge.tsx`
- **Sequence Bounds:** `from = 1944`, `duration = 148`, rendered **`148` frames** (**NO `+9` overlap tail** in `AthithiReel.tsx` so fade-out lands cleanly at `2092`).

### Exact Element & Constant Schedule

| Element | Local Frame | Global Frame | Timestamp (`MM:SS:FF`) | Delay / Trigger | Animation & Behavior | Visible Until (Global) | On-Screen Duration |
| --- | ---: | ---: | --- | --- | --- | --- | ---: |
| 4 Imploding Problem Shards | `0 → 19` | `1944 → 1963` | `01:04:24 – 01:05:13` | `0` | 4 red/amber rounded squares collapse from corners into center rotating `180deg`, unmounted at `frame >= 20` | `1963` | `0.63s` |
| Central Gold/Indigo Flash | `0 → 22` | `1944 → 1966` | `01:04:24 – 01:05:16` | `0` | Opacity `0 → 0.72 → 0` | `1966` | `0.73s` |
| Shockwave Ring 1 (Gold) | `2 → 36` | `1946 → 1980` | `01:04:26 – 01:06:00` | `2` | Scales `0.5 → 3.6`, fades `0.85 → 0` | `1980` | `1.13s` |
| Shockwave Ring 2 (Indigo) | `10 → 48` | `1954 → 1992` | `01:05:04 – 01:06:12` | `10` | Scales `0.4 → 3.9`, fades `0.78 → 0` | `1992` | `1.27s` |
| **Athithi Geometric `'A'` Monogram** (`310×310`) | `8` | `1952` | `01:05:02` | `frame - 8` | `spring(bouncy)` scales `0 → 1`, rotates `-18deg → 0deg` | `2092` | `4.67s` |
| `THE ONE-APP SOLUTION` Pill + **`Athithi`** 3D Wordmark | `22` | `1966` | `01:05:16` | `frame - 22` | `spring(snappy)` rises from `y: +44`, scales `0.86 → 1` | `2092` | `4.20s` |
| Tagline (`Smart PG & Hostel Management` / `మీ హోస్టల్ ఇప్పుడు మీ చేతిలో!`) | `36 → 52` | `1980 → 1996` | `01:06:00 – 01:06:16` | `36` | Opacity `0 → 1`, `translateY: 16 → 0` | `2092` | `3.73s` |
| **0.6s Fade-Out (`FADEOUT_FRAMES = 18`)** | `130 → 148` | `2074 → 2092` | `01:09:04 – 01:09:22` | `totalDur - 18` | Opacity `1 → 0`, scale `1 → 1.08` right into Scene 6 | `2092` | **`0.60s`** |

---

## 9. Scene 6 — `Scene6AppShowcase.tsx` (`01:09:22 – 01:26:08`)

- **File:** `src/components/Scene6AppShowcase.tsx`
- **Sequence Bounds:** `from = 2092`, `duration = 496`, rendered `505` frames (`+9` overlap).
- **Phone Viewport:** `SCREEN_W = 500`, `SCREEN_H = 1083` (exact `591:1280` match, zero cropping/distortion), `perspective(1200px)` 3D titanium bezel.

### Exact Element & Screenshot Schedule

| Segment / Constant | Local Frame | Global Frame | Timestamp (`MM:SS:FF`) | Screenshot Asset | Motion, Focus Ring & Header | Duration |
| --- | ---: | ---: | --- | --- | --- | ---: |
| Scene Enter + Phone Rise | `0 → ~25` | `2092 → 2117` | `01:09:22 – 01:10:17` | `dashboard_screen_1.jpg` | Fade `0 → 1` (`12f`), `spring(smooth)` phone rises from `y: +260` | `0.83s` |
| **Beat 1A: Dashboard Dues** | `0 → 66` | `2092 → 2158` | `01:09:22 – 01:11:28` | `images/dashboard_screen_1.jpg` | Gentle zoom `1 → 1.06`, pan `y: 0 → -14`. **Lockstep Red Focus Ring** (`top: 218, height: 468`) glows `local 10–66` around *Upcoming Dues & Pending*. Header: `DASHBOARD` / `Dues & Revenue Live`. | `2.20s` |
| Cross-Pan Transition (`dashCrossPan`) | `66 → 88` | `2158 → 2180` | `01:11:28 – 01:12:20` | `dash_1 → dash_2` | `dashboard_screen_1` slides up & fades out; `dashboard_screen_2` slides up from `y: +240` & fades in. | `0.73s` |
| **Beat 1B: Dashboard Revenue & Occupancy** | `88 → 138` | `2180 → 2230` | `01:12:20 – 01:14:10` | `images/dashboard_screen_2.jpg` | Holds clean live revenue/occupancy screen. Chips: `₹7,000 Overdue Tracked` / `₹11,100 Month Revenue`. | `1.67s` |
| Slide to Residents (`slideToResidents`) | `138 → 156` | `2230 → 2248` | `01:14:10 – 01:14:28` | `dash_2 → residents_1` | Horizontal slide `-500px` centered around `RESIDENTS_FRAME = 146` (`01:14:18`). | `0.60s` |
| **Beat 2: Residents Screen** (`RESIDENTS_FRAME = 146`) | `146 → 221` | `2238 → 2313` | `01:14:18 – 01:17:03` | `images/residents_1.jpg` | Header switches to `RESIDENTS` / `Paid • Deposit • Due` (emerald). Chips: `1-Tap Rent Collection` / `Instant Checkout Flow`. | `2.50s` |
| Slide to Rooms (`slideToRooms`) | `213 → 231` | `2305 → 2323` | `01:16:25 – 01:17:13` | `residents_1 → rooms` | Horizontal slide `-500px` centered around `ROOMS_FRAME = 221` (`01:17:03`). | `0.60s` |
| **Beat 3: Rooms & Bed Inventory** (`ROOMS_FRAME = 221`) | `221 → 496` | `2313 → 2588` | `01:17:03 – 01:26:08` | `images/rooms.jpg` | Header switches to `ROOMS & BEDS` / `Live Vacancy Status` (amber). **Amber Focus Ring** (`top: 368, height: 392`) hugs Floor 1 (rooms 101–104) across `local 239 → 470` (`01:17:21 – 01:25:12`). Chips: `Floor 1 & Floor 2 View` / `Color-Coded Free Beds`. | `9.17s` |
| Scene 6 Exit Fade | `494 → 505` | `2586 → 2597` | `01:26:06 – 01:26:17` | — | Opacity `1 → 0`, `translateY: 0 → -35px` | `0.37s` |

---

## 10. Scene 7 — `Scene7FinalCTA.tsx` (`01:26:08 – End`)

- **File:** `src/components/Scene7FinalCTA.tsx`
- **Sequence Bounds:** `from = 2588`, `duration = Math.max(120, durationInFrames - 2588)` (spans to end of voiceover + `15`-frame buffer).
- **Important Rule Active:** **NO phone mockup and NO `payments_1.jpg` screenshot** (logo & download button only, centered hero composition).

### Exact Element Schedule

| Element | Local Frame | Global Frame | Timestamp (`MM:SS:FF`) | Delay / Trigger | Animation & Behavior | Duration |
| --- | ---: | ---: | --- | --- | --- | --- |
| Scene Enter Cross-Fade | `0 → 14` | `2588 → 2602` | `01:26:08 – 01:26:22` | `0` | Opacity `0 → 1` | `0.47s` |
| Expanding Halo Rings (×2) | `0 → End` | `2588 → End` | `01:26:08 – End` | Loop `90f` | Two indigo/gold rings expand continuously behind logo | Continuous |
| **Athithi `'A'` App Icon (`320×320`)** | `4` | `2592` | `01:26:12` | `frame - 4` | `spring(bouncy)` scales `0 → 1`; floats gently `sin(frame * 0.065) * 10px` | To End |
| **`Athithi` 3D Wordmark + Diagonal Golden Shimmer** | `14` | `2602` | `01:26:22` | `frame - 14` | `spring(bouncy)` scales in. Diagonal gold gradient (`#FDE68A / #F59E0B`) sweeps `-120% → 220%` over `50f`, repeating every `75f` (`2.5s`) | To End |
| Subtitle (`Manage Your PG Like a Pro` / `మీ PG కి స్మార్ట్ పార్టనర్`) | `14` | `2602` | `01:26:22` | `wordmarkSpring` | Fades/scales in with wordmark | To End |
| **Pulsing CTA Button (`Download Athithi App →`)** | `28` | `2616` | `01:27:06` | `frame - 28` | `spring(snappy)` pops in; breathes continuously `1 + sin(frame * 0.14) * 0.036` | To End |
| **Store Badges (`Google Play` & `Galaxy Store`)** + `@athithi.app` | `40` | `2628` | `01:27:18` | `frame - 40` | `spring(snappy)` rises from `y: +28` | To End |

---

## 11. Surgical Edit Guardrails (For Future Agents)

Follow these rules strictly whenever modifying one specific frame or beat:

1. **Change content inside one scene without shifting ANY timings:**
   - Edit **only** that scene's `.tsx` file (e.g., `Scene2Problem1Rent.tsx`).
   - Do **not** change `TIMELINE` in `src/constants/timeline.ts`.
   - Do **not** change other scene files or `src/AthithiReel.tsx`.
2. **Change when a single element appears inside a scene:**
   - Remember: `Local Frame = Desired Global Frame − Scene Start Frame`.
   - Edit **only** that element's local frame constant (listed in the tables above: `WARNING_BADGES[i].delay`, `BED_START_FRAME`, `FRAMES_PER_BED`, `NOV_5_FRAME`, `HUMAN_1_START/END`, `NOV_9_FRAME`, `HUMAN_2_START/END`, `REGISTER_FRAME`, `GRID_START_FRAME`, `POP_X_FRAME`, `POP_Q_FRAME`, `NEW_ADMISSION_FRAME`, `CARD_3_FRAME`, `VEG_FRAME`, `GROC_FRAME`, `REPAIR_FRAME`, `CARD_4_OUTLINE_FRAME`, `CARD_4_TEXT_FRAME`, `CHEF_FRAME`, `HOUSEKEEPING_FRAME`, `MAINTENANCE_FRAME`, `OWNER_FRAME`, `FADEOUT_FRAMES`, `RESIDENTS_FRAME`, `ROOMS_FRAME`).
   - Keep the scene's `TIMELINE.<scene>.duration` unchanged unless explicitly told to change the scene's end timestamp.
3. **Always keep frame-driven animations pure:**
   - Every opacity/transform/counter must use `useCurrentFrame()`, `interpolate(..., { extrapolateLeft: "clamp", extrapolateRight: "clamp" })`, or `spring()`.
   - Never add CSS `@keyframes`, `transition`, or Tailwind `animate-*`.
4. **Preserve known deliberate workspace details:**
   - `style={{ translate: "-3px 0px" }}` on `<AbsoluteFill>` in `src/AthithiReel.tsx` (user Studio tweak).
   - `payments_1.jpg` is intentionally **not** displayed in `Scene7FinalCTA.tsx`.
   - Text says **`EMPTY BED`** (not `KHAALI BED`) and **`Chef`** (not `Head Cook`).
   - `IndianRupee` icon is used instead of USD `$` `Receipt`.
   - *(Note: inline JSX comments on Sequences 1–4, 6, 7 inside `src/AthithiReel.tsx` are outdated labels from v1; the actual `<Sequence>` props read live from `TIMELINE` in `src/constants/timeline.ts`.)*
5. **Verification Commands after ANY edit:**
   - Typecheck & lint: `pnpm run lint`
   - Single-frame visual check (replace `<FRAME>` with target global frame):
     ```powershell
     pnpm exec remotion still src/index.ts AthithiReel out/check.png --frame=<FRAME> --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe" --gl=angle --timeout=90000
     ```
     *(Always pass `--timeout=90000` when rendering via CLI because `Noto Sans Telugu` webfonts can take >30s on cold fetch.)*
   - Studio preview: `pnpm dev`
   - Full MP4 render:
     ```powershell
     pnpm exec remotion render src/index.ts AthithiReel out/athithi-reel.mp4 --timeout=90000
     ```
