# Implementation Plan: AthithiReel (1080×1920 @ 30 FPS)

## 1. Prerequisites & Package Setup

- **Package Manager:** Use `pnpm` only (do not use `npm` or `yarn`).
- **Dependencies:**
  - `lucide-react` (`pnpm add lucide-react`) — clean vector UI icons (beds, calendars, wrenches, chef hats, receipts, arrows).
  - `@remotion/media-utils` (`pnpm add @remotion/media-utils`) — reads the exact duration of `public/voice/voiceover.mp3` dynamically via `getAudioDurationInSeconds()`.
  - `@remotion/google-fonts` (`pnpm add @remotion/google-fonts`) — deterministically loads Google Fonts before rendering.
- **Media Handling:**
  - Use `<Audio src={staticFile("voice/voiceover.mp3")} />` from `remotion` (or `@remotion/media` if installed).
  - Load all screenshots via `<Img src={staticFile("images/<filename>")} />` — never use raw `<img>` tags so Remotion waits for images to load before rendering each frame.

---

## 2. Exact Directory & File Architecture (`src/`)

Replace/extend the starter `HelloWorld` files with the following modular structure:

```text
src/
├── index.ts                      # Registers Root
├── Root.tsx                      # Defines <Composition id="AthithiReel" width={1080} height={1920} fps={30} /> with calculateMetadata
├── AthithiReel.tsx               # Master timeline orchestrating Audio, Background, and <Sequence> scenes
├── constants/
│   └── timeline.ts               # Centralized frame markers, color palette (#0B0D14, #F59E0B, #EF4444, #6366F1), and typography
└── components/
    ├── TechBackground.tsx        # Deep charcoal (#0B0D14) radial light-ray + perspective grid background (persistent across Acts 1–4)
    ├── Scene1Hook.tsx            # 0:00 – 0:04 (Frames 0–120): PG Owners Hook + 4 Warning Badges
    ├── Scene2Problem1Rent.tsx    # 0:04 – 0:13 (Frames 120–390): 50-Bed Grid + 5th/9th Date Flip + Shaking Register
    ├── Scene3Problem2Beds.tsx    # 0:13 – 0:21 (Frames 390–630): Mystery Bed Scanner + 30-Day Matrix with X/? Blinks
    ├── Scene4Problem34Ops.tsx    # 0:21 – 0:30 (Frames 630–900): Split Glassmorphic Cards (Daily Expenses & Staff Salaries)
    ├── Scene5Bridge.tsx          # 0:30 – 0:33 (Frames 900–990): Collapse Shockwave + Athithi 'A' Monogram Reveal
    ├── Scene6AppShowcase.tsx     # 0:33 – 0:41 (Frames 990–1230): 3D Phone Frame Carousel using public/images/*.jpg
    └── Scene7FinalCTA.tsx        # 0:41 – End (Frames 1230–End): Phone Dock + Golden Shimmer Wordmark + Download CTA
```

---

## 3. Master Timeline & Visual Specification (30 FPS)

### Dynamic Duration (`calculateMetadata` in `src/Root.tsx`)

- Compute:
  ```ts
  durationInFrames = Math.ceil(audioDurationInSeconds * 30) + 15;
  ```
  (Adds a `0.5s` tail buffer after the voiceover ends.)
- Keep `durationInFrames={1350}` (`45s`) as the default fallback.

### Scene Breakdown

| Scene Component | Time | Frames (30 FPS) | Voiceover Sync & Motion Design Specification |
| --- | --- | --- | --- |
| `TechBackground` | 0:00 – 0:45 | 0 – 1350 | Deep charcoal `#0B0D14` base, subtle rotating top radial light rays, faint floor perspective grid, and floating dust particles (matching `@pws.coding` aesthetic). |
| `Scene1Hook` | 0:00 – 0:04 | 0 – 120 | • Top pill badge `@athithi.app` + `4 PROBLEMS`.<br>• 3D-extruded gold/white headline **"PG OWNERS!"** drops in via `spring()`.<br>• Stylized PG building vector icon at center surrounded by 4 pulsing red/amber warning badges (`1`, `2`, `3`, `4`). |
| `Scene2Problem1Rent` | 0:04 – 0:13 | 120 – 390 | • Red pill `PROBLEM 1` + headline **"RENT COLLECTION"** + large outlined watermark `"1"`.<br>• 50-Bed Grid (`10×5`) animates in sequentially.<br>• At frame `210` (`0:07`), two tilted calendar cards (`5 NOV` & `9 NOV`) pop up with red `"PENDING"` tags while a ledger/register icon shakes nervously. |
| `Scene3Problem2Beds` | 0:13 – 0:21 | 390 – 630 | • Red pill `PROBLEM 2` + headline **"KHAALI BED UPDATE"** + outlined `"2"` watermark.<br>• Bed icon (`1 BED • 30 DAYS`) above a 30-day calendar matrix where cells blink unpredictably between red `X` and amber `?` icons to visualize occupancy confusion. |
| `Scene4Problem34Ops` | 0:21 – 0:30 | 630 – 900 | • Stacked dual glassmorphic cards:<br>  1. **Top Card (`PROBLEM 3 • DAILY EXPENSES`):** Groceries, vegetables, and repair wrench icons with rapidly ticking `₹` expense counters.<br>  2. **Bottom Card (`PROBLEM 4 • STAFF & SALARIES`):** Chef hat, staff, and maintenance icons with stacked salary slip badges piling up. |
| `Scene5Bridge` | 0:30 – 0:33 | 900 – 990 | • Problem cards implode toward center with an indigo/gold radial glow.<br>• Athithi geometric `'A'` monogram and clean brand title reveal in the center with spring scale. |
| `Scene6AppShowcase` | 0:33 – 0:41 | 990 – 1230 | • A sleek 3D-tilted smartphone mockup (`perspective(1200px) rotateY(...)`) rises into frame with an indigo/amber backlight glow, smoothly transitioning through the user's real app screenshots in one continuous flow:<br>  1. **Frames 990–1070 (0:33–0:35.6):** `images/dashboard_screen_1.jpg` with subtle zoom-in focus on *"Upcoming Dues & Pending"* (`₹7,000` Overdue, `₹10,500` Upcoming), smoothly cross-panning into `images/dashboard_screen_2.jpg` (Occupancy `15%`, Month Revenue `₹11,100`).<br>  2. **Frames 1070–1150 (0:35.6–0:38.3):** Horizontal slide transition to `images/residents_1.jpg` (highlighting resident cards with Paid/Deposit/Due details).<br>  3. **Frames 1150–1230 (0:38.3–0:41):** Horizontal slide transition to `images/rooms.jpg` (highlighting Floor 1 & Floor 2 color-coded bed availability: `2 beds free`, `1 bed free`, `4 beds free`). |
| `Scene7FinalCTA` | 0:41 – End | 1230 – End | • Phone mockup smoothly docks upward/tilts slightly while `images/payments_1.jpg` peeks in or settles on the screen.<br>• Bold **"Athithi"** wordmark with an animated diagonal golden shimmer sweep.<br>• Pulsing gradient pill button **"Download Athithi App"** + Google Play & Galaxy Store badges. |

---

## 4. Technical Rules for the Coding Agent

- **Frame-Driven Animations Only:** Every opacity, scale, translate, and rotation MUST use `useCurrentFrame()`, `interpolate(..., { extrapolateLeft: "clamp", extrapolateRight: "clamp" })`, or `spring()`. Never use CSS `@keyframes` or Tailwind `animate-*` classes (they cause flickering during headless render).
- **Smooth Scene Transitions:** Use `<Sequence from={...} durationInFrames={...}>` for each scene, with 8–10 frame overlapping cross-fades or directional wipes so cuts feel fluid rather than abrupt.
- **Typography:** Load Google Fonts (`Montserrat` 800/900 for 3D extruded English titles/badges and `Noto Sans Telugu` 600/700 for any Telugu subtitle accents) via `@remotion/google-fonts` so fonts render deterministically.
- **Verification & Render Commands:**
  - Preview in Studio: `pnpm dev`
  - Final MP4 Render: `pnpm remotion render src/index.ts AthithiReel out/athithi-reel.mp4`
