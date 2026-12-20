import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  V2_ASSETS,
  V2_CLAMP,
  V2_COLORS,
  V2_FONTS,
  V2_SAFE,
  V2_SPRINGS,
  V2_TIMELINE,
} from "../v2Timeline";

// Scene 6 starts at global 2092 = 01:09:22
const DASH_CLOSE = 48; // global 2140
const DUES_FOCUS = 78; // global 2170
const RESIDENTS_IN = 108; // global 2200
const ROOMS_IN = 208; // global 2300
const BEDS_FOCUS = 308; // global 2400
const FULL_FOCUS = 368; // global 2460
const UNIFIED_DUO = 428; // global 2520

// Exact 591:1280 ratio for zero distortion
const PLANE_W = 492;
const PLANE_H = 1066;

const DUO_W = 392;
const DUO_H = 849;

export const V2ProductControlRoom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalDur = V2_TIMELINE.productControlRoom.duration;
  const enter = interpolate(frame, [0, 14], [0, 1], V2_CLAMP);
  const exit = interpolate(frame, [totalDur - 14, totalDur], [0, 1], V2_CLAMP);

  const launchSpring = spring({ frame, fps, config: V2_SPRINGS.calm });
  const closeZoom = interpolate(frame, [DASH_CLOSE, DUES_FOCUS + 24], [1, 1.07], V2_CLAMP);

  const toResidents = interpolate(frame, [RESIDENTS_IN - 8, RESIDENTS_IN + 12], [0, 1], V2_CLAMP);
  const toRooms = interpolate(frame, [ROOMS_IN - 8, ROOMS_IN + 12], [0, 1], V2_CLAMP);
  const toUnified = interpolate(frame, [UNIFIED_DUO - 10, UNIFIED_DUO + 14], [0, 1], V2_CLAMP);

  const activeSection =
    frame < RESIDENTS_IN
      ? { label: "DASHBOARD", title: "Pending & Overdue Dues", accent: V2_COLORS.indigo }
      : frame < ROOMS_IN
        ? { label: "RESIDENTS", title: "Complete Resident Details", accent: V2_COLORS.green }
        : frame < UNIFIED_DUO
          ? { label: "ROOMS & BEDS", title: "Floor-Wise Availability", accent: V2_COLORS.amber }
          : { label: "CONTROL ROOM", title: "Everything in Your Hand", accent: V2_COLORS.indigo };

  // Subtle architectural focus brackets
  const duesBracketOpacity = interpolate(
    frame,
    [DUES_FOCUS - 8, DUES_FOCUS + 6, RESIDENTS_IN - 12, RESIDENTS_IN - 2],
    [0, 1, 1, 0],
    V2_CLAMP,
  );
  const bedsBracketOpacity = interpolate(
    frame,
    [BEDS_FOCUS - 8, BEDS_FOCUS + 6, UNIFIED_DUO - 14, UNIFIED_DUO - 4],
    [0, 1, 1, 0],
    V2_CLAMP,
  );
  const bracketShiftY = interpolate(frame, [FULL_FOCUS, FULL_FOCUS + 20], [0, 320], V2_CLAMP);

  return (
    <AbsoluteFill
      style={{
        fontFamily: V2_FONTS.display,
        opacity: enter * (1 - exit),
        overflow: "hidden",
      }}
    >
      {/* Safe-Area Clean Editorial Header */}
      <div
        style={{
          position: "absolute",
          top: V2_SAFE.top,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          textAlign: "center",
          zIndex: 25,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 22px",
            borderRadius: 999,
            backgroundColor: V2_COLORS.white,
            border: `2px solid ${activeSection.accent}`,
            color: activeSection.accent,
            fontSize: 18,
            fontWeight: 900,
            letterSpacing: 2.5,
            marginBottom: 14,
            boxShadow: "0 8px 24px rgba(17,24,39,0.08)",
          }}
        >
          {activeSection.label}
        </div>
        <div
          style={{
            fontSize: 50,
            fontWeight: 900,
            color: V2_COLORS.ink,
            letterSpacing: -1,
            lineHeight: 1.08,
          }}
        >
          {activeSection.title}
        </div>
      </div>

      {/* Main Single Floating Architectural UI Projection Plane (frames 0..428) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 390,
          width: PLANE_W,
          height: PLANE_H,
          transform: `translateX(-50%) translateY(${(1 - launchSpring) * 140}px) perspective(1400px) rotateY(${interpolate(frame, [0, RESIDENTS_IN, ROOMS_IN], [-8, 5, -5], V2_CLAMP)}deg) scale(${(frame < RESIDENTS_IN ? closeZoom : 1) * (1 - toUnified * 0.25)})`,
          opacity: 1 - toUnified,
          borderRadius: 38,
          backgroundColor: V2_COLORS.white,
          boxShadow: "0 44px 100px rgba(15, 23, 42, 0.22), 0 0 0 12px #FFFFFF",
          overflow: "hidden",
        }}
      >
        {/* Real Screenshot 1: Dashboard */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${-toResidents * PLANE_W}px)`,
          }}
        >
          <Img
            src={staticFile(V2_ASSETS.dashboard1)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Thin architectural focus brackets around actual Upcoming Dues & Pending region */}
          <div
            style={{
              position: "absolute",
              left: 16,
              right: 16,
              top: 214,
              height: 458,
              borderRadius: 20,
              border: `4px solid ${V2_COLORS.indigo}`,
              boxShadow: "0 0 0 999px rgba(17, 24, 39, 0.16)",
              opacity: duesBracketOpacity,
            }}
          />
        </div>

        {/* Real Screenshot 2: Residents */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${(1 - toResidents) * PLANE_W - toRooms * PLANE_W}px)`,
          }}
        >
          <Img
            src={staticFile(V2_ASSETS.residents1)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Real Screenshot 3: Rooms */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${(1 - toRooms) * PLANE_W}px)`,
          }}
        >
          <Img
            src={staticFile(V2_ASSETS.rooms)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Thin focus brackets highlighting real visible floor/room regions */}
          <div
            style={{
              position: "absolute",
              left: 14,
              right: 14,
              top: 362 + bracketShiftY,
              height: 365,
              borderRadius: 20,
              border: `4px solid ${V2_COLORS.amber}`,
              boxShadow: "0 0 0 999px rgba(17, 24, 39, 0.14)",
              opacity: bedsBracketOpacity,
            }}
          />
        </div>
      </div>

      {/* Unified Architectural Control Room Duo (frames 428–496 / 01:24:00–01:26:08) */}
      {toUnified > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 430,
            left: V2_SAFE.left,
            right: V2_SAFE.right,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 36,
            opacity: toUnified,
            transform: `scale(${0.9 + toUnified * 0.1})`,
          }}
        >
          <div
            style={{
              width: DUO_W,
              height: DUO_H,
              borderRadius: 30,
              overflow: "hidden",
              backgroundColor: V2_COLORS.white,
              boxShadow: "0 36px 80px rgba(15, 23, 42, 0.22), 0 0 0 10px #FFFFFF",
              transform: "perspective(1200px) rotateY(8deg)",
            }}
          >
            <Img
              src={staticFile(V2_ASSETS.dashboard2)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <div
            style={{
              width: DUO_W,
              height: DUO_H,
              borderRadius: 30,
              overflow: "hidden",
              backgroundColor: V2_COLORS.white,
              boxShadow: "0 36px 80px rgba(15, 23, 42, 0.22), 0 0 0 10px #FFFFFF",
              transform: "perspective(1200px) rotateY(-8deg)",
            }}
          >
            <Img
              src={staticFile(V2_ASSETS.rooms)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      )}

      {/* Subtle Bottom Progress Bar inside Safe Area */}
      <div
        style={{
          position: "absolute",
          bottom: V2_SAFE.bottom,
          left: 220,
          right: 220,
          height: 8,
          borderRadius: 999,
          backgroundColor: "rgba(79, 70, 229, 0.16)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${interpolate(frame, [0, totalDur], [8, 100], V2_CLAMP)}%`,
            height: "100%",
            borderRadius: 999,
            backgroundColor: activeSection.accent,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
