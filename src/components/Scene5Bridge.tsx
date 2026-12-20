import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Sparkles } from "lucide-react";
import {
  COLORS,
  FONTS,
  SPRING_CONFIGS,
  TIMELINE,
  buildExtrudedTextStyle,
} from "../constants/timeline";

// 0.6s fade-out = 18 frames at 30 FPS
const FADEOUT_FRAMES = 18;

export const Scene5Bridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalDur = TIMELINE.scene5Bridge.duration;
  const exitProgress = interpolate(
    frame,
    [totalDur - FADEOUT_FRAMES, totalDur],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Shockwave rings exploding right as the problem cards implode
  const ring1Progress = interpolate(frame, [2, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ring2Progress = interpolate(frame, [10, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const implodeProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const monogramSpring = spring({
    frame: frame - 8,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  const titleSpring = spring({
    frame: frame - 22,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  const taglineOpacity = interpolate(frame, [36, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flashOpacity = interpolate(frame, [0, 8, 22], [0, 0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shards = [
    { x: -340, y: -420, color: COLORS.red },
    { x: 340, y: -380, color: COLORS.amber },
    { x: -320, y: 400, color: COLORS.amber },
    { x: 320, y: 420, color: COLORS.red },
  ];

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONTS.display,
        justifyContent: "center",
        alignItems: "center",
        opacity: 1 - exitProgress,
        transform: `scale(${1 + exitProgress * 0.08})`,
      }}
    >
      {/* Imploding problem shards */}
      {frame < 20 &&
        shards.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 150,
              height: 150,
              borderRadius: 34,
              backgroundColor: `${s.color}30`,
              border: `3px solid ${s.color}`,
              boxShadow: `0 0 36px ${s.color}`,
              transform: `translate(${s.x * (1 - implodeProgress)}px, ${s.y * (1 - implodeProgress)}px) rotate(${implodeProgress * 180}deg) scale(${1 - implodeProgress * 0.85})`,
              opacity: 1 - implodeProgress,
            }}
          />
        ))}

      {/* Central Indigo/Gold Shockwave Flash */}
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(253, 230, 138, 0.9) 0%, rgba(99, 102, 241, 0.55) 35%, transparent 70%)",
          opacity: flashOpacity,
          transform: `scale(${0.4 + ring1Progress * 1.4})`,
        }}
      />

      {/* Expanding Shockwave Rings */}
      <div
        style={{
          position: "absolute",
          width: 340,
          height: 340,
          borderRadius: "50%",
          border: `5px solid ${COLORS.goldLight}`,
          transform: `scale(${0.5 + ring1Progress * 3.1})`,
          opacity: (1 - ring1Progress) * 0.85,
          boxShadow: `0 0 40px ${COLORS.amber}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 340,
          height: 340,
          borderRadius: "50%",
          border: `4px solid ${COLORS.indigo}`,
          transform: `scale(${0.4 + ring2Progress * 3.5})`,
          opacity: (1 - ring2Progress) * 0.78,
          boxShadow: `0 0 48px ${COLORS.indigo}`,
        }}
      />

      {/* Hero 'A' Geometric Monogram */}
      <div
        style={{
          position: "relative",
          width: 310,
          height: 310,
          borderRadius: 72,
          background:
            "linear-gradient(145deg, #6366F1 0%, #4338CA 58%, #1E1B4B 100%)",
          border: `3px solid rgba(253, 230, 138, 0.75)`,
          boxShadow:
            "0 0 90px rgba(99, 102, 241, 0.72), 0 0 42px rgba(245, 158, 11, 0.35), 0 36px 80px rgba(0, 0, 0, 0.65)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${monogramSpring}) rotate(${(1 - monogramSpring) * -18}deg)`,
          marginBottom: 46,
        }}
      >
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <defs>
            <linearGradient id="athithiGoldA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="48%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <path
            d="M100 22 L172 174 H136 L100 94 L64 174 H28 L100 22 Z"
            fill="url(#athithiGoldA)"
          />
          <path d="M72 142 H128 L138 164 H62 L72 142 Z" fill="#FFFFFF" />
          <circle cx="100" cy="64" r="9" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Introducing Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 26px",
          borderRadius: 999,
          backgroundColor: "rgba(99, 102, 241, 0.22)",
          border: `1.5px solid ${COLORS.indigoSoft}`,
          color: COLORS.indigoSoft,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 2.6,
          marginBottom: 22,
          opacity: titleSpring,
          transform: `translateY(${(1 - titleSpring) * 20}px)`,
        }}
      >
        <Sparkles size={20} color={COLORS.goldLight} />
        THE ONE-APP SOLUTION
      </div>

      {/* Brand Wordmark */}
      <div
        style={{
          fontSize: 126,
          fontWeight: 900,
          letterSpacing: -3,
          lineHeight: 0.96,
          color: COLORS.white,
          transform: `translateY(${(1 - titleSpring) * 44}px) scale(${0.86 + titleSpring * 0.14})`,
          opacity: titleSpring,
          ...buildExtrudedTextStyle("#312E81", 7, "rgba(99, 102, 241, 0.6)"),
        }}
      >
        Athithi
      </div>

      <div
        style={{
          marginTop: 22,
          fontSize: 34,
          fontWeight: 700,
          color: COLORS.goldLight,
          opacity: taglineOpacity,
          transform: `translateY(${(1 - taglineOpacity) * 16}px)`,
          letterSpacing: 0.8,
        }}
      >
        Smart PG &amp; Hostel Management
      </div>

      <div
        style={{
          marginTop: 12,
          fontFamily: FONTS.telugu,
          fontSize: 32,
          fontWeight: 600,
          color: COLORS.muted,
          opacity: taglineOpacity,
        }}
      >
        మీ హోస్టల్ ఇప్పుడు మీ చేతిలో!
      </div>
    </AbsoluteFill>
  );
};
