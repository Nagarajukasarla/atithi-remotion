import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { KeyRound } from "lucide-react";
import {
  V2_CLAMP,
  V2_COLORS,
  V2_FONTS,
  V2_SAFE,
  V2_SPRINGS,
} from "../v2Timeline";

// Local frame constants (Scene 3 starts at global 826 = 00:27:16)
const SIGN_IN = 29; // global 855
const RESIDENT_EXIT = 74; // global 900
const EMPTY_BED_SPOT = 104; // global 930
const NOTE_STUCK = 149; // global 975
const NEW_VISITOR = 194; // global 1020
const OWNER_KEYS = 224; // global 1050
const TRACKING_SEARCH = 254; // global 1080
const CONFUSED_HOLD = 344; // global 1170
const WHIP_EXIT = 392; // global 1218

const DOORS = ["101", "102", "103", "104"];

export const V2VacancyMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const signSpring = spring({ frame: frame - SIGN_IN, fps, config: V2_SPRINGS.tactile });

  // Lateral camera track down the corridor
  const trackX = interpolate(
    frame,
    [0, 60, TRACKING_SEARCH, CONFUSED_HOLD],
    [0, -90, -480, -180],
    V2_CLAMP,
  );

  // Door 102 opens wide as resident leaves with suitcase (local 74..142)
  const door102Open = interpolate(
    frame,
    [RESIDENT_EXIT, RESIDENT_EXIT + 18, RESIDENT_EXIT + 62, RESIDENT_EXIT + 78],
    [0, 102, 102, 0],
    V2_CLAMP,
  );
  const residentX = interpolate(frame, [RESIDENT_EXIT, RESIDENT_EXIT + 56], [0, 360], V2_CLAMP);
  const residentVisible = frame >= RESIDENT_EXIT && frame < RESIDENT_EXIT + 70;

  const emptySpotOpacity = interpolate(
    frame,
    [EMPTY_BED_SPOT, EMPTY_BED_SPOT + 18],
    [0, 1],
    V2_CLAMP,
  );

  // Paper vacancy note falls short before reaching reception
  const noteFallY = interpolate(frame, [NOTE_STUCK, NOTE_STUCK + 26], [0, 175], V2_CLAMP);
  const noteFallRot = interpolate(frame, [NOTE_STUCK, NOTE_STUCK + 26], [-4, 24], V2_CLAMP);
  const noteOpacity = interpolate(frame, [NOTE_STUCK, NOTE_STUCK + 8], [0, 1], V2_CLAMP);

  const visitorSpring = spring({ frame: frame - NEW_VISITOR, fps, config: V2_SPRINGS.paper });
  const keySpring = spring({ frame: frame - OWNER_KEYS, fps, config: V2_SPRINGS.tactile });
  const confusedOpacity = interpolate(frame, [CONFUSED_HOLD, CONFUSED_HOLD + 14], [0, 1], V2_CLAMP);

  // Whip-pan transition edge
  const whip = interpolate(frame, [WHIP_EXIT, 410], [0, 1], V2_CLAMP);

  return (
    <AbsoluteFill
      style={{
        fontFamily: V2_FONTS.display,
        backgroundColor: V2_COLORS.corridorWall,
        overflow: "hidden",
      }}
    >
      {/* Warm Hostel Corridor Wall Backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #E7DEC8 0%, #D9CEB7 64%, #574636 64%, #3B2D20 100%)",
        }}
      />
      {/* Ceiling trim */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 150,
          backgroundColor: "#C8BBA2",
          borderBottom: "10px solid #A89A82",
        }}
      />

      {/* Door-plate Title Sign (Safe Area) */}
      <div
        style={{
          position: "absolute",
          top: V2_SAFE.top + 8,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          display: "flex",
          justifyContent: "center",
          transform: `translateY(${(1 - signSpring) * -50}px)`,
          opacity: signSpring,
          zIndex: 25,
        }}
      >
        <div
          style={{
            padding: "18px 42px",
            borderRadius: 10,
            backgroundColor: V2_COLORS.ink,
            border: `4px solid ${V2_COLORS.amber}`,
            boxShadow: "0 20px 44px rgba(0,0,0,0.38)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 800, color: V2_COLORS.amber, letterSpacing: 3 }}>
            PROBLEM 02
          </div>
          <div style={{ fontSize: 44, fontWeight: 900, color: V2_COLORS.white, letterSpacing: 1 }}>
            EMPTY BED UPDATE
          </div>
        </div>
      </div>

      {/* Lateral Corridor Doors Track */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: 80,
          height: 760,
          display: "flex",
          gap: 110,
          transform: `translateX(${trackX}px)`,
        }}
      >
        {DOORS.map((num, idx) => {
          const is102 = idx === 1;
          const openDeg = is102 ? door102Open : 0;
          const isChecking =
            frame >= TRACKING_SEARCH &&
            Math.floor((frame - TRACKING_SEARCH) / 22) % 4 === idx;

          return (
            <div key={num} style={{ position: "relative", width: 290, height: 640 }}>
              {/* Warm wall sconce lamp above each door */}
              <div
                style={{
                  position: "absolute",
                  top: -68,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  backgroundColor: "#FEF3C7",
                  boxShadow: "0 0 60px 28px rgba(245, 158, 11, 0.42)",
                }}
              />

              {/* Room interior behind doorway (empty bed visible in 102!) */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "14px 14px 0 0",
                  backgroundColor: is102 ? "#25201B" : "#1F2937",
                  border: "14px solid #3B2B22",
                  borderBottom: "none",
                  overflow: "hidden",
                }}
              >
                {is102 && (
                  <>
                    {/* Single Empty Bed silhouette */}
                    <div
                      style={{
                        position: "absolute",
                        left: 28,
                        right: 28,
                        bottom: 54,
                        height: 110,
                        borderRadius: 10,
                        backgroundColor: "#F5F1E8",
                        boxShadow: `0 0 60px rgba(245, 158, 11, ${0.15 + emptySpotOpacity * 0.55})`,
                      }}
                    >
                      {/* Pillow */}
                      <div
                        style={{
                          position: "absolute",
                          left: 16,
                          top: -18,
                          width: 68,
                          height: 34,
                          borderRadius: 10,
                          backgroundColor: "#FFFFFF",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: 120,
                        transform: `translateX(-50%) scale(${0.8 + emptySpotOpacity * 0.2})`,
                        padding: "9px 22px",
                        borderRadius: 6,
                        backgroundColor: V2_COLORS.amber,
                        color: V2_COLORS.ink,
                        fontSize: 22,
                        fontWeight: 900,
                        letterSpacing: 2,
                        opacity: emptySpotOpacity,
                        zIndex: 14,
                        boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
                      }}
                    >
                      VACANT
                    </div>
                  </>
                )}
              </div>

              {/* Door leaf (swings open on left hinge!) */}
              <div
                style={{
                  position: "absolute",
                  inset: 14,
                  bottom: 0,
                  borderRadius: "6px 6px 0 0",
                  background: "linear-gradient(180deg, #6B4730 0%, #4E3322 100%)",
                  border: "3px solid #2F1D12",
                  transformOrigin: "left center",
                  transform: `perspective(900px) rotateY(${-openDeg}deg)`,
                  boxShadow: isChecking
                    ? `0 0 0 6px ${V2_COLORS.amber}, 0 18px 40px rgba(0,0,0,0.45)`
                    : "0 18px 34px rgba(0,0,0,0.32)",
                }}
              >
                {/* Brass Door Number Plate */}
                <div
                  style={{
                    position: "absolute",
                    top: 66,
                    left: "50%",
                    transform: "translateX(-50%)",
                    padding: "10px 26px",
                    borderRadius: 6,
                    backgroundColor: V2_COLORS.paper,
                    border: "3px solid #B45309",
                    color: V2_COLORS.ink,
                    fontSize: 34,
                    fontWeight: 900,
                    letterSpacing: 2,
                  }}
                >
                  {num}
                </div>
                {/* Brass doorknob */}
                <div
                  style={{
                    position: "absolute",
                    right: 26,
                    top: "54%",
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    backgroundColor: "#FBBF24",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.45)",
                  }}
                />
              </div>

              {/* Resident exiting Room 102 with rolling suitcase */}
              {is102 && residentVisible && (
                <div
                  style={{
                    position: "absolute",
                    left: 80 + residentX,
                    bottom: -26,
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 14,
                    zIndex: 18,
                  }}
                >
                  <svg width="105" height="230" viewBox="0 0 105 230" fill="none">
                    <circle cx="52" cy="30" r="22" fill="#1F2937" />
                    <path d="M22 66 C22 54 82 54 82 66 L88 158 H16 L22 66 Z" fill="#334155" />
                    <rect x="28" y="158" width="18" height="62" rx="8" fill="#111827" />
                    <rect x="58" y="158" width="18" height="62" rx="8" fill="#111827" />
                  </svg>
                  {/* Rolling Suitcase */}
                  <div
                    style={{
                      width: 62,
                      height: 88,
                      borderRadius: 10,
                      backgroundColor: V2_COLORS.red,
                      border: "4px solid #7F1D1D",
                      marginBottom: 8,
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Vacancy Note Falling Short — "NO LIVE UPDATE" */}
      {frame >= NOTE_STUCK && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 980,
            transform: `translate(-50%, ${noteFallY}px) rotate(${noteFallRot}deg)`,
            padding: "16px 28px",
            borderRadius: 8,
            backgroundColor: V2_COLORS.paper,
            border: `4px solid ${V2_COLORS.red}`,
            boxShadow: "0 18px 34px rgba(0,0,0,0.45)",
            opacity: noteOpacity,
            textAlign: "center",
            zIndex: 28,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: V2_COLORS.red, letterSpacing: 1.8 }}>
            NO LIVE UPDATE
          </div>
          <div style={{ fontSize: 15, fontWeight: 800, color: V2_COLORS.slate, marginTop: 4 }}>
            Note never reached reception
          </div>
        </div>
      )}

      {/* Foreground Reception Strip: New Admission + Confused Owner with Room Keys */}
      <div
        style={{
          position: "absolute",
          bottom: V2_SAFE.bottom,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 20,
          zIndex: 30,
        }}
      >
        {frame >= NEW_VISITOR && (
          <div
            style={{
              padding: "20px 28px",
              borderRadius: 12,
              backgroundColor: V2_COLORS.ink,
              color: V2_COLORS.white,
              boxShadow: "0 20px 44px rgba(0,0,0,0.45)",
              opacity: visitorSpring,
              transform: `translateX(${(1 - visitorSpring) * -60}px)`,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 800, color: V2_COLORS.amber, letterSpacing: 2 }}>
              WAITING
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, marginTop: 4 }}>
              NEW ADMISSION
            </div>
          </div>
        )}

        {frame >= OWNER_KEYS && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "18px 26px",
              borderRadius: 12,
              backgroundColor: V2_COLORS.paper,
              border: `3px solid ${V2_COLORS.ink}`,
              boxShadow: "0 18px 36px rgba(0,0,0,0.35)",
              opacity: keySpring,
              transform: `scale(${0.86 + keySpring * 0.14}) rotate(${Math.sin(frame * 0.18) * 3}deg)`,
            }}
          >
            <KeyRound size={32} color={V2_COLORS.ink} strokeWidth={2.5} />
            <div style={{ fontSize: 22, fontWeight: 900, color: V2_COLORS.ink }}>
              {confusedOpacity > 0.2 ? "WHICH ROOM?" : "CHECKING KEYS..."}
            </div>
          </div>
        )}
      </div>

      {/* Door-Edge Whip-Pan Wipe into Scene 4 */}
      {whip > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: V2_COLORS.woodDark,
            transform: `translateX(${(1 - whip) * 1080}px)`,
            zIndex: 50,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
