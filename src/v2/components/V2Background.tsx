import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { V2_CLAMP, V2_COLORS, V2_TIMELINE } from "../v2Timeline";

// Completely distinct from V1's dark tech grid:
// Act 1 (Scenes 1–4): warm architectural ink & tungsten editorial mood
// Act 2 (Scenes 5–7): crisp bright product-control-room studio stage
export const V2Background: React.FC = () => {
  const frame = useCurrentFrame();

  const brightBlend = interpolate(
    frame,
    [
      V2_TIMELINE.worldTransformation.start + 30,
      V2_TIMELINE.worldTransformation.start + 60,
    ],
    [0, 1],
    V2_CLAMP,
  );

  const subtleDrift = Math.sin(frame * 0.018) * 18;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: V2_COLORS.nightSky }}>
      {/* Warm Editorial Problem Stage */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 90% 65% at 50% 25%, #272320 0%, #17181F 52%, #0F172A 100%)",
          opacity: 1 - brightBlend,
        }}
      />

      {/* Subtle architectural paper grain glow in problem world */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: "50%",
          width: 1100,
          height: 1100,
          transform: `translate(-50%, ${subtleDrift}px)`,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245, 241, 232, 0.09) 0%, rgba(245, 158, 11, 0.05) 38%, transparent 70%)",
          opacity: 1 - brightBlend,
        }}
      />

      {/* Bright Clean Product Studio Stage (Atithi Solution World) */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(165deg, #FFFFFF 0%, #F4F6FC 46%, #E0E7FF 100%)",
          opacity: brightBlend,
        }}
      />

      {/* Soft architectural grid lines in solution stage */}
      <AbsoluteFill
        style={{
          opacity: brightBlend * 0.42,
          backgroundImage: `
            linear-gradient(to right, rgba(79, 70, 229, 0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(79, 70, 229, 0.07) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      {/* Gentle indigo studio spotlight */}
      <div
        style={{
          position: "absolute",
          top: -180,
          left: "50%",
          width: 1320,
          height: 980,
          transform: `translate(-50%, ${-subtleDrift * 0.8}px)`,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(79, 70, 229, 0.14) 0%, rgba(129, 140, 248, 0.06) 44%, transparent 72%)",
          opacity: brightBlend,
        }}
      />
    </AbsoluteFill>
  );
};
