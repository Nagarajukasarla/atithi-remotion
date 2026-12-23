import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BedDouble, IndianRupee, Users, Wallet } from "lucide-react";
import {
  CLAMP,
  FONTS,
  GLASS_CARD_STYLE,
  SPRINGS,
  THEME_COLORS,
  buildExtrudedText,
} from "../constants/theme";
import { TIMELINE, VIDEO } from "../constants/timeline";
import { KineticCaption } from "./KineticCaption";

const RADIAL_WARNINGS = [
  { num: "1", label: "Rent", icon: Wallet, x: -300, y: -230, color: THEME_COLORS.danger, delay: 165 },
  { num: "2", label: "Beds", icon: BedDouble, x: 300, y: -230, color: THEME_COLORS.amber, delay: 173 },
  { num: "3", label: "Expenses", icon: IndianRupee, x: -300, y: 230, color: THEME_COLORS.amber, delay: 181 },
  { num: "4", label: "Staff", icon: Users, x: 300, y: 230, color: THEME_COLORS.danger, delay: 189 },
] as const;

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dur = TIMELINE.scene1Hook.duration + VIDEO.transitionFrames;
  const exit = interpolate(frame, [dur - VIDEO.transitionFrames, dur], [0, 1], CLAMP);

  const badgeSpring = spring({ frame, fps, config: SPRINGS.SNAPPY });
  const titleSpring = spring({ frame: frame - 6, fps, config: SPRINGS.SNAPPY });
  const ledgerSpring = spring({ frame: frame - 35, fps, config: SPRINGS.BOUNCY });

  // Red X slash at f 95 ("పాత రిజిస్టర్లలో" ~00:03.2) + micro screen shake
  const slashProgress = interpolate(frame, [95, 109], [0, 1], CLAMP);
  const slashShake =
    frame >= 95 && frame < 109 ? Math.sin((frame - 95) * 2.8) * (1 - (frame - 95) / 14) * 14 : 0;

  // Ledger shrinks slightly at f 165 when 4 warning pills burst radially
  const ledgerShrink = interpolate(frame, [165, 185], [1, 0.78], CLAMP);
  const ledgerOpacity = interpolate(frame, [35, 45], [0, 1], CLAMP);

  return (
    <AbsoluteFill
      className="items-center justify-start px-12 pt-32"
      style={{
        fontFamily: FONTS.display,
        opacity: 1 - exit,
        transform: `translate(${slashShake}px, ${-exit * 30}px) scale(${1 - exit * 0.06})`,
      }}
    >
      {/* Top Pill Badge */}
      <div
        className="px-7 py-3 rounded-full mb-8"
        style={{
          ...GLASS_CARD_STYLE,
          borderColor: "rgba(245, 158, 11, 0.45)",
          boxShadow: `0 0 28px ${THEME_COLORS.amberGlow}`,
          transform: `translateY(${(1 - badgeSpring) * -36}px) scale(${0.82 + badgeSpring * 0.18})`,
        }}
      >
        <span
          className="font-black tracking-widest uppercase"
          style={{ fontSize: 24, color: THEME_COLORS.goldLight }}
        >
          PG &amp; HOSTEL OWNERS
        </span>
      </div>

      {/* Massive 3D-Extruded Headline */}
      <div
        className="text-center mb-10"
        style={{
          transform: `translateY(${(1 - titleSpring) * -80}px) scale(${0.84 + titleSpring * 0.16})`,
        }}
      >
        <div
          className="font-black uppercase leading-none tracking-tight"
          style={{
            fontSize: 84,
            color: THEME_COLORS.white,
            ...buildExtrudedText("#1E293B", 6, "rgba(255,255,255,0.18)"),
          }}
        >
          STILL USING
        </div>
        <div
          className="font-black uppercase leading-none tracking-tight mt-2"
          style={{
            fontSize: 90,
            color: THEME_COLORS.goldLight,
            ...buildExtrudedText(THEME_COLORS.goldDark, 7, THEME_COLORS.amberGlow),
          }}
        >
          REGISTERS?
        </div>
      </div>

      {/* Center Stage: 2.5D Stylized Physical Ledger + Animated Red X + 4 Radial Warning Pills */}
      <div
        className="relative flex items-center justify-center mt-4"
        style={{ width: 880, height: 690 }}
      >
        {/* Radial Connecting Lines */}
        <svg
          width="880"
          height="690"
          viewBox="-440 -345 880 690"
          className="absolute inset-0 overflow-visible pointer-events-none"
        >
          {RADIAL_WARNINGS.map((w) => {
            const p = spring({ frame: frame - w.delay, fps, config: SPRINGS.SNAPPY });
            if (frame < w.delay) return null;
            return (
              <line
                key={w.num}
                x1={0}
                y1={0}
                x2={w.x * p}
                y2={w.y * p}
                stroke={w.color}
                strokeWidth={3}
                strokeDasharray="10 10"
                strokeDashoffset={-frame * 1.8}
                opacity={0.65 * p}
              />
            );
          })}
        </svg>

        {/* 2.5D Stylized Old Physical Ledger / Notebook */}
        <div
          className="relative"
          style={{
            opacity: ledgerOpacity,
            transform: `perspective(1100px) rotateY(${-12 + Math.sin(frame * 0.06) * 2.5}deg) rotateX(6deg) scale(${ledgerSpring * ledgerShrink})`,
            filter: "drop-shadow(0 36px 64px rgba(0, 0, 0, 0.72))",
          }}
        >
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{
              width: 390,
              height: 490,
              background: "linear-gradient(155deg, #272E42 0%, #161B29 100%)",
              border: "3px solid rgba(255,255,255,0.16)",
            }}
          >
            {/* Red Spine Binding */}
            <div
              className="absolute left-0 top-0 bottom-0"
              style={{
                width: 34,
                background: "linear-gradient(180deg, #991B1B 0%, #7F1D1D 100%)",
                borderRight: "2px solid rgba(255,255,255,0.16)",
              }}
            />

            {/* Notebook Cover Label */}
            <div
              className="mx-auto mt-10 rounded-lg px-5 py-3 text-center"
              style={{
                marginLeft: 66,
                marginRight: 32,
                backgroundColor: "#F5F1E8",
                borderBottom: "4px solid #CBD5E1",
              }}
            >
              <div
                className="font-black uppercase tracking-wider"
                style={{ fontSize: 22, color: "#0B0D14" }}
              >
                HOSTEL REGISTER
              </div>
              <div className="font-bold" style={{ fontSize: 14, color: "#64748B" }}>
                MANUAL ACCOUNTS
              </div>
            </div>

            {/* Scribbled Ruled Lines */}
            <div className="mt-10 flex flex-col gap-5" style={{ marginLeft: 66, marginRight: 34 }}>
              {[86, 68, 92, 58, 82, 72].map((w, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div
                    className="rounded-full"
                    style={{
                      width: 10,
                      height: 10,
                      backgroundColor: idx % 2 === 0 ? THEME_COLORS.amber : THEME_COLORS.danger,
                    }}
                  />
                  <div
                    className="rounded"
                    style={{
                      height: 10,
                      width: `${w}%`,
                      backgroundColor: "rgba(255,255,255,0.16)",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Animated Glowing Red X Slash at f 95 */}
            {frame >= 95 && (
              <svg
                width="390"
                height="490"
                viewBox="0 0 390 490"
                className="absolute inset-0 pointer-events-none"
              >
                <line
                  x1="70"
                  y1="100"
                  x2={70 + 260 * Math.min(1, slashProgress * 2)}
                  y2={100 + 300 * Math.min(1, slashProgress * 2)}
                  stroke={THEME_COLORS.danger}
                  strokeWidth="22"
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 18px rgba(239,68,68,0.85))" }}
                />
                {slashProgress > 0.5 && (
                  <line
                    x1="330"
                    y1="100"
                    x2={330 - 260 * Math.min(1, (slashProgress - 0.5) * 2)}
                    y2={100 + 300 * Math.min(1, (slashProgress - 0.5) * 2)}
                    stroke={THEME_COLORS.danger}
                    strokeWidth="22"
                    strokeLinecap="round"
                    style={{ filter: "drop-shadow(0 0 18px rgba(239,68,68,0.85))" }}
                  />
                )}
              </svg>
            )}
          </div>
        </div>

        {/* 4 Glowing Warning Pills Bursting Radially (f 105, 111, 117, 123) */}
        {RADIAL_WARNINGS.map((item, idx) => {
          const Icon = item.icon;
          const p = spring({ frame: frame - item.delay, fps, config: SPRINGS.BOUNCY });
          if (frame < item.delay) return null;
          const floatY = Math.sin(frame * 0.1 + idx) * 6;

          return (
            <div
              key={item.num}
              className="absolute flex items-center gap-3 px-6 py-4 rounded-2xl"
              style={{
                left: "50%",
                top: "50%",
                ...GLASS_CARD_STYLE,
                borderColor: item.color,
                boxShadow: `0 0 36px ${item.color}55, 0 18px 36px rgba(0,0,0,0.65)`,
                transform: `translate(-50%, -50%) translate(${item.x * p}px, ${item.y * p + floatY}px) scale(${p})`,
                opacity: p,
              }}
            >
              <div
                className="flex items-center justify-center rounded-full font-black"
                style={{
                  width: 44,
                  height: 44,
                  backgroundColor: item.color,
                  color: THEME_COLORS.white,
                  fontSize: 24,
                }}
              >
                {item.num}
              </div>
              <Icon size={28} color={item.color} strokeWidth={2.5} />
              <span
                className="font-black uppercase tracking-wide"
                style={{ fontSize: 25, color: THEME_COLORS.white }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Safe-Zone Kinetic Telugu Caption */}
      <KineticCaption
        delay={14}
        english="4 Monthly Headaches"
        telugu="పాత రిజిస్టర్లలో లెక్కలు రాస్తున్నారా?"
        accentColor={THEME_COLORS.danger}
      />
    </AbsoluteFill>
  );
};
