import React from "react";
import { V4_COLORS, V4_SHADOWS } from "../constants/theme";

export interface PaperStackProps {
  width: number;
  height: number;
  children: React.ReactNode;
  backAngleLeft?: number;
  backAngleRight?: number;
  padding?: number;
  borderRadius?: number;
}

export const PaperStack: React.FC<PaperStackProps> = ({
  width,
  height,
  children,
  backAngleLeft = -2.6,
  backAngleRight = 2.2,
  padding = 32,
  borderRadius = 24,
}) => {
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
      }}
    >
      {/* Bottom tilted cream sheet */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius,
          backgroundColor: "#F1F5F9",
          border: `1.5px solid ${V4_COLORS.borderHairline}`,
          transform: `rotate(${backAngleLeft}deg) translate(-8px, 12px)`,
          boxShadow: V4_SHADOWS.cardSoft,
        }}
      />

      {/* Mid warm alabaster sheet */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius,
          backgroundColor: "#F8FAFC",
          border: `1.5px solid ${V4_COLORS.borderHairline}`,
          transform: `rotate(${backAngleRight}deg) translate(7px, 6px)`,
          boxShadow: V4_SHADOWS.cardSoft,
        }}
      />

      {/* Top Crisp Ledger Sheet */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius,
          backgroundColor: V4_COLORS.surface,
          border: `1.5px solid ${V4_COLORS.borderHairline}`,
          boxShadow: V4_SHADOWS.cardElevated,
          padding,
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {children}
      </div>
    </div>
  );
};
