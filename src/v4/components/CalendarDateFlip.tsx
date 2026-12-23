import React from "react";
import { clampInterpolate, V4_EASING } from "../constants/motion";
import { FONT_DISPLAY, V4_COLORS, V4_SHADOWS } from "../constants/theme";

export interface CalendarDateFlipProps {
  monthLabel: string;
  targetDay: string;
  prevDay?: string;
  statusLabel: string;
  flipProgress: number; // 0..1 mechanical split-flap progress
  accentColor?: string;
}

export const CalendarDateFlip: React.FC<CalendarDateFlipProps> = ({
  monthLabel,
  targetDay,
  prevDay = "01",
  statusLabel,
  flipProgress,
  accentColor = V4_COLORS.accentOrange,
}) => {
  const flapAngle = clampInterpolate(
    flipProgress,
    [0, 1],
    [0, -180],
    V4_EASING.editorial,
  );
  const showTarget = flipProgress >= 0.48;

  return (
    <div
      style={{
        width: 244,
        borderRadius: 24,
        backgroundColor: V4_COLORS.surface,
        border: `1.5px solid ${V4_COLORS.borderHairline}`,
        boxShadow: V4_SHADOWS.cardFloating,
        overflow: "hidden",
        fontFamily: FONT_DISPLAY,
      }}
    >
      {/* Clean Calendar Header Strip */}
      <div
        style={{
          backgroundColor: accentColor,
          padding: "10px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: V4_COLORS.surface,
        }}
      >
        <span
          style={{
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: "0.1em",
          }}
        >
          {monthLabel}
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.6)",
            }}
          />
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.9)",
            }}
          />
        </div>
      </div>

      {/* Mechanical Split-Flap Core */}
      <div
        style={{
          padding: "18px 20px 18px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          perspective: "800px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 92,
            borderRadius: 16,
            backgroundColor: V4_COLORS.canvasBase,
            border: `1px solid ${V4_COLORS.borderHairline}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <span
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: V4_COLORS.inkPrimary,
              letterSpacing: "-0.03em",
            }}
          >
            {showTarget ? targetDay : prevDay}
          </span>

          {/* Mid mechanical hinge line */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              height: 1.5,
              backgroundColor: V4_COLORS.borderHairline,
            }}
          />

          {/* Turning mechanical upper leaf */}
          {flipProgress > 0 && flipProgress < 1 ? (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "50%",
                transformOrigin: "bottom center",
                transform: `rotateX(${flapAngle}deg)`,
                backgroundColor: "rgba(241, 245, 249, 0.92)",
                borderBottom: `1px solid ${V4_COLORS.borderStrong}`,
                backfaceVisibility: "hidden",
              }}
            />
          ) : null}
        </div>

        {/* Crisp Status Pill */}
        <div
          style={{
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: V4_COLORS.accentOrangeSoft,
            border: `1px solid ${V4_COLORS.accentOrangeBorder}`,
            color: V4_COLORS.accentOrangeDeep,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.06em",
          }}
        >
          {statusLabel}
        </div>
      </div>
    </div>
  );
};
