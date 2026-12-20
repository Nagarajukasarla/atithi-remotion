import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Clock, FileText, IndianRupee, Wrench } from "lucide-react";
import {
  V2_CLAMP,
  V2_COLORS,
  V2_FONTS,
  V2_SAFE,
  V2_SPRINGS,
  V2_TIMELINE,
} from "../v2Timeline";

// Local frame constants (scene starts at global frame 0)
const LIGHT_ON = 0;
const BUILD_ASSEMBLE = 12;
const CAMERA_PUSH = 42;
const OWNER_APPEAR = 72;
const DISRUPT_START = 105;
const RENT_SLIP = 120;
const VACANCY_FLICKER = 150;
const EXPENSE_PILE = 180;
const STAFF_NOTES = 210;
const PULLBACK_OVERLOAD = 246;
const WHIP_EXIT = 258;

export const V2OpeningHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exposure = interpolate(frame, [LIGHT_ON, 16], [0.08, 1], V2_CLAMP);
  const assemble = spring({ frame: frame - BUILD_ASSEMBLE, fps, config: V2_SPRINGS.calm });
  const pushIn = interpolate(frame, [CAMERA_PUSH, 105], [1, 1.18], V2_CLAMP);
  const pullBack = interpolate(frame, [PULLBACK_OVERLOAD, WHIP_EXIT], [0, 0.14], V2_CLAMP);
  const camScale = pushIn - pullBack;
  const camY = interpolate(frame, [CAMERA_PUSH, 105], [0, -34], V2_CLAMP);

  const ownerOpacity = interpolate(frame, [OWNER_APPEAR, OWNER_APPEAR + 18], [0, 1], V2_CLAMP);
  const hookTextSpring = spring({ frame: frame - 18, fps, config: V2_SPRINGS.tactile });

  const rentSpring = spring({ frame: frame - RENT_SLIP, fps, config: V2_SPRINGS.paper });
  const expenseSpring = spring({ frame: frame - EXPENSE_PILE, fps, config: V2_SPRINGS.paper });
  const staffSpring = spring({ frame: frame - STAFF_NOTES, fps, config: V2_SPRINGS.paper });

  // One room window flickers and turns dark at VACANCY_FLICKER (150)
  const vacancyActive = frame >= VACANCY_FLICKER;
  const flickerWave =
    frame >= VACANCY_FLICKER && frame < VACANCY_FLICKER + 14
      ? Math.sin(frame * 2.4) > 0
      : false;
  const vacancyTagSpring = spring({
    frame: frame - (VACANCY_FLICKER + 6),
    fps,
    config: V2_SPRINGS.tactile,
  });

  // Flying paper whip-cut into Scene 2
  const whipProgress = interpolate(
    frame,
    [WHIP_EXIT, V2_TIMELINE.openingHook.duration],
    [0, 1],
    V2_CLAMP,
  );

  const disruptBannerOpacity = interpolate(
    frame,
    [DISRUPT_START, DISRUPT_START + 14],
    [0, 1],
    V2_CLAMP,
  );

  return (
    <AbsoluteFill
      style={{
        fontFamily: V2_FONTS.display,
        overflow: "hidden",
        opacity: exposure,
      }}
    >
      {/* Subtle warm dawn sky vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 55% at 50% 62%, rgba(245, 158, 11, 0.14) 0%, rgba(17, 24, 39, 0) 68%)",
        }}
      />

      {/* Safe-Area Top Hook Copy */}
      <div
        style={{
          position: "absolute",
          top: V2_SAFE.top + 8,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          textAlign: "center",
          transform: `translateY(${(1 - hookTextSpring) * -28}px)`,
          opacity: hookTextSpring,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 22px",
            borderRadius: 6,
            backgroundColor: V2_COLORS.paper,
            color: V2_COLORS.ink,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: 3,
            marginBottom: 20,
            boxShadow: "0 10px 26px rgba(0,0,0,0.38)",
          }}
        >
          ATITHI STORIES
        </div>
        <div
          style={{
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: -1.5,
            color: V2_COLORS.paper,
            textShadow: "0 10px 30px rgba(0,0,0,0.65)",
          }}
        >
          PG OR HOSTEL
          <br />
          <span style={{ color: V2_COLORS.amber }}>OWNER?</span>
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: V2_FONTS.telugu,
            fontSize: 36,
            fontWeight: 700,
            color: V2_COLORS.white,
            textShadow: "0 4px 16px rgba(0,0,0,0.65)",
          }}
        >
          ప్రతి నెలా ఇదే తలనొప్పులా?
        </div>
      </div>

      {/* Layered 2.5D Miniature Hostel Building Stage */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 660,
          width: 780,
          height: 820,
          transform: `translate(-50%, ${camY}px) scale(${camScale})`,
          transformOrigin: "center 60%",
        }}
      >
        {/* Distant architectural backdrop layer (parallax depth) */}
        <div
          style={{
            position: "absolute",
            left: 55,
            right: 55,
            top: 90,
            bottom: 80,
            borderRadius: 20,
            backgroundColor: "#161B26",
            opacity: assemble * 0.72,
            transform: `translateY(${(1 - assemble) * 60}px)`,
          }}
        />

        {/* Miniature Hostel Facade (warm stone/cream architectural planes) */}
        <div
          style={{
            position: "absolute",
            left: 115,
            right: 115,
            top: 130,
            bottom: 100,
            borderRadius: 18,
            background: "linear-gradient(180deg, #E8DFCE 0%, #D4C7B0 100%)",
            boxShadow: "0 42px 90px rgba(0,0,0,0.75)",
            transform: `translateY(${(1 - assemble) * 80}px) scaleY(${0.92 + assemble * 0.08})`,
            transformOrigin: "center bottom",
            overflow: "visible",
          }}
        >
          {/* Roof parapet & water tank silhouette */}
          <div
            style={{
              position: "absolute",
              left: -18,
              right: -18,
              top: -22,
              height: 28,
              borderRadius: 6,
              backgroundColor: "#3B2F2A",
              boxShadow: "0 8px 18px rgba(0,0,0,0.45)",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 46,
              top: -78,
              width: 96,
              height: 58,
              borderRadius: 8,
              backgroundColor: "#293241",
            }}
          />
          {/* Subtle Hostel nameplate on facade */}
          <div
            style={{
              position: "absolute",
              top: 24,
              left: "50%",
              transform: "translateX(-50%)",
              padding: "6px 26px",
              borderRadius: 4,
              backgroundColor: V2_COLORS.ink,
              color: V2_COLORS.paper,
              fontSize: 19,
              fontWeight: 900,
              letterSpacing: 3,
              whiteSpace: "nowrap",
            }}
          >
            HOSTEL RESIDENCY
          </div>

          {/* Upper Floor Windows (3 across) */}
          {[0, 1, 2].map((col) => {
            const isVacancyWin = col === 1;
            const isDark = isVacancyWin && vacancyActive && !flickerWave;
            const litGlow = isDark
              ? "linear-gradient(180deg, #1E293B 0%, #0F172A 100%)"
              : col === 0
                ? "linear-gradient(180deg, #FEF3C7 0%, #F59E0B 100%)"
                : "linear-gradient(180deg, #FDE68A 0%, #D97706 100%)";
            return (
              <div
                key={`u-${col}`}
                style={{
                  position: "absolute",
                  top: 98,
                  left: 52 + col * 158,
                  width: 118,
                  height: 116,
                  borderRadius: 8,
                  background: litGlow,
                  border: "7px solid #4A382E",
                  boxShadow: isDark
                    ? "inset 0 8px 20px rgba(0,0,0,0.8)"
                    : "0 0 38px rgba(245, 158, 11, 0.45), inset 0 0 12px rgba(255,255,255,0.4)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 0,
                    bottom: 0,
                    width: 4,
                    backgroundColor: "#4A382E",
                    transform: "translateX(-50%)",
                  }}
                />
                {isVacancyWin && vacancyActive && (
                  <div
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      transform: `translate(-50%, -50%) scale(${vacancyTagSpring}) rotate(-6deg)`,
                      padding: "6px 12px",
                      borderRadius: 4,
                      backgroundColor: V2_COLORS.amber,
                      color: V2_COLORS.ink,
                      fontSize: 15,
                      fontWeight: 900,
                      letterSpacing: 1.4,
                      whiteSpace: "nowrap",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.5)",
                    }}
                  >
                    VACANCY
                  </div>
                )}
              </div>
            );
          })}

          {/* Balcony ledge */}
          <div
            style={{
              position: "absolute",
              left: 24,
              right: 24,
              top: 230,
              height: 14,
              borderRadius: 3,
              backgroundColor: "#5C473B",
            }}
          />

          {/* Large Ground-Floor Cutaway Reception Window (Owner inside!) */}
          <div
            style={{
              position: "absolute",
              left: 62,
              right: 62,
              top: 280,
              height: 215,
              borderRadius: 12,
              background: "linear-gradient(180deg, #FEF3C7 0%, #F59E0B 100%)",
              border: "10px solid #3B2B22",
              boxShadow:
                "0 0 68px rgba(245, 158, 11, 0.38), inset 0 12px 30px rgba(0,0,0,0.28)",
              overflow: "hidden",
            }}
          >
            {/* Desk inside cutaway */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 58,
                backgroundColor: "#3D2618",
              }}
            />
            {/* Small ledger on desk */}
            <div
              style={{
                position: "absolute",
                left: 88,
                bottom: 56,
                width: 72,
                height: 16,
                borderRadius: 3,
                backgroundColor: V2_COLORS.paper,
                transform: "rotate(-4deg)",
              }}
            />
            {/* Owner Silhouette checking register/phone */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 42,
                transform: `translateX(-50%) translateY(${Math.sin(frame * 0.09) * 3}px)`,
                opacity: ownerOpacity,
              }}
            >
              <svg width="110" height="130" viewBox="0 0 110 130" fill="none">
                <circle cx="55" cy="30" r="19" fill="#1F2937" />
                <path
                  d="M20 126 C22 68 88 68 90 126 Z"
                  fill="#1F2937"
                />
                {/* Phone glow near hand */}
                <rect x="64" y="64" width="14" height="22" rx="3" fill="#FFFFFF" />
              </svg>
            </div>
          </div>

          {/* Ground sidewalk */}
          <div
            style={{
              position: "absolute",
              left: -58,
              right: -58,
              bottom: -18,
              height: 22,
              borderRadius: 6,
              backgroundColor: "#0B0F19",
            }}
          />
        </div>

        {/* DISRUPTION 1: Red Rent Reminder Slips fluttering in (frame 120) */}
        {frame >= RENT_SLIP && (
          <div
            style={{
              position: "absolute",
              left: -10,
              top: 250,
              width: 220,
              padding: "16px 20px",
              borderRadius: 6,
              backgroundColor: V2_COLORS.paper,
              borderTop: `8px solid ${V2_COLORS.red}`,
              boxShadow: "0 20px 38px rgba(0,0,0,0.55)",
              transform: `translateX(${(1 - rentSpring) * -140}px) rotate(${-11 + Math.sin(frame * 0.1) * 2}deg) scale(${0.86 + rentSpring * 0.14})`,
              opacity: rentSpring,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: V2_COLORS.red }}>
              <FileText size={20} strokeWidth={2.6} />
              <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: 1.5 }}>RENT</span>
            </div>
            <div style={{ height: 5, width: "80%", backgroundColor: "#CBD5E1", marginTop: 10, borderRadius: 3 }} />
            <div style={{ height: 5, width: "55%", backgroundColor: "#FCA5A5", marginTop: 7, borderRadius: 3 }} />
          </div>
        )}

        {/* DISRUPTION 3: Receipts piling up on right (frame 180) */}
        {frame >= EXPENSE_PILE && (
          <div
            style={{
              position: "absolute",
              right: -18,
              top: 390,
              width: 224,
              padding: "16px 20px",
              borderRadius: 4,
              backgroundColor: "#FFFDF7",
              borderLeft: `8px solid ${V2_COLORS.amber}`,
              boxShadow: "0 20px 38px rgba(0,0,0,0.55)",
              transform: `translateX(${(1 - expenseSpring) * 150}px) rotate(${9 + Math.cos(frame * 0.09) * 2}deg) scale(${0.86 + expenseSpring * 0.14})`,
              opacity: expenseSpring,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#B45309" }}>
              <IndianRupee size={20} strokeWidth={2.6} />
              <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: 1.5 }}>EXPENSES</span>
            </div>
            <div style={{ height: 4, width: "88%", backgroundColor: "#CBD5E1", marginTop: 10, borderRadius: 3 }} />
            <div style={{ height: 4, width: "68%", backgroundColor: "#CBD5E1", marginTop: 7, borderRadius: 3 }} />
            <div style={{ height: 4, width: "44%", backgroundColor: "#FCD34D", marginTop: 7, borderRadius: 3 }} />
          </div>
        )}

        {/* DISRUPTION 4: Staff schedule & wrench note overlapping bottom-left (frame 210) */}
        {frame >= STAFF_NOTES && (
          <div
            style={{
              position: "absolute",
              left: 4,
              bottom: 120,
              width: 220,
              padding: "16px 20px",
              borderRadius: 6,
              backgroundColor: V2_COLORS.paperWarm,
              borderLeft: `8px solid ${V2_COLORS.indigo}`,
              boxShadow: "0 20px 38px rgba(0,0,0,0.55)",
              transform: `translateY(${(1 - staffSpring) * 120}px) rotate(${-6 + Math.sin(frame * 0.11) * 2}deg) scale(${0.86 + staffSpring * 0.14})`,
              opacity: staffSpring,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: V2_COLORS.indigo }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                <Wrench size={18} strokeWidth={2.6} />
                <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: 1.5 }}>STAFF</span>
              </span>
              <Clock size={18} strokeWidth={2.6} />
            </div>
            <div style={{ height: 4, width: "75%", backgroundColor: "#CBD5E1", marginTop: 10, borderRadius: 3 }} />
            <div style={{ height: 4, width: "50%", backgroundColor: "#A5B4FC", marginTop: 7, borderRadius: 3 }} />
          </div>
        )}
      </div>

      {/* Subtle Bottom Strip naming the 4 disruptions */}
      <div
        style={{
          position: "absolute",
          bottom: V2_SAFE.bottom,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          display: "flex",
          justifyContent: "center",
          gap: 14,
          flexWrap: "wrap",
          opacity: disruptBannerOpacity,
        }}
      >
        {[
          { text: "RENT", active: frame >= RENT_SLIP, color: V2_COLORS.red },
          { text: "VACANCY", active: frame >= VACANCY_FLICKER, color: V2_COLORS.amber },
          { text: "EXPENSES", active: frame >= EXPENSE_PILE, color: V2_COLORS.paper },
          { text: "STAFF", active: frame >= STAFF_NOTES, color: V2_COLORS.indigoBright },
        ].map((chip) => (
          <div
            key={chip.text}
            style={{
              padding: "10px 20px",
              borderRadius: 6,
              backgroundColor: chip.active ? chip.color : "rgba(255,255,255,0.08)",
              color:
                chip.active && (chip.color === V2_COLORS.paper || chip.color === V2_COLORS.amber)
                  ? V2_COLORS.ink
                  : chip.active
                    ? V2_COLORS.white
                    : V2_COLORS.slateLight,
              fontSize: 19,
              fontWeight: 900,
              letterSpacing: 1.6,
            }}
          >
            {chip.text}
          </div>
        ))}
      </div>

      {/* Match-cut Flying Paper Whip Transition into Scene 2 */}
      {whipProgress > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: V2_COLORS.paper,
            transform: `translateX(${(1 - whipProgress) * 1150}px) rotate(${(1 - whipProgress) * -8}deg)`,
            boxShadow: "-30px 0 60px rgba(0,0,0,0.45)",
            zIndex: 50,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
