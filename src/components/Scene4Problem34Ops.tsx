import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ChefHat,
  IndianRupee,
  ShoppingBasket,
  Users,
  Utensils,
  Wrench,
} from "lucide-react";
import {
  COLORS,
  FONTS,
  SPRING_CONFIGS,
  TIMELINE,
  VIDEO,
} from "../constants/timeline";
import { StressedOwner2D } from "./StressedOwner2D";

// Scene 4 starts at 41.2s (global frame 1236 @ 30 FPS)
const CARD_3_FRAME = 51; // 42.9s -> 1287
const VEG_FRAME = 122; // 45.08 -> 1358
const GROC_FRAME = 143; // 45.29 -> 1379
const REPAIR_FRAME = 184; // 47.10 -> 1420

const CARD_4_OUTLINE_FRAME = 258; // 49.80s -> 1494
const CARD_4_TEXT_FRAME = 284; // 50.20 -> 1520
const CHEF_FRAME = 365; // 53.11 -> 1601
const HOUSEKEEPING_FRAME = 380; // 53.26 -> 1616
const MAINTENANCE_FRAME = 421; // 55.07 -> 1657

const OWNER_FRAME = 471; // 56.9s -> 1707

const EXPENSE_ITEMS = [
  {
    label: "Vegetables",
    target: 9200,
    icon: Utensils,
    color: COLORS.emeraldSoft,
    startFrame: VEG_FRAME,
  },
  {
    label: "Groceries",
    target: 18450,
    icon: ShoppingBasket,
    color: COLORS.amber,
    startFrame: GROC_FRAME,
  },
  {
    label: "Repairs",
    target: 6850,
    icon: Wrench,
    color: COLORS.redSoft,
    startFrame: REPAIR_FRAME,
  },
] as const;

const SALARY_SLIPS = [
  {
    role: "Chef",
    amount: "₹14,000",
    status: "DUE",
    color: COLORS.amber,
    delay: CHEF_FRAME,
  },
  {
    role: "Housekeeping",
    amount: "₹11,500",
    status: "PENDING",
    color: COLORS.red,
    delay: HOUSEKEEPING_FRAME,
  },
  {
    role: "Maintenance",
    amount: "₹9,000",
    status: "UNTRACKED",
    color: COLORS.indigo,
    delay: MAINTENANCE_FRAME,
  },
] as const;

export const Scene4Problem34Ops: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalDur = TIMELINE.scene4Ops.duration + VIDEO.transitionFrames;
  const enterFade = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitProgress = interpolate(
    frame,
    [totalDur - VIDEO.transitionFrames - 2, totalDur],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const headerSpring = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  // Card 3 appears at 42.9s (local 51)
  const card3Spring = spring({
    frame: frame - CARD_3_FRAME,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  // Card 4 outline appears FIRST at 49.80s (local 258)
  const card4OutlineSpring = spring({
    frame: frame - CARD_4_OUTLINE_FRAME,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  // Card 4 text inside appears at 50.20 (local 284)
  const card4TextSpring = spring({
    frame: frame - CARD_4_TEXT_FRAME,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  // Gently step the cards back when the stressed 2D owner enters at 56.9s
  const ownerFocus = interpolate(frame, [OWNER_FRAME, OWNER_FRAME + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const implodeScale = 1 - exitProgress * 0.42;

  const totalExpense = EXPENSE_ITEMS.reduce((acc, item) => {
    const val = interpolate(
      frame,
      [item.startFrame, item.startFrame + 38],
      [0, item.target],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    return acc + Math.round(val);
  }, 0);

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONTS.display,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 112,
        paddingLeft: 56,
        paddingRight: 56,
        opacity: enterFade * (1 - exitProgress),
        transform: `scale(${implodeScale})`,
      }}
    >
      {/* Top Section Header (enters immediately at 41.2s) */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 34,
          transform: `translateY(${(1 - headerSpring) * -30}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            padding: "8px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(239, 68, 68, 0.2)",
            border: `1.5px solid ${COLORS.red}`,
            color: COLORS.redSoft,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: 2.2,
            marginBottom: 14,
          }}
        >
          OPERATIONS CHAOS
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: COLORS.white,
            letterSpacing: -1,
            lineHeight: 1.08,
          }}
        >
          WHERE IS THE <span style={{ color: COLORS.goldLight }}>MONEY</span> GOING?
        </div>
      </div>

      {/* Wrapper for dual cards (softly dims/shrinks back when StressedOwner2D enters at 56.9s) */}
      <div
        style={{
          width: "100%",
          opacity: 1 - ownerFocus * 0.56,
          transform: `scale(${1 - ownerFocus * 0.08}) translateY(${-ownerFocus * 28}px)`,
          transformOrigin: "center top",
        }}
      >
        {/* CARD 1: PROBLEM 3 • DAILY EXPENSES (starts at 42.9s / local 51) */}
        <div
          style={{
            position: "relative",
            width: "100%",
            padding: "30px 32px",
            borderRadius: 34,
            background:
              "linear-gradient(145deg, rgba(24, 29, 48, 0.90) 0%, rgba(14, 17, 29, 0.92) 100%)",
            border: `2px solid ${COLORS.glassBorderWarm}`,
            boxShadow:
              "0 26px 56px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.14)",
            marginBottom: 30,
            opacity: frame >= CARD_3_FRAME ? card3Spring : 0,
            transform: `translateY(${(1 - card3Spring) * -56 + exitProgress * 160}px) scale(${0.92 + card3Spring * 0.08})`,
            overflow: "hidden",
          }}
        >
          {/* Outlined Watermark 3 */}
          <div
            style={{
              position: "absolute",
              right: 22,
              top: -28,
              fontSize: 210,
              fontWeight: 900,
              color: "transparent",
              WebkitTextStroke: "3px rgba(245, 158, 11, 0.14)",
              lineHeight: 1,
              pointerEvents: "none",
            }}
          >
            3
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 22,
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 18px",
                  borderRadius: 999,
                  backgroundColor: COLORS.amber,
                  color: "#0B0D14",
                  fontSize: 19,
                  fontWeight: 900,
                  letterSpacing: 1.8,
                  marginBottom: 10,
                }}
              >
                <IndianRupee size={18} strokeWidth={2.8} />
                PROBLEM 3
              </div>
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  color: COLORS.white,
                  letterSpacing: -0.6,
                }}
              >
                DAILY EXPENSES
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: COLORS.muted,
                  letterSpacing: 1,
                }}
              >
                THIS MONTH
              </div>
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  color: COLORS.goldLight,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                ₹{totalExpense.toLocaleString("en-IN")}
              </div>
            </div>
          </div>

          {/* Expense Rows: Vegetables (45.08) -> Groceries (45.29) -> Repairs (47.10) */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {EXPENSE_ITEMS.map((item) => {
              const Icon = item.icon;
              const rowSpring = spring({
                frame: frame - item.startFrame,
                fps,
                config: SPRING_CONFIGS.snappy,
              });
              const value = Math.round(
                interpolate(
                  frame,
                  [item.startFrame, item.startFrame + 38],
                  [0, item.target],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
              );
              const maxBarPercent = Math.round((item.target / 20000) * 100);
              const barWidth = interpolate(
                frame,
                [item.startFrame, item.startFrame + 38],
                [4, maxBarPercent],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );

              return (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    padding: "14px 20px",
                    borderRadius: 20,
                    backgroundColor: "rgba(255, 255, 255, 0.045)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    transform: `translateX(${(1 - rowSpring) * -45}px)`,
                    opacity: frame >= item.startFrame ? rowSpring : 0,
                  }}
                >
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 16,
                      backgroundColor: "rgba(11, 13, 20, 0.72)",
                      border: `1.5px solid ${item.color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={30} color={item.color} strokeWidth={2.3} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 26,
                          fontWeight: 800,
                          color: COLORS.white,
                        }}
                      >
                        {item.label}
                      </span>
                      <span
                        style={{
                          fontSize: 30,
                          fontWeight: 900,
                          color: item.color,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        ₹{value.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: 8,
                        borderRadius: 999,
                        backgroundColor: "rgba(255, 255, 255, 0.08)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${barWidth}%`,
                          height: "100%",
                          borderRadius: 999,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CARD 2: PROBLEM 4 • STAFF & SALARIES
            Outline ONLY @ 49.80s (local 258) -> Text @ 50.20 (local 284) */}
        <div
          style={{
            position: "relative",
            width: "100%",
            padding: "30px 32px 32px",
            borderRadius: 34,
            background:
              frame >= CARD_4_TEXT_FRAME
                ? "linear-gradient(145deg, rgba(32, 22, 34, 0.90) 0%, rgba(14, 17, 29, 0.92) 100%)"
                : "rgba(18, 22, 36, 0.25)",
            border: `2.5px solid rgba(239, 68, 68, ${frame >= CARD_4_OUTLINE_FRAME ? 0.65 : 0})`,
            boxShadow:
              frame >= CARD_4_OUTLINE_FRAME
                ? "0 30px 60px rgba(0,0,0,0.48), 0 0 32px rgba(239, 68, 68, 0.18)"
                : "none",
            opacity: frame >= CARD_4_OUTLINE_FRAME ? card4OutlineSpring : 0,
            transform: `translateY(${(1 - card4OutlineSpring) * 70 - exitProgress * 160}px) scale(${0.92 + card4OutlineSpring * 0.08})`,
            overflow: "hidden",
          }}
        >
          {/* Outlined Watermark 4 */}
          <div
            style={{
              position: "absolute",
              right: 22,
              top: -28,
              fontSize: 210,
              fontWeight: 900,
              color: "transparent",
              WebkitTextStroke: "3px rgba(239, 68, 68, 0.16)",
              lineHeight: 1,
              pointerEvents: "none",
              opacity: frame >= CARD_4_TEXT_FRAME ? card4TextSpring : 0,
            }}
          >
            4
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 22,
              opacity: frame >= CARD_4_TEXT_FRAME ? card4TextSpring : 0,
              transform: `translateY(${(1 - card4TextSpring) * 18}px)`,
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 18px",
                  borderRadius: 999,
                  backgroundColor: COLORS.red,
                  color: COLORS.white,
                  fontSize: 19,
                  fontWeight: 900,
                  letterSpacing: 1.8,
                  marginBottom: 10,
                }}
              >
                <Users size={18} strokeWidth={2.8} />
                PROBLEM 4
              </div>
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  color: COLORS.white,
                  letterSpacing: -0.6,
                }}
              >
                STAFF &amp; SALARIES
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              {[ChefHat, Users, Wrench].map((Icon, i) => (
                <div
                  key={i}
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 15,
                    backgroundColor: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `translateY(${Math.sin(frame * 0.14 + i) * 5}px)`,
                  }}
                >
                  <Icon
                    size={26}
                    color={i === 0 ? COLORS.goldLight : COLORS.redSoft}
                    strokeWidth={2.2}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Stacked Salary Slips: Chef (53.11) -> Housekeeping (53.26) -> Maintenance (55.07) */}
          <div
            style={{
              position: "relative",
              height: 368,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {SALARY_SLIPS.map((slip, idx) => {
              const p = spring({
                frame: frame - slip.delay,
                fps,
                config: SPRING_CONFIGS.bouncy,
              });
              const tilt = idx === 0 ? -1.4 : idx === 1 ? 1.2 : -0.7;
              const offsetY = -116 + idx * 116;

              return (
                <div
                  key={slip.role}
                  style={{
                    position: "absolute",
                    width: "96%",
                    padding: "18px 26px",
                    borderRadius: 22,
                    backgroundColor: "rgba(15, 19, 32, 0.96)",
                    border: `2px solid ${slip.color}`,
                    boxShadow: "0 18px 40px rgba(0, 0, 0, 0.65)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transform: `translateY(${offsetY - (1 - p) * 120}px) rotate(${tilt}deg) scale(${0.86 + p * 0.14})`,
                    opacity: frame >= slip.delay ? p : 0,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 12,
                        height: 44,
                        borderRadius: 999,
                        backgroundColor: slip.color,
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 28,
                          fontWeight: 800,
                          color: COLORS.white,
                        }}
                      >
                        {slip.role}
                      </div>
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 700,
                          color: COLORS.muted,
                          letterSpacing: 1,
                        }}
                      >
                        SALARY SLIP #{idx + 1}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontSize: 32,
                        fontWeight: 900,
                        color: COLORS.white,
                      }}
                    >
                      {slip.amount}
                    </div>
                    <div
                      style={{
                        marginTop: 4,
                        display: "inline-block",
                        padding: "4px 12px",
                        borderRadius: 999,
                        backgroundColor: `${slip.color}30`,
                        color: slip.color,
                        fontSize: 14,
                        fontWeight: 900,
                        letterSpacing: 1.3,
                      }}
                    >
                      {slip.status}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2D Stressed Hostel Owner overlay hitting head — enters at 56.9s (local 471)! */}
      {frame >= OWNER_FRAME && (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 135,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 30,
          }}
        >
          <StressedOwner2D frame={frame} startFrame={OWNER_FRAME} />
        </div>
      )}
    </AbsoluteFill>
  );
};
