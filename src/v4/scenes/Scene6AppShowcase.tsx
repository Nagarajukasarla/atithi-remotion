import React from "react";
import { Building2, CheckCircle2, UserCheck, Zap } from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PhoneFrameLight } from "../components/PhoneFrameLight";
import { SceneTransition } from "../components/SceneTransition";
import { clampInterpolate, V4_EASING, V4_SPRINGS, v4Spring } from "../constants/motion";
import { FONT_DISPLAY, FONT_TELUGU, V4_COLORS, V4_SHADOWS } from "../constants/theme";
import { V4_ASSETS, V4_SCENES } from "../constants/timeline";

export const Scene6AppShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phrase timeline within Scene 6 (total 489 frames: 39.2s -> 55.5s):
  // Phase A (0..210): Dashboard screen 1 (Pending/Overdue) -> screen 2 (Revenue & Occupancy) @ 118
  // Phase B (210..292): Residents profiles (residents_1.jpg)
  // Phase C (292..489): Floor & bed inventory (rooms.jpg)
  const isPhaseB = frame >= 210 && frame < 292;
  const isPhaseC = frame >= 292;

  const phoneEnter = v4Spring(frame, fps, 0, V4_SPRINGS.screenGlide);

  // Subtle editorial perspective turn per screen without extreme distortion
  const rotateY =
    frame < 210
      ? clampInterpolate(frame, [0, 32, 210], [-10, -4, -2], V4_EASING.editorial)
      : frame < 292
        ? clampInterpolate(frame, [210, 234], [-2, 6], V4_EASING.editorial)
        : clampInterpolate(frame, [292, 318], [6, -3], V4_EASING.editorial);

  // Gentle focus zoom on Phase A Screen 1 -> settle cleanly for Phase A2, B, C
  const dashZoom =
    frame < 118
      ? clampInterpolate(frame, [10, 95], [1.0, 1.035], V4_EASING.editorial)
      : 1.0;

  // Screen source selection
  let primarySrc: string = V4_ASSETS.screens.dashboard1;
  let secondarySrc: string | undefined;
  let secondaryBlend = 0;

  if (isPhaseC) {
    primarySrc = V4_ASSETS.screens.rooms;
  } else if (isPhaseB) {
    primarySrc = V4_ASSETS.screens.residents1;
  } else if (frame >= 112) {
    primarySrc = V4_ASSETS.screens.dashboard1;
    secondarySrc = V4_ASSETS.screens.dashboard2;
    secondaryBlend = clampInterpolate(frame, [114, 132], [0, 1], V4_EASING.editorial);
  }

  // Callout copy per screen phase
  let eyebrowText = "SCREEN 01 • HOME DASHBOARD";
  let pillHeadline = "Instant Dues & Overdue";
  let pillSubtext = "ఎవరి దగ్గర ఎంత పెండింగ్ ఉందో మొదటి స్క్రీన్‌లోనే!";
  let pillDetail = "Pending & overdue balances clearly surfaced at open";
  let PillIcon = Zap;
  let calloutAnimFrame = 18;

  if (!isPhaseB && !isPhaseC && frame >= 120) {
    eyebrowText = "SCREEN 01 • LIVE REVENUE";
    pillHeadline = "Monthly Collection & Occupancy";
    pillSubtext = "నెలవారీ ఆదాయం & ఆక్యుపెన్సీ స్పష్టంగా!";
    pillDetail = "Instant snapshot of month revenue, arrivals & occupancy";
    calloutAnimFrame = 122;
  } else if (isPhaseB) {
    eyebrowText = "SCREEN 02 • RESIDENT PROFILES";
    pillHeadline = "Complete Resident Profiles";
    pillSubtext = "ప్రతి ఒక్కరి పూర్తి వివరాలు ఒకే దగ్గర";
    pillDetail = "Verified paid rent, security deposit & pending dues per tenant";
    PillIcon = UserCheck;
    calloutAnimFrame = 216;
  } else if (isPhaseC) {
    eyebrowText = "SCREEN 03 • FLOOR INVENTORY";
    pillHeadline = "Live Floor & Bed Status";
    pillSubtext = "ఫ్లోర్ల వారీగా ఖాళీ & ఫుల్ బెడ్ల వివరాలు";
    pillDetail = "Floor-by-floor empty, partial & occupied bed visibility";
    PillIcon = Building2;
    calloutAnimFrame = 298;
  }

  const calloutSpring = v4Spring(frame, fps, calloutAnimFrame, V4_SPRINGS.focusSnap);
  const sheenPhase = clampInterpolate((frame - calloutAnimFrame) % 140, [0, 60], [0, 1]);

  return (
    <SceneTransition durationInFrames={V4_SCENES.scene6Showcase.duration}>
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
        {/* Top Non-Occluding Feature Pill Banner */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            opacity: clampInterpolate(calloutSpring, [0, 0.7], [0, 1]),
            transform: `translateY(${clampInterpolate(calloutSpring, [0, 1], [14, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "7px 18px",
              borderRadius: 999,
              backgroundColor: V4_COLORS.brandBlueSoft,
              border: `1.5px solid ${V4_COLORS.brandBlueBorder}`,
              color: V4_COLORS.brandBlueDeep,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.08em",
            }}
          >
            {eyebrowText}
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 48,
              fontWeight: 800,
              color: V4_COLORS.inkPrimary,
              letterSpacing: "-0.03em",
              textAlign: "center",
              lineHeight: 1.08,
            }}
          >
            {pillHeadline}
          </h2>
        </div>

        {/* Unobstructed Light-Mode Smartphone Frame */}
        <div
          style={{
            opacity: clampInterpolate(phoneEnter, [0, 0.65], [0, 1]),
            transform: `translateY(${clampInterpolate(phoneEnter, [0, 1], [44, 0])}px)`,
          }}
        >
          <PhoneFrameLight
            imageSrc={primarySrc}
            secondaryImageSrc={secondarySrc}
            secondaryBlend={secondaryBlend}
            width={490}
            height={1020}
            rotateYDeg={rotateY}
            imageZoom={dashZoom}
            sheenPhase={sheenPhase}
          />
        </div>

        {/* Bottom Glass-White Contextual Callout Pill (Safely Above UI Safe Zone) */}
        <div
          style={{
            width: "100%",
            borderRadius: 24,
            backgroundColor: V4_COLORS.surface,
            border: `1.5px solid ${V4_COLORS.borderHairline}`,
            boxShadow: V4_SHADOWS.cardFloating,
            padding: "20px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
            opacity: clampInterpolate(calloutSpring, [0, 0.7], [0, 1]),
            transform: `translateY(${clampInterpolate(calloutSpring, [0, 1], [18, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                backgroundColor: V4_COLORS.brandBlueSoft,
                border: `1px solid ${V4_COLORS.brandBlueBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <PillIcon size={24} color={V4_COLORS.brandBlue} strokeWidth={2.3} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: FONT_TELUGU,
                  fontSize: 23,
                  fontWeight: 700,
                  color: V4_COLORS.inkPrimary,
                }}
              >
                {pillSubtext}
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: V4_COLORS.inkSecondary,
                }}
              >
                {pillDetail}
              </span>
            </div>
          </div>

          {isPhaseC ? (
            <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
              {[
                { label: "Available", color: "#4F46E5" },
                { label: "Partial", color: V4_COLORS.accentOrange },
                { label: "Full", color: "#E11D48" },
              ].map((dot) => (
                <div
                  key={dot.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 10px",
                    borderRadius: 999,
                    backgroundColor: V4_COLORS.canvasBase,
                    border: `1px solid ${V4_COLORS.borderHairline}`,
                  }}
                >
                  <div
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      backgroundColor: dot.color,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: V4_COLORS.inkPrimary,
                    }}
                  >
                    {dot.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <CheckCircle2 size={28} color={V4_COLORS.brandBlue} strokeWidth={2.3} />
          )}
        </div>
      </div>
    </SceneTransition>
  );
};
