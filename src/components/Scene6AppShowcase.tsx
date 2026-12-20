import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BedDouble, CheckCircle2, LayoutDashboard, Users } from "lucide-react";
import {
  APP_SCREENSHOTS,
  COLORS,
  FONTS,
  SPRING_CONFIGS,
  TIMELINE,
  VIDEO,
} from "../constants/timeline";

const SCREEN_W = 500;
const SCREEN_H = 1083; // exact 591:1280 ratio for crisp zero-distortion fit

// Scene 6 starts at 01:09:22 (global frame 2092 @ 30 FPS)
// Residents starts at 01:14:18 (global 2238 -> local 146)
// Rooms & Inventory starts at 01:17:03 (global 2313 -> local 221)
// Download Screen (Scene 7) starts at 01:26:08 (global 2588 -> local 496)
const RESIDENTS_FRAME = 146; // 01:14:18
const ROOMS_FRAME = 221; // 01:17:03

const FEATURE_CALLOUTS = [
  {
    icon: LayoutDashboard,
    badge: "DASHBOARD",
    title: "Dues & Revenue Live",
    accent: COLORS.indigo,
    chip1: "₹7,000 Overdue Tracked",
    chip2: "₹11,100 Month Revenue",
  },
  {
    icon: Users,
    badge: "RESIDENTS",
    title: "Paid • Deposit • Due",
    accent: COLORS.emerald,
    chip1: "1-Tap Rent Collection",
    chip2: "Instant Checkout Flow",
  },
  {
    icon: BedDouble,
    badge: "ROOMS & BEDS",
    title: "Live Vacancy Status",
    accent: COLORS.amber,
    chip1: "Floor 1 & Floor 2 View",
    chip2: "Color-Coded Free Beds",
  },
];

export const Scene6AppShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalDur = TIMELINE.scene6Showcase.duration + VIDEO.transitionFrames;
  const enterFade = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitProgress = interpolate(
    frame,
    [totalDur - VIDEO.transitionFrames - 2, totalDur],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Phone rises smoothly into frame
  const phoneRise = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.smooth,
  });

  // Gentle 3D tilt choreography across the 3 showcase segments
  const rotateY = interpolate(
    frame,
    [0, 72, RESIDENTS_FRAME, 185, ROOMS_FRAME, 340, 496],
    [-15, -5, 11, 5, -11, -4, 5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const rotateX = interpolate(
    frame,
    [0, RESIDENTS_FRAME, ROOMS_FRAME, 496],
    [9, 4, 3, 5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Beat 1 (local 0..146): dashboard_screen_1 (0..78) -> cross-pan to dashboard_screen_2 (78..146)
  const dash1Zoom = interpolate(frame, [0, 72], [1, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dash1PanY = interpolate(frame, [0, 72], [0, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashCrossPan = interpolate(frame, [66, 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (local 146..221): horizontal slide to residents_1.jpg
  const slideToResidents = interpolate(
    frame,
    [RESIDENTS_FRAME - 8, RESIDENTS_FRAME + 10],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Beat 3 (local 221..496): horizontal slide to rooms.jpg
  const slideToRooms = interpolate(
    frame,
    [ROOMS_FRAME - 8, ROOMS_FRAME + 10],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const activeIndex = frame < RESIDENTS_FRAME ? 0 : frame < ROOMS_FRAME ? 1 : 2;
  const activeFeature = FEATURE_CALLOUTS[activeIndex];
  const ActiveIcon = activeFeature.icon;

  const floatY = Math.sin(frame * 0.065) * 9;

  // Red focus ring on Upcoming Dues & Pending (dashboard_screen_1.jpg)
  const duesHighlightOpacity = interpolate(frame, [10, 20, 56, 66], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Amber focus ring on Floor 1 rooms 101–104 (rooms.jpg)
  const roomsHighlightOpacity = interpolate(
    frame,
    [ROOMS_FRAME + 18, ROOMS_FRAME + 30, 440, 470],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONTS.display,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 108,
        paddingLeft: 56,
        paddingRight: 56,
        opacity: enterFade * (1 - exitProgress),
        transform: `translateY(${-exitProgress * 35}px)`,
      }}
    >
      {/* Top Feature Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: 42,
          minHeight: 165,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "9px 24px",
            borderRadius: 999,
            backgroundColor: `${activeFeature.accent}28`,
            border: `1.5px solid ${activeFeature.accent}`,
            color: COLORS.white,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: 2.1,
            marginBottom: 16,
            boxShadow: `0 0 28px ${activeFeature.accent}44`,
          }}
        >
          <ActiveIcon size={22} color={activeFeature.accent} strokeWidth={2.6} />
          {activeFeature.badge}
        </div>

        <div
          style={{
            fontSize: 60,
            fontWeight: 900,
            color: COLORS.white,
            textAlign: "center",
            letterSpacing: -1.2,
            lineHeight: 1.06,
          }}
        >
          {activeFeature.title}
        </div>

        {/* 3 Step Dots */}
        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: i === activeIndex ? 44 : 14,
                height: 10,
                borderRadius: 999,
                backgroundColor:
                  i === activeIndex
                    ? activeFeature.accent
                    : "rgba(255,255,255,0.22)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Backlight Halo behind Phone */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: "50%",
          width: 780,
          height: 980,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${activeFeature.accent}52 0%, rgba(245, 158, 11, 0.16) 44%, transparent 72%)`,
          filter: "blur(36px)",
        }}
      />

      {/* 3D Tilted Smartphone Mockup */}
      <div
        style={{
          position: "relative",
          transform: `perspective(1200px) translateY(${(1 - phoneRise) * 260 + floatY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${0.88 + phoneRise * 0.12})`,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          style={{
            position: "relative",
            width: SCREEN_W + 30,
            height: SCREEN_H + 30,
            padding: 15,
            borderRadius: 68,
            background:
              "linear-gradient(155deg, #475569 0%, #1E293B 42%, #0F172A 100%)",
            boxShadow:
              "0 48px 110px rgba(0, 0, 0, 0.78), 0 0 0 2px rgba(255, 255, 255, 0.18) inset, 0 0 70px rgba(99, 102, 241, 0.35)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: SCREEN_W,
              height: SCREEN_H,
              borderRadius: 54,
              overflow: "hidden",
              backgroundColor: "#FFFFFF",
            }}
          >
            {/* Slide 1: Dashboard 1 -> Cross-pan into Dashboard 2 */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: `translateX(${-slideToResidents * SCREEN_W}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: `translateY(${dash1PanY - dashCrossPan * 220}px) scale(${dash1Zoom})`,
                  opacity: 1 - dashCrossPan,
                }}
              >
                <Img
                  src={staticFile(APP_SCREENSHOTS.dashboard1)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 16,
                    right: 16,
                    top: 218,
                    height: 468,
                    borderRadius: 24,
                    border: `4px solid ${COLORS.red}`,
                    boxShadow:
                      "0 0 28px rgba(239, 68, 68, 0.55), inset 0 0 18px rgba(239, 68, 68, 0.12)",
                    opacity: duesHighlightOpacity,
                    pointerEvents: "none",
                  }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: `translateY(${(1 - dashCrossPan) * 240}px)`,
                  opacity: dashCrossPan,
                }}
              >
                <Img
                  src={staticFile(APP_SCREENSHOTS.dashboard2)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>

            {/* Slide 2: residents_1.jpg (@ 01:14:18) */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: `translateX(${(1 - slideToResidents) * SCREEN_W - slideToRooms * SCREEN_W}px)`,
              }}
            >
              <Img
                src={staticFile(APP_SCREENSHOTS.residents1)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            {/* Slide 3: rooms.jpg (@ 01:17:03) */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: `translateX(${(1 - slideToRooms) * SCREEN_W}px)`,
              }}
            >
              <Img
                src={staticFile(APP_SCREENSHOTS.rooms)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  right: 14,
                  top: 368,
                  height: 392,
                  borderRadius: 24,
                  border: `4px solid ${COLORS.amber}`,
                  boxShadow: "0 0 28px rgba(245, 158, 11, 0.55)",
                  opacity: roomsHighlightOpacity,
                  pointerEvents: "none",
                }}
              />
            </div>

            {/* Glass reflection overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(122deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 26%, transparent 45%)",
                pointerEvents: "none",
              }}
            />

            {/* Dynamic Island */}
            <div
              style={{
                position: "absolute",
                top: 14,
                left: "50%",
                transform: "translateX(-50%)",
                width: 118,
                height: 26,
                borderRadius: 999,
                backgroundColor: "#0B0D14",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Floating Highlight Chips */}
      <div
        style={{
          marginTop: 58,
          display: "flex",
          gap: 20,
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {[activeFeature.chip1, activeFeature.chip2].map((chip, idx) => (
          <div
            key={chip}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(18, 22, 36, 0.90)",
              border: `1.5px solid ${idx === 0 ? activeFeature.accent : COLORS.glassBorder}`,
              boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
              color: COLORS.white,
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            <CheckCircle2
              size={24}
              color={idx === 0 ? activeFeature.accent : COLORS.goldLight}
              strokeWidth={2.5}
            />
            {chip}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
