import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, TIMELINE } from "../constants/timeline";

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  phase: number;
  color: string;
  opacity: number;
};

const seededRandom = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

export const TechBackground: React.FC = () => {
  const frame = useCurrentFrame();

  const particles = useMemo<Particle[]>(() => {
    const palette = [COLORS.amber, COLORS.indigo, COLORS.white, COLORS.goldLight];
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      x: seededRandom(i * 3 + 1) * 100,
      y: seededRandom(i * 3 + 2) * 100,
      size: 2.5 + seededRandom(i * 3 + 3) * 4.5,
      speedY: 0.035 + seededRandom(i * 5 + 7) * 0.065,
      driftX: (seededRandom(i * 7 + 11) - 0.5) * 18,
      phase: seededRandom(i * 11 + 13) * Math.PI * 2,
      color: palette[i % palette.length],
      opacity: 0.16 + seededRandom(i * 13 + 17) * 0.34,
    }));
  }, []);

  // Shift ambient glow tone across story acts: red/amber in problem acts -> indigo/gold in solution acts
  const solutionBlend = interpolate(
    frame,
    [TIMELINE.scene5Bridge.start - 15, TIMELINE.scene5Bridge.start + 45],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const rayRotation = interpolate(frame, [0, 2700], [-14, 34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gridShiftY = (frame * 1.15) % 88;
  const ambientPulse = 0.88 + Math.sin(frame * 0.045) * 0.12;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: "hidden",
      }}
    >
      {/* Base moody depth gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 95% 65% at 50% 10%, #171B2C 0%, #0D101B 48%, #07080D 100%)",
        }}
      />

      {/* Act 1–4 warm amber/crimson ambient top glow */}
      <div
        style={{
          position: "absolute",
          top: -320,
          left: "50%",
          width: 1400,
          height: 980,
          transform: `translateX(-50%) scale(${ambientPulse})`,
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.17) 0%, rgba(239, 68, 68, 0.08) 38%, transparent 72%)",
          opacity: 1 - solutionBlend * 0.65,
        }}
      />

      {/* Act 5–7 indigo/amber hero glow */}
      <div
        style={{
          position: "absolute",
          top: -260,
          left: "50%",
          width: 1500,
          height: 1150,
          transform: `translateX(-50%) scale(${ambientPulse})`,
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, rgba(245, 158, 11, 0.11) 42%, transparent 74%)",
          opacity: solutionBlend,
        }}
      />

      {/* Rotating subtle volumetric radial light rays from top */}
      <div
        style={{
          position: "absolute",
          top: -540,
          left: "50%",
          width: 1800,
          height: 1800,
          transform: `translateX(-50%) rotate(${rayRotation}deg)`,
          opacity: 0.22,
          background: `repeating-conic-gradient(
            from 0deg at 50% 50%,
            rgba(255, 255, 255, 0) 0deg,
            rgba(255, 255, 255, 0) 14deg,
            rgba(245, 158, 11, ${0.14 - solutionBlend * 0.05}) 18deg,
            rgba(99, 102, 241, ${0.05 + solutionBlend * 0.13}) 22deg,
            rgba(255, 255, 255, 0) 27deg,
            rgba(255, 255, 255, 0) 45deg
          )`,
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.28) 48%, transparent 72%)",
          maskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.28) 48%, transparent 72%)",
        }}
      />

      {/* Subtle architectural dot matrix across upper canvas */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.16) 1.4px, transparent 1.4px)",
          backgroundSize: "54px 54px",
          opacity: 0.34,
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 55%, transparent 82%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 55%, transparent 82%)",
        }}
      />

      {/* Floor perspective grid */}
      <div
        style={{
          position: "absolute",
          left: "-45%",
          right: "-45%",
          bottom: -180,
          height: 820,
          transform: "perspective(680px) rotateX(68deg)",
          transformOrigin: "center bottom",
          backgroundImage: `
            linear-gradient(to right, rgba(${solutionBlend > 0.5 ? "99, 102, 241" : "148, 163, 184"}, 0.28) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(${solutionBlend > 0.5 ? "99, 102, 241" : "148, 163, 184"}, 0.28) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "88px 88px",
          backgroundPosition: `0px ${gridShiftY}px`,
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, transparent 96%)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, transparent 96%)",
        }}
      />

      {/* Floating dust particles */}
      {particles.map((p) => {
        const yPercent = (p.y - frame * p.speedY + 1000) % 100;
        const xOffset = Math.sin(frame * 0.025 + p.phase) * p.driftX;
        const twinkle = 0.55 + Math.sin(frame * 0.07 + p.phase) * 0.45;
        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${yPercent}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: p.color,
              opacity: p.opacity * twinkle,
              transform: `translate3d(${xOffset}px, 0, 0)`,
              boxShadow: `0 0 ${p.size * 3.5}px ${p.color}`,
            }}
          />
        );
      })}

      {/* Soft cinematic vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 78% at 50% 50%, transparent 45%, rgba(4, 6, 12, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
