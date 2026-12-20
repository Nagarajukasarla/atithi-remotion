import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AlertTriangle, BedDouble, IndianRupee, Users, Wallet } from "lucide-react";
import {
  COLORS,
  FONTS,
  SPRING_CONFIGS,
  TIMELINE,
  VIDEO,
  buildExtrudedTextStyle,
} from "../constants/timeline";

const WARNING_BADGES = [
  {
    num: "1",
    label: "RENT",
    icon: Wallet,
    x: -315,
    y: -175,
    color: COLORS.red,
    glow: "rgba(239, 68, 68, 0.55)",
    delay: 60, // 2.0s
    phase: 0,
  },
  {
    num: "2",
    label: "EMPTY BED",
    icon: BedDouble,
    x: 315,
    y: -145,
    color: COLORS.amber,
    glow: "rgba(245, 158, 11, 0.55)",
    delay: 96, // 3.2s
    phase: 1.4,
  },
  {
    num: "3",
    label: "EXPENSES",
    icon: IndianRupee,
    x: -305,
    y: 165,
    color: COLORS.amber,
    glow: "rgba(245, 158, 11, 0.55)",
    delay: 132, // 4.4s
    phase: 2.7,
  },
  {
    num: "4",
    label: "SALARIES",
    icon: Users,
    x: 305,
    y: 185,
    color: COLORS.red,
    glow: "rgba(239, 68, 68, 0.55)",
    delay: 164, // 5.47s
    phase: 4.0,
  },
] as const;

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalDur = TIMELINE.scene1Hook.duration + VIDEO.transitionFrames;
  const exitProgress = interpolate(
    frame,
    [totalDur - VIDEO.transitionFrames - 2, totalDur],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const badgeSpring = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  const titleDrop = spring({
    frame: frame - 8,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  const subtitleFade = interpolate(frame, [20, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const buildingSpring = spring({
    frame: frame - 26,
    fps,
    config: SPRING_CONFIGS.smooth,
  });

  const buildingFloat = Math.sin(frame * 0.08) * 7;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONTS.display,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 145,
        paddingLeft: 56,
        paddingRight: 56,
        opacity: 1 - exitProgress,
        transform: `scale(${1 - exitProgress * 0.08}) translateY(${-exitProgress * 40}px)`,
      }}
    >
      {/* Top Pill Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 26px",
          borderRadius: 999,
          backgroundColor: "rgba(18, 22, 36, 0.86)",
          border: `1.5px solid ${COLORS.glassBorderWarm}`,
          boxShadow: "0 12px 34px rgba(0,0,0,0.45)",
          transform: `translateY(${(1 - badgeSpring) * -40}px) scale(${0.85 + badgeSpring * 0.15})`,
          marginBottom: 42,
        }}
      >
        <span
          style={{
            color: COLORS.white,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 0.4,
          }}
        >
          @athithi.app
        </span>
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            backgroundColor: COLORS.amber,
            boxShadow: `0 0 12px ${COLORS.amber}`,
          }}
        />
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 16px",
            borderRadius: 999,
            backgroundColor: "rgba(239, 68, 68, 0.2)",
            border: "1px solid rgba(239, 68, 68, 0.5)",
            color: COLORS.redSoft,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.5,
          }}
        >
          <AlertTriangle size={20} strokeWidth={2.6} />4 PROBLEMS
        </span>
      </div>

      {/* 3D Extruded Hero Headline */}
      <div
        style={{
          textAlign: "center",
          transform: `translateY(${(1 - titleDrop) * -120}px) scale(${0.76 + titleDrop * 0.24})`,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            fontSize: 108,
            fontWeight: 900,
            lineHeight: 0.96,
            letterSpacing: -2,
            color: COLORS.goldLight,
            ...buildExtrudedTextStyle(COLORS.goldDark, 7, "rgba(245, 158, 11, 0.45)"),
          }}
        >
          PG
        </div>
        <div
          style={{
            fontSize: 112,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: -2,
            color: COLORS.white,
            ...buildExtrudedTextStyle("#334155", 7, "rgba(255, 255, 255, 0.22)"),
          }}
        >
          OWNERS!
        </div>
      </div>

      {/* Subtitle with crisp Telugu accent */}
      <div
        style={{
          opacity: subtitleFade,
          transform: `translateY(${(1 - subtitleFade) * 18}px)`,
          textAlign: "center",
          marginBottom: 68,
        }}
      >
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: COLORS.muted,
            letterSpacing: 0.6,
          }}
        >
          Facing these daily tensions?
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: FONTS.telugu,
            fontSize: 32,
            fontWeight: 600,
            color: COLORS.amber,
            letterSpacing: 0.4,
          }}
        >
          ప్రతి నెలా ఇదే సమస్య!
        </div>
      </div>

      {/* Center Stage: Stylized PG Building + 4 Orbiting Warning Badges */}
      <div
        style={{
          position: "relative",
          width: 820,
          height: 680,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Radar / Pulse rings */}
        {[0, 1].map((ring) => {
          const ringCycle = ((frame + ring * 30) % 60) / 60;
          const ringScale = 0.68 + ringCycle * 0.72;
          const ringOpacity = (1 - ringCycle) * 0.42;
          return (
            <div
              key={ring}
              style={{
                position: "absolute",
                width: 460,
                height: 460,
                borderRadius: "50%",
                border: `2px solid ${ring === 0 ? COLORS.red : COLORS.amber}`,
                transform: `scale(${ringScale})`,
                opacity: ringOpacity * buildingSpring,
              }}
            />
          );
        })}

        {/* Connecting lines from center to 4 badges */}
        <svg
          width="820"
          height="680"
          viewBox="-410 -340 820 680"
          style={{
            position: "absolute",
            inset: 0,
            overflow: "visible",
          }}
        >
          {WARNING_BADGES.map((b) => {
            const p = spring({
              frame: frame - b.delay,
              fps,
              config: SPRING_CONFIGS.snappy,
            });
            return (
              <line
                key={b.num}
                x1={0}
                y1={0}
                x2={b.x * p}
                y2={b.y * p}
                stroke={b.color}
                strokeWidth={3}
                strokeDasharray="10 10"
                strokeDashoffset={-frame * 1.6}
                opacity={0.55 * p}
              />
            );
          })}
        </svg>

        {/* PG Building Illustration */}
        <div
          style={{
            position: "relative",
            transform: `scale(${buildingSpring}) translateY(${buildingFloat}px)`,
            filter: "drop-shadow(0 28px 46px rgba(0, 0, 0, 0.7))",
          }}
        >
          <svg width="310" height="390" viewBox="0 0 310 390" fill="none">
            <defs>
              <linearGradient id="pgBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#252C44" />
                <stop offset="100%" stopColor="#121625" />
              </linearGradient>
              <linearGradient id="pgRoof" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              <linearGradient id="pgWinOn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>

            {/* Rooftop Signboard */}
            <rect x="52" y="16" width="206" height="44" rx="10" fill="url(#pgRoof)" />
            <text
              x="155"
              y="46"
              textAnchor="middle"
              fill="#0B0D14"
              fontFamily={FONTS.display}
              fontWeight="900"
              fontSize="23"
              letterSpacing="1.8"
            >
              PG HOSTEL
            </text>
            <rect x="98" y="60" width="8" height="22" fill="#64748B" />
            <rect x="204" y="60" width="8" height="22" fill="#64748B" />

            {/* Main Building Body */}
            <rect
              x="40"
              y="80"
              width="230"
              height="292"
              rx="20"
              fill="url(#pgBody)"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="3"
            />
            {/* Top Trim */}
            <rect x="30" y="76" width="250" height="14" rx="7" fill="#334155" />

            {/* 3 Floors x 3 Windows */}
            {[0, 1, 2].map((row) =>
              [0, 1, 2].map((col) => {
                const idx = row * 3 + col;
                const lit =
                  Math.sin(frame * 0.14 + idx * 1.9) > -0.2 || idx === 0 || idx === 4;
                const wx = 70 + col * 62;
                const wy = 114 + row * 66;
                return (
                  <g key={idx}>
                    <rect
                      x={wx}
                      y={wy}
                      width="46"
                      height="44"
                      rx="8"
                      fill={lit ? "url(#pgWinOn)" : "#1E2538"}
                      opacity={lit ? 0.92 : 0.7}
                      stroke={lit ? "#FEF3C7" : "rgba(255,255,255,0.08)"}
                      strokeWidth="1.5"
                    />
                    <line
                      x1={wx + 23}
                      y1={wy + 2}
                      x2={wx + 23}
                      y2={wy + 42}
                      stroke="rgba(11,13,20,0.45)"
                      strokeWidth="2"
                    />
                  </g>
                );
              }),
            )}

            {/* Entrance Door */}
            <rect
              x="118"
              y="310"
              width="74"
              height="62"
              rx="10"
              fill="#0B0D14"
              stroke={COLORS.amber}
              strokeWidth="2.5"
            />
            <circle cx="176" cy="342" r="4" fill={COLORS.amber} />

            {/* Ground Shadow Base */}
            <rect x="18" y="368" width="274" height="12" rx="6" fill="#05070B" />
          </svg>
        </div>

        {/* 4 Pulsing Warning Badges (paced across 2.0s–6.5s to fill the 7s hook) */}
        {WARNING_BADGES.map((badge, idx) => {
          const Icon = badge.icon;
          const enter = spring({
            frame: frame - badge.delay,
            fps,
            config: SPRING_CONFIGS.bouncy,
          });
          // Spotlight highlight while this badge is the newly introduced item
          const nextDelay =
            idx < WARNING_BADGES.length - 1 ? WARNING_BADGES[idx + 1].delay : 196;
          const spotlight = interpolate(
            frame,
            [badge.delay, badge.delay + 8, nextDelay - 6, nextDelay + 4],
            [0, 1, 1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const pulse = 1 + Math.sin(frame * 0.16 + badge.phase) * 0.05;
          const bob = Math.cos(frame * 0.09 + badge.phase) * 7;

          return (
            <div
              key={badge.num}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) translate(${badge.x * enter}px, ${badge.y * enter + bob}px) scale(${enter * (pulse + spotlight * 0.09)})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                opacity: enter,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 112,
                  height: 112,
                  borderRadius: 28,
                  backgroundColor: "rgba(17, 21, 36, 0.94)",
                  border: `3px solid ${badge.color}`,
                  boxShadow: `0 0 ${36 + spotlight * 32}px ${badge.glow}, 0 18px 34px rgba(0,0,0,0.65)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={46} color={badge.color} strokeWidth={2.3} />
                <div
                  style={{
                    position: "absolute",
                    top: -16,
                    right: -16,
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    backgroundColor: badge.color,
                    border: "4px solid #0B0D14",
                    color: "#FFFFFF",
                    fontSize: 25,
                    fontWeight: 900,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 0 ${18 + spotlight * 18}px ${badge.glow}`,
                  }}
                >
                  {badge.num}
                </div>
              </div>
              <div
                style={{
                  padding: "5px 14px",
                  borderRadius: 999,
                  backgroundColor: "rgba(11, 13, 20, 0.9)",
                  border: `1.5px solid ${badge.color}`,
                  boxShadow: spotlight > 0.1 ? `0 0 20px ${badge.glow}` : "none",
                  color: COLORS.white,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: 1.2,
                  whiteSpace: "nowrap",
                }}
              >
                {badge.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Hook Teaser Pill */}
      <div
        style={{
          marginTop: 70,
          opacity: interpolate(frame, [176, 192], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${interpolate(frame, [176, 192], [24, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px)`,
          padding: "16px 34px",
          borderRadius: 18,
          backgroundColor: "rgba(245, 158, 11, 0.12)",
          border: `1.5px solid ${COLORS.glassBorderWarm}`,
          color: COLORS.goldLight,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 1,
        }}
      >
        LET&apos;S BREAK THEM DOWN →
      </div>
    </AbsoluteFill>
  );
};
