import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { clampInterpolate } from "../constants/motion";
import { V4_COLORS, V4_SHADOWS } from "../constants/theme";

export interface PhoneFrameLightProps {
  imageSrc: string;
  secondaryImageSrc?: string;
  secondaryBlend?: number; // 0 = imageSrc, 1 = secondaryImageSrc (crossfade / vertical glide)
  width?: number;
  height?: number;
  rotateYDeg?: number;
  rotateXDeg?: number;
  scale?: number;
  imageZoom?: number;
  imageTranslateY?: number;
  sheenPhase?: number; // 0..1 diagonal specular gleam
}

export const PhoneFrameLight: React.FC<PhoneFrameLightProps> = ({
  imageSrc,
  secondaryImageSrc,
  secondaryBlend = 0,
  width = 500,
  height = 1040,
  rotateYDeg = 0,
  rotateXDeg = 0,
  scale = 1,
  imageZoom = 1,
  imageTranslateY = 0,
  sheenPhase,
}) => {
  const frame = useCurrentFrame();
  const autoSheen = (frame % 150) / 150;
  const sheenU = sheenPhase !== undefined ? sheenPhase : autoSheen;
  const sheenLeft = clampInterpolate(sheenU, [0, 1], [-85, 135]);
  const sheenOpacity = clampInterpolate(sheenU, [0.05, 0.45, 0.95], [0, 0.22, 0]);

  const outerRadius = 60;
  const innerRadius = 46;

  return (
    <div
      style={{
        perspective: "1600px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width,
          height,
          borderRadius: outerRadius,
          padding: 13,
          background:
            "linear-gradient(145deg, #F8FAFC 0%, #CBD5E1 26%, #F1F5F9 52%, #94A3B8 100%)",
          boxShadow: V4_SHADOWS.phoneShadow,
          border: `1.5px solid ${V4_COLORS.surface}`,
          transform: `scale(${scale}) rotateY(${rotateYDeg}deg) rotateX(${rotateXDeg}deg)`,
          transformStyle: "preserve-3d",
          position: "relative",
        }}
      >
        {/* Inner crisp slate bezel */}
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: innerRadius + 4,
            backgroundColor: "#0F172A",
            padding: 5,
            position: "relative",
          }}
        >
          {/* Screen Viewport */}
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: innerRadius,
              overflow: "hidden",
              position: "relative",
              backgroundColor: V4_COLORS.surface,
            }}
          >
            {/* Primary Screen */}
            <Img
              src={staticFile(imageSrc)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
                transformOrigin: "center 40%",
                transform: `scale(${imageZoom}) translateY(${imageTranslateY}px)`,
                opacity: secondaryImageSrc ? 1 - secondaryBlend : 1,
              }}
            />

            {/* Optional Secondary Screen */}
            {secondaryImageSrc ? (
              <Img
                src={staticFile(secondaryImageSrc)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top center",
                  transform: `translateY(${(1 - secondaryBlend) * 32}px)`,
                  opacity: secondaryBlend,
                }}
              />
            ) : null}

            {/* Restrained Glass Reflection Sheen */}
            <div
              style={{
                position: "absolute",
                top: "-20%",
                bottom: "-20%",
                left: `${sheenLeft}%`,
                width: "42%",
                transform: "skewX(-20deg)",
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0) 100%)",
                opacity: sheenOpacity,
                pointerEvents: "none",
                zIndex: 6,
              }}
            />
          </div>

          {/* Clean architectural earpiece slit integrated into top bezel (never occludes status bar) */}
          <div
            style={{
              position: "absolute",
              top: 2,
              left: "50%",
              transform: "translateX(-50%)",
              width: 72,
              height: 4,
              borderRadius: 999,
              backgroundColor: "#334155",
              zIndex: 7,
            }}
          />
        </div>
      </div>
    </div>
  );
};
