import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlertOctagon,
  Building2,
  ChefHat,
  IndianRupee,
  ShoppingCart,
  Users,
  Wrench,
} from "lucide-react";
import {
  CLAMP,
  FONTS,
  GLASS_CARD_STYLE,
  SPRINGS,
  THEME_COLORS,
} from "../constants/theme";
import { TIMELINE, VIDEO } from "../constants/timeline";
import { KineticCaption } from "./KineticCaption";

const SALARY_SLIPS = [
  { role: "Chef", delay: 135, color: THEME_COLORS.amber, tilt: -2 },
  { role: "Housekeeping", delay: 150, color: THEME_COLORS.danger, tilt: 1.5 },
  { role: "Maintenance", delay: 165, color: THEME_COLORS.indigo, tilt: -1 },
] as const;

// Scene 4: Global 654 – 924 (Local 0 – 270)
export const Scene4Problem34Ops: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dur = TIMELINE.scene4Ops.duration + VIDEO.transitionFrames;
  const enter = interpolate(frame, [0, 6], [0, 1], CLAMP);
  const exit = interpolate(frame, [dur - VIDEO.transitionFrames, dur], [0, 1], CLAMP);

  // Problem 3 slides in from left (local 0–110)
  const card3Spring = spring({ frame, fps, config: SPRINGS.SNAPPY });
  const expenseTotal = Math.round(interpolate(frame, [12, 95], [0, 48500], CLAMP));

  // Problem 4 slides in from right (local 110–210)
  const card4Spring = spring({ frame: frame - 110, fps, config: SPRINGS.SNAPPY });

  // Climax Stress (local 210–270)
  const climaxActive = frame >= 210;
  const climaxSpring = spring({ frame: frame - 210, fps, config: SPRINGS.BOUNCY });
  const tensionShake = climaxActive ? Math.sin(frame * 1.9) * 5 : 0;

  return (
    <AbsoluteFill
      className="items-center justify-start px-12 pt-28"
      style={{
        fontFamily: FONTS.display,
        opacity: enter * (1 - exit),
        transform: `translateX(${tensionShake}px) scale(${1 - exit * 0.08})`,
      }}
    >
      {/* Top Problem 3 Glassmorphic Card: DAILY EXPENSES */}
      <div
        className="w-full rounded-3xl p-8 mb-8 relative overflow-hidden"
        style={{
          ...GLASS_CARD_STYLE,
          borderColor: climaxActive ? THEME_COLORS.danger : "rgba(245, 158, 11, 0.45)",
          boxShadow: climaxActive
            ? `0 0 44px ${THEME_COLORS.dangerGlow}, 0 26px 56px rgba(0,0,0,0.6)`
            : `0 0 34px ${THEME_COLORS.amberGlow}, 0 26px 56px rgba(0,0,0,0.6)`,
          transform: `translateX(${(1 - card3Spring) * -420}px)`,
          opacity: card3Spring,
        }}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <div
              className="inline-block px-4 py-1.5 rounded-full font-black uppercase tracking-widest mb-3"
              style={{
                backgroundColor: THEME_COLORS.amber,
                color: THEME_COLORS.charcoal,
                fontSize: 18,
              }}
            >
              PROBLEM 3 • DAILY EXPENSES
            </div>
            <div className="font-black uppercase" style={{ fontSize: 36, color: THEME_COLORS.white }}>
              GROCERIES &amp; REPAIRS
            </div>
          </div>

          <div className="text-right">
            <div className="font-bold uppercase tracking-wider" style={{ fontSize: 16, color: THEME_COLORS.muted }}>
              MONTHLY TRACKING
            </div>
            <div
              className="font-black tabular-nums"
              style={{ fontSize: 48, color: THEME_COLORS.goldLight }}
            >
              ₹{expenseTotal.toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        {/* Icons Row */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: ShoppingCart, label: "Groceries", color: THEME_COLORS.amber },
            { icon: Wrench, label: "Repairs", color: THEME_COLORS.redSoft },
            { icon: IndianRupee, label: "Daily Bills", color: THEME_COLORS.emeraldSoft },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl p-4 flex flex-col items-center gap-2"
                style={{
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <Icon size={34} color={item.color} strokeWidth={2.4} />
                <span className="font-extrabold" style={{ fontSize: 20, color: THEME_COLORS.white }}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Problem 4 Glassmorphic Card: STAFF & SALARIES (local 110+) */}
      <div
        className="w-full rounded-3xl p-8 relative overflow-hidden"
        style={{
          ...GLASS_CARD_STYLE,
          borderColor: climaxActive ? THEME_COLORS.danger : "rgba(239, 68, 68, 0.45)",
          boxShadow: `0 0 42px ${THEME_COLORS.dangerGlow}, 0 26px 56px rgba(0,0,0,0.6)`,
          transform: `translateX(${(1 - card4Spring) * 420}px)`,
          opacity: frame >= 110 ? card4Spring : 0,
        }}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <div
              className="inline-block px-4 py-1.5 rounded-full font-black uppercase tracking-widest mb-3"
              style={{
                backgroundColor: THEME_COLORS.danger,
                color: THEME_COLORS.white,
                fontSize: 18,
              }}
            >
              PROBLEM 4 • STAFF &amp; SALARIES
            </div>
            <div className="font-black uppercase" style={{ fontSize: 36, color: THEME_COLORS.white }}>
              SALARIES &amp; UPKEEP
            </div>
          </div>

          <div className="flex gap-2">
            {[ChefHat, Users, Building2].map((Icon, i) => (
              <div
                key={i}
                className="flex items-center justify-center rounded-xl"
                style={{
                  width: 50,
                  height: 50,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              >
                <Icon size={25} color={i === 0 ? THEME_COLORS.goldLight : THEME_COLORS.redSoft} />
              </div>
            ))}
          </div>
        </div>

        {/* Stacked Salary Slip Badges piling up */}
        <div className="flex flex-col gap-4">
          {SALARY_SLIPS.map((slip, idx) => {
            const p = spring({ frame: frame - slip.delay, fps, config: SPRINGS.BOUNCY });
            return (
              <div
                key={slip.role}
                className="rounded-2xl px-6 py-4 flex items-center justify-between"
                style={{
                  backgroundColor: "rgba(11, 13, 20, 0.88)",
                  border: `1.5px solid ${slip.color}`,
                  opacity: frame >= slip.delay ? p : 0,
                  transform: `translateY(${(1 - p) * -40}px) rotate(${slip.tilt}deg) scale(${0.9 + p * 0.1})`,
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-3 h-8 rounded-full" style={{ backgroundColor: slip.color }} />
                  <span className="font-extrabold" style={{ fontSize: 26, color: THEME_COLORS.white }}>
                    {slip.role}
                  </span>
                </div>
                <span
                  className="px-4 py-1 rounded-full font-black uppercase tracking-wider"
                  style={{
                    backgroundColor: `${slip.color}28`,
                    color: slip.color,
                    fontSize: 16,
                  }}
                >
                  SALARY SLIP #{idx + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Climax Badge: TOO MUCH TO TRACK! (local 210–270) */}
      {climaxActive && (
        <div
          className="mt-7 px-8 py-4 rounded-full flex items-center gap-3"
          style={{
            backgroundColor: THEME_COLORS.danger,
            boxShadow: `0 0 48px ${THEME_COLORS.dangerGlow}`,
            opacity: climaxSpring,
            transform: `scale(${climaxSpring})`,
          }}
        >
          <AlertOctagon size={30} color={THEME_COLORS.white} strokeWidth={2.6} />
          <span className="font-black uppercase tracking-wider" style={{ fontSize: 28, color: THEME_COLORS.white }}>
            TOO MUCH TO TRACK!
          </span>
        </div>
      )}

      <KineticCaption
        delay={18}
        telugu="ఇవన్నీ గుర్తుపెట్టుకోవడం మామూలు విషయం కాదు!"
        accentColor={THEME_COLORS.danger}
      />
    </AbsoluteFill>
  );
};
