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
import { CLAMP, FONTS, GLASS_CARD_STYLE, SPRINGS, THEME_COLORS } from "../constants/theme";
import { ASSETS, TIMELINE, VIDEO } from "../constants/timeline";
import { PhoneMockup3D } from "./PhoneMockup3D";

// Scene 6: Global 1176 – 1665 (Local 0 – 489)
// Phase A: 0–210 (39.2s–46.2s: Dashboard 1 zoom -> cross-scroll to Dashboard 2 @ f 125)
// Phase B: 210–279 (46.2s–48.5s: Residents 1 horizontal slide)
// Phase C: 279–489 (48.5s–55.5s: Rooms horizontal slide + Floor-by-Floor legend callouts)
export const Scene6AppShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dur = TIMELINE.scene6Showcase.duration + VIDEO.transitionFrames;
  const enter = interpolate(frame, [0, 8], [0, 1], CLAMP);
  const exit = interpolate(frame, [dur - VIDEO.transitionFrames, dur], [0, 1], CLAMP);

  const phoneRise = spring({ frame, fps, config: SPRINGS.SMOOTH });

  // Dynamic 3D perspective tilt across Phases A, B, C
  const rotateY = interpolate(
    frame,
    [0, 100, 210, 245, 279, 390, 489],
    [-14, -4, 8, 8, -5, -3, 0],
    CLAMP,
  );
  const rotateX = interpolate(frame, [0, 210, 279, 489], [8, 4, 3, 4], CLAMP);

  // Phase A: Dashboard 1 subtle zoom (1.0 -> 1.07) then vertical cross-scroll into Dashboard 2 @ local 125
  const dash1Zoom = interpolate(frame, [0, 118], [1.0, 1.07], CLAMP);
  const dashScroll = interpolate(frame, [125, 148], [0, 1], CLAMP);

  // Phase B: Horizontal slide to Residents @ local 210
  const toResidents = interpolate(frame, [204, 220], [0, 1], CLAMP);

  // Phase C: Horizontal slide to Rooms @ local 279
  const toRooms = interpolate(frame, [273, 289], [0, 1], CLAMP);

  // Floating glassmorphic callout springs
  const pillASpring = spring({ frame: frame - 22, fps, config: SPRINGS.BOUNCY });
  const pillBSpring = spring({ frame: frame - 224, fps, config: SPRINGS.BOUNCY });
  const pillCSpring = spring({ frame: frame - 295, fps, config: SPRINGS.BOUNCY });

  const pillAOpacity = interpolate(frame, [20, 28, 200, 210], [0, 1, 1, 0], CLAMP);
  const pillBOpacity = interpolate(frame, [222, 230, 271, 279], [0, 1, 1, 0], CLAMP);
  const pillCOpacity = interpolate(frame, [293, 303, 478, 489], [0, 1, 1, 0], CLAMP);

  const activeColor =
    frame < 210
      ? THEME_COLORS.indigo
      : frame < 279
        ? THEME_COLORS.emerald
        : THEME_COLORS.amber;

  const activeTitle =
    frame < 210
      ? "LIVE DUES & REVENUE"
      : frame < 279
        ? "RESIDENTS DIRECTORY"
        : "FLOOR-WISE INVENTORY";

  const VIEWPORT_W = 530;

  return (
    <AbsoluteFill
      className="items-center justify-start px-12 pt-24"
      style={{
        fontFamily: FONTS.display,
        opacity: enter * (1 - exit),
      }}
    >
      {/* Top Section Header */}
      <div className="text-center mb-6">
        <div
          className="inline-block px-6 py-2 rounded-full font-black uppercase tracking-widest mb-3"
          style={{
            ...GLASS_CARD_STYLE,
            borderColor: activeColor,
            color: activeColor,
            fontSize: 20,
          }}
        >
          ATHITHI CONTROL ROOM
        </div>
        <div
          className="font-black uppercase tracking-tight"
          style={{ fontSize: 52, color: THEME_COLORS.white }}
        >
          {activeTitle}
        </div>
      </div>

      {/* Hero 3D Phone Mockup */}
      <div className="relative flex items-center justify-center">
        <PhoneMockup3D
          rotateY={rotateY}
          rotateX={rotateX}
          translateY={(1 - phoneRise) * 200}
          scale={0.9 + phoneRise * 0.1}
          glowColor={activeColor}
        >
          {/* Phase A: Dashboard 1 -> Vertical Cross-Scroll to Dashboard 2 */}
          <div
            className="absolute inset-0"
            style={{
              transform: `translateX(${-toResidents * VIEWPORT_W}px)`,
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                transform: `translateY(${-dashScroll * 280}px) scale(${dash1Zoom})`,
                transformOrigin: "center 32%",
                opacity: 1 - dashScroll,
              }}
            >
              <Img
                src={staticFile(ASSETS.images.dashboard1)}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="absolute inset-0"
              style={{
                transform: `translateY(${(1 - dashScroll) * 280}px)`,
                opacity: dashScroll,
              }}
            >
              <Img
                src={staticFile(ASSETS.images.dashboard2)}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Phase B: Residents 1 */}
          <div
            className="absolute inset-0"
            style={{
              transform: `translateX(${(1 - toResidents) * VIEWPORT_W - toRooms * VIEWPORT_W}px)`,
            }}
          >
            <Img
              src={staticFile(ASSETS.images.residents1)}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Phase C: Rooms & Bed Inventory */}
          <div
            className="absolute inset-0"
            style={{
              transform: `translateX(${(1 - toRooms) * VIEWPORT_W}px)`,
            }}
          >
            <Img
              src={staticFile(ASSETS.images.rooms)}
              className="w-full h-full object-cover"
            />
          </div>
        </PhoneMockup3D>

        {/* Floating Callout Pill A (Below Phone, zero UI overlap): Instant Pending & Overdue */}
        {frame >= 20 && frame < 210 && (
          <div
            className="absolute left-1/2 px-7 py-4 rounded-2xl font-extrabold whitespace-nowrap"
            style={{
              bottom: -102,
              ...GLASS_CARD_STYLE,
              backgroundColor: "rgba(11, 13, 20, 0.94)",
              borderColor: THEME_COLORS.indigo,
              boxShadow: `0 0 36px ${THEME_COLORS.indigoGlow}, 0 20px 44px rgba(0,0,0,0.65)`,
              color: THEME_COLORS.white,
              fontSize: 25,
              opacity: pillAOpacity,
              transform: `translateX(-50%) translateY(${(1 - pillASpring) * 32}px) scale(${0.86 + pillASpring * 0.14})`,
              zIndex: 30,
            }}
          >
            ⚡ Instant Pending &amp; Overdue
          </div>
        )}

        {/* Floating Callout Pill B (Below Phone, zero UI overlap): Complete Resident Profiles */}
        {frame >= 222 && frame < 279 && (
          <div
            className="absolute left-1/2 px-7 py-4 rounded-2xl font-extrabold whitespace-nowrap"
            style={{
              bottom: -102,
              ...GLASS_CARD_STYLE,
              backgroundColor: "rgba(11, 13, 20, 0.94)",
              borderColor: THEME_COLORS.emerald,
              boxShadow: `0 0 36px ${THEME_COLORS.emeraldGlow}, 0 20px 44px rgba(0,0,0,0.65)`,
              color: THEME_COLORS.white,
              fontSize: 25,
              opacity: pillBOpacity,
              transform: `translateX(-50%) translateY(${(1 - pillBSpring) * 32}px) scale(${0.86 + pillBSpring * 0.14})`,
              zIndex: 30,
            }}
          >
            👤 Complete Resident Profiles
          </div>
        )}

        {/* Floating Callout Pills C (Below Phone, zero UI overlap): Floor-by-Floor Live Beds + Legend */}
        {frame >= 293 && (
          <div
            className="absolute left-1/2 flex flex-col items-center gap-3"
            style={{
              bottom: -162,
              transform: `translateX(-50%) translateY(${(1 - pillCSpring) * 32}px) scale(${0.86 + pillCSpring * 0.14})`,
              opacity: pillCOpacity,
              zIndex: 30,
            }}
          >
            <div
              className="px-7 py-4 rounded-2xl font-black whitespace-nowrap"
              style={{
                ...GLASS_CARD_STYLE,
                backgroundColor: "rgba(11, 13, 20, 0.94)",
                borderColor: THEME_COLORS.amber,
                boxShadow: `0 0 36px ${THEME_COLORS.amberGlow}, 0 20px 44px rgba(0,0,0,0.65)`,
                color: THEME_COLORS.white,
                fontSize: 26,
              }}
            >
              🏢 Floor-by-Floor Live Beds
            </div>
            <div
              className="px-6 py-2.5 rounded-full flex items-center gap-6 font-bold"
              style={{
                ...GLASS_CARD_STYLE,
                backgroundColor: "rgba(11, 13, 20, 0.94)",
                fontSize: 20,
                color: THEME_COLORS.white,
              }}
            >
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full inline-block" style={{ backgroundColor: THEME_COLORS.indigo }} />
                Available
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full inline-block" style={{ backgroundColor: THEME_COLORS.amber }} />
                Partial
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full inline-block" style={{ backgroundColor: THEME_COLORS.danger }} />
                Full
              </span>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
