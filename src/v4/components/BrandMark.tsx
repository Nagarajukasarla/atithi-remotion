import React from "react";
import { Img, staticFile } from "remotion";
import { clampInterpolate, V4_EASING } from "../constants/motion";
import { V4_COLORS, V4_SHADOWS } from "../constants/theme";
import { V4_ASSETS } from "../constants/timeline";

export interface BrandMarkProps {
  size?: number;
  sheenProgress?: number; // -1 to 2 for restrained diagonal specular sheen
  rounded?: number;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 148,
  sheenProgress = -1,
  rounded = 34,
}) => {
  const sheenLeft = clampInterpolate(
    sheenProgress,
    [0, 1],
    [-120, 140],
    V4_EASING.editorial,
  );
  const sheenOpacity = sheenProgress >= 0 && sheenProgress <= 1 ? 0.52 : 0;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: rounded,
        backgroundColor: V4_COLORS.surface,
        border: `1.5px solid ${V4_COLORS.borderHairline}`,
        boxShadow: V4_SHADOWS.cardElevated,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: Math.round(size * 0.1),
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile(V4_ASSETS.logo)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          borderRadius: Math.max(12, rounded - 10),
        }}
      />

      {/* Restrained editorial light sweep across porcelain bezel */}
      <div
        style={{
          position: "absolute",
          top: "-25%",
          bottom: "-25%",
          left: `${sheenLeft}%`,
          width: "45%",
          transform: "skewX(-22deg)",
          background:
            "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0) 100%)",
          opacity: sheenOpacity,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
