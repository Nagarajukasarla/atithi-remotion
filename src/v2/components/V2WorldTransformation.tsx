import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  V2_CLAMP,
  V2_COLORS,
  V2_FONTS,
  V2_SPRINGS,
  V2_TIMELINE,
} from "../v2Timeline";

// Local frame constants (Scene 5 starts at global 1944 = 01:04:24)
const SCAN_END = 18; // global 1962
const FOLD_START = 18; // global 1962
const ICON_IN = 36; // global 1980
const WORDMARK_IN = 66; // global 2010
const TAGLINE_IN = 96; // global 2040

export const V2WorldTransformation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalDur = V2_TIMELINE.worldTransformation.duration;
  const exitFade = interpolate(frame, [totalDur - 14, totalDur], [0, 1], V2_CLAMP);

  // Indigo light line scans left-to-right across frozen chaotic papers
  const scanX = interpolate(frame, [6, SCAN_END + 6], [-120, 1200], V2_CLAMP);
  const foldProgress = interpolate(frame, [FOLD_START, ICON_IN + 6], [0, 1], V2_CLAMP);

  const iconSpring = spring({ frame: frame - ICON_IN, fps, config: V2_SPRINGS.tactile });
  const wordmarkSpring = spring({ frame: frame - WORDMARK_IN, fps, config: V2_SPRINGS.calm });
  const letterSpacing = interpolate(frame, [WORDMARK_IN, WORDMARK_IN + 28], [18, 4], V2_CLAMP);
  const taglineOpacity = interpolate(frame, [TAGLINE_IN, TAGLINE_IN + 18], [0, 1], V2_CLAMP);

  // Origami geometric folding planes (distinct from V1 red imploding shards!)
  const planes = [
    { x: -240, y: -220, color: V2_COLORS.paper, rotY: 68 },
    { x: 240, y: -180, color: V2_COLORS.paperWarm, rotY: -72 },
    { x: -220, y: 210, color: V2_COLORS.indigoTint, rotY: 64 },
    { x: 220, y: 220, color: V2_COLORS.indigoPale, rotY: -66 },
  ];

  return (
    <AbsoluteFill
      style={{
        fontFamily: V2_FONTS.display,
        justifyContent: "center",
        alignItems: "center",
        opacity: 1 - exitFade,
        overflow: "hidden",
      }}
    >
      {/* Origami Folding Paper Planes converging cleanly into brand mark */}
      {foldProgress < 0.99 &&
        planes.map((p, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              width: 240,
              height: 180,
              borderRadius: 6,
              backgroundColor: p.color,
              border: "2px solid rgba(79, 70, 229, 0.25)",
              boxShadow: "0 20px 44px rgba(17,24,39,0.22)",
              transform: `perspective(1000px) translate(${p.x * (1 - foldProgress)}px, ${p.y * (1 - foldProgress)}px) rotateY(${p.rotY * foldProgress}deg) scale(${1 - foldProgress * 0.72})`,
              opacity: 1 - foldProgress * 0.9,
            }}
          />
        ))}

      {/* Scanning Indigo Light Line */}
      {frame >= 4 && frame < SCAN_END + 14 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: scanX,
            width: 8,
            background: `linear-gradient(180deg, transparent 0%, ${V2_COLORS.indigoBright} 20%, ${V2_COLORS.indigo} 50%, ${V2_COLORS.indigoBright} 80%, transparent 100%)`,
            boxShadow: `0 0 60px 18px rgba(79, 70, 229, 0.45)`,
          }}
        />
      )}

      {/* Approved Atithi App Icon (geometric 'A' roof mark in clean royal indigo) */}
      <div
        style={{
          width: 240,
          height: 240,
          borderRadius: 58,
          backgroundColor: V2_COLORS.indigo,
          boxShadow:
            "0 36px 80px rgba(79, 70, 229, 0.34), 0 0 0 10px rgba(79, 70, 229, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${iconSpring})`,
          marginBottom: 46,
        }}
      >
        <svg width="148" height="148" viewBox="0 0 200 200" fill="none">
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
          fontSize: 108,
          fontWeight: 900,
          color: V2_COLORS.ink,
          letterSpacing,
          lineHeight: 1.0,
          opacity: wordmarkSpring,
          transform: `translateY(${(1 - wordmarkSpring) * 26}px)`,
        }}
      >
        ATITHI
      </div>

      {/* Tagline */}
      <div
        style={{
          marginTop: 22,
          fontSize: 32,
          fontWeight: 700,
          color: V2_COLORS.indigo,
          opacity: taglineOpacity,
          transform: `translateY(${(1 - taglineOpacity) * 14}px)`,
        }}
      >
        Smart PG &amp; Hostel Management
      </div>

      <div
        style={{
          marginTop: 12,
          fontFamily: V2_FONTS.telugu,
          fontSize: 32,
          fontWeight: 700,
          color: V2_COLORS.slate,
          opacity: taglineOpacity,
        }}
      >
        అతిథి యాప్ — పూర్తి కంట్రోల్ మీ చేతిలో
      </div>
    </AbsoluteFill>
  );
};
