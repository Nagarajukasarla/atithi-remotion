import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { BedDouble, IndianRupee, Users, Wrench } from "lucide-react";
import { COLORS, FONTS, SPRING_CONFIGS } from "../constants/timeline";

type StressedOwner2DProps = {
  frame: number;
  startFrame: number;
};

const THOUGHT_CLOUDS = [
  { icon: IndianRupee, label: "RENT?", x: -245, y: -155, color: COLORS.red, phase: 0 },
  { icon: BedDouble, label: "BEDS?", x: 245, y: -145, color: COLORS.amber, phase: 1.5 },
  { icon: Users, label: "SALARY?", x: -265, y: 12, color: COLORS.indigoSoft, phase: 2.8 },
  { icon: Wrench, label: "REPAIR?", x: 265, y: 20, color: COLORS.goldLight, phase: 4.1 },
] as const;

export const StressedOwner2D: React.FC<StressedOwner2DProps> = ({
  frame,
  startFrame,
}) => {
  const { fps } = useVideoConfig();

  if (frame < startFrame) {
    return null;
  }

  const localFrame = frame - startFrame;
  const enter = spring({
    frame: localFrame,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  // Rhythmic stressed head-hitting / tapping bounce
  const hitCycle = Math.sin(localFrame * 0.45);
  const headShakeX = Math.sin(localFrame * 0.9) * 5.5;
  const headTilt = Math.sin(localFrame * 0.45) * 6;
  const handTapLeft = hitCycle * 8;
  const handTapRight = -hitCycle * 8;

  // Floating question marks rising from head
  const qMarks = [
    { x: -72, yOffset: 0, size: 48, color: COLORS.redSoft, speed: 0 },
    { x: 0, yOffset: -28, size: 58, color: COLORS.goldLight, speed: 1.2 },
    { x: 76, yOffset: -6, size: 44, color: COLORS.amber, speed: 2.4 },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 410,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: enter,
        transform: `scale(${0.78 + enter * 0.22}) translateY(${(1 - enter) * 60}px)`,
      }}
    >
      {/* Swirling dark-amber stressed aura */}
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 360,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(239, 68, 68, 0.24) 0%, rgba(245, 158, 11, 0.14) 48%, transparent 74%)",
          filter: "blur(20px)",
          pointerEvents: "none",
        }}
      />

      {/* Unclear swirling thought clouds (Rent?, Beds?, Salary?, Repair?) */}
      {THOUGHT_CLOUDS.map((t, i) => {
        const Icon = t.icon;
        const cEnter = spring({
          frame: localFrame - 6 - i * 4,
          fps,
          config: SPRING_CONFIGS.snappy,
        });
        const floatY = Math.sin(localFrame * 0.14 + t.phase) * 10;
        const floatX = Math.cos(localFrame * 0.11 + t.phase) * 7;

        return (
          <div
            key={t.label}
            style={{
              position: "absolute",
              left: "50%",
              top: "44%",
              transform: `translate(-50%, -50%) translate(${t.x * cEnter + floatX}px, ${t.y * cEnter + floatY}px) scale(${cEnter}) rotate(${Math.sin(localFrame * 0.12 + t.phase) * 4}deg)`,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 20px",
              borderRadius: 999,
              backgroundColor: "rgba(18, 22, 36, 0.94)",
              border: `2px dashed ${t.color}`,
              boxShadow: `0 0 24px ${t.color}44, 0 12px 24px rgba(0,0,0,0.5)`,
              opacity: 0.94 * cEnter,
            }}
          >
            <Icon size={24} color={t.color} strokeWidth={2.6} />
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 20,
                fontWeight: 900,
                color: COLORS.white,
                letterSpacing: 1,
              }}
            >
              {t.label}
            </span>
          </div>
        );
      })}

      {/* Floating ? ? ? Question Marks above head */}
      {qMarks.map((q, idx) => {
        const lift = (localFrame * 0.9 + idx * 14) % 34;
        const qOpacity = interpolate(lift, [0, 8, 26, 34], [0.2, 1, 0.9, 0.15], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              top: 12 + q.yOffset - lift * 0.65,
              left: `calc(50% + ${q.x}px)`,
              transform: `translateX(-50%) rotate(${Math.sin(localFrame * 0.18 + q.speed) * 14}deg)`,
              fontFamily: FONTS.display,
              fontSize: q.size,
              fontWeight: 900,
              color: q.color,
              opacity: qOpacity,
              textShadow: `0 0 20px ${q.color}`,
              pointerEvents: "none",
            }}
          >
            ?
          </div>
        );
      })}

      {/* 2D Hostel Owner SVG — both hands hitting/holding temples in stress */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          transform: `translateX(${headShakeX * 0.4}px)`,
          filter: "drop-shadow(0 22px 36px rgba(0, 0, 0, 0.68))",
          marginTop: 22,
        }}
      >
        <svg width="260" height="255" viewBox="0 0 260 255" fill="none">
          {/* Stress squiggle cloud ring behind head */}
          <path
            d="M72 86 Q58 58 84 44 Q102 22 132 32 Q164 20 180 46 Q206 58 192 86"
            stroke={COLORS.redSoft}
            strokeWidth="3.5"
            strokeDasharray="7 6"
            fill="none"
            opacity="0.7"
          />

          {/* Shoulders / Kurta-Shirt (Hostel Owner) */}
          <path
            d="M66 196 C68 156 192 156 194 196 L202 246 H58 L66 196 Z"
            fill="#1E293B"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2.5"
          />
          {/* Collar + subtle pocket pen */}
          <path
            d="M108 164 L130 194 L152 164"
            stroke="#FBBF24"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="158" y1="204" x2="158" y2="220" stroke={COLORS.amber} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="164" y1="204" x2="164" y2="218" stroke={COLORS.redSoft} strokeWidth="3" strokeLinecap="round" />

          {/* Head */}
          <g transform={`translate(${130 + headShakeX}, 110) rotate(${headTilt})`}>
            {/* Ears */}
            <circle cx="-40" cy="4" r="9" fill="#E6B170" />
            <circle cx="40" cy="4" r="9" fill="#E6B170" />
            {/* Face */}
            <circle cx="0" cy="0" r="41" fill="#F1C27D" />
            {/* Hair */}
            <path
              d="M-40 -8 C-44 -48 44 -52 40 -8 C26 -24 -18 -24 -40 -8 Z"
              fill="#0F172A"
            />
            {/* Slight mustache (friendly hostel uncle/owner!) */}
            <path
              d="M-16 14 Q-7 9 0 13 Q7 9 16 14"
              stroke="#0F172A"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Stressed squeezed > < eyes */}
            <path
              d="M-22 -8 L-10 -2 L-22 4"
              stroke="#0F172A"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M22 -8 L10 -2 L22 4"
              stroke="#0F172A"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Open overwhelmed mouth */}
            <ellipse cx="0" cy="24" rx="10" ry="6" fill="#7F1D1D" />
            {/* Sweat drop */}
            <path
              d="M36 -20 C42 -10 42 -3 36 -3 C30 -3 30 -10 36 -20 Z"
              fill="#38BDF8"
            />
          </g>

          {/* Left Arm raised hitting left side of head */}
          <g transform={`translate(76, 178) rotate(${handTapLeft * 0.5})`}>
            <path
              d="M0 0 L-22 -42 L10 -78"
              stroke="#334155"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="14" cy="-80" r="14" fill="#F1C27D" />
          </g>

          {/* Right Arm raised hitting right side of head */}
          <g transform={`translate(184, 178) rotate(${handTapRight * 0.5})`}>
            <path
              d="M0 0 L22 -42 L-10 -78"
              stroke="#334155"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="-14" cy="-80" r="14" fill="#F1C27D" />
          </g>

          {/* Impact burst lines near temples when hands tap */}
          {Math.abs(hitCycle) > 0.45 && (
            <>
              <line x1="66" y1="88" x2="50" y2="76" stroke={COLORS.amber} strokeWidth="4" strokeLinecap="round" />
              <line x1="62" y1="104" x2="44" y2="102" stroke={COLORS.red} strokeWidth="4" strokeLinecap="round" />
              <line x1="194" y1="88" x2="210" y2="76" stroke={COLORS.amber} strokeWidth="4" strokeLinecap="round" />
              <line x1="198" y1="104" x2="216" y2="102" stroke={COLORS.red} strokeWidth="4" strokeLinecap="round" />
            </>
          )}
        </svg>
      </div>

      {/* Caption Pill */}
      <div
        style={{
          marginTop: 8,
          padding: "14px 32px",
          borderRadius: 999,
          backgroundColor: "rgba(127, 29, 29, 0.72)",
          border: `2px solid ${COLORS.red}`,
          boxShadow: "0 0 32px rgba(239, 68, 68, 0.42)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.telugu,
            fontSize: 28,
            fontWeight: 700,
            color: COLORS.goldLight,
          }}
        >
          ఇవన్నీ గుర్తుపెట్టుకోవడం అంటే మామూలు విషయం కాదు!
        </div>
      </div>
    </div>
  );
};
