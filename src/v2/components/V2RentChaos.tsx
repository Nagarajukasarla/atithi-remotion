import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  V2_CLAMP,
  V2_COLORS,
  V2_FONTS,
  V2_SAFE,
  V2_SPRINGS,
} from "../v2Timeline";

// Local frame constants (Scene 2 starts at global frame 270 = 00:09:00)
const LEDGER_SLAM = 0; // global 270
const TITLE_PRINT = 15; // global 285
const BOARD_REVEAL = 45; // global 315
const COUNT_50_DONE = 120; // global 390
const NOV_5_DROP = 180; // global 450 (15.0s)
const PROMISE_1 = 228; // global 498 (16.6s)
const PROMISE_1_EMPH = 246; // global 516 (17.06s)
const NOV_9_DROP = 300; // global 570 (19.0s)
const PROMISE_2 = 330; // global 600 (20.0s)
const UNPAID_PULSE = 360; // global 630 (21.0s)
const REGISTER_UNFOLD = 420; // global 690 (23.0s)
const PEN_TRACKING = 450; // global 720 (24.0s)
const PAPER_WIPE = 495; // global 765 (25.2s)
const EXIT_WIPE = 540; // global 810 (27.0s)

const MARKERS = Array.from({ length: 50 }, (_, i) => i + 1);

export const V2RentChaos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tactile 3-frame slam shake when ledger lands at local 0
  const slamShake =
    frame < 8 ? Math.sin(frame * 3.1) * (8 - frame) * 1.6 : 0;

  const titleChars = Math.round(
    interpolate(frame, [TITLE_PRINT, TITLE_PRINT + 20], [0, 15], V2_CLAMP),
  );
  const printedTitle = "RENT COLLECTION".slice(0, titleChars);

  const boardSpring = spring({ frame: frame - BOARD_REVEAL, fps, config: V2_SPRINGS.calm });
  const tenantCount = Math.round(
    interpolate(frame, [BOARD_REVEAL, COUNT_50_DONE], [1, 50], V2_CLAMP),
  );

  const nov5Spring = spring({ frame: frame - NOV_5_DROP, fps, config: V2_SPRINGS.paper });
  const nov9Spring = spring({ frame: frame - NOV_9_DROP, fps, config: V2_SPRINGS.paper });

  const p1Spring = spring({ frame: frame - PROMISE_1, fps, config: V2_SPRINGS.tactile });
  const p1Emph = frame >= PROMISE_1_EMPH ? 1 : 0;
  const p2Spring = spring({ frame: frame - PROMISE_2, fps, config: V2_SPRINGS.tactile });

  // Brief single pulse on both date circles at local 360 (global 630)
  const unpaidPulse =
    frame >= UNPAID_PULSE && frame < UNPAID_PULSE + 26
      ? Math.sin(((frame - UNPAID_PULSE) / 26) * Math.PI) * 0.1
      : 0;

  const registerSpring = spring({ frame: frame - REGISTER_UNFOLD, fps, config: V2_SPRINGS.paper });
  const registerScale = interpolate(
    frame,
    [REGISTER_UNFOLD, PAPER_WIPE],
    [0.68, 1.06],
    V2_CLAMP,
  );
  const penY = interpolate(
    frame,
    [PEN_TRACKING, PEN_TRACKING + 18, PEN_TRACKING + 36, PEN_TRACKING + 54],
    [80, 155, 230, 120],
    V2_CLAMP,
  );
  const penX = interpolate(
    frame,
    [PEN_TRACKING, PEN_TRACKING + 18, PEN_TRACKING + 36, PEN_TRACKING + 54],
    [120, 440, 180, 520],
    V2_CLAMP,
  );

  const pageWipe = interpolate(frame, [EXIT_WIPE, 556], [0, 1], V2_CLAMP);

  return (
    <AbsoluteFill
      style={{
        fontFamily: V2_FONTS.display,
        backgroundColor: V2_COLORS.woodDark,
        overflow: "hidden",
        transform: `translate(${slamShake}px, ${slamShake * 0.5}px)`,
      }}
    >
      {/* Warm Wooden Desk Surface (physical grain lines) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "repeating-linear-gradient(180deg, #4A3222 0px, #442E1F 34px, #3E281A 68px, #4C3424 102px)",
        }}
      />
      {/* Warm overhead desk lamp pool */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 85% 70% at 50% 42%, rgba(254, 243, 199, 0.22) 0%, rgba(15, 23, 42, 0.58) 100%)",
        }}
      />

      {/* Safe-Area Printed Receipt Header */}
      <div
        style={{
          position: "absolute",
          top: V2_SAFE.top,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          zIndex: 15,
        }}
      >
        <div
          style={{
            padding: "18px 28px",
            backgroundColor: V2_COLORS.paper,
            borderRadius: 4,
            borderBottom: "4px dashed #C7B9A0",
            boxShadow: "0 16px 36px rgba(0,0,0,0.45)",
            transform: `rotate(-1.2deg) scale(${spring({ frame: frame - LEDGER_SLAM, fps, config: V2_SPRINGS.paper })})`,
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 3,
              color: V2_COLORS.red,
              marginBottom: 6,
            }}
          >
            PROBLEM 01
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              letterSpacing: 1,
              color: V2_COLORS.ink,
              minHeight: 54,
              minWidth: 420,
            }}
          >
            {printedTitle}
            {titleChars < 15 && <span style={{ color: V2_COLORS.red }}>|</span>}
          </div>
        </div>

        {/* Mechanical Tenant Counter */}
        <div
          style={{
            padding: "16px 24px",
            backgroundColor: V2_COLORS.ink,
            borderRadius: 8,
            textAlign: "center",
            boxShadow: "0 14px 28px rgba(0,0,0,0.45)",
            opacity: boardSpring,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 800, color: V2_COLORS.slateLight, letterSpacing: 2 }}>
            TENANTS
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: tenantCount === 50 ? V2_COLORS.amber : V2_COLORS.white,
              fontVariantNumeric: "tabular-nums",
              lineHeight: 1.05,
            }}
          >
            {String(tenantCount).padStart(2, "0")}
          </div>
        </div>
      </div>

      {/* Physical Wall Pegboard with 50 Wooden/Paper Tenant Markers */}
      <div
        style={{
          position: "absolute",
          top: 370,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          padding: "28px 26px",
          borderRadius: 14,
          backgroundColor: "#F5F1E8",
          border: "8px solid #2B1D14",
          boxShadow: "0 28px 60px rgba(0,0,0,0.55)",
          transform: `scale(${0.92 + boardSpring * 0.08}) rotate(0.4deg)`,
          opacity: boardSpring,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
            paddingBottom: 12,
            borderBottom: "2px solid #DDD2BC",
          }}
        >
          <span style={{ fontSize: 20, fontWeight: 900, color: V2_COLORS.ink, letterSpacing: 2 }}>
            ROOM KEY &amp; RENT BOARD
          </span>
          <span style={{ fontSize: 17, fontWeight: 800, color: V2_COLORS.slate }}>
            50 MARKERS
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(10, 1fr)",
            gap: 10,
          }}
        >
          {MARKERS.map((num, idx) => {
            const delay = BOARD_REVEAL + idx * 1.45;
            const mSpring = spring({ frame: frame - delay, fps, config: V2_SPRINGS.crisp });
            const isHighlighted5 = frame >= NOV_5_DROP && idx % 7 === 2;
            const isHighlighted9 = frame >= NOV_9_DROP && idx % 9 === 4;
            const bg = isHighlighted5
              ? V2_COLORS.red
              : isHighlighted9
                ? V2_COLORS.amber
                : "#E3DAC8";
            const fg = isHighlighted5
              ? V2_COLORS.white
              : V2_COLORS.ink;

            return (
              <div
                key={num}
                style={{
                  height: 62,
                  borderRadius: 6,
                  backgroundColor: frame >= delay ? bg : "rgba(17,24,39,0.06)",
                  borderBottom: frame >= delay ? "3px solid rgba(0,0,0,0.22)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${frame >= delay ? mSpring : 1})`,
                }}
              >
                {frame >= delay && (
                  <>
                    <div
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: isHighlighted5 || isHighlighted9 ? V2_COLORS.white : "#8C7B68",
                        marginBottom: 4,
                      }}
                    />
                    <span style={{ fontSize: 18, fontWeight: 900, color: fg }}>
                      {String(num).padStart(2, "0")}
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Physical Calendar Date Cards: 5 NOV (15.0s) & 9 NOV (19.0s) */}
      <div
        style={{
          position: "absolute",
          top: 840,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          display: "flex",
          justifyContent: "space-between",
          gap: 36,
        }}
      >
        {/* 5 NOV Calendar Page */}
        <div
          style={{
            flex: 1,
            backgroundColor: V2_COLORS.white,
            borderRadius: 10,
            overflow: "hidden",
            boxShadow: "0 24px 50px rgba(0,0,0,0.5)",
            opacity: frame >= NOV_5_DROP ? nov5Spring : 0,
            transform: `translateY(${(1 - nov5Spring) * -80}px) rotate(-4deg) scale(${nov5Spring + unpaidPulse})`,
          }}
        >
          <div
            style={{
              backgroundColor: V2_COLORS.red,
              padding: "12px 20px",
              color: V2_COLORS.white,
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: 2.5,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>5 NOV</span>
            <span>UNPAID</span>
          </div>
          <div style={{ padding: "22px 20px 28px", textAlign: "center", position: "relative" }}>
            <div
              style={{
                display: "inline-flex",
                width: 118,
                height: 118,
                borderRadius: "50%",
                border: `7px solid ${V2_COLORS.red}`,
                alignItems: "center",
                justifyContent: "center",
                fontSize: 72,
                fontWeight: 900,
                color: V2_COLORS.ink,
              }}
            >
              5
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: V2_FONTS.telugu,
                fontSize: 28,
                fontWeight: 700,
                color: V2_COLORS.red,
              }}
            >
              5వ తారీఖు
            </div>
          </div>
        </div>

        {/* 9 NOV Calendar Page */}
        <div
          style={{
            flex: 1,
            backgroundColor: V2_COLORS.white,
            borderRadius: 10,
            overflow: "hidden",
            boxShadow: "0 24px 50px rgba(0,0,0,0.5)",
            opacity: frame >= NOV_9_DROP ? nov9Spring : 0,
            transform: `translateY(${(1 - nov9Spring) * -80}px) rotate(4deg) scale(${nov9Spring + unpaidPulse})`,
          }}
        >
          <div
            style={{
              backgroundColor: V2_COLORS.amber,
              padding: "12px 20px",
              color: V2_COLORS.ink,
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: 2.5,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>9 NOV</span>
            <span>LATER</span>
          </div>
          <div style={{ padding: "22px 20px 28px", textAlign: "center" }}>
            <div
              style={{
                display: "inline-flex",
                width: 118,
                height: 118,
                borderRadius: "50%",
                border: `7px solid ${V2_COLORS.amber}`,
                alignItems: "center",
                justifyContent: "center",
                fontSize: 72,
                fontWeight: 900,
                color: V2_COLORS.ink,
              }}
            >
              9
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: V2_FONTS.telugu,
                fontSize: 28,
                fontWeight: 700,
                color: "#B45309",
              }}
            >
              9వ తారీఖు
            </div>
          </div>
        </div>
      </div>

      {/* Tenant Promise Speech Notes (below calendar cards) */}
      <div
        style={{
          position: "absolute",
          top: 1190,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {frame >= PROMISE_1 && (
          <div
            style={{
              alignSelf: "flex-start",
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "16px 26px",
              borderRadius: 12,
              backgroundColor: V2_COLORS.paper,
              borderLeft: `8px solid ${V2_COLORS.red}`,
              boxShadow: "0 16px 32px rgba(0,0,0,0.4)",
              opacity: p1Spring,
              transform: `translateX(${(1 - p1Spring) * -80}px) scale(${1 + p1Emph * 0.04})`,
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                backgroundColor: V2_COLORS.red,
              }}
            />
            <span
              style={{
                fontFamily: V2_FONTS.telugu,
                fontSize: 32,
                fontWeight: 700,
                color: V2_COLORS.ink,
              }}
            >
              5వ తారీఖు ఇస్తా అన్నా!
            </span>
          </div>
        )}

        {frame >= PROMISE_2 && (
          <div
            style={{
              alignSelf: "flex-end",
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "16px 26px",
              borderRadius: 12,
              backgroundColor: V2_COLORS.paper,
              borderRight: `8px solid ${V2_COLORS.amber}`,
              boxShadow: "0 16px 32px rgba(0,0,0,0.4)",
              opacity: p2Spring,
              transform: `translateX(${(1 - p2Spring) * 80}px)`,
            }}
          >
            <span
              style={{
                fontFamily: V2_FONTS.telugu,
                fontSize: 32,
                fontWeight: 700,
                color: V2_COLORS.ink,
              }}
            >
              9వ తారీఖు ఇస్తా అన్నా!
            </span>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                backgroundColor: V2_COLORS.amber,
              }}
            />
          </div>
        )}
      </div>

      {/* Unfolding Paper Register Punchline (local 420–556 / global 690–826) */}
      {frame >= REGISTER_UNFOLD && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 940,
            width: 820,
            height: 460,
            transform: `translate(-50%, -50%) scale(${registerSpring * registerScale}) rotate(${-2 + Math.sin(frame * 0.14) * 1.2}deg)`,
            backgroundColor: "#FFFDF5",
            borderRadius: 10,
            border: "6px solid #2B1D14",
            boxShadow: "0 38px 90px rgba(0,0,0,0.68)",
            display: "flex",
            overflow: "hidden",
            zIndex: 30,
          }}
        >
          {/* Left Ledger Page */}
          <div style={{ flex: 1, padding: 28, borderRight: "4px solid #D6CBB6" }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: V2_COLORS.red, letterSpacing: 2, marginBottom: 14 }}>
              MANUAL REGISTER
            </div>
            {[0, 1, 2, 3, 4, 5, 6].map((row) => (
              <div
                key={row}
                style={{
                  height: 36,
                  borderBottom: "2px solid #CBD5E1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingRight: 8,
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 800, color: V2_COLORS.slate }}>
                  BED {row + 1}
                </span>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 900,
                    color: row % 2 === 0 ? V2_COLORS.red : "#B45309",
                  }}
                >
                  {row % 2 === 0 ? "5 NOV?" : "9 NOV?"}
                </span>
              </div>
            ))}
          </div>

          {/* Right Ledger Page */}
          <div style={{ flex: 1, padding: 28 }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: V2_COLORS.ink, letterSpacing: 2, marginBottom: 14 }}>
              PENDING FOLLOW-UPS
            </div>
            {[0, 1, 2, 3, 4, 5, 6].map((row) => (
              <div
                key={row}
                style={{
                  height: 36,
                  borderBottom: "2px solid #CBD5E1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 800, color: V2_COLORS.slate }}>
                  BED {row + 25}
                </span>
                <span style={{ fontSize: 14, fontWeight: 900, color: V2_COLORS.red }}>
                  CALL AGAIN
                </span>
              </div>
            ))}
          </div>

          {/* Animated Red Tracking Pen Dot */}
          {frame >= PEN_TRACKING && (
            <div
              style={{
                position: "absolute",
                left: penX,
                top: penY,
                width: 28,
                height: 28,
                borderRadius: "50%",
                border: `4px solid ${V2_COLORS.red}`,
                backgroundColor: "rgba(239,68,68,0.22)",
                boxShadow: "0 0 18px rgba(239,68,68,0.5)",
              }}
            />
          )}
        </div>
      )}

      {/* Controlled Paper Page Wipe into Corridor Scene */}
      {pageWipe > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: V2_COLORS.corridorWall,
            transform: `translateX(${(1 - pageWipe) * 1080}px)`,
            zIndex: 50,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
