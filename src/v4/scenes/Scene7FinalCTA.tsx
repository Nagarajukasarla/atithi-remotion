import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { BrandMark } from "../components/BrandMark";
import { PhoneFrameLight } from "../components/PhoneFrameLight";
import { SceneTransition } from "../components/SceneTransition";
import { clampInterpolate, V4_EASING, V4_SPRINGS, v4Spring } from "../constants/motion";
import { FONT_DISPLAY, FONT_TELUGU, V4_COLORS, V4_SHADOWS } from "../constants/theme";
import { V4_ASSETS, V4_SCENES } from "../constants/timeline";

export const Scene7FinalCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneDock = v4Spring(frame, fps, 0, V4_SPRINGS.screenGlide);
  const lockupReveal = v4Spring(frame, fps, 24, V4_SPRINGS.brandBloom);
  const ctaReveal = v4Spring(frame, fps, 68, V4_SPRINGS.focusSnap);

  const sheenProgress = clampInterpolate(frame, [32, 82], [0, 1], V4_EASING.editorial);

  // Subtle editorial breathing on primary CTA pill (1.0 -> 1.03)
  const ctaBreath =
    frame > 84 ? 1 + (Math.sin((frame - 84) * 0.12) * 0.5 + 0.5) * 0.03 : 1;

  return (
    <SceneTransition
      durationInFrames={V4_SCENES.scene7Cta.duration}
      disableExit
    >
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_DISPLAY,
        }}
      >
        {/* Top Eyebrow: Zero Paperwork */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: V4_COLORS.statusSuccessSoft,
            border: `1.5px solid ${V4_COLORS.statusSuccessBorder}`,
            color: V4_COLORS.statusSuccess,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.06em",
            opacity: clampInterpolate(phoneDock, [0, 0.7], [0, 1]),
          }}
        >
          <CheckCircle2 size={20} strokeWidth={2.4} />
          <span>ZERO PAPERWORK</span>
        </div>

        {/* Clean Docked Phone Previewing Analytics (dashboard_screen_3.jpg) */}
        <div
          style={{
            opacity: clampInterpolate(phoneDock, [0, 0.7], [0, 1]),
            transform: `translateY(${clampInterpolate(phoneDock, [0, 1], [30, 0])}px)`,
          }}
        >
          <PhoneFrameLight
            imageSrc={V4_ASSETS.screens.dashboard3}
            width={340}
            height={705}
            rotateYDeg={-4}
            sheenPhase={sheenProgress}
          />
        </div>

        {/* Centered Brand Lockup Below Docked Phone */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            opacity: clampInterpolate(lockupReveal, [0, 0.65], [0, 1]),
            transform: `translateY(${clampInterpolate(lockupReveal, [0, 1], [24, 0])}px)`,
          }}
        >
          <BrandMark size={124} rounded={28} sheenProgress={sheenProgress} />

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <h1
              style={{
                margin: 0,
                fontSize: 72,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: V4_COLORS.inkPrimary,
                lineHeight: 0.98,
              }}
            >
              ATHITHI
            </h1>
            <span
              style={{
                fontFamily: FONT_TELUGU,
                fontSize: 24,
                fontWeight: 700,
                color: V4_COLORS.inkSecondary,
              }}
            >
              రిజిస్టర్లకు బై చెప్పండి!
            </span>
          </div>
        </div>

        {/* Primary CTA Pill Button & Link in Description safely above 260px bottom */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            opacity: clampInterpolate(ctaReveal, [0, 0.65], [0, 1]),
            transform: `translateY(${clampInterpolate(ctaReveal, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "24px 52px",
              borderRadius: 999,
              backgroundColor: V4_COLORS.brandBlue,
              boxShadow: V4_SHADOWS.ctaBlue,
              color: V4_COLORS.surface,
              display: "flex",
              alignItems: "center",
              gap: 14,
              transform: `scale(${ctaBreath})`,
            }}
          >
            <span
              style={{
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Try Athithi App Today
            </span>
            <ArrowRight size={30} strokeWidth={2.6} />
          </div>

          <div
            style={{
              padding: "12px 26px",
              borderRadius: 999,
              backgroundColor: V4_COLORS.surface,
              border: `1.5px solid ${V4_COLORS.borderHairline}`,
              boxShadow: V4_SHADOWS.cardSoft,
              color: V4_COLORS.inkPrimary,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Link in Description 👇
          </div>
        </div>
      </div>
    </SceneTransition>
  );
};
