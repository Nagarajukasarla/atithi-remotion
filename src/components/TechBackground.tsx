import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CLAMP, THEME_COLORS } from "../constants/theme";
import { TIMELINE } from "../constants/timeline";

type BokehParticle = {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  phase: number;
  opacity: number;
  colorIndex: number;
};

const seeded = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

export const TechBackground: React.FC = () => {
  const frame = useCurrentFrame();

  // 25 deterministic floating bokeh particles
  const particles = useMemo<BokehParticle[]>(() => {
    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: seeded(i * 3 + 1) * 100,
      y: seeded(i * 3 + 2) * 100,
      size: 4 + seeded(i * 3 + 3) * 8,
      speedY: 0.04 + seeded(i * 5 + 7) * 0.075,
      driftX: (seeded(i * 7 + 11) - 0.5) * 22,
      phase: seeded(i * 11 + 13) * Math.PI * 2,
      opacity: 0.16 + seeded(i * 13 + 17) * 0.32,
      colorIndex: i % 3,
    }));
  }, []);

  // Shift color temperature at Scene 5 Bridge (frame 924)
  const solutionBlend = interpolate(
    frame,
    [TIMELINE.scene5Bridge.start - 12, TIMELINE.scene5Bridge.start + 36],
    [0, 1],
    CLAMP,
  );

  const gridScrollY = (frame * 1.4) % 90;
  const beamSway = Math.sin(frame * 0.025) * 4;

  const problemPalette = [
    THEME_COLORS.danger,
    THEME_COLORS.amber,
    THEME_COLORS.white,
  ];
  const solutionPalette = [
    THEME_COLORS.indigo,
    THEME_COLORS.goldLight,
    THEME_COLORS.emerald,
  ];

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${THEME_COLORS.obsidian} 0%, ${THEME_COLORS.charcoal} 100%)`,
      }}
    >
      {/* Problem Volumetric Glow (Crimson/Amber tension: frames 0–924) */}
      <div
        className="absolute left-1/2 -top-72 pointer-events-none"
        style={{
          width: 1400,
          height: 980,
          transform: "translateX(-50%)",
          background:
            "radial-gradient(circle, rgba(239, 68, 68, 0.22) 0%, rgba(245, 158, 11, 0.12) 40%, transparent 72%)",
          opacity: 1 - solutionBlend,
        }}
      />

      {/* Solution Volumetric Glow (Indigo/Gold/Emerald clarity: frames 924+) */}
      <div
        className="absolute left-1/2 -top-64 pointer-events-none"
        style={{
          width: 1460,
          height: 1120,
          transform: "translateX(-50%)",
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.30) 0%, rgba(16, 185, 129, 0.14) 38%, rgba(245, 158, 11, 0.08) 56%, transparent 76%)",
          opacity: solutionBlend,
        }}
      />

      {/* 3 Soft Diagonal Volumetric Light Rays from Top Center */}
      {[
        { angle: -24 + beamSway, width: 220, left: "36%", op: 0.22 },
        { angle: 0 + beamSway * 0.6, width: 280, left: "50%", op: 0.28 },
        { angle: 24 + beamSway, width: 220, left: "64%", op: 0.22 },
      ].map((ray, idx) => {
        const rayColor =
          solutionBlend < 0.5
            ? idx === 1
              ? "rgba(245, 158, 11, 0.18)"
              : "rgba(239, 68, 68, 0.16)"
            : idx === 0
              ? "rgba(99, 102, 241, 0.22)"
              : idx === 1
                ? "rgba(245, 158, 11, 0.16)"
                : "rgba(16, 185, 129, 0.18)";

        return (
          <div
            key={idx}
            className="absolute -top-40 pointer-events-none"
            style={{
              left: ray.left,
              width: ray.width,
              height: 1500,
              transform: `translateX(-50%) rotate(${ray.angle}deg)`,
              transformOrigin: "top center",
              background: `linear-gradient(180deg, ${rayColor} 0%, transparent 78%)`,
              filter: "blur(26px)",
              opacity: ray.op,
            }}
          />
        );
      })}

      {/* 3D Perspective Floor Grid (rotateX(72deg), continuously scrolling forward) */}
      <div
        className="absolute bottom-0 pointer-events-none"
        style={{
          left: "-45%",
          right: "-45%",
          bottom: -160,
          height: 820,
          transform: "perspective(660px) rotateX(72deg)",
          transformOrigin: "center bottom",
          backgroundImage: `
            linear-gradient(to right, rgba(${solutionBlend > 0.5 ? "99, 102, 241" : "245, 158, 11"}, 0.24) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(${solutionBlend > 0.5 ? "99, 102, 241" : "245, 158, 11"}, 0.24) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "90px 90px",
          backgroundPosition: `0px ${gridScrollY}px`,
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.34) 55%, transparent 94%)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.34) 55%, transparent 94%)",
        }}
      />

      {/* 25 Floating Bokeh Dust Particles */}
      {particles.map((p) => {
        const yPct = (p.y - frame * p.speedY + 1000) % 100;
        const xOff = Math.sin(frame * 0.03 + p.phase) * p.driftX;
        const pulse = 0.55 + Math.sin(frame * 0.07 + p.phase) * 0.45;
        const color =
          solutionBlend > 0.5
            ? solutionPalette[p.colorIndex]
            : problemPalette[p.colorIndex];

        return (
          <div
            key={p.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${yPct}%`,
              width: p.size,
              height: p.size,
              backgroundColor: color,
              opacity: p.opacity * pulse,
              transform: `translate3d(${xOff}px, 0, 0)`,
              boxShadow: `0 0 ${p.size * 3}px ${color}`,
              filter: p.size > 8 ? "blur(1.5px)" : "none",
            }}
          />
        );
      })}

      {/* Edge Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 82% 80% at 50% 48%, transparent 46%, rgba(4, 6, 12, 0.72) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
