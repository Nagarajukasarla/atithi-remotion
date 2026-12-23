import React from "react";
import { BedDouble, IndianRupee, Users, Wallet } from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PaperStack } from "../components/PaperStack";
import { EditorialHeader, SceneTransition } from "../components/SceneTransition";
import { clampInterpolate, V4_EASING, V4_SPRINGS, v4Spring } from "../constants/motion";
import { FONT_DISPLAY, FONT_TELUGU, V4_COLORS, V4_SHADOWS } from "../constants/theme";
import { V4_SCENES } from "../constants/timeline";

const LEDGER_ROWS = [
  { room: "101", tenant: "Ramesh K.", note: "Paid 6,500", status: "OK" },
  { room: "102", tenant: "Suresh M.", note: "Says 5th / 9th?", status: "DUE" },
  { room: "104", tenant: "Kiran V.", note: "Vacated? Check room", status: "MISS" },
  { room: "MISC", tenant: "Kitchen & Staff", note: "Veg + Chef Salary?", status: "DUE" },
] as const;

const PROBLEM_TABS = [
  { num: "01", title: "Rent", tel: "రెంట్", icon: Wallet, delay: 165 },
  { num: "02", title: "Beds", tel: "బెడ్లు", icon: BedDouble, delay: 173 },
  { num: "03", title: "Expenses", tel: "ఖర్చులు", icon: IndianRupee, delay: 181 },
  { num: "04", title: "Staff", tel: "స్టాఫ్", icon: Users, delay: 189 },
] as const;

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerReveal = v4Spring(frame, fps, 0, V4_SPRINGS.editorialRise);
  const ledgerReveal = v4Spring(frame, fps, 16, V4_SPRINGS.paperDrag);
  const stampReveal = v4Spring(frame, fps, 95, V4_SPRINGS.tactileDrop);
  const penSlide = clampInterpolate(frame, [20, 48], [60, 0], V4_EASING.editorial);

  // Subtle damping micro-settle at stamp hit (frame 95..104)
  const impactOffset =
    frame >= 95 && frame <= 104
      ? Math.sin((frame - 95) * 1.4) * (1 - (frame - 95) / 9) * 3
      : 0;

  const stampScale = clampInterpolate(stampReveal, [0, 1], [1.9, 1]);
  const stampOpacity = clampInterpolate(frame, [95, 99], [0, 1]);

  return (
    <SceneTransition
      durationInFrames={V4_SCENES.scene1Hook.duration}
      disableEnter
    >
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
        {/* Top Editorial Hook Typography */}
        <EditorialHeader
          eyebrow="PG & HOSTEL OWNERS"
          titlePrefix="STILL USING"
          titleHighlight="REGISTERS?"
          highlightColor={V4_COLORS.brandBlue}
          pillBg={V4_COLORS.brandBlueSoft}
          pillBorder={V4_COLORS.brandBlueBorder}
          pillText={V4_COLORS.brandBlueDeep}
          progress={headerReveal}
        />

        {/* Telugu Prompt Line */}
        <div
          style={{
            marginTop: -24,
            fontFamily: FONT_TELUGU,
            fontSize: 31,
            fontWeight: 700,
            color: V4_COLORS.inkSecondary,
            opacity: clampInterpolate(frame, [10, 28], [0, 1]),
          }}
        >
          ఇంకా పాత రిజిస్టర్లలో లెక్కలు రాస్తున్నారా?
        </div>

        {/* Tactile Paper Desk Stage */}
        <div
          style={{
            position: "relative",
            transform: `translateY(${clampInterpolate(ledgerReveal, [0, 1], [44, 0]) + impactOffset}px) scale(${clampInterpolate(ledgerReveal, [0, 1], [0.94, 1])})`,
            opacity: clampInterpolate(ledgerReveal, [0, 0.6], [0, 1]),
          }}
        >
          <PaperStack width={820} height={470} padding={34} borderRadius={28}>
            {/* Top Ruled Ledger Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: 18,
                borderBottom: `2px solid ${V4_COLORS.borderHairline}`,
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: V4_COLORS.inkPrimary,
                  letterSpacing: "0.03em",
                }}
              >
                HOSTEL REGISTER — NOVEMBER
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: V4_COLORS.inkMuted,
                }}
              >
                MANUAL LEDGER
              </span>
            </div>

            {/* Ruled Rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {LEDGER_ROWS.map((row) => (
                <div
                  key={row.room}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "92px 210px 1fr 90px",
                    alignItems: "center",
                    padding: "16px 14px",
                    borderRadius: 12,
                    backgroundColor: V4_COLORS.canvasBase,
                    borderBottom: `1px solid ${V4_COLORS.borderHairline}`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: V4_COLORS.inkMuted,
                    }}
                  >
                    {row.room}
                  </span>
                  <span
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      color: V4_COLORS.inkPrimary,
                    }}
                  >
                    {row.tenant}
                  </span>
                  <span
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      color: V4_COLORS.inkSecondary,
                    }}
                  >
                    {row.note}
                  </span>
                  <span
                    style={{
                      textAlign: "right",
                      fontSize: 14,
                      fontWeight: 800,
                      color:
                        row.status === "OK"
                          ? V4_COLORS.statusSuccess
                          : V4_COLORS.accentOrangeDeep,
                    }}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Sleek Resting Pen Accent */}
            <div
              style={{
                position: "absolute",
                right: 34,
                bottom: 24,
                width: 190,
                height: 16,
                borderRadius: 999,
                background:
                  "linear-gradient(90deg, #1E293B 0%, #334155 78%, #CBD5E1 79%, #94A3B8 100%)",
                boxShadow: "0 8px 16px rgba(15, 23, 42, 0.16)",
                transform: `translateX(${penSlide}px) rotate(-14deg)`,
                opacity: clampInterpolate(frame, [20, 40], [0, 0.92]),
              }}
            />

            {/* OUTDATED Stamp (Slams at frame 95) */}
            <div
              style={{
                position: "absolute",
                right: 76,
                top: 128,
                padding: "14px 30px",
                borderRadius: 16,
                border: `4px solid ${V4_COLORS.statusAlert}`,
                backgroundColor: "rgba(255, 241, 242, 0.78)",
                color: V4_COLORS.statusAlert,
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: "0.1em",
                boxShadow: "0 14px 30px rgba(190, 18, 60, 0.14)",
                transform: `rotate(-9deg) scale(${stampScale})`,
                opacity: stampOpacity,
              }}
            >
              OUTDATED
            </div>
          </PaperStack>
        </div>

        {/* Connected 4-Tab Index of Monthly Headaches (Frames 165+) */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              fontFamily: FONT_TELUGU,
              fontSize: 29,
              fontWeight: 700,
              color: V4_COLORS.accentOrangeDeep,
              opacity: clampInterpolate(frame, [152, 168], [0, 1]),
              transform: `translateY(${clampInterpolate(frame, [152, 168], [14, 0])}px)`,
            }}
          >
            ప్రతి నెలా ఈ 4 తలనొప్పులు తప్పవు
          </div>

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
              position: "relative",
            }}
          >
            {PROBLEM_TABS.map((tab) => {
              const p = v4Spring(frame, fps, tab.delay, V4_SPRINGS.focusSnap);
              const Icon = tab.icon;
              return (
                <div
                  key={tab.num}
                  style={{
                    borderRadius: 20,
                    backgroundColor: V4_COLORS.surface,
                    border: `1.5px solid ${V4_COLORS.borderHairline}`,
                    boxShadow: V4_SHADOWS.cardSoft,
                    padding: "20px 14px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                    opacity: clampInterpolate(p, [0, 0.65], [0, 1]),
                    transform: `translateY(${clampInterpolate(p, [0, 1], [28, 0])}px) scale(${clampInterpolate(p, [0, 1], [0.92, 1])})`,
                  }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 14,
                      backgroundColor: V4_COLORS.accentOrangeSoft,
                      border: `1px solid ${V4_COLORS.accentOrangeBorder}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={24} color={V4_COLORS.accentOrangeDeep} strokeWidth={2.2} />
                  </div>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: V4_COLORS.inkMuted,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {tab.num}
                  </span>
                  <span
                    style={{
                      fontSize: 21,
                      fontWeight: 800,
                      color: V4_COLORS.inkPrimary,
                    }}
                  >
                    {tab.title}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_TELUGU,
                      fontSize: 17,
                      fontWeight: 700,
                      color: V4_COLORS.inkSecondary,
                    }}
                  >
                    {tab.tel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneTransition>
  );
};
