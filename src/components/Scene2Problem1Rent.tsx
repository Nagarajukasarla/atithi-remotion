import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlertCircle,
  BedDouble,
  BookOpen,
  CalendarX,
  Clock,
  Zap,
} from "lucide-react";
import {
  COLORS,
  FONTS,
  SPRING_CONFIGS,
  TIMELINE,
  VIDEO,
  buildExtrudedTextStyle,
} from "../constants/timeline";
import { EscapingHuman2D } from "./EscapingHuman2D";

const TOTAL_BEDS = 50;

const getBedStatus = (index: number): "paid" | "pending" | "late" => {
  const hash = Math.abs(Math.sin(index * 19.37 + 4.13) * 43758.5453) % 1;
  if (hash < 0.3) return "pending";
  if (hash < 0.48) return "late";
  return "paid";
};

// Scene 2 starts at global frame 270 (9.00s @ 30 FPS)
const BED_START_FRAME = 18; // 9.60s
const FRAMES_PER_BED = 3; // 50 beds finish printing around local 165 (14.50s)
const NOV_5_FRAME = 228; // 16.6s -> 270 + 228 = 498
const HUMAN_1_START = 246; // 17.06s (17*30 + 6 = 516 -> local 246)
const HUMAN_1_END = 297; // 18.9s -> 270 + 297 = 567
const NOV_9_FRAME = 312; // 19.12s (19*30 + 12 = 582 -> local 312)
const HUMAN_2_START = 330; // 20.00s -> 270 + 330 = 600
const HUMAN_2_END = 369; // 21.09s (21*30 + 9 = 639 -> local 369)
const REGISTER_FRAME = 427; // 23.07s (23*30 + 7 = 697 -> local 427)

export const Scene2Problem1Rent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalDur = TIMELINE.scene2Rent.duration + VIDEO.transitionFrames;
  const enterFade = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitProgress = interpolate(
    frame,
    [totalDur - VIDEO.transitionFrames - 2, totalDur],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const headerSpring = spring({
    frame,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  const titlePopSpring = spring({
    frame: frame - 3,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  const printedBedsCount = Math.min(
    TOTAL_BEDS,
    Math.max(0, Math.floor((frame - BED_START_FRAME) / FRAMES_PER_BED) + 1),
  );

  const dateCard5Spring = spring({
    frame: frame - NOV_5_FRAME,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });
  const dateCard9Spring = spring({
    frame: frame - NOV_9_FRAME,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  // Register ONLY appears at 23.07s (local frame 427) and shakes hektically!
  const registerVisible = frame >= REGISTER_FRAME;
  const registerSpring = spring({
    frame: frame - REGISTER_FRAME,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });
  const hecticIntensity = interpolate(
    frame,
    [REGISTER_FRAME, REGISTER_FRAME + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const shakeX = Math.sin(frame * 2.15) * 11 * hecticIntensity;
  const shakeY = Math.cos(frame * 2.65) * 4 * hecticIntensity;
  const shakeRot = Math.cos(frame * 1.85) * 7 * hecticIntensity;

  const hecticBannerOpacity = interpolate(
    frame,
    [REGISTER_FRAME + 6, REGISTER_FRAME + 22],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONTS.display,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 120,
        paddingLeft: 56,
        paddingRight: 56,
        opacity: enterFade * (1 - exitProgress),
        transform: `translateX(${-exitProgress * 70}px) scale(${1 - exitProgress * 0.05})`,
      }}
    >
      {/* Giant Outlined Watermark "1" */}
      <div
        style={{
          position: "absolute",
          top: 90,
          right: 18,
          fontSize: 540,
          fontWeight: 900,
          lineHeight: 0.85,
          color: "transparent",
          WebkitTextStroke: "4px rgba(239, 68, 68, 0.14)",
          userSelect: "none",
          pointerEvents: "none",
          transform: `translateY(${(1 - headerSpring) * 40}px)`,
        }}
      >
        1
      </div>

      {/* Problem Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 26px",
          borderRadius: 999,
          backgroundColor: COLORS.red,
          color: COLORS.white,
          fontSize: 26,
          fontWeight: 900,
          letterSpacing: 2.2,
          boxShadow: "0 0 32px rgba(239, 68, 68, 0.55)",
          transform: `scale(${0.75 + headerSpring * 0.25}) translateY(${(1 - headerSpring) * -30}px)`,
          marginBottom: 26,
        }}
      >
        <AlertCircle size={24} strokeWidth={2.8} />
        PROBLEM 1
      </div>

      {/* Headline */}
      <div
        style={{
          textAlign: "center",
          opacity: interpolate(frame, [2, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${(1 - titlePopSpring) * 28}px) scale(${0.86 + titlePopSpring * 0.14})`,
          marginBottom: 14,
        }}
      >
        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.02,
            letterSpacing: -1.5,
            color: COLORS.white,
            ...buildExtrudedTextStyle("#450A0A", 6, "rgba(239, 68, 68, 0.28)"),
          }}
        >
          RENT
        </div>
        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.02,
            letterSpacing: -1.5,
            color: COLORS.goldLight,
            ...buildExtrudedTextStyle(COLORS.goldDark, 6, "rgba(245, 158, 11, 0.32)"),
          }}
        >
          COLLECTION
        </div>
      </div>

      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: COLORS.muted,
          marginBottom: 42,
          textAlign: "center",
        }}
      >
        50 beds. Different due dates. Endless follow-ups.
      </div>

      {/* 50-Bed Grid Card (10 x 5) */}
      <div
        style={{
          width: "100%",
          padding: "32px 30px 28px",
          borderRadius: 32,
          backgroundColor: COLORS.glass,
          border: `1.5px solid ${COLORS.glassBorder}`,
          boxShadow: "0 26px 60px rgba(0, 0, 0, 0.55)",
          marginBottom: 42,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BedDouble size={28} color={COLORS.amber} strokeWidth={2.5} />
            <span
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: COLORS.white,
                letterSpacing: 0.8,
              }}
            >
              50-BED HOSTEL
            </span>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                backgroundColor: "rgba(245, 158, 11, 0.16)",
                border: "1px solid rgba(245, 158, 11, 0.45)",
                color: COLORS.goldLight,
                fontSize: 18,
                fontWeight: 800,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {printedBedsCount} / 50
            </span>
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 18, fontWeight: 700 }}>
            <span style={{ color: COLORS.emeraldSoft }}>● Paid</span>
            <span style={{ color: COLORS.amber }}>● Late</span>
            <span style={{ color: COLORS.redSoft }}>● Due</span>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(10, 1fr)",
            gap: 11,
          }}
        >
          {Array.from({ length: TOTAL_BEDS }, (_, i) => {
            const bedFrame = BED_START_FRAME + i * FRAMES_PER_BED;
            const appear = spring({
              frame: frame - bedFrame,
              fps,
              config: { damping: 14, stiffness: 260, mass: 0.55 },
            });
            const isPrinted = frame >= bedFrame;
            const status = getBedStatus(i);
            const showProblemColors = frame >= NOV_5_FRAME;
            const blinkOn =
              showProblemColors &&
              status === "pending" &&
              Math.sin(frame * 0.28 + i) > 0;

            const bgColor = !showProblemColors
              ? "rgba(255, 255, 255, 0.09)"
              : status === "paid"
                ? "rgba(16, 185, 129, 0.26)"
                : status === "late"
                  ? "rgba(245, 158, 11, 0.30)"
                  : blinkOn
                    ? "rgba(239, 68, 68, 0.78)"
                    : "rgba(239, 68, 68, 0.34)";

            const borderColor = !showProblemColors
              ? "rgba(255, 255, 255, 0.14)"
              : status === "paid"
                ? COLORS.emerald
                : status === "late"
                  ? COLORS.amber
                  : COLORS.red;

            const iconColor = !showProblemColors
              ? COLORS.muted
              : status === "paid"
                ? COLORS.emeraldSoft
                : status === "late"
                  ? COLORS.goldLight
                  : "#FFFFFF";

            return (
              <div
                key={i}
                style={{
                  aspectRatio: "1 / 1",
                  borderRadius: 12,
                  backgroundColor: isPrinted
                    ? bgColor
                    : "rgba(255, 255, 255, 0.025)",
                  border: `1.5px solid ${isPrinted ? borderColor : "rgba(255, 255, 255, 0.06)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: isPrinted
                    ? `scale(${appear * (blinkOn ? 1.08 : 1)})`
                    : "scale(1)",
                  boxShadow: blinkOn
                    ? "0 0 18px rgba(239, 68, 68, 0.65)"
                    : "none",
                }}
              >
                {isPrinted ? (
                  <BedDouble size={28} color={iconColor} strokeWidth={2.2} />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tilted Calendar Cards (5 NOV @ 16.6s & 9 NOV @ 19.12s) + Hectic Register ONLY @ 23.07s */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 390,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingLeft: 10,
          paddingRight: 10,
        }}
      >
        {/* 5 NOV Card (pops at 16.6s) */}
        <div
          style={{
            width: 300,
            borderRadius: 28,
            backgroundColor: COLORS.glassStrong,
            border: `2.5px solid ${COLORS.red}`,
            boxShadow:
              "0 24px 50px rgba(0, 0, 0, 0.65), 0 0 34px rgba(239, 68, 68, 0.28)",
            overflow: "hidden",
            opacity: frame >= NOV_5_FRAME ? 1 : 0,
            transform: `scale(${dateCard5Spring}) rotate(${-8 + (1 - dateCard5Spring) * -15}deg) translateY(${(1 - dateCard5Spring) * 70}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.red,
              padding: "12px 18px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: 2,
                color: "#FFF",
              }}
            >
              NOV
            </span>
            <CalendarX size={24} color="#FFF" />
          </div>
          <div
            style={{
              padding: "24px 18px 26px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontSize: 108,
                fontWeight: 900,
                color: COLORS.white,
                lineHeight: 0.95,
              }}
            >
              5
            </div>
            <div
              style={{
                marginTop: 18,
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(239, 68, 68, 0.22)",
                border: `2px solid ${COLORS.red}`,
                color: COLORS.redSoft,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 1.8,
              }}
            >
              PENDING
            </div>
          </div>
        </div>

        {/* Center Shaking Register / Manual Diary — ONLY shown starting at 23.07s! */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: registerVisible ? 1 : 0,
            transform: `translate(${shakeX}px, ${shakeY}px) rotate(${shakeRot}deg) scale(${registerSpring})`,
          }}
        >
          {/* Hectic lightning / stress sparks around the register */}
          {registerVisible && (
            <>
              <Zap
                size={34}
                color={COLORS.red}
                style={{
                  position: "absolute",
                  top: -26,
                  left: -24,
                  transform: `rotate(-25deg) scale(${0.85 + Math.abs(Math.sin(frame * 0.5)) * 0.3})`,
                }}
              />
              <Zap
                size={32}
                color={COLORS.amber}
                style={{
                  position: "absolute",
                  top: -22,
                  right: -24,
                  transform: `rotate(25deg) scale(${0.85 + Math.abs(Math.cos(frame * 0.5)) * 0.3})`,
                }}
              />
            </>
          )}

          <div
            style={{
              width: 170,
              height: 170,
              borderRadius: 36,
              backgroundColor: "rgba(239, 68, 68, 0.16)",
              border: `3px solid ${COLORS.amber}`,
              boxShadow:
                "0 0 54px rgba(239, 68, 68, 0.48), 0 0 28px rgba(245, 158, 11, 0.35), 0 18px 36px rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <BookOpen size={82} color={COLORS.goldLight} strokeWidth={2.2} />
          </div>
          <div
            style={{
              marginTop: 14,
              padding: "6px 16px",
              borderRadius: 999,
              backgroundColor: "rgba(11, 13, 20, 0.94)",
              border: `1.5px solid ${COLORS.red}`,
              color: COLORS.redSoft,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: 1.1,
              whiteSpace: "nowrap",
            }}
          >
            MANUAL REGISTER
          </div>
        </div>

        {/* 9 NOV Card (pops at 19.12s) */}
        <div
          style={{
            width: 300,
            borderRadius: 28,
            backgroundColor: COLORS.glassStrong,
            border: `2.5px solid ${COLORS.amber}`,
            boxShadow:
              "0 24px 50px rgba(0, 0, 0, 0.65), 0 0 34px rgba(245, 158, 11, 0.28)",
            overflow: "hidden",
            opacity: frame >= NOV_9_FRAME ? 1 : 0,
            transform: `scale(${dateCard9Spring}) rotate(${8 + (1 - dateCard9Spring) * 15}deg) translateY(${(1 - dateCard9Spring) * 70}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.amber,
              padding: "12px 18px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: 2,
                color: "#0B0D14",
              }}
            >
              NOV
            </span>
            <Clock size={24} color="#0B0D14" strokeWidth={2.6} />
          </div>
          <div
            style={{
              padding: "24px 18px 26px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontSize: 108,
                fontWeight: 900,
                color: COLORS.white,
                lineHeight: 0.95,
              }}
            >
              9
            </div>
            <div
              style={{
                marginTop: 18,
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(239, 68, 68, 0.22)",
                border: `2px solid ${COLORS.red}`,
                color: COLORS.redSoft,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 1.8,
              }}
            >
              PENDING
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Stage: Escaping 2D Human (#1 @ 17.06–18.9s, #2 @ 20.0–21.09s) OR Hectic Register Label (@ 23.07s+) */}
      <div
        style={{
          position: "relative",
          marginTop: 28,
          width: "100%",
          height: 240,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <EscapingHuman2D
          frame={frame}
          startFrame={HUMAN_1_START}
          endFrame={HUMAN_1_END}
          bubbleText="5వ తారీఖు ఇస్తా అన్నా!"
          shirtColor="#6366F1"
          accentColor={COLORS.red}
          direction="right"
        />

        <EscapingHuman2D
          frame={frame}
          startFrame={HUMAN_2_START}
          endFrame={HUMAN_2_END}
          bubbleText="9వ తారీఖు ఇస్తా అన్నా!"
          shirtColor="#F59E0B"
          accentColor={COLORS.amber}
          direction="left"
        />

        {/* Hectic Tracking Callout replacing bottom card after 23.07s */}
        {registerVisible && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              opacity: hecticBannerOpacity,
              transform: `scale(${0.86 + registerSpring * 0.14})`,
              padding: "22px 42px",
              borderRadius: 26,
              background:
                "linear-gradient(90deg, rgba(127, 29, 29, 0.58) 0%, rgba(18, 22, 36, 0.90) 100%)",
              border: `2px solid ${COLORS.red}`,
              boxShadow: "0 0 40px rgba(239, 68, 68, 0.30)",
            }}
          >
            <div
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: COLORS.goldLight,
                letterSpacing: 1.2,
              }}
            >
              HECTIC REGISTER TRACKING!
            </div>
            <div
              style={{
                fontFamily: FONTS.telugu,
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              రిజిస్టర్ పట్టుకొని తిరగడమే సరిపోతుంది!
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
