import React from "react";
import { AlertTriangle, UserPlus } from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FloorPlan } from "../components/FloorPlan";
import { EditorialHeader, SceneTransition } from "../components/SceneTransition";
import { clampInterpolate, V4_EASING, V4_SPRINGS, v4Spring } from "../constants/motion";
import { FONT_DISPLAY, FONT_TELUGU, V4_COLORS, V4_SHADOWS } from "../constants/theme";
import { V4_SCENES } from "../constants/timeline";

export const Scene3Problem2Beds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerReveal = v4Spring(frame, fps, 0, V4_SPRINGS.editorialRise);
  const blueprintReveal = v4Spring(frame, fps, 16, V4_SPRINGS.paperDrag);
  const enquiryReveal = v4Spring(frame, fps, 105, V4_SPRINGS.editorialRise);
  const alertReveal = v4Spring(frame, fps, 165, V4_SPRINGS.focusSnap);

  const vacateProgress = clampInterpolate(
    frame,
    [52, 118],
    [0, 1],
    V4_EASING.editorial,
  );
  const uncertainProgress = clampInterpolate(
    frame,
    [80, 145],
    [0, 1],
    V4_EASING.easeOutQuad,
  );
  const scanProgress = clampInterpolate(
    frame,
    [134, 196],
    [0, 1],
    V4_EASING.easeInOutSine,
  );

  return (
    <SceneTransition durationInFrames={V4_SCENES.scene3Beds.duration}>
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
          eyebrow="PROBLEM 02 / 04"
          titlePrefix="VACANT BED"
          titleHighlight="CONFUSION"
          subtitle="ఎవరైనా ఖాళీ చేసి వెళ్తే వెంటనే తెలియదు."
          highlightColor={V4_COLORS.accentOrangeDeep}
          progress={headerReveal}
        />

        {/* Mini Architectural Floor Plan Stage */}
        <div
          style={{
            opacity: clampInterpolate(blueprintReveal, [0, 0.7], [0, 1]),
            transform: `translateY(${clampInterpolate(blueprintReveal, [0, 1], [34, 0])}px)`,
          }}
        >
          <FloorPlan
            vacateProgress={vacateProgress}
            uncertainProgress={uncertainProgress}
            scanProgress={scanProgress}
          />
        </div>

        {/* Lower Section: New Walk-In Enquiry & Status Alert */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {/* Prospective Tenant Card */}
          <div
            style={{
              width: "100%",
              borderRadius: 22,
              backgroundColor: V4_COLORS.surface,
              border: `1.5px solid ${V4_COLORS.borderHairline}`,
              boxShadow: V4_SHADOWS.cardSoft,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: clampInterpolate(enquiryReveal, [0, 0.7], [0, 1]),
              transform: `translateX(${clampInterpolate(enquiryReveal, [0, 1], [48, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: V4_COLORS.brandBlueSoft,
                  border: `1px solid ${V4_COLORS.brandBlueBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <UserPlus size={26} color={V4_COLORS.brandBlue} strokeWidth={2.2} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: V4_COLORS.inkPrimary,
                  }}
                >
                  New Walk-In Admission Enquiry
                </span>
                <span
                  style={{
                    fontFamily: FONT_TELUGU,
                    fontSize: 21,
                    fontWeight: 600,
                    color: V4_COLORS.inkSecondary,
                  }}
                >
                  కొత్తవాళ్లు వస్తే ఏ బెడ్ ఖాళీగా ఉందో వెతుక్కోవాలి!
                </span>
              </div>
            </div>
          </div>

          {/* Crisp Editorial Real-Time Gap Banner */}
          <div
            style={{
              width: "100%",
              borderRadius: 18,
              backgroundColor: V4_COLORS.statusAlertSoft,
              border: `1.5px solid ${V4_COLORS.statusAlertBorder}`,
              padding: "18px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              opacity: clampInterpolate(alertReveal, [0, 0.7], [0, 1]),
              transform: `scale(${clampInterpolate(alertReveal, [0, 1], [0.95, 1])})`,
            }}
          >
            <AlertTriangle size={22} color={V4_COLORS.statusAlert} strokeWidth={2.4} />
            <span
              style={{
                fontSize: 21,
                fontWeight: 800,
                color: V4_COLORS.statusAlert,
                letterSpacing: "0.02em",
              }}
            >
              No Real-Time Bed Status
            </span>
          </div>
        </div>
      </div>
    </SceneTransition>
  );
};
