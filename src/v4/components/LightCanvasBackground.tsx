import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clampInterpolate, V4_EASING } from "../constants/motion";
import { V4_COLORS } from "../constants/theme";
import { V4_SCENES } from "../constants/timeline";

export const LightCanvasBackground: React.FC = () => {
  const frame = useCurrentFrame();

  // Smooth shift from operational pain (subtle warm amber/orange wash) to Athithi clarity (clean blue wash)
  const solutionBlend = clampInterpolate(
    frame,
    [V4_SCENES.scene5Bridge.start, V4_SCENES.scene5Bridge.start + 54],
    [0, 1],
    V4_EASING.editorial,
  );

  // Slow continuous editorial drift of ambient light fields (never jittery)
  const primaryGlowX = 540 + Math.sin(frame * 0.012) * 75;
  const primaryGlowY = 440 + Math.cos(frame * 0.01) * 55;
  const secondaryGlowX = 480 + Math.cos(frame * 0.009) * 90;
  const secondaryGlowY = 1360 + Math.sin(frame * 0.011) * 65;

  const topBlueOpacity = clampInterpolate(solutionBlend, [0, 1], [0.06, 0.12]);
  const warmTintOpacity = clampInterpolate(solutionBlend, [0, 1], [0.085, 0.015]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(172deg, ${V4_COLORS.canvasBase} 0%, ${V4_COLORS.canvasSecondary} 56%, #E8EEF5 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Fine architectural dot matrix for editorial paper depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.075) 1.3px, transparent 1.3px)",
          backgroundSize: "34px 34px",
          backgroundPosition: `${Math.round(frame * 0.18)}px ${Math.round(frame * 0.12)}px`,
          opacity: 0.72,
        }}
      />

      {/* Primary Soft Atmospheric Field */}
      <div
        style={{
          position: "absolute",
          width: 960,
          height: 960,
          left: primaryGlowX - 480,
          top: primaryGlowY - 480,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(37, 99, 235, ${topBlueOpacity}) 0%, rgba(37, 99, 235, 0) 68%)`,
          pointerEvents: "none",
        }}
      />

      {/* Warm Editorial Coral / Amber Counter-Glow */}
      <div
        style={{
          position: "absolute",
          width: 860,
          height: 860,
          left: secondaryGlowX - 430,
          top: secondaryGlowY - 430,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(249, 115, 22, ${warmTintOpacity}) 0%, rgba(249, 115, 22, 0) 66%)`,
          pointerEvents: "none",
        }}
      />

      {/* Clean subtle top-to-bottom framing vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(246, 248, 252, 0) 54%, rgba(203, 213, 225, 0.24) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
