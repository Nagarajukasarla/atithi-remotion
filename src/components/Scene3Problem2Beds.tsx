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
  HelpCircle,
  ScanSearch,
  UserPlus,
  X,
} from "lucide-react";
import {
  COLORS,
  FONTS,
  SPRING_CONFIGS,
  TIMELINE,
  VIDEO,
  buildExtrudedTextStyle,
} from "../constants/timeline";

const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);

// Scene 3 starts at global frame 826 (27.16s @ 30 FPS)
const GRID_START_FRAME = 45; // 29.01s -> 826 + 45 = 871
const POP_X_FRAME = 101; // 30.27s -> 826 + 101 = 927
const POP_Q_FRAME = 104; // 30.30s (+0.10s = +3 frames after X!)
const NEW_ADMISSION_FRAME = 224; // 35.00s -> 826 + 224 = 1050

const POP_X_INDEX = 7; // Day 08 (spaced cleanly from Day 16)
const POP_Q_INDEX = 15; // Day 16

const getCellState = (dayIndex: number, frame: number): "x" | "q" | "idle" => {
  // Keep popped highlight cells locked to their hero X / ? icons once popped
  if (frame >= POP_X_FRAME && dayIndex === POP_X_INDEX) return "x";
  if (frame >= POP_Q_FRAME && dayIndex === POP_Q_INDEX) return "q";

  const tick = Math.floor(frame / 6);
  const hash =
    Math.abs(Math.sin((dayIndex + 1) * 127.1 + (tick + 1) * 311.7) * 43758.5453) %
    1;
  if (hash < 0.36) return "x";
  if (hash < 0.72) return "q";
  return "idle";
};

export const Scene3Problem2Beds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalDur = TIMELINE.scene3Beds.duration + VIDEO.transitionFrames;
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

  const bedPillSpring = spring({
    frame: frame - 18,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  const gridSpring = spring({
    frame: frame - GRID_START_FRAME,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  const popXSpring = spring({
    frame: frame - POP_X_FRAME,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });
  const popQSpring = spring({
    frame: frame - POP_Q_FRAME,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  const admissionSpring = spring({
    frame: frame - NEW_ADMISSION_FRAME,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  // Bouncing "unable to fit" shake for the new admission badge after 35s
  const admissionActive = frame >= NEW_ADMISSION_FRAME;
  const bouncePhase = admissionActive ? frame - NEW_ADMISSION_FRAME : 0;
  const blockedShake =
    admissionActive && bouncePhase > 10
      ? Math.sin(bouncePhase * 0.55) * 9
      : 0;

  const scanPercent = (((frame - GRID_START_FRAME) * 1.45) % 130) - 15;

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
        transform: `translateX(${(1 - enterFade) * 60 - exitProgress * 60}px) scale(${1 - exitProgress * 0.05})`,
      }}
    >
      {/* Giant Outlined Watermark "2" */}
      <div
        style={{
          position: "absolute",
          top: 90,
          right: 18,
          fontSize: 540,
          fontWeight: 900,
          lineHeight: 0.85,
          color: "transparent",
          WebkitTextStroke: "4px rgba(245, 158, 11, 0.14)",
          userSelect: "none",
          pointerEvents: "none",
          transform: `translateY(${(1 - headerSpring) * 40}px)`,
        }}
      >
        2
      </div>

      {/* Problem 2 Badge */}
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
        PROBLEM 2
      </div>

      {/* Headline (text-only intro at 27.16s) */}
      <div
        style={{
          textAlign: "center",
          transform: `translateY(${(1 - headerSpring) * -20}px)`,
          marginBottom: 14,
        }}
      >
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            lineHeight: 1.03,
            letterSpacing: -1.5,
            color: COLORS.goldLight,
            ...buildExtrudedTextStyle(COLORS.goldDark, 6, "rgba(245, 158, 11, 0.35)"),
          }}
        >
          EMPTY BED
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            lineHeight: 1.03,
            letterSpacing: -1.5,
            color: COLORS.white,
            ...buildExtrudedTextStyle("#334155", 6, "rgba(255, 255, 255, 0.2)"),
          }}
        >
          UPDATE
        </div>
      </div>

      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: COLORS.muted,
          marginBottom: 40,
          textAlign: "center",
        }}
      >
        Who checked out? Which bed is actually free today?
      </div>

      {/* Mystery Bed Scanner Pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "20px 38px",
          borderRadius: 999,
          backgroundColor: "rgba(245, 158, 11, 0.14)",
          border: `2px solid ${COLORS.amber}`,
          boxShadow: "0 0 36px rgba(245, 158, 11, 0.25)",
          transform: `scale(${bedPillSpring})`,
          marginBottom: 38,
        }}
      >
        <BedDouble size={44} color={COLORS.goldLight} strokeWidth={2.4} />
        <div
          style={{
            fontSize: 34,
            fontWeight: 900,
            color: COLORS.white,
            letterSpacing: 1.8,
          }}
        >
          1 BED
        </div>
        <span style={{ color: COLORS.amber, fontSize: 30, fontWeight: 900 }}>•</span>
        <div
          style={{
            fontSize: 34,
            fontWeight: 900,
            color: COLORS.goldLight,
            letterSpacing: 1.8,
          }}
        >
          30 DAYS
        </div>
        <ScanSearch
          size={36}
          color={COLORS.redSoft}
          strokeWidth={2.4}
          style={{
            transform: `rotate(${Math.sin(frame * 0.18) * 14}deg)`,
          }}
        />
      </div>

      {/* 30-Day Mystery Calendar Matrix — enters at 29.01s (local 45) */}
      <div
        style={{
          position: "relative",
          width: "100%",
          padding: "34px 30px 34px",
          borderRadius: 34,
          backgroundColor: COLORS.glass,
          border: `1.5px solid ${COLORS.glassBorder}`,
          boxShadow: "0 30px 65px rgba(0, 0, 0, 0.6)",
          overflow: "visible",
          opacity: frame >= GRID_START_FRAME ? gridSpring : 0,
          transform: `translateY(${(1 - gridSpring) * 40}px) scale(${0.92 + gridSpring * 0.08})`,
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: COLORS.white,
              letterSpacing: 1.4,
            }}
          >
            OCCUPANCY TRACKER
          </span>
          <div style={{ display: "flex", gap: 18, fontSize: 20, fontWeight: 800 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: COLORS.redSoft,
              }}
            >
              <X size={20} strokeWidth={3} /> FULL?
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: COLORS.goldLight,
              }}
            >
              <HelpCircle size={20} strokeWidth={2.8} /> FREE?
            </span>
          </div>
        </div>

        {/* 6x5 Day Matrix */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: 14,
            position: "relative",
          }}
        >
          {DAYS.map((day, idx) => {
            const cellEnter = spring({
              frame: frame - GRID_START_FRAME - idx * 0.9,
              fps,
              config: { damping: 14, stiffness: 220, mass: 0.55 },
            });
            const state = getCellState(idx, frame);
            const isX = state === "x";
            const isQ = state === "q";

            const isPoppedX = idx === POP_X_INDEX && frame >= POP_X_FRAME;
            const isPoppedQ = idx === POP_Q_INDEX && frame >= POP_Q_FRAME;
            const popBoost = isPoppedX
              ? 1 + popXSpring * 0.34
              : isPoppedQ
                ? 1 + popQSpring * 0.34
                : 1;

            const bg = isPoppedX
              ? "rgba(239, 68, 68, 0.92)"
              : isPoppedQ
                ? "rgba(245, 158, 11, 0.92)"
                : isX
                  ? "rgba(239, 68, 68, 0.24)"
                  : isQ
                    ? "rgba(245, 158, 11, 0.24)"
                    : "rgba(255, 255, 255, 0.05)";
            const border = isPoppedX
              ? "#FFFFFF"
              : isPoppedQ
                ? "#FFFFFF"
                : isX
                  ? "rgba(239, 68, 68, 0.72)"
                  : isQ
                    ? "rgba(245, 158, 11, 0.72)"
                    : "rgba(255, 255, 255, 0.1)";

            return (
              <div
                key={day}
                style={{
                  position: "relative",
                  zIndex: isPoppedX || isPoppedQ ? 20 : 1,
                  height: 122,
                  borderRadius: 18,
                  backgroundColor: bg,
                  border: `${isPoppedX || isPoppedQ ? 3 : 2}px solid ${border}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 8px 12px",
                  transform: `scale(${cellEnter * popBoost * (isX || isQ ? 1.03 : 0.98)}) rotate(${isPoppedX ? -4 : isPoppedQ ? 4 : 0}deg)`,
                  boxShadow: isPoppedX
                    ? "0 0 46px rgba(239, 68, 68, 0.9), 0 18px 40px rgba(0,0,0,0.65)"
                    : isPoppedQ
                      ? "0 0 46px rgba(245, 158, 11, 0.9), 0 18px 40px rgba(0,0,0,0.65)"
                      : isX
                        ? "0 0 20px rgba(239, 68, 68, 0.25)"
                        : isQ
                          ? "0 0 20px rgba(245, 158, 11, 0.25)"
                          : "none",
                }}
              >
                <span
                  style={{
                    alignSelf: "flex-start",
                    fontSize: 18,
                    fontWeight: 800,
                    color: isPoppedX || isPoppedQ ? "#0B0D14" : COLORS.muted,
                  }}
                >
                  {String(day).padStart(2, "0")}
                </span>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 4,
                  }}
                >
                  {isX ? (
                    <X
                      size={isPoppedX ? 54 : 48}
                      color={isPoppedX ? "#FFFFFF" : COLORS.red}
                      strokeWidth={3.4}
                    />
                  ) : isQ ? (
                    <HelpCircle
                      size={isPoppedQ ? 52 : 46}
                      color={isPoppedQ ? "#0B0D14" : COLORS.amber}
                      strokeWidth={3}
                    />
                  ) : (
                    <span
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        color: "rgba(148, 163, 184, 0.35)",
                      }}
                    >
                      —
                    </span>
                  )}
                </div>

                {/* Tiny pop-out label pill under popped X or ? card */}
                {isPoppedX && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: -18,
                      padding: "3px 10px",
                      borderRadius: 999,
                      backgroundColor: "#0B0D14",
                      border: `1.5px solid ${COLORS.red}`,
                      color: COLORS.redSoft,
                      fontSize: 12,
                      fontWeight: 900,
                      letterSpacing: 0.8,
                      whiteSpace: "nowrap",
                    }}
                  >
                    FULL?
                  </div>
                )}
                {isPoppedQ && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: -18,
                      padding: "3px 10px",
                      borderRadius: 999,
                      backgroundColor: "#0B0D14",
                      border: `1.5px solid ${COLORS.amber}`,
                      color: COLORS.goldLight,
                      fontSize: 12,
                      fontWeight: 900,
                      letterSpacing: 0.8,
                      whiteSpace: "nowrap",
                    }}
                  >
                    EMPTY?
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sweeping Scanner Beam (clipped cleanly inside inner overlay) */}
        {frame >= GRID_START_FRAME && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 34,
              overflow: "hidden",
              pointerEvents: "none",
              zIndex: 5,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: `${scanPercent}%`,
                height: 6,
                background:
                  "linear-gradient(90deg, transparent 0%, #F59E0B 25%, #EF4444 50%, #F59E0B 75%, transparent 100%)",
                boxShadow: "0 0 28px 6px rgba(239, 68, 68, 0.55)",
                opacity: 0.85,
              }}
            />
          </div>
        )}
      </div>

      {/* New Admission Blocked Card — enters at 35.00s (local 224)! */}
      <div
        style={{
          marginTop: 52,
          width: "100%",
          padding: "28px 32px",
          borderRadius: 28,
          background:
            "linear-gradient(90deg, rgba(127, 29, 29, 0.56) 0%, rgba(18, 22, 36, 0.92) 100%)",
          border: `2px solid ${COLORS.red}`,
          boxShadow: "0 0 42px rgba(239, 68, 68, 0.30)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 20,
          opacity: admissionActive ? admissionSpring : 0,
          transform: `translateY(${(1 - admissionSpring) * 40}px) translateX(${blockedShake}px) scale(${0.9 + admissionSpring * 0.1})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 22,
              backgroundColor: "rgba(239, 68, 68, 0.22)",
              border: `2px solid ${COLORS.red}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <UserPlus size={40} color={COLORS.goldLight} strokeWidth={2.5} />
          </div>
          <div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 900,
                color: COLORS.white,
                letterSpacing: 0.6,
              }}
            >
              NEW ADMISSION?
            </div>
            <div
              style={{
                fontFamily: FONTS.telugu,
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.goldLight,
                marginTop: 4,
              }}
            >
              ఏ బెడ్ ఖాళీగా ఉందో తెలియదు!
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            padding: "12px 22px",
            borderRadius: 18,
            backgroundColor: COLORS.red,
            boxShadow: "0 0 26px rgba(239, 68, 68, 0.6)",
            flexShrink: 0,
          }}
        >
          <X size={30} color="#FFFFFF" strokeWidth={3.4} />
          <span
            style={{
              fontSize: 14,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: 1.1,
              whiteSpace: "nowrap",
            }}
          >
            NO UPDATE
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
