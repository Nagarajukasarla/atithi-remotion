import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clampInterpolate, V4_EASING } from "../constants/motion";
import { FONT_DISPLAY, V4_COLORS, V4_SAFE_ZONE } from "../constants/theme";
import { V4_SCENE_OVERLAP } from "../constants/timeline";

export interface SceneTransitionProps {
  durationInFrames: number;
  disableEnter?: boolean;
  disableExit?: boolean;
  children: React.ReactNode;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  durationInFrames,
  disableEnter = false,
  disableExit = false,
  children,
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = disableEnter
    ? 1
    : clampInterpolate(frame, [0, 7], [0, 1], V4_EASING.editorial);

  const exitOpacity = disableExit
    ? 1
    : clampInterpolate(
        frame,
        [durationInFrames - 2, durationInFrames + V4_SCENE_OVERLAP],
        [1, 0],
        V4_EASING.easeOutQuad,
      );

  const enterY = disableEnter
    ? 0
    : clampInterpolate(frame, [0, 9], [16, 0], V4_EASING.editorial);

  const exitScale = disableExit
    ? 1
    : clampInterpolate(
        frame,
        [durationInFrames - 2, durationInFrames + V4_SCENE_OVERLAP],
        [1, 0.985],
        V4_EASING.easeOutQuad,
      );

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enterOpacity, exitOpacity),
        transform: `translateY(${enterY}px) scale(${exitScale})`,
        paddingTop: V4_SAFE_ZONE.top,
        paddingBottom: V4_SAFE_ZONE.bottom,
        paddingLeft: V4_SAFE_ZONE.horizontal,
        paddingRight: V4_SAFE_ZONE.horizontal,
        boxSizing: "border-box",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export interface EditorialHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle?: string;
  highlightColor?: string;
  pillBg?: string;
  pillBorder?: string;
  pillText?: string;
  progress?: number; // 0..1 reveal
}

export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  eyebrow,
  titlePrefix,
  titleHighlight,
  subtitle,
  highlightColor = V4_COLORS.brandBlue,
  pillBg = V4_COLORS.accentOrangeSoft,
  pillBorder = V4_COLORS.accentOrangeBorder,
  pillText = V4_COLORS.accentOrangeDeep,
  progress = 1,
}) => {
  const y = clampInterpolate(progress, [0, 1], [18, 0]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        fontFamily: FONT_DISPLAY,
        opacity: clampInterpolate(progress, [0, 0.7], [0, 1]),
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          padding: "8px 20px",
          borderRadius: 999,
          backgroundColor: pillBg,
          border: `1.5px solid ${pillBorder}`,
          color: pillText,
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: "0.08em",
          marginBottom: 18,
        }}
      >
        {eyebrow}
      </div>

      <h1
        style={{
          margin: 0,
          fontSize: 64,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: "-0.03em",
          color: V4_COLORS.inkPrimary,
        }}
      >
        {titlePrefix}{" "}
        <span style={{ color: highlightColor }}>{titleHighlight}</span>
      </h1>

      {subtitle ? (
        <p
          style={{
            margin: "16px 0 0",
            fontSize: 27,
            fontWeight: 600,
            lineHeight: 1.35,
            color: V4_COLORS.inkSecondary,
            maxWidth: 820,
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
};
