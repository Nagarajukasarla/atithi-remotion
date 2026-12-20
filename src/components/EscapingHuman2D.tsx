import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { COLORS, FONTS, SPRING_CONFIGS } from "../constants/timeline";

type EscapingHuman2DProps = {
  frame: number;
  startFrame: number;
  endFrame: number;
  bubbleText: string;
  shirtColor: string;
  accentColor: string;
  direction?: "right" | "left";
};

export const EscapingHuman2D: React.FC<EscapingHuman2DProps> = ({
  frame,
  startFrame,
  endFrame,
  bubbleText,
  shirtColor,
  accentColor,
  direction = "right",
}) => {
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame + 4) {
    return null;
  }

  const localFrame = frame - startFrame;
  const duration = endFrame - startFrame;
  const progress = interpolate(localFrame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Quick pop in at start, quick fade out at end
  const enterOpacity = interpolate(localFrame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(
    localFrame,
    [duration - 8, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const popScale = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  // Starts slightly paused scratching head, then walks/escapes out
  const walkDistance = interpolate(progress, [0.15, 1], [0, 290], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dirSign = direction === "right" ? 1 : -1;
  const translateX = dirSign * (-110 + walkDistance);

  // Expressive walking gait + head scratch wobble
  const walkCycle = frame * 0.42;
  const legSwing = Math.sin(walkCycle) * 26;
  const armBackSwing = -Math.sin(walkCycle) * 18;
  const headScratch = Math.sin(frame * 0.55) * 6;
  const bodyBob = Math.abs(Math.sin(walkCycle)) * 6;
  const sweatDropY = (localFrame * 1.4) % 22;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        opacity: enterOpacity * exitOpacity,
        transform: `translateX(${translateX}px) scale(${0.86 + popScale * 0.14})`,
        pointerEvents: "none",
      }}
    >
      {/* Speech Bubble behind/beside escaping tenant */}
      <div
        style={{
          order: direction === "right" ? 0 : 1,
          padding: "14px 26px",
          borderRadius: 24,
          backgroundColor: "rgba(18, 22, 36, 0.96)",
          border: `2.5px solid ${accentColor}`,
          boxShadow: `0 12px 28px rgba(0,0,0,0.55), 0 0 24px ${accentColor}44`,
          transform: `translateY(${-28 - bodyBob * 0.4}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.telugu,
            fontSize: 28,
            fontWeight: 700,
            color: COLORS.white,
            whiteSpace: "nowrap",
          }}
        >
          {bubbleText}
        </div>
        <div
          style={{
            marginTop: 2,
            fontFamily: FONTS.display,
            fontSize: 16,
            fontWeight: 800,
            color: accentColor,
            letterSpacing: 1.1,
            textTransform: "uppercase",
          }}
        >
          Avoiding Rent...
        </div>
      </div>

      {/* 2D Flat-Vector Human SVG touching head & walking/escaping away */}
      <div
        style={{
          order: direction === "right" ? 1 : 0,
          transform: `translateY(${-bodyBob}px) scaleX(${direction === "right" ? 1 : -1})`,
          filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.6))",
        }}
      >
        <svg width="165" height="225" viewBox="0 0 165 225" fill="none">
          {/* Ground shadow */}
          <ellipse cx="82" cy="216" rx="44" ry="7" fill="rgba(0,0,0,0.45)" />

          {/* Back leg */}
          <g transform={`translate(76, 134) rotate(${-legSwing})`}>
            <rect x="-9" y="0" width="18" height="58" rx="9" fill="#1E293B" />
            <rect x="-9" y="52" width="32" height="14" rx="7" fill="#334155" />
          </g>

          {/* Back arm (swinging while rushing off) */}
          <g transform={`translate(68, 78) rotate(${armBackSwing + 22})`}>
            <rect x="-8" y="0" width="16" height="48" rx="8" fill={shirtColor} opacity="0.82" />
            <circle cx="0" cy="50" r="8" fill="#F1C27D" />
          </g>

          {/* Front leg */}
          <g transform={`translate(88, 134) rotate(${legSwing})`}>
            <rect x="-9" y="0" width="18" height="58" rx="9" fill="#334155" />
            <rect x="-9" y="52" width="34" height="14" rx="7" fill="#F8FAFC" />
          </g>

          {/* Torso / Shirt */}
          <path
            d="M58 76 C58 64 106 64 106 76 L112 138 H52 L58 76 Z"
            fill={shirtColor}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2"
          />
          {/* Subtle collar */}
          <path d="M70 67 L82 80 L94 67" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

          {/* Head */}
          <g transform={`translate(84, 38) rotate(${4 + headScratch * 0.35})`}>
            {/* Hair */}
            <path
              d="M-24 -6 C-26 -28 24 -32 25 -6 C16 -14 -8 -16 -24 -6 Z"
              fill="#0F172A"
            />
            {/* Face */}
            <circle cx="0" cy="2" r="23" fill="#F1C27D" />
            {/* Hair top tuft */}
            <path
              d="M-22 -8 C-18 -26 16 -26 22 -8 C12 -16 -6 -16 -22 -8 Z"
              fill="#0F172A"
            />
            {/* Eye looking nervously back */}
            <circle cx="9" cy="-1" r="3" fill="#0F172A" />
            <circle cx="-4" cy="-1" r="3" fill="#0F172A" />
            {/* Raised worried eyebrows */}
            <path d="M-10 -9 L-1 -7" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M5 -7 L14 -10" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            {/* Embarrassed wavy mouth */}
            <path
              d="M-4 11 Q3 7 10 11"
              stroke="#7C2D12"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
            />
            {/* Sweat drop */}
            <path
              d={`M25 ${-10 + sweatDropY} C29 ${-2 + sweatDropY} 29 ${3 + sweatDropY} 25 ${3 + sweatDropY} C21 ${3 + sweatDropY} 21 ${-2 + sweatDropY} 25 ${-10 + sweatDropY} Z`}
              fill="#38BDF8"
              opacity={1 - sweatDropY / 24}
            />
          </g>

          {/* Front arm bent UP touching head (classic "excuse / avoiding" pose!) */}
          <g transform={`translate(94, 78)`}>
            {/* Upper arm going out & slightly up */}
            <path
              d="M0 0 L28 -18 L12 -46"
              stroke={shirtColor}
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Forearm skin hint & hand touching top/back of head */}
            <path
              d="M28 -18 L12 -48"
              stroke="#F1C27D"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
              transform={`rotate(${headScratch}, 28, -18)`}
            />
            <circle
              cx="11"
              cy="-50"
              r="9"
              fill="#F1C27D"
              transform={`rotate(${headScratch}, 28, -18)`}
            />
          </g>

          {/* Motion speed lines behind escaping person */}
          <line
            x1="12"
            y1="96"
            x2="38"
            y2="96"
            stroke={accentColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={0.7}
          />
          <line
            x1="4"
            y1="118"
            x2="34"
            y2="118"
            stroke={accentColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={0.5}
          />
          <line
            x1="18"
            y1="140"
            x2="42"
            y2="140"
            stroke={accentColor}
            strokeWidth="3"
            strokeLinecap="round"
            opacity={0.4}
          />
        </svg>
      </div>
    </div>
  );
};
