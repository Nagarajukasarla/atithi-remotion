import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, THEME_COLORS } from "../constants/theme";

type PhoneMockup3DProps = {
  children: React.ReactNode;
  rotateY?: number;
  rotateX?: number;
  scale?: number;
  translateY?: number;
  glowColor?: string;
};

// High-craft 3D Smartphone Bezel (560x1140 viewport, perspective(1400px), Dynamic Island, metallic rim, animated glare sweep)
export const PhoneMockup3D: React.FC<PhoneMockup3DProps> = ({
  children,
  rotateY = -6,
  rotateX = 4,
  scale = 1,
  translateY = 0,
  glowColor = THEME_COLORS.indigo,
}) => {
  const frame = useCurrentFrame();

  const glareX = interpolate(frame % 90, [0, 70], [-140, 240], CLAMP);
  const backlightRot = (frame * 0.9) % 360;

  return (
    <div
      className="relative flex items-center justify-center"
      style={{
        transform: `perspective(1400px) translateY(${translateY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Dynamic Rotating Backlight Aura */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 720,
          height: 1120,
          background: `conic-gradient(from ${backlightRot}deg, ${glowColor}55, rgba(245,158,11,0.28), rgba(16,185,129,0.26), ${glowColor}55)`,
          filter: "blur(58px)",
          opacity: 0.72,
          transform: "translateZ(-40px)",
        }}
      />

      {/* Metallic Titanium Rim */}
      <div
        className="relative"
        style={{
          width: 560,
          height: 1140,
          padding: 15,
          borderRadius: 68,
          background:
            "linear-gradient(155deg, #64748B 0%, #1E293B 38%, #0F172A 72%, #475569 100%)",
          boxShadow: `0 48px 110px rgba(0, 0, 0, 0.78), inset 0 1px 1px rgba(255, 255, 255, 0.35), 0 0 64px ${glowColor}44`,
        }}
      >
        {/* Inner Display Screen */}
        <div
          className="relative w-full h-full overflow-hidden bg-white"
          style={{
            borderRadius: 54,
          }}
        >
          {children}

          {/* Animated Glass Glare Sweep */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(118deg, transparent ${glareX - 24}%, rgba(255,255,255,0.24) ${glareX}%, transparent ${glareX + 24}%)`,
            }}
          />

          {/* Dynamic Island */}
          <div
            className="absolute left-1/2 pointer-events-none"
            style={{
              top: 14,
              width: 122,
              height: 26,
              borderRadius: 999,
              backgroundColor: "#07090F",
              transform: "translateX(-50%)",
              boxShadow: "inset 0 1px 2px rgba(255,255,255,0.12)",
            }}
          />
        </div>
      </div>
    </div>
  );
};
