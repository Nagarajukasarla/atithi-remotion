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
import { CLAMP, FONTS, SPRINGS, THEME_COLORS, buildExtrudedText } from "../constants/theme";
import { ASSETS, TIMELINE, VIDEO } from "../constants/timeline";
import { KineticCaption } from "./KineticCaption";

// Scene 5: Global 924 – 1032 (Local 0 – 108)
export const Scene5Bridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dur = TIMELINE.scene5Bridge.duration + VIDEO.transitionFrames;
  const exit = interpolate(frame, [dur - VIDEO.transitionFrames, dur], [0, 1], CLAMP);

  // Local 0–55: 4 glowing red dots race to center and collide
  const dotProgress = interpolate(frame, [0, 55], [0, 1], CLAMP);
  const dotOrigins = [
    { x: -380, y: -520 },
    { x: 380, y: -520 },
    { x: -380, y: 520 },
    { x: 380, y: 520 },
  ];

  // Local 55+: Shockwave + Real Athithi Logo Reveal on "అతిథి యాప్!"
  const ringProgress = interpolate(frame, [55, 98], [0, 1], CLAMP);
  const logoSpring = spring({ frame: frame - 55, fps, config: SPRINGS.BOUNCY });
  const titleSpring = spring({ frame: frame - 66, fps, config: SPRINGS.SNAPPY });

  return (
    <AbsoluteFill
      className="items-center justify-center px-12"
      style={{
        fontFamily: FONTS.display,
        opacity: 1 - exit,
        transform: `scale(${1 + exit * 0.06})`,
      }}
    >
      {/* 4 Glowing Red Problem Dots Imploding (local 0–55) */}
      {frame < 57 &&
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

      {/* Expanding Indigo + Gold Shockwave Rings (local 55+) */}
      {frame >= 55 && (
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

      {/* Real Athithi App Logo Mark */}
      <div
        className="relative flex items-center justify-center mb-11 overflow-hidden"
        style={{
          width: 310,
          height: 310,
          borderRadius: 72,
          border: "3px solid rgba(253, 230, 138, 0.75)",
          boxShadow:
            "0 0 90px rgba(99, 102, 241, 0.72), 0 0 42px rgba(245, 158, 11, 0.35), 0 36px 80px rgba(0, 0, 0, 0.65)",
          transform: `scale(${logoSpring}) rotate(${(1 - logoSpring) * -18}deg)`,
          opacity: frame >= 55 ? logoSpring : 0,
        }}
      >
        <Img
          src={staticFile(ASSETS.images.logo)}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Bold Wide-Tracked ATHITHI Wordmark */}
      <div
        className="font-black uppercase text-center leading-none"
        style={{
          fontSize: 118,
          letterSpacing: interpolate(frame, [66, 98], [24, 12], CLAMP),
          color: THEME_COLORS.white,
          opacity: frame >= 66 ? titleSpring : 0,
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
          opacity: interpolate(frame, [74, 92], [0, 1], CLAMP),
        }}
      >
        Smart PG &amp; Hostel Manager
      </div>

      <KineticCaption
        delay={60}
        telugu="ఒకే ఒక్క స్మార్ట్ సొల్యూషన్ — అతిథి యాప్!"
        accentColor={THEME_COLORS.indigo}
      />
    </AbsoluteFill>
  );
};
