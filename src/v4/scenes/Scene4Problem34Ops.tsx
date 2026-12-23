import React from "react";
import {
  AlertCircle,
  Building2,
  ChefHat,
  Leaf,
  ShoppingBag,
  Users,
  Wrench,
} from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { EditorialHeader, SceneTransition } from "../components/SceneTransition";
import { clampInterpolate, V4_EASING, V4_SPRINGS, v4Spring } from "../constants/motion";
import { FONT_DISPLAY, FONT_TELUGU, V4_COLORS, V4_SHADOWS } from "../constants/theme";
import { V4_SCENES } from "../constants/timeline";

const EXPENSE_CHIPS = [
  { label: "Groceries", amount: "₹18,200", icon: ShoppingBag, delay: 24 },
  { label: "Vegetables", amount: "₹16,800", icon: Leaf, delay: 38 },
  { label: "Repairs", amount: "₹13,500", icon: Wrench, delay: 52 },
] as const;

const STAFF_ROWS = [
  { title: "Chef Salary", cycle: "Monthly Payroll", icon: ChefHat, delay: 108 },
  { title: "Staff Wages", cycle: "Housekeeping & Helpers", icon: Users, delay: 124 },
  { title: "Building Maintenance", cycle: "Plumbing & Upkeep", icon: Building2, delay: 140 },
] as const;

export const Scene4Problem34Ops: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerReveal = v4Spring(frame, fps, 0, V4_SPRINGS.editorialRise);
  const opsCardReveal = v4Spring(frame, fps, 14, V4_SPRINGS.paperDrag);
  const staffCardReveal = v4Spring(frame, fps, 102, V4_SPRINGS.paperDrag);
  const limitReveal = v4Spring(frame, fps, 196, V4_SPRINGS.focusSnap);

  const counterValue = Math.round(
    clampInterpolate(frame, [26, 86], [0, 48500], V4_EASING.editorial),
  );
  const formattedTotal = counterValue.toLocaleString("en-IN");

  return (
    <SceneTransition durationInFrames={V4_SCENES.scene4Ops.duration}>
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_DISPLAY,
        }}
      >
        <EditorialHeader
          eyebrow="PROBLEMS 03 & 04"
          titlePrefix="DAILY"
          titleHighlight="OPERATIONS"
          subtitle="కిరాణా, రిపేర్లు, చెఫ్ శాలరీ, స్టాఫ్ జీతాలు... ఇవన్నీ లెక్కేయాలి."
          highlightColor={V4_COLORS.accentOrangeDeep}
          progress={headerReveal}
        />

        {/* Problem 03: Daily Expenses Zone */}
        <div
          style={{
            width: "100%",
            borderRadius: 26,
            backgroundColor: V4_COLORS.surface,
            border: `1.5px solid ${V4_COLORS.borderHairline}`,
            boxShadow: V4_SHADOWS.cardElevated,
            padding: "24px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: clampInterpolate(opsCardReveal, [0, 0.7], [0, 1]),
            transform: `translateY(${clampInterpolate(opsCardReveal, [0, 1], [32, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: 14,
              borderBottom: `1px solid ${V4_COLORS.borderHairline}`,
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: V4_COLORS.accentOrangeDeep,
                  letterSpacing: "0.08em",
                  display: "block",
                  marginBottom: 4,
                }}
              >
                PROBLEM 03
              </span>
              <span
                style={{
                  fontSize: 25,
                  fontWeight: 800,
                  color: V4_COLORS.inkPrimary,
                }}
              >
                DAILY EXPENSES
              </span>
            </div>

            <div style={{ textAlign: "right" }}>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: V4_COLORS.inkMuted,
                  display: "block",
                }}
              >
                UNTRACKED TOTAL
              </span>
              <span
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  color: V4_COLORS.inkPrimary,
                  fontVariantNumeric: "tabular-nums",
                  letterSpacing: "-0.02em",
                }}
              >
                ₹{formattedTotal}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 14,
            }}
          >
            {EXPENSE_CHIPS.map((item) => {
              const p = v4Spring(frame, fps, item.delay, V4_SPRINGS.focusSnap);
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  style={{
                    borderRadius: 16,
                    backgroundColor: V4_COLORS.canvasBase,
                    border: `1px solid ${V4_COLORS.borderHairline}`,
                    padding: "16px 14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    opacity: clampInterpolate(p, [0, 0.7], [0, 1]),
                    transform: `translateY(${clampInterpolate(p, [0, 1], [18, 0])}px)`,
                  }}
                >
                  <Icon size={20} color={V4_COLORS.accentOrangeDeep} strokeWidth={2.2} />
                  <span
                    style={{
                      fontSize: 17,
                      fontWeight: 800,
                      color: V4_COLORS.inkPrimary,
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: V4_COLORS.inkSecondary,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {item.amount}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Problem 04: Staff & Salaries Stack */}
        <div
          style={{
            width: "100%",
            borderRadius: 26,
            backgroundColor: V4_COLORS.surface,
            border: `1.5px solid ${V4_COLORS.borderHairline}`,
            boxShadow: V4_SHADOWS.cardElevated,
            padding: "24px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: clampInterpolate(staffCardReveal, [0, 0.7], [0, 1]),
            transform: `translateY(${clampInterpolate(staffCardReveal, [0, 1], [34, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 4,
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: V4_COLORS.brandBlue,
                  letterSpacing: "0.08em",
                  display: "block",
                  marginBottom: 4,
                }}
              >
                PROBLEM 04
              </span>
              <span
                style={{
                  fontSize: 25,
                  fontWeight: 800,
                  color: V4_COLORS.inkPrimary,
                }}
              >
                STAFF & SALARIES
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_TELUGU,
                fontSize: 19,
                fontWeight: 700,
                color: V4_COLORS.inkSecondary,
              }}
            >
              చెఫ్, స్టాఫ్ & మెయింటెనెన్స్
            </span>
          </div>

          {STAFF_ROWS.map((row) => {
            const p = v4Spring(frame, fps, row.delay, V4_SPRINGS.editorialRise);
            const Icon = row.icon;
            return (
              <div
                key={row.title}
                style={{
                  borderRadius: 16,
                  backgroundColor: V4_COLORS.canvasBase,
                  border: `1px solid ${V4_COLORS.borderHairline}`,
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: clampInterpolate(p, [0, 0.7], [0, 1]),
                  transform: `translateX(${clampInterpolate(p, [0, 1], [42, 0])}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      backgroundColor: V4_COLORS.brandBlueSoft,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={20} color={V4_COLORS.brandBlue} strokeWidth={2.2} />
                  </div>
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: V4_COLORS.inkPrimary,
                    }}
                  >
                    {row.title}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: V4_COLORS.inkSecondary,
                  }}
                >
                  {row.cycle}
                </span>
              </div>
            );
          })}
        </div>

        {/* Manual Limit Lockup */}
        <div
          style={{
            width: "100%",
            borderRadius: 18,
            backgroundColor: V4_COLORS.accentOrangeSoft,
            border: `1.5px solid ${V4_COLORS.accentOrangeBorder}`,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            opacity: clampInterpolate(limitReveal, [0, 0.7], [0, 1]),
            transform: `scale(${clampInterpolate(limitReveal, [0, 1], [0.95, 1])})`,
          }}
        >
          <AlertCircle size={22} color={V4_COLORS.accentOrangeDeep} strokeWidth={2.4} />
          <span
            style={{
              fontSize: 21,
              fontWeight: 800,
              color: V4_COLORS.accentOrangeDeep,
            }}
          >
            Impossible to Track Manually
          </span>
        </div>
      </div>
    </SceneTransition>
  );
};
