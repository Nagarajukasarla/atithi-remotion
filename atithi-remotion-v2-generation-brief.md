# Atithi Reel V2 — Full Remotion Generation Brief
## Creative direction: “The Hostel Owner's Control Room”

> **Purpose:** Build a completely new, premium, high-impact Instagram Reel for the Atithi PG / Hostel Management app. Use the already-generated Telugu voice-over and preserve its spoken content exactly. This is a new creative treatment, not a redesign of the existing scenes.
>
> **Primary instruction to the coding agent:** Read this entire brief and inspect the current Remotion project before coding. Create a separate V2 composition and new scene components. Do not overwrite, refactor, or visually reuse the existing V1 scene components. Reuse only approved shared utilities, the existing voice-over file, and the real Atithi app screenshots/assets where appropriate.

---

# 1. Non-negotiable requirements

1. **Same voice-over:** Use the existing generated Telugu audio file at `public/voice/voiceover.mp3`. Do not regenerate, replace, trim, time-stretch, pitch-shift, or alter the spoken voice.
2. **Same content:** Do not rewrite, shorten, reorder, paraphrase, or add spoken dialogue. The voice-over remains the sole narration.
3. **New animation language:** The visual storytelling must be substantially different from V1. Do not reuse its dark tech background, floating problem badges, 50-bed grid, calendar-card treatment, 30-day matrix, expense-card layout, salary slips, stressed-owner illustration, imploding shards, or existing phone showcase choreography.
4. **New composition:** Add a new composition, suggested ID `AthithiReelV2`, while preserving `AthithiReel` and all V1 files.
5. **Voice-led timing:** Every visual beat must be synchronized to the existing voice-over. Never let an animation or sound effect cover an important spoken word.
6. **Audio included:** Add a background music bed and properly timed sound effects. Do not leave audio implementation as a TODO.
7. **Real app UI:** Use the supplied Atithi screenshots for the product demonstration. Do not fabricate app screens, features, numbers, balances, room statuses, or UI details that contradict the screenshots.
8. **No unverified claims:** Do not add pricing, discounts, guarantees, app-store availability claims, URLs, or feature claims not present in the supplied content/assets.
9. **Mobile-first:** 1080 × 1920, vertical 9:16, 30 FPS. All key text must remain inside Instagram Reel safe areas.
10. **Quality gate:** Render and inspect representative frames from every scene, listen to the complete audio mix, run lint/typecheck, and render the final MP4.

---

# 2. Inspect the project and assets first

Before implementation, inspect:

- `src/Root.tsx`
- `src/index.ts`
- `src/AthithiReel.tsx`
- `src/constants/timeline.ts`
- Existing scene components and shared animation utilities
- `public/voice/voiceover.mp3`
- `public/images/dashboard_screen_1.jpg`
- `public/images/dashboard_screen_2.jpg`
- `public/images/residents_1.jpg`
- `public/images/rooms.jpg`
- Any existing logo / app icon assets
- Existing package dependencies and installed Remotion version

The current project specification records:

| Property | Existing project value |
|---|---|
| Voice-over | `public/voice/voiceover.mp3` |
| Voice duration | Approximately 90 seconds |
| Frame rate | 30 FPS |
| Video dimensions | 1080 × 1920 |
| Approximate voice frames | 2700 |
| Existing dynamic duration | `Math.ceil(audioDurationInSeconds * 30) + 15` |
| V1 composition | `AthithiReel` |

**Important duration validation:** The old production specification provides scene boundaries through approximately 01:30. Confirm the actual audio duration from the real MP3 before registering V2 metadata. If the measured duration differs, preserve the voice file and derive the final composition duration from its actual duration. The timecodes below are the V1-established synchronization map and must be retained unless waveform/listening verification proves the existing map is inaccurate.

Use the existing asset paths only after confirming that the files exist. Do not invent screenshot paths.

---

# 3. V2 creative direction and visual identity

## Concept

**“From daily hostel chaos to complete control.”**

The opening should feel like a premium short-film advertisement, not a generic software explainer. The viewer should recognize the daily operational stress of running a PG/hostel. Each pain point becomes a visually distinct, memorable animated event. At the Atithi reveal, the world transforms from disorganized and noisy to calm, structured, and controlled.

## Visual style

- Premium commercial motion design with a blend of cinematic 2.5D depth and crisp 2D/3D UI animation.
- Use a warm, human, real-world visual language in the problem section.
- Use a clean, premium product-design language in the Atithi solution section.
- Strong visual hierarchy, bold typography, controlled motion blur, parallax, depth, lighting, shadows, and precise easing.
- Use a small number of purposeful visual elements. Avoid clutter.
- Avoid generic floating glass cards as the primary visual language.
- Avoid the V1 composition and V1 scene choreography.

## Suggested palette

| Purpose | Color |
|---|---|
| Deep ink / background | `#111827` |
| Warm paper / neutral | `#F5F1E8` |
| Primary Atithi indigo | `#4F46E5` |
| Bright indigo accent | `#818CF8` |
| Problem / overdue red | `#EF4444` |
| Warning amber | `#F59E0B` |
| Success green | `#10B981` |
| Main white | `#FFFFFF` |
| Secondary text | `#64748B` |

Do not force every scene to use every color. Use warm neutral / red / amber tones for the problem scenes and a clean indigo / white / green palette for the solution scenes.

## Typography

- Telugu: use the project's Noto Sans Telugu font or another verified Telugu-capable font already installed.
- English display labels: use a bold modern sans-serif such as Montserrat, if already configured.
- Keep Telugu text readable at phone size.
- Do not use very thin font weights for Telugu.
- Use the original Telugu voice-over as the timing authority; on-screen text should be concise and must not introduce new narration.

## Safe area

Keep important content away from:
- Top 180 px
- Bottom 260 px
- Left and right 70 px

The Reel UI can cover the right edge and lower portion. Keep the logo, CTA, and important Telugu captions comfortably within the central safe area.

---

# 4. Exact master timeline

**30 FPS.** Timecode format is `MM:SS:FF`, where `FF` is 00–29. Global frame = seconds × 30 + frame remainder.

Use these scene boundaries as the starting master timeline:

| Scene | Component | Start frame | Duration | Global frame window | Timecode | Narration topic |
|---|---|---:|---:|---|---|---|
| 1 | `V2OpeningHook` | 0 | 270 | 0–270 | 00:00:00–00:09:00 | PG/hostel question + four headaches |
| 2 | `V2RentChaos` | 270 | 556 | 270–826 | 00:09:00–00:27:16 | Rent collection, 50 beds, 5th/9th dates, register |
| 3 | `V2VacancyMystery` | 826 | 410 | 826–1236 | 00:27:16–00:41:06 | Vacant bed updates and admission confusion |
| 4 | `V2ExpenseStaffOverload` | 1236 | 708 | 1236–1944 | 00:41:06–01:04:24 | Daily expenses, groceries, repairs, staff salaries, maintenance |
| 5 | `V2WorldTransformation` | 1944 | 148 | 1944–2092 | 01:04:24–01:09:22 | Best option: Atithi app |
| 6 | `V2ProductControlRoom` | 2092 | 496 | 2092–2588 | 01:09:22–01:26:08 | Pending/overdue, resident details, floor-wise bed availability |
| 7 | `V2FinalDownloadCTA` | 2588 | Dynamic | 2588–end | 01:26:08–end | Download Atithi app |

The composition should use the actual measured audio duration plus a short tail buffer. Do not force the audio to exactly 90 seconds if its real duration is slightly different.

## Timing implementation rules

- Put all global scene starts and durations in a new file, e.g. `src/v2/v2Timeline.ts`.
- Each scene component uses `useCurrentFrame()` in local frame coordinates.
- For an event at global frame `G` in a scene starting at frame `S`, local event frame = `G - S`.
- Use frame-driven animation only: `useCurrentFrame()`, `interpolate()`, `spring()`, and Remotion-supported deterministic animation helpers.
- Clamp interpolation where appropriate.
- No CSS transitions, CSS `@keyframes`, Tailwind `animate-*`, timers, random values, or browser animation APIs.
- Keep all timing values in named constants. Do not scatter unexplained numeric frame values through JSX.
- Do not let scene transitions create unintended gaps or black frames.

---

# 5. Scene-by-scene creative and animation direction

## Scene 1 — Opening hook: “The hostel never stops”

**Global:** frames 0–270  
**Timecode:** 00:00:00–00:09:00  
**Narration:** “పీజీ లేదా హాస్టల్ నడుపుతున్నారా? ... అయితే ప్రతి నెలా మీకు ఈ నాలుగు తలనొప్పులు తప్పవు!”

### Visual idea

Open on a cinematic miniature hostel building at night / early morning. The camera pushes through the building facade into a stylized cutaway view. Inside, four separate operational problems begin interrupting the owner's calm routine.

This must not resemble the V1 floating badges around a hostel icon.

### Beat schedule

| Global frame | Timecode | Visual beat | Animation |
|---:|---|---|---|
| 0 | 00:00:00 | Start from near-black; a warm light switches on in one hostel window | Fast exposure rise, subtle camera push |
| 12 | 00:00:12 | Hostel exterior becomes visible | Building assembles in layered 2.5D planes |
| 42 | 00:01:12 | Camera pushes toward a window | Parallax between facade, windows, and interior |
| 72 | 00:02:12 | Owner silhouette appears inside, checking a register/phone | Gentle character movement; no detailed face required |
| 105 | 00:03:15 | Four problem disruptions begin | Four distinct visual interruptions, not badges |
| 120 | 00:04:00 | Rent disruption: red payment reminder slips enter frame | Paper flutter / snap |
| 150 | 00:05:00 | Empty-bed disruption: one bed light switches off | Room light flicker then vacancy highlight |
| 180 | 00:06:00 | Expense disruption: receipts stack up | Receipts slide in and pile up |
| 210 | 00:07:00 | Staff disruption: schedule / salary notes overlap | Layered papers and clock movement |
| 246 | 00:08:06 | All four problems momentarily surround the owner | Controlled camera pullback; brief visual overload |
| 264 | 00:08:24 | Quick cut/whip into rent scene | Match-cut using a flying paper |

### On-screen text

- Main hook: `PG OR HOSTEL OWNER?`
- Telugu support: `ప్రతి నెలా ఇదే తలనొప్పులా?`
- Four short visual labels only: `RENT`, `VACANCY`, `EXPENSES`, `STAFF`

Do not add extra spoken dialogue or alter the voice-over.

---

## Scene 2 — Rent collection: “Fifty people, fifty excuses”

**Global:** frames 270–826  
**Timecode:** 00:09:00–00:27:16  
**Narration:** Rent collection; imagine 50 beds; one says 5th, another says 9th; owner keeps carrying a register.

### Visual idea

A large physical wall calendar / hostel occupancy board becomes the visual stage. Fifty small room/tenant markers populate the wall rapidly. Two large date stamps — 5 and 9 — land at different times. Payment status becomes fragmented. A paper register then grows heavier and heavier in the owner's hands.

This should feel like a cinematic stop-motion / kinetic typography sequence, not a floating 50-bed grid.

### Beat schedule

| Global frame | Timecode | Visual beat | Animation |
|---:|---|---|---|
| 270 | 00:09:00 | A paper rent ledger slams onto a wooden desk | Camera shake 2–3 frames, paper settles |
| 285 | 00:09:15 | `RENT COLLECTION` title types/prints onto a receipt | Type-on / ink reveal |
| 315 | 00:10:15 | Camera reveals a wall board with 50 tenant markers | Perspective pullback; markers populate in a wave |
| 390 | 00:13:00 | The count reaches 50 | Counter rolls to `50`; subtle mechanical stop |
| 450 | 00:15:00 | First date card `5వ తారీఖు` / `5 NOV` drops onto calendar | Calendar page flips; red date circle draws on |
| 498 | 00:16:18 | First tenant promise visual | Small tenant avatar moves away from the desk; speech bubble appears |
| 516 | 00:17:06 | First promise is emphasized | Speech bubble: `5వ తారీఖు ఇస్తా అన్నా!`; small notification dot |
| 570 | 00:19:00 | Second date card `9వ తారీఖు` / `9 NOV` drops in | Second calendar page flips with amber accent |
| 600 | 00:20:00 | Second tenant promise visual | Second avatar appears from opposite side |
| 630 | 00:21:00 | Both dates remain unpaid | Two date stamps remain visible; overdue markers pulse once |
| 690 | 00:23:00 | Register begins expanding across the desk | Pages flip rapidly; register physically unfolds |
| 720 | 00:24:00 | Owner tries to track multiple entries | Hand/pen movement or stylized cursor struggles to keep up |
| 765 | 00:25:15 | Register fills the screen and obscures the calendar | Controlled paper wipe |
| 810 | 00:27:00 | Transition to a room corridor | Camera travels through the page edge into corridor |

### Visual details

- The 50 markers should feel like tenants/rooms on a physical board, not the V1 bed grid.
- Use only the two spoken promise dates. Do not add new spoken dialogue.
- Keep the Telugu promise text exactly as displayed in the voice-over context.
- Make the manual register the visual punchline.
- No fake monetary values.

---

## Scene 3 — Vacant beds: “The room is empty, but nobody knows”

**Global:** frames 826–1236  
**Timecode:** 00:27:16–00:41:06  
**Narration:** Empty-bed update; someone vacates; owner does not know immediately; new admission arrives and the owner has to search for a free bed.

### Visual idea

A cinematic tracking shot down a hostel corridor. Doors open one by one. One resident exits with a suitcase. The room is visibly empty, but the vacancy information does not travel to the reception desk. A new prospective resident arrives. The receptionist/owner checks room keys and walks from door to door trying to find availability.

This must not use V1's 30-day occupancy matrix, scanning laser, red X / amber question-mark cells, or blocked-admission strip.

### Beat schedule

| Global frame | Timecode | Visual beat | Animation |
|---:|---|---|---|
| 826 | 00:27:16 | Corridor reveal | Smooth lateral camera move; warm practical lighting |
| 855 | 00:28:15 | `EMPTY BED UPDATE` title appears as a wall sign / door plate | Perspective slide-in |
| 900 | 00:30:00 | Resident exits one room with suitcase | Door opens; character walks out; door closes |
| 930 | 00:31:00 | Empty bed is clearly visible | Camera pushes into room; bedding settles; empty-bed spotlight |
| 975 | 00:32:15 | Vacancy information fails to reach reception | A small vacancy note gets stuck / falls before reaching desk |
| 1020 | 00:34:00 | New admission arrives at reception | New visitor enters foreground with luggage |
| 1050 | 00:35:00 | Owner looks at room keys / handwritten list | Quick eye-line and hand movement; searching begins |
| 1080 | 00:36:00 | Owner walks down corridor checking doors | Fast but readable tracking shot |
| 1125 | 00:37:15 | Several doors are checked | Door-number plates pass in parallax |
| 1170 | 00:39:00 | Owner returns confused; new visitor waits | Hold on awkward moment, slight push-in |
| 1218 | 00:40:18 | Corridor whip-pan transition | Door edge fills frame and becomes next scene |

### On-screen text

Use only short labels:
- `VACANT`
- `NO LIVE UPDATE`
- `NEW ADMISSION`

Do not invent a count of vacant rooms or claim the app has features not visible in the supplied screenshots.

---

## Scene 4 — Expenses and staff: “Too many things to remember”

**Global:** frames 1236–1944  
**Timecode:** 00:41:06–01:04:24  
**Narration:** Daily expenses, vegetables, groceries, small repairs, chef salary, worker salaries, building maintenance, and the difficulty of remembering everything.

### Visual idea

A single continuous top-down desk transformation. The desk begins almost empty. As narration mentions each item, physical receipts, grocery bills, repair invoices, salary envelopes, and maintenance notes land on the desk. The camera slowly rotates from top-down to an angled view. The papers form an overwhelming maze around the hostel owner's hands.

This must not resemble V1's expense dashboard card, animated expense rows, salary slips, or stressed-owner illustration.

### Beat schedule

| Global frame | Timecode | Visual beat | Animation |
|---:|---|---|---|
| 1236 | 00:41:06 | Top-down clean desk appears | Soft light sweep; slow camera drift |
| 1260 | 00:42:00 | `DAILY EXPENSES` label prints on a receipt | Thermal printer / paper-feed animation |
| 1320 | 00:44:00 | Vegetable bill lands | Tomato/onion/vegetable silhouettes slide in with receipt |
| 1380 | 00:46:00 | Grocery bags and grocery receipt appear | Bag drop with slight squash; receipt unfolds |
| 1440 | 00:48:00 | Small repair invoice and wrench enter | Wrench rotates into place; invoice pins down |
| 1500 | 00:50:00 | Staff management section begins | Desk rotates slightly; a second paper layer slides in |
| 1530 | 00:51:00 | Chef salary envelope appears | Envelope slides in and opens; no amount shown |
| 1590 | 00:53:00 | Worker salary notes appear | Multiple paper notes stack with staggered timing |
| 1650 | 00:55:00 | Building maintenance invoice appears | Blueprint / building outline unfolds behind invoice |
| 1710 | 00:57:00 | More documents begin overlapping | Controlled paper avalanche; camera moves from top-down to 3/4 angle |
| 1770 | 00:59:00 | Owner's hands attempt to sort papers | Hands move notes into piles, piles slide back |
| 1830 | 01:01:00 | Desk becomes visually overloaded | Slow push-in; background sound tension rises |
| 1890 | 01:03:00 | Papers fill frame and begin to spiral inward | Motion funnels toward center |
| 1938 | 01:04:18 | Hold a tiny beat before solution reveal | Brief near-silence / low tension tail |

### On-screen text

- `DAILY EXPENSES`
- `VEGETABLES`
- `GROCERIES`
- `REPAIRS`
- `STAFF & SALARIES`
- `BUILDING MAINTENANCE`

Use no invented financial amounts.

---

## Scene 5 — Atithi reveal: “Chaos becomes control”

**Global:** frames 1944–2092  
**Timecode:** 01:04:24–01:09:22  
**Narration:** “ఈ తలనొప్పులన్నింటికీ మనకున్న ఒకే ఒక్క బెస్ట్ ఆప్షన్... అతిథి యాప్!”

### Visual idea

A dramatic but elegant transformation. All the physical papers from the previous scene freeze mid-air. The scene pauses. A clean indigo light travels across them. The papers fold into precise geometric shapes and resolve into the Atithi app icon / brand mark. The environment changes from a warm messy desk to a clean, bright product stage.

This must not reuse V1's four red shards imploding, shockwave rings, or geometric A monogram choreography.

### Beat schedule

| Global frame | Timecode | Visual beat | Animation |
|---:|---|---|---|
| 1944 | 01:04:24 | Papers freeze mid-air | Motion freeze; tension drops |
| 1950 | 01:04:30 | A thin indigo light line scans across the scene | Light sweep left-to-right |
| 1962 | 01:05:12 | Papers fold into clean geometric planes | Origami-like folding, layered depth |
| 1980 | 01:06:00 | Atithi app icon emerges from the folded forms | Spring scale-in; soft highlight |
| 1995 | 01:06:15 | Background changes to clean product environment | Warm-to-indigo/white cross-dissolve |
| 2010 | 01:07:00 | `ATITHI` wordmark appears | Smooth tracking / letter spacing settle |
| 2040 | 01:08:00 | `Smart PG & Hostel Management` tagline | Fade-up |
| 2070 | 01:09:00 | App icon and wordmark hold | Gentle light movement; prepare product showcase |

**Brand rule:** Use the actual Atithi logo/app icon if it exists in the project. Do not invent a new logo. If no logo asset exists, use the existing approved app icon or wordmark from the project.

---

## Scene 6 — Product demonstration: “Everything in your hand”

**Global:** frames 2092–2588  
**Timecode:** 01:09:22–01:26:08  
**Narration:** App opens; pending and overdue balances; resident details; floor-wise rooms and available/full beds; all information in the owner's hand.

### Visual idea

A premium product commercial. The Atithi app interface appears as a large, crisp, real screenshot in a floating device frame. Rather than the V1's same phone-rise and sequential screenshot slides, use a **large interface projection / interactive control desk**: the real app screen is projected onto a clean architectural surface, then the camera moves between focused UI regions. At key narration phrases, use clean focus masks, crop/zoom, and thin annotation lines to direct attention.

Use the real screenshots, preserving their proportions and legibility. Do not redraw screenshot contents or overlay false data.

### Required source screenshots

- Dashboard: `public/images/dashboard_screen_1.jpg`
- Dashboard alternate: `public/images/dashboard_screen_2.jpg`
- Residents: `public/images/residents_1.jpg`
- Rooms: `public/images/rooms.jpg`

Confirm each file exists. Use `<Img>` or the correct image component for the installed Remotion version; never use a raw browser `<img>` if the project rules prohibit it. Keep image aspect ratio intact.

### Beat schedule

| Global frame | Timecode | Voice phrase / visual focus | Animation |
|---:|---|---|---|
| 2092 | 01:09:22 | “యాప్ ఓపెన్ చేయగానే...” | Clean app launch; icon transitions into a large real dashboard screenshot |
| 2110 | 01:10:10 | Dashboard appears | Projection plane resolves with subtle perspective; screenshot remains sharp |
| 2140 | 01:11:10 | “మొదటి స్క్రీన్‌లోనే...” | Camera moves closer to dashboard; UI focus mask opens |
| 2170 | 01:12:10 | Pending / overdue balance phrase | Focus frame draws around the actual pending/overdue region visible in screenshot |
| 2200 | 01:13:10 | “ప్రతి ఒక్కరి పూర్తి వివరాలు...” | Smooth lateral interface transition to residents screenshot |
| 2240 | 01:14:20 | Resident details | Real residents screenshot fills the main canvas; subtle focus sweep across actual visible rows/details |
| 2300 | 01:16:20 | “ఫ్లోర్ల వారీగా...” | Interface pivots / slides to rooms screenshot |
| 2340 | 01:18:00 | Floor-wise room view | Real rooms screenshot enlarges; highlight only actual floor/room regions visible in image |
| 2400 | 01:20:00 | “ఏ రూమ్‌లో ఎన్ని బెడ్లు ఖాళీగా ఉన్నాయి...” | Thin focus brackets move to visible bed availability indicators; no fabricated bed count |
| 2460 | 01:22:00 | “ఏవి ఫుల్ అయ్యాయో...” | Focus changes to the actual full/occupied indicators if present; use screenshot truthfully |
| 2520 | 01:24:00 | “ఇన్ఫర్మేషన్ అంతా మీ చేతిలోనే ఉంటుంది.” | Pull back to show dashboard + rooms as a clean unified product composition |
| 2574 | 01:25:24 | Final product hold | Slow camera settle; clean bright finish before CTA |

### Product presentation rules

- Screenshot content must remain readable and must not be distorted.
- Use tasteful magnification / focus masks to make details visible.
- Do not cover important UI areas with large captions.
- Do not fabricate live counters, payment totals, resident names, room numbers, floor numbers, or availability states.
- If the screenshot does not clearly show a mentioned detail, use a neutral annotation or broader screen presentation rather than inventing UI.
- Avoid excessive fake device reflections and heavy glass effects.
- Keep the app UI as the hero.

---

## Scene 7 — Final CTA: “Download Atithi”

**Global:** frame 2588 to composition end  
**Timecode:** 01:26:08 to end  
**Narration:** “ఇంకెందుకు ఆలస్యం? ... ఇప్పుడే అతిథి యాప్ డౌన్‌లోడ్ చేసుకోండి!”

### Visual idea

A clean, confident final brand stage. The product interface moves into the background as a softly defocused panel. The actual Atithi icon and wordmark take center stage. A clear download CTA appears with a single strong motion beat. End with a steady hold long enough for viewers to read the brand and CTA.

### Beat schedule

| Global frame | Timecode | Visual beat | Animation |
|---:|---|---|---|
| 2588 | 01:26:08 | Product scene transitions to brand stage | Smooth zoom-out / light transition |
| 2598 | 01:26:18 | Atithi icon appears | Spring scale-in, restrained glow |
| 2610 | 01:27:00 | `ATITHI` wordmark | Fade-up + subtle tracking settle |
| 2625 | 01:27:15 | Telugu CTA: `ఇప్పుడే అతిథి యాప్ డౌన్‌లోడ్ చేసుకోండి!` | Bold type reveal, line-by-line if needed |
| 2640 | 01:28:00 | Download CTA button | Soft scale-in; one subtle pulse |
| 2670 | 01:29:00 | Brand hold | Keep readable; no unnecessary motion |
| End | Actual audio end + tail | End card holds, then clean fade | Fade audio/music naturally; no abrupt cut |

### CTA rules

- Use the actual app icon and logo.
- Do not show fake Google Play / App Store badges unless those exact assets and publishing destinations are verified and supplied.
- Do not invent a download URL or QR code.
- The CTA must remain readable for at least the final 2 seconds where the audio duration permits.

---

# 6. Sound design — required, synchronized, and restrained

## Audio hierarchy

1. Telugu voice-over is always the most important track.
2. Background music supports the emotional arc but must never compete with speech.
3. Sound effects punctuate visible events only. No random SFX.
4. Avoid continuous ticking, repeated notification pings, or constant whooshes.
5. Use audio ducking: reduce music under narration and allow it to rise slightly during genuine pauses / transitions.

## Suggested audio folder

Create:

```text
public/
  voice/
    voiceover.mp3                 # Existing narration; do not replace
  audio/
    v2/
      bg-problem-tension.mp3      # Warm subtle tension / light percussive pulse
      bg-solution-uplift.mp3      # Positive premium technology / uplifting track
      sfx/
        opening-impact.mp3
        light-switch.mp3
        paper-swish.mp3
        paper-stamp.mp3
        calendar-flip.mp3
        notification-soft.mp3
        register-pages.mp3
        corridor-whoosh.mp3
        door-open-close.mp3
        suitcase-roll.mp3
        receipt-printer.mp3
        grocery-drop.mp3
        tool-clink.mp3
        envelope-slide.mp3
        paper-rustle-stack.mp3
        paper-freeze-reverse.mp3
        transformation-rise.mp3
        brand-reveal-impact.mp3
        ui-focus-tick.mp3
        ui-transition-soft.mp3
        success-chime.mp3
        final-whoosh.mp3
```

**Asset acquisition rules:**

- First inspect whether suitable licensed sound assets already exist in the project.
- If missing, source commercially usable sound effects and music from a reputable royalty-free library such as Pixabay or Mixkit.
- Verify the license for each selected file before using it in a commercial advertisement.
- Download actual audio files into the folder above and use local assets in the render.
- Do not use copyrighted film/game sounds or unlicensed trending music.
- Do not create fake audio paths. If an asset cannot be sourced, choose an existing licensed alternative and document the substitution.
- Prefer WAV for short SFX if available; MP3 is acceptable. Keep file sizes reasonable.
- Keep a `public/audio/v2/ASSET-LICENSES.md` file recording each asset filename, source URL, author (if provided), license type, and download date.

## SFX cue sheet — global frame timing

All start frames below are global frames. Each cue should be short and aligned to the visual event. If the spoken voice is active at that moment, use a quiet effect or move it into a natural gap without shifting the visual event away from the spoken phrase.

| Global frame | Timecode | Cue | Suggested level | Visual trigger |
|---:|---|---|---:|---|
| 0 | 00:00:00 | `opening-impact.mp3` | 0.22 | First hostel light / opening reveal |
| 12 | 00:00:12 | `light-switch.mp3` | 0.18 | Building light switches on |
| 105 | 00:03:15 | `paper-swish.mp3` | 0.18 | First problem interruption |
| 120 | 00:04:00 | `paper-stamp.mp3` | 0.24 | Rent problem appears |
| 150 | 00:05:00 | `door-open-close.mp3` | 0.16 | Empty-bed problem visual |
| 180 | 00:06:00 | `receipt-printer.mp3` | 0.16 | Expense papers appear |
| 210 | 00:07:00 | `notification-soft.mp3` | 0.14 | Staff / schedule alert |
| 270 | 00:09:00 | `paper-stamp.mp3` | 0.20 | Ledger hits desk |
| 315 | 00:10:15 | `paper-rustle-stack.mp3` | 0.16 | Fifty tenant markers populate |
| 390 | 00:13:00 | `success-chime.mp3` | 0.12 | Count reaches 50 |
| 450 | 00:15:00 | `calendar-flip.mp3` | 0.20 | 5th date appears |
| 498 | 00:16:18 | `notification-soft.mp3` | 0.14 | First payment promise |
| 570 | 00:19:00 | `calendar-flip.mp3` | 0.18 | 9th date appears |
| 600 | 00:20:00 | `notification-soft.mp3` | 0.14 | Second payment promise |
| 690 | 00:23:00 | `register-pages.mp3` | 0.23 | Register unfolds |
| 765 | 00:25:15 | `paper-swish.mp3` | 0.20 | Register fills frame / transition |
| 826 | 00:27:16 | `corridor-whoosh.mp3` | 0.18 | Corridor reveal |
| 900 | 00:30:00 | `door-open-close.mp3` | 0.20 | Resident exits room |
| 930 | 00:31:00 | `suitcase-roll.mp3` | 0.15 | Resident leaves |
| 975 | 00:32:15 | `paper-swish.mp3` | 0.12 | Vacancy note fails to reach reception |
| 1020 | 00:34:00 | `door-open-close.mp3` | 0.15 | New admission enters |
| 1080 | 00:36:00 | `corridor-whoosh.mp3` | 0.15 | Owner searches corridor |
| 1218 | 00:40:18 | `final-whoosh.mp3` | 0.20 | Corridor transition |
| 1236 | 00:41:06 | `receipt-printer.mp3` | 0.15 | Desk / expense scene begins |
| 1320 | 00:44:00 | `grocery-drop.mp3` | 0.18 | Vegetable bill / groceries |
| 1380 | 00:46:00 | `grocery-drop.mp3` | 0.16 | Grocery bag lands |
| 1440 | 00:48:00 | `tool-clink.mp3` | 0.20 | Repair tool appears |
| 1530 | 00:51:00 | `envelope-slide.mp3` | 0.18 | Chef salary envelope |
| 1590 | 00:53:00 | `paper-rustle-stack.mp3` | 0.16 | Worker salary notes |
| 1650 | 00:55:00 | `paper-stamp.mp3` | 0.16 | Maintenance invoice |
| 1770 | 00:59:00 | `paper-rustle-stack.mp3` | 0.22 | Paper overload |
| 1890 | 01:03:00 | `paper-freeze-reverse.mp3` | 0.20 | Papers funnel inward |
| 1944 | 01:04:24 | `transformation-rise.mp3` | 0.30 | Chaos freezes and transforms |
| 1980 | 01:06:00 | `brand-reveal-impact.mp3` | 0.30 | Atithi icon reveal |
| 2010 | 01:07:00 | `success-chime.mp3` | 0.18 | Atithi wordmark |
| 2092 | 01:09:22 | `ui-transition-soft.mp3` | 0.18 | Product demo begins |
| 2170 | 01:12:10 | `ui-focus-tick.mp3` | 0.12 | Pending / overdue region focus |
| 2200 | 01:13:10 | `ui-transition-soft.mp3` | 0.14 | Residents screenshot transition |
| 2300 | 01:16:20 | `ui-transition-soft.mp3` | 0.14 | Rooms screenshot transition |
| 2400 | 01:20:00 | `ui-focus-tick.mp3` | 0.10 | Bed availability focus |
| 2520 | 01:24:00 | `success-chime.mp3` | 0.16 | Unified app overview |
| 2588 | 01:26:08 | `final-whoosh.mp3` | 0.18 | Final CTA transition |
| 2598 | 01:26:18 | `brand-reveal-impact.mp3` | 0.24 | Final logo / icon |
| 2640 | 01:28:00 | `success-chime.mp3` | 0.18 | Download CTA appears |

**Mixing note:** The levels above are relative starting values, not LUFS or dBFS targets. Adjust by ear and measure the final render. Do not let SFX peak over the narration.

## Background music arrangement

Use two tracks, with a deliberate transition at the Atithi reveal.

### Track A — problem / tension

- Start: global frame 0.
- End: fade out across frames 1920–1950.
- Style: subtle cinematic pulse, restrained percussion, light suspense, no vocals.
- Mood: relatable operational stress, not horror or thriller.
- Keep the track low under narration.

### Track B — solution / confidence

- Begin: global frame 1944 with a gentle fade-in.
- Build gently through product showcase.
- Hold confident, uplifting energy through CTA.
- Fade out during the final 1–2 seconds after the voice-over ends.
- Style: modern premium technology advertisement, warm uplifting synths / piano / light percussion, no vocals.

### Recommended mix targets

Use these as starting targets, then listen on phone speakers and headphones:

- Voice-over: primary reference, clear and intelligible; target approximately `-16 to -14 LUFS integrated` for the full mix, with true peak no higher than `-1 dBTP`.
- Background music while speech is active: typically 18–24 dB below the voice perceived loudness; duck further if Telugu consonants become masked.
- Background music in pauses: may rise slightly, but never dominate.
- SFX: short and restrained; generally 12–20 dB below the voice perceived loudness.
- Use a compressor/sidechain-style ducking approach if available, or frame-driven volume envelopes tied to known narration intervals.
- Do not normalize voice, music, and SFX independently and then simply sum them without checking clipping.

**Critical:** Keep the existing narration audio at its original timing and playback speed. Do not move it to accommodate music or SFX.

---

# 7. Remotion audio implementation requirements

Inspect the installed Remotion version and use the correct supported audio APIs for that version.

- Use local static assets with `staticFile()`.
- Use Remotion `<Audio>` / `<Sequence>` / `OffthreadVideo` or the installed version's appropriate media APIs.
- For every SFX, define a cue object containing:
  - `id`
  - `src`
  - `from` (global frame)
  - `durationInFrames` (or trim duration)
  - `volume`
  - optional fade-in / fade-out frame counts
- Build a reusable `V2AudioCues` component to render the cue list.
- Avoid mounting an SFX across the entire composition when it should play only once.
- Ensure the audio start frame is global and does not accidentally become scene-local.
- Use deterministic frame-based volume envelopes.
- Keep the narration track in the root composition exactly once.
- Do not play V1 and V2 audio simultaneously.
- Ensure the final output has no clipping, no abrupt audio cut, and no long silence before the final CTA.

Suggested structure:

```text
src/
  v2/
    AthithiReelV2.tsx
    v2Timeline.ts
    v2AudioCues.ts
    components/
      V2OpeningHook.tsx
      V2RentChaos.tsx
      V2VacancyMystery.tsx
      V2ExpenseStaffOverload.tsx
      V2WorldTransformation.tsx
      V2ProductControlRoom.tsx
      V2FinalDownloadCTA.tsx
      V2AudioCues.tsx
      V2Background.tsx
```

This is a suggested organization, not a reason to restructure unrelated existing code. Follow the repository's current conventions if they differ.

---

# 8. Animation quality and motion rules

- Every scene must have a clear visual focal point.
- Use a deliberate camera language: push-in, pullback, lateral track, parallax, perspective tilt, match-cut, and controlled whip-pan.
- Do not use the same transition for every scene.
- Motion must have anticipation, action, and settle. Avoid abrupt unmotivated movement.
- Use `spring()` for tactile object movement and `interpolate()` for camera moves / fades.
- Use small overshoots only where physically appropriate.
- Avoid excessive bounce, spinning, flashing, shake, particle noise, and glow.
- No strobing or rapid high-contrast flashes.
- Maintain legibility of Telugu text for enough frames to read.
- Any text appearing while voice-over is speaking must reinforce the spoken phrase, not compete with it.
- Use exact Telugu spelling and Unicode. Do not transliterate Telugu into English.
- Ensure all typography renders correctly in Remotion's Chromium renderer; verify fonts have loaded before rendering.

---

# 9. Exact voice-over and visual synchronization

The voice-over must remain the timing master.

Use the established scene-level voice mapping:

| Timecode | Telugu narration topic |
|---|---|
| 00:00–00:09 | పీజీ లేదా హాస్టల్ నడుపుతున్నారా? ... అయితే ప్రతి నెలా మీకు ఈ నాలుగు తలనొప్పులు తప్పవు! |
| 00:09–00:27 | మొదటిది రెంట్ కలెక్షన్. ... యాభై బెడ్లు ... ఐదవ తారీఖు ... తొమ్మిదవ తారీఖు ... రిజిస్టర్ |
| 00:27–00:41 | రెండోది ఖాళీ బెడ్ల అప్‌డేట్ ... రూమ్ ఖాళీ ... కొత్త అడ్మిషన్ ... ఖాళీ బెడ్ వెతకడం |
| 00:41–01:04 | మూడోది రోజువారీ ఖర్చులు ... కూరగాయలు ... కిరాణా ... రిపేర్లు ... స్టాఫ్ ... శాలరీ ... మెయింటెనెన్స్ |
| 01:04–01:09 | ఈ తలనొప్పులన్నింటికీ ... ఒకే ఒక్క బెస్ట్ ఆప్షన్ ... అతిథి యాప్ |
| 01:09–01:26 | యాప్ ఓపెన్ ... పెండింగ్ ... ఓవర్‌డ్యూ ... పూర్తి వివరాలు ... ఫ్లోర్ల వారీగా ... ఖాళీ / ఫుల్ బెడ్లు |
| 01:26–end | ఇంకెందుకు ఆలస్యం? ... ఇప్పుడే అతిథి యాప్ డౌన్‌లోడ్ చేసుకోండి! |

### Required synchronization process

1. Load the actual `voiceover.mp3` in the composition.
2. Measure its actual duration.
3. Listen to the audio or inspect its waveform to refine phrase-level timings if possible.
4. Keep the existing master scene boundaries unless the audio clearly proves they are incorrect.
5. Place important visual events on the phrase they illustrate.
6. Avoid placing an SFX on top of a strong spoken syllable. If necessary, move the SFX 3–8 frames into a nearby natural pause, without shifting the narration.
7. Preview all scene transitions with the voice-over running.
8. Check that the final CTA finishes with the spoken CTA and holds visually until the audio tail ends.

The sub-beat timestamps in this brief are visual direction and starting points. The agent must verify them against the actual audio rather than pretending that every word boundary is known exactly from the scene-level timeline.

---

# 10. New composition registration and code safety

- Register `AthithiReelV2` as a separate composition in `src/Root.tsx`.
- Keep the existing `AthithiReel` composition available and unchanged.
- Do not rename or delete existing V1 components.
- Do not alter existing V1 scene timings, screenshots, audio, colors, or layout.
- Do not change existing V1 root offset / Studio tweaks.
- Use separate V2 timeline constants and V2 audio cue configuration.
- If shared code must be changed, ensure V1 behavior remains identical and verify it.
- Avoid adding unnecessary dependencies. Prefer the project's installed Remotion APIs and existing icon packages.
- Do not introduce external runtime network requests for images, fonts, music, or SFX. All render assets should be local and deterministic.

---

# 11. Verification checklist — mandatory before completion

## Code and composition

- [ ] New composition `AthithiReelV2` appears in Remotion Studio.
- [ ] Existing `AthithiReel` remains available.
- [ ] V1 source files and visual behavior remain unchanged.
- [ ] All V2 scene timing is centralized in `v2Timeline.ts`.
- [ ] All audio cue timings are centralized in `v2AudioCues.ts`.
- [ ] Voice-over is included exactly once.
- [ ] Actual voice-over duration is measured and used for composition metadata.
- [ ] All image/audio paths resolve locally.
- [ ] No CSS keyframes, CSS transitions, timers, or non-deterministic animation.
- [ ] Telugu font renders correctly.
- [ ] No overflow, clipping, accidental cropping, or unreadable small text.

## Visual review

Render stills at minimum at these global frames:

| Frame | Timecode | What to inspect |
|---:|---|---|
| 0 | 00:00:00 | Opening hook |
| 105 | 00:03:15 | Four problems begin |
| 315 | 00:10:15 | Rent scene |
| 498 | 00:16:18 | First rent date |
| 690 | 00:23:00 | Register visual |
| 900 | 00:30:00 | Resident exits |
| 1020 | 00:34:00 | New admission |
| 1320 | 00:44:00 | Expenses |
| 1530 | 00:51:00 | Staff management |
| 1890 | 01:03:00 | Chaos overload |
| 1980 | 01:06:00 | Atithi reveal |
| 2110 | 01:10:10 | Dashboard |
| 2240 | 01:14:20 | Residents |
| 2340 | 01:18:00 | Rooms |
| 2520 | 01:24:00 | Unified product overview |
| 2625 | 01:27:15 | Final CTA |

Also inspect at least one frame immediately before and after every scene transition.

## Audio review

- [ ] Listen to the entire rendered MP4, not only isolated clips.
- [ ] Telugu voice-over is clear and unchanged.
- [ ] Music changes mood at the Atithi reveal.
- [ ] SFX match the visible actions.
- [ ] No SFX is unexpectedly loud or masks narration.
- [ ] No clipping / distortion.
- [ ] Music and SFX fade naturally at the end.
- [ ] No missing audio files or failed loads.

## Commands

Run the repository's existing lint/typecheck command. The V1 specification used:

```powershell
pnpm run lint
```

Preview:

```powershell
pnpm dev
```

Render V2 (adapt entry point / output path to the repository):

```powershell
pnpm exec remotion render src/index.ts AthithiReelV2 out/athithi-reel-v2.mp4 --timeout=90000
```

Render stills using the repository's existing Remotion CLI conventions and browser / GL flags if required.

---

# 12. Final deliverables

The coding agent must deliver:

1. A working new Remotion composition: `AthithiReelV2`.
2. New V2 scene components and timeline constants.
3. Integrated voice-over, background music, and timed sound effects.
4. Local audio assets under `public/audio/v2/`.
5. `public/audio/v2/ASSET-LICENSES.md` documenting music and SFX sources/licenses.
6. Final rendered MP4: `out/athithi-reel-v2.mp4`.
7. A concise implementation summary listing:
   - New files created
   - Existing assets reused
   - Audio assets added and their licenses
   - Final measured duration
   - Render / lint status
   - Any unresolved issues

**Definition of done:** The result must feel like a genuinely new, high-quality commercial for Atithi — not a recolored or lightly modified version of V1. The exact existing Telugu voice-over drives the full visual story, the app screenshots are authentic, and every sound is deliberately synchronized to an on-screen event.
