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
import { Download } from "lucide-react";
import {
  V2_ASSETS,
  V2_CLAMP,
  V2_COLORS,
  V2_FONTS,
  V2_SAFE,
  V2_SPRINGS,
  V2_TIMELINE,
} from "../v2Timeline";

// Scene 7 starts at global 2588 = 01:26:08
const ICON_IN = 10; // global 2598
const WORDMARK_IN = 22; // global 2610
const TELUGU_IN = 37; // global 2625
const BUTTON_IN = 52; // global 2640

export const V2FinalDownloadCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const totalDur = Math.max(120, durationInFrames - V2_TIMELINE.finalDownloadCTA.start);
  const enter = interpolate(frame, [0, 14], [0, 1], V2_CLAMP);
  const tailFade = interpolate(frame, [totalDur - 18, totalDur], [1, 0], V2_CLAMP);

  const iconSpring = spring({ frame: frame - ICON_IN, fps, config: V2_SPRINGS.tactile });
  const wordmarkSpring = spring({ frame: frame - WORDMARK_IN, fps, config: V2_SPRINGS.calm });
  const teluguSpring = spring({ frame: frame - TELUGU_IN, fps, config: V2_SPRINGS.tactile });
  const btnSpring = spring({ frame: frame - BUTTON_IN, fps, config: V2_SPRINGS.tactile });

  // Single restrained confident pulse after CTA button lands
  const onePulse =
    frame >= BUTTON_IN + 12 && frame < BUTTON_IN + 42
      ? Math.sin(((frame - (BUTTON_IN + 12)) / 30) * Math.PI) * 0.055
      : 0;

  return (
    <AbsoluteFill
      style={{
        fontFamily: V2_FONTS.display,
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: V2_SAFE.left,
        paddingRight: V2_SAFE.right,
        paddingTop: V2_SAFE.top,
        paddingBottom: V2_SAFE.bottom,
        opacity: enter * tailFade,
        overflow: "hidden",
      }}
    >
      {/* Softly defocused real product interface in background */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 440,
          height: 950,
          transform: "translate(-50%, -50%) scale(1.15)",
          borderRadius: 42,
          overflow: "hidden",
          opacity: 0.10,
          filter: "blur(12px)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile(V2_ASSETS.dashboard1)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Approved Atithi App Icon */}
      <div
        style={{
          width: 240,
          height: 240,
          borderRadius: 58,
          backgroundColor: V2_COLORS.indigo,
          boxShadow:
            "0 34px 74px rgba(79, 70, 229, 0.30), 0 0 0 12px rgba(79, 70, 229, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${iconSpring})`,
          marginBottom: 46,
        }}
      >
        <svg width="146" height="146" viewBox="0 0 200 200" fill="none">
          <path
            d="M100 22 L172 174 H136 L100 94 L64 174 H28 L100 22 Z"
            fill="#FFFFFF"
          />
          <path d="M72 142 H128 L138 164 H62 L72 142 Z" fill="#FDE68A" />
          <circle cx="100" cy="64" r="9" fill="#FDE68A" />
        </svg>
      </div>

      {/* ATITHI Wordmark */}
      <div
        style={{
          fontSize: 112,
          fontWeight: 900,
          color: V2_COLORS.ink,
          letterSpacing: interpolate(frame, [WORDMARK_IN, WORDMARK_IN + 20], [14, 4], V2_CLAMP),
          lineHeight: 1.0,
          opacity: wordmarkSpring,
          transform: `translateY(${(1 - wordmarkSpring) * 20}px)`,
          marginBottom: 24,
        }}
      >
        ATITHI
      </div>

      {/* Telugu CTA */}
      <div
        style={{
          fontFamily: V2_FONTS.telugu,
          fontSize: 42,
          fontWeight: 700,
          color: V2_COLORS.inkSoft,
          textAlign: "center",
          lineHeight: 1.38,
          opacity: teluguSpring,
          transform: `translateY(${(1 - teluguSpring) * 20}px)`,
          marginBottom: 56,
        }}
      >
        ఇప్పుడే అతిథి యాప్
        <br />
        డౌన్‌లోడ్ చేసుకోండి!
      </div>

      {/* Clean Single Primary Download CTA Button (NO unverified store badges / URLs / QR codes) */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 18,
          padding: "28px 60px",
          borderRadius: 999,
          backgroundColor: V2_COLORS.indigo,
          boxShadow: "0 24px 54px rgba(79, 70, 229, 0.38)",
          color: V2_COLORS.white,
          fontSize: 36,
          fontWeight: 900,
          letterSpacing: 0.5,
          opacity: btnSpring,
          transform: `scale(${btnSpring + onePulse})`,
        }}
      >
        <Download size={36} strokeWidth={2.8} />
        Download Atithi App
      </div>
    </AbsoluteFill>
  );
};
