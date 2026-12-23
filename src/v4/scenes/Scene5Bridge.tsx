import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { BrandMark } from "../components/BrandMark";
import { SceneTransition } from "../components/SceneTransition";
import { clampInterpolate, V4_EASING, V4_SPRINGS, v4Spring } from "../constants/motion";
import { FONT_DISPLAY, FONT_TELUGU, V4_COLORS, V4_SHADOWS } from "../constants/theme";
import { V4_SCENES } from "../constants/timeline";

const COLLAPSE_PILLS = [
  { label: "01 Rent", xStart: -260, yStart: -240 },
  { label: "02 Beds", xStart: 260, yStart: -240 },
  { label: "03 Expenses", xStart: -260, yStart: 240 },
  { label: "04 Staff", xStart: 260, yStart: 240 },
] as const;

export const Scene5Bridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..38): 4 problem cards pull quietly into the center
  const pullProgress = clampInterpolate(frame, [2, 36], [0, 1], V4_EASING.editorial);
  const pillsOpacity = clampInterpolate(frame, [0, 8, 32, 39], [0, 1, 1, 0]);

  // Phase 2 (38..80): Architectural blue iris expansion clears screen
  const irisScale = clampInterpolate(frame, [38, 72], [0.05, 16], V4_EASING.cameraPush);
  const irisOpacity = clampInterpolate(frame, [38, 48, 72], [0, 0.22, 0]);

  // Phase 3 (46+): Clean BrandReveal ("ATHITHI")
  const markSpring = v4Spring(frame, fps, 46, V4_SPRINGS.brandBloom);
  const wordmarkSpring = v4Spring(frame, fps, 58, V4_SPRINGS.editorialRise);
  const sheenProgress = clampInterpolate(frame, [66, 114], [0, 1], V4_EASING.editorial);

  return (
    <SceneTransition durationInFrames={V4_SCENES.scene5Bridge.duration}>
      <div
        style={{
          height: "100%",
          width: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_DISPLAY,
        }}
      >
        {/* Converging Problem Pills (0..38) */}
        {frame < 44 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: pillsOpacity,
            }}
          >
            {COLLAPSE_PILLS.map((pill) => {
              const x = clampInterpolate(pullProgress, [0, 1], [pill.xStart, 0]);
              const y = clampInterpolate(pullProgress, [0, 1], [pill.yStart, 0]);
              const s = clampInterpolate(pullProgress, [0, 1], [1, 0.45]);
              return (
                <div
                  key={pill.label}
                  style={{
                    position: "absolute",
                    padding: "16px 28px",
                    borderRadius: 18,
                    backgroundColor: V4_COLORS.surface,
                    border: `1.5px solid ${V4_COLORS.accentOrangeBorder}`,
                    boxShadow: V4_SHADOWS.cardSoft,
                    color: V4_COLORS.accentOrangeDeep,
                    fontSize: 22,
                    fontWeight: 800,
                    transform: `translate(${x}px, ${y}px) scale(${s})`,
                  }}
                >
                  {pill.label}
                </div>
              );
            })}
          </div>
        ) : null}

        {/* Crisp Architectural Blue Iris Wipe */}
        {irisOpacity > 0 ? (
          <div
            style={{
              position: "absolute",
              width: 160,
              height: 160,
              borderRadius: "50%",
              backgroundColor: V4_COLORS.brandBlue,
              opacity: irisOpacity,
              transform: `scale(${irisScale})`,
              pointerEvents: "none",
            }}
          />
        ) : null}

        {/* Delicate Architectural Compass Rings Framing Brand Centerpiece */}
        {frame >= 44 ? (
          <>
            <div
              style={{
                position: "absolute",
                width: 470,
                height: 470,
                borderRadius: "50%",
                border: `1.5px solid ${V4_COLORS.brandBlueBorder}`,
                opacity: clampInterpolate(markSpring, [0, 1], [0, 0.55]),
                transform: `scale(${clampInterpolate(markSpring, [0, 1], [0.7, 1])})`,
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: 680,
                height: 680,
                borderRadius: "50%",
                border: `1px dashed ${V4_COLORS.borderStrong}`,
                opacity: clampInterpolate(markSpring, [0, 1], [0, 0.45]),
                transform: `scale(${clampInterpolate(markSpring, [0, 1], [0.75, 1])}) rotate(${Math.round(frame * 0.25)}deg)`,
                pointerEvents: "none",
              }}
            />
          </>
        ) : null}

        {/* Clean Hero Brand Reveal */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 24,
            opacity: clampInterpolate(markSpring, [0, 0.6], [0, 1]),
            transform: `scale(${clampInterpolate(markSpring, [0, 1], [0.84, 1])})`,
          }}
        >
          <div
            style={{
              padding: "9px 22px",
              borderRadius: 999,
              backgroundColor: V4_COLORS.brandBlueSoft,
              border: `1.5px solid ${V4_COLORS.brandBlueBorder}`,
              color: V4_COLORS.brandBlueDeep,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.08em",
            }}
          >
            ONE SMART SOLUTION
          </div>

          <BrandMark size={224} rounded={48} sheenProgress={sheenProgress} />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              opacity: clampInterpolate(wordmarkSpring, [0, 0.65], [0, 1]),
              transform: `translateY(${clampInterpolate(wordmarkSpring, [0, 1], [24, 0])}px)`,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 88,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: V4_COLORS.inkPrimary,
                lineHeight: 1.0,
              }}
            >
              ATHITHI
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: 29,
                fontWeight: 700,
                color: V4_COLORS.brandBlue,
                letterSpacing: "-0.01em",
              }}
            >
              All-in-One Smart PG Manager
            </p>

            <span
              style={{
                marginTop: 4,
                fontFamily: FONT_TELUGU,
                fontSize: 27,
                fontWeight: 700,
                color: V4_COLORS.inkSecondary,
              }}
            >
              ప్రతి టెన్షన్‌కు ఒకే ఒక్క సొల్యూషన్!
            </span>
          </div>
        </div>
      </div>
    </SceneTransition>
  );
};
