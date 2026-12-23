import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, FONTS, GLASS_CARD_STYLE, SPRINGS, THEME_COLORS } from "../constants/theme";

type KineticCaptionProps = {
  telugu?: string;
  english?: string;
  delay?: number;
  accentColor?: string;
  bottomOffset?: number;
};

// Reusable bottom-safe-zone kinetic caption pill (always >= 260px above bottom edge)
export const KineticCaption: React.FC<KineticCaptionProps> = ({
  telugu,
  english,
  delay = 0,
  accentColor = THEME_COLORS.amber,
  bottomOffset = 272,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const safeBottom = Math.max(260, bottomOffset);
  const enter = spring({
    frame: frame - delay,
    fps,
    config: SPRINGS.SNAPPY,
  });
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], CLAMP);

  if (frame < delay) {
    return null;
  }

  return (
    <div
      className="absolute left-12 right-12 flex justify-center pointer-events-none"
      style={{
        bottom: safeBottom,
        opacity,
        transform: `translateY(${(1 - enter) * 28}px) scale(${0.92 + enter * 0.08})`,
        zIndex: 30,
      }}
    >
      <div
        className="px-7 py-4 rounded-2xl text-center max-w-[920px]"
        style={{
          ...GLASS_CARD_STYLE,
          borderColor: `${accentColor}66`,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.2), 0 0 32px ${accentColor}33, 0 20px 44px rgba(0,0,0,0.6)`,
        }}
      >
        {english && (
          <div
            className="font-extrabold tracking-wide uppercase"
            style={{
              fontFamily: FONTS.display,
              fontSize: 23,
              color: accentColor,
            }}
          >
            {english}
          </div>
        )}
        {telugu && (
          <div
            className="font-bold mt-1"
            style={{
              fontFamily: FONTS.telugu,
              fontSize: 30,
              color: THEME_COLORS.white,
              textShadow: "0 2px 12px rgba(0,0,0,0.8)",
            }}
          >
            {telugu}
          </div>
        )}
      </div>
    </div>
  );
};
