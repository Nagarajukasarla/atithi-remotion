import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CLAMP, FONTS, SPRINGS, THEME_COLORS, buildExtrudedText } from "../constants/theme";
import { TIMELINE, VIDEO } from "../constants/timeline";
import { KineticCaption } from "./KineticCaption";

// Scene 5: Global 924 – 1032 (Local 0 – 108)
export const Scene5Bridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dur = TIMELINE.scene5Bridge.duration + VIDEO.transitionFrames;
  const exit = interpolate(frame, [dur - VIDEO.transitionFrames, dur], [0, 1], CLAMP);

  // Local 0–35: 4 glowing red dots race to center and collide
  const dotProgress = interpolate(frame, [0, 35], [0, 1], CLAMP);
  const dotOrigins = [
    { x: -380, y: -520 },
    { x: 380, y: -520 },
    { x: -380, y: 520 },
    { x: 380, y: 520 },
  ];

  // Local 35+: Shockwave + Athithi Brand Reveal
  const ringProgress = interpolate(frame, [35, 76], [0, 1], CLAMP);
  const logoSpring = spring({ frame: frame - 35, fps, config: SPRINGS.BOUNCY });
  const titleSpring = spring({ frame: frame - 46, fps, config: SPRINGS.SNAPPY });

  return (
    <AbsoluteFill
      className="items-center justify-center px-12"
      style={{
        fontFamily: FONTS.display,
        opacity: 1 - exit,
        transform: `scale(${1 + exit * 0.06})`,
      }}
    >
      {/* 4 Glowing Red Problem Dots Imploding (local 0–35) */}
      {frame < 37 &&
        dotOrigins.map((origin, idx) => (
          <div
            key={idx}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 34,
              height: 34,
              backgroundColor: THEME_COLORS.danger,
              boxShadow: `0 0 36px ${THEME_COLORS.danger}`,
              transform: `translate(${origin.x * (1 - dotProgress)}px, ${origin.y * (1 - dotProgress)}px) scale(${1 - dotProgress * 0.4})`,
              opacity: 1 - dotProgress * 0.25,
            }}
          />
        ))}

      {/* Expanding Indigo + Gold Shockwave Rings (local 35+) */}
      {frame >= 35 && (
        <>
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 320,
              height: 320,
              border: `6px solid ${THEME_COLORS.goldLight}`,
              boxShadow: `0 0 44px ${THEME_COLORS.amberGlow}`,
              transform: `scale(${0.4 + ringProgress * 3.2})`,
              opacity: (1 - ringProgress) * 0.9,
            }}
          />
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 320,
              height: 320,
              border: `5px solid ${THEME_COLORS.indigo}`,
              boxShadow: `0 0 54px ${THEME_COLORS.indigoGlow}`,
              transform: `scale(${0.3 + ringProgress * 3.8})`,
              opacity: (1 - ringProgress) * 0.85,
            }}
          />
        </>
      )}

      {/* Unchanged Athithi Architectural Geometric 'A' Monogram */}
      <div
        className="relative flex items-center justify-center mb-11"
        style={{
          width: 310,
          height: 310,
          borderRadius: 72,
          background: "linear-gradient(145deg, #6366F1 0%, #4338CA 58%, #1E1B4B 100%)",
          border: "3px solid rgba(253, 230, 138, 0.75)",
          boxShadow:
            "0 0 90px rgba(99, 102, 241, 0.72), 0 0 42px rgba(245, 158, 11, 0.35), 0 36px 80px rgba(0, 0, 0, 0.65)",
          transform: `scale(${logoSpring}) rotate(${(1 - logoSpring) * -18}deg)`,
          opacity: frame >= 35 ? logoSpring : 0,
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

      {/* Bold Wide-Tracked ATHITHI Wordmark */}
      <div
        className="font-black uppercase text-center leading-none"
        style={{
          fontSize: 118,
          letterSpacing: interpolate(frame, [46, 76], [24, 12], CLAMP),
          color: THEME_COLORS.white,
          opacity: frame >= 46 ? titleSpring : 0,
          transform: `translateY(${(1 - titleSpring) * 32}px)`,
          ...buildExtrudedText("#312E81", 6, THEME_COLORS.indigoGlow),
        }}
      >
        ATHITHI
      </div>

      {/* Subtitle */}
      <div
        className="mt-5 font-extrabold tracking-wide text-center"
        style={{
          fontSize: 34,
          color: THEME_COLORS.goldLight,
          opacity: interpolate(frame, [56, 74], [0, 1], CLAMP),
        }}
      >
        Smart PG &amp; Hostel Manager
      </div>

      <KineticCaption
        delay={44}
        telugu="ఒకే ఒక్క స్మార్ట్ సొల్యూషన్ — అతిథి యాప్!"
        accentColor={THEME_COLORS.indigo}
      />
    </AbsoluteFill>
  );
};
