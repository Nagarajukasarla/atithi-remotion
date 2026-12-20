import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Mail, Wrench } from "lucide-react";
import {
  V2_CLAMP,
  V2_COLORS,
  V2_FONTS,
  V2_SAFE,
  V2_SPRINGS,
} from "../v2Timeline";

// Local frame constants (Scene 4 starts at global 1236 = 00:41:06)
const PRINT_HEADER = 24; // global 1260
const VEG_DROP = 84; // global 1320
const GROC_DROP = 144; // global 1380
const REPAIR_IN = 204; // global 1440
const STAFF_START = 264; // global 1500
const CHEF_ENV = 294; // global 1530
const WORKER_NOTES = 354; // global 1590
const MAINT_INVOICE = 414; // global 1650
const AVALANCHE = 474; // global 1710
const HANDS_SORT = 534; // global 1770
const FUNNEL_IN = 654; // global 1890

type PaperItem = {
  id: string;
  label: string;
  tag: string;
  color: string;
  delay: number;
  left: number;
  top: number;
  rot: number;
  width: number;
  height: number;
};

const DESK_PAPERS: PaperItem[] = [
  { id: "veg", label: "VEGETABLES", tag: "DAILY BILL", color: V2_COLORS.green, delay: VEG_DROP, left: 82, top: 410, rot: -6, width: 390, height: 220 },
  { id: "groc", label: "GROCERIES", tag: "RATION BAG", color: V2_COLORS.amber, delay: GROC_DROP, left: 530, top: 430, rot: 7, width: 410, height: 235 },
  { id: "rep", label: "REPAIRS", tag: "INVOICE", color: V2_COLORS.red, delay: REPAIR_IN, left: 140, top: 690, rot: 4, width: 390, height: 210 },
  { id: "chef", label: "CHEF SALARY", tag: "ENVELOPE", color: V2_COLORS.indigo, delay: CHEF_ENV, left: 500, top: 720, rot: -8, width: 430, height: 225 },
  { id: "work", label: "WORKER SALARIES", tag: "NOTES", color: "#0EA5E9", delay: WORKER_NOTES, left: 95, top: 965, rot: -4, width: 420, height: 210 },
  { id: "maint", label: "BUILDING MAINTENANCE", tag: "BLUEPRINT", color: "#334155", delay: MAINT_INVOICE, left: 495, top: 985, rot: 6, width: 455, height: 225 },
];

export const V2ExpenseStaffOverload: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame: frame - PRINT_HEADER, fps, config: V2_SPRINGS.paper });
  const staffBanner = spring({ frame: frame - STAFF_START, fps, config: V2_SPRINGS.tactile });

  // Camera rotates slowly from top-down (0deg) to dramatic 3/4 desk perspective (24deg)
  const deskTiltX = interpolate(
    frame,
    [STAFF_START, AVALANCHE, FUNNEL_IN],
    [0, 12, 24],
    V2_CLAMP,
  );
  const deskScale = interpolate(frame, [AVALANCHE, FUNNEL_IN], [1, 0.9], V2_CLAMP);

  // Funnel inward motion toward center right before Scene 5 origami transformation!
  const funnel = interpolate(frame, [FUNNEL_IN, 702], [0, 1], V2_CLAMP);

  // Subtle sorting hands motion
  const handsVisible = frame >= HANDS_SORT;
  const handOffset = Math.sin((frame - HANDS_SORT) * 0.22) * 34;

  return (
    <AbsoluteFill
      style={{
        fontFamily: V2_FONTS.display,
        backgroundColor: V2_COLORS.woodDark,
        overflow: "hidden",
      }}
    >
      {/* Top-Down Wooden Desk (oversized so tilt never shows an edge) */}
      <div
        style={{
          position: "absolute",
          inset: -260,
          background:
            "repeating-linear-gradient(90deg, #5A3D29 0px, #523724 44px, #49301F 88px, #5E402B 132px)",
          transform: `perspective(1200px) rotateX(${deskTiltX * 0.6}deg) scale(${deskScale})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 72% at 50% 48%, rgba(254, 243, 199, 0.20) 0%, rgba(15, 23, 42, 0.68) 100%)",
        }}
      />

      {/* Safe-Area Printed Thermal Header Strip */}
      <div
        style={{
          position: "absolute",
          top: V2_SAFE.top,
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          zIndex: 35,
          opacity: 1 - funnel * 0.6,
        }}
      >
        <div
          style={{
            padding: "16px 26px",
            borderRadius: 6,
            backgroundColor: V2_COLORS.paper,
            borderBottom: "4px dashed #C7B9A0",
            boxShadow: "0 16px 34px rgba(0,0,0,0.45)",
            transform: `translateY(${(1 - headerSpring) * -60}px) rotate(-1deg)`,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 800, color: V2_COLORS.amber, letterSpacing: 3 }}>
            PROBLEM 03
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: V2_COLORS.ink }}>
            DAILY EXPENSES
          </div>
        </div>

        {frame >= STAFF_START && (
          <div
            style={{
              padding: "16px 26px",
              borderRadius: 6,
              backgroundColor: V2_COLORS.ink,
              borderLeft: `6px solid ${V2_COLORS.indigo}`,
              boxShadow: "0 16px 34px rgba(0,0,0,0.45)",
              opacity: staffBanner,
              transform: `translateX(${(1 - staffBanner) * 60}px) rotate(1deg)`,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 800, color: V2_COLORS.indigoBright, letterSpacing: 3 }}>
              PROBLEM 04
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, color: V2_COLORS.white }}>
              STAFF &amp; SALARIES
            </div>
          </div>
        )}
      </div>

      {/* Physical Desk Papers Layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `perspective(1200px) rotateX(${deskTiltX}deg) scale(${deskScale})`,
          transformOrigin: "center 55%",
        }}
      >
        {DESK_PAPERS.map((p, idx) => {
          const drop = spring({ frame: frame - p.delay, fps, config: V2_SPRINGS.paper });
          if (frame < p.delay) return null;

          // Pull inward toward center during FUNNEL_IN (1890..1944)
          const cx = 540 - (p.left + p.width / 2);
          const cy = 960 - (p.top + p.height / 2);

          return (
            <div
              key={p.id}
              style={{
                position: "absolute",
                left: p.left,
                top: p.top,
                width: p.width,
                height: p.height,
                padding: "22px 24px",
                borderRadius: p.id === "chef" ? 10 : 4,
                backgroundColor:
                  p.id === "groc"
                    ? "#E8D5B5"
                    : p.id === "maint"
                      ? "#E0E7FF"
                      : V2_COLORS.paper,
                borderTop: `10px solid ${p.color}`,
                boxShadow: "0 26px 52px rgba(0,0,0,0.55)",
                transform: `translate(${cx * funnel}px, ${cy * funnel + (1 - drop) * -140}px) rotate(${p.rot + funnel * (idx % 2 === 0 ? 45 : -45)}deg) scale(${drop * (1 - funnel * 0.45)})`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 900, color: p.color, letterSpacing: 2.2 }}>
                  {p.tag}
                </span>
                {p.id === "rep" && <Wrench size={24} color={V2_COLORS.red} strokeWidth={2.6} />}
                {p.id === "chef" && <Mail size={24} color={V2_COLORS.indigo} strokeWidth={2.6} />}
              </div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 900,
                  color: V2_COLORS.ink,
                  lineHeight: 1.08,
                }}
              >
                {p.label}
              </div>
              {/* Abstract ruled receipt lines (NO fake rupee amounts!) */}
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ height: 6, width: "86%", backgroundColor: "rgba(17,24,39,0.16)", borderRadius: 3 }} />
                <div style={{ height: 6, width: "62%", backgroundColor: "rgba(17,24,39,0.12)", borderRadius: 3 }} />
                <div style={{ height: 6, width: "42%", backgroundColor: `${p.color}55`, borderRadius: 3 }} />
              </div>
            </div>
          );
        })}

        {/* Controlled Avalanche of Extra Blank Receipts (local 474+) */}
        {frame >= AVALANCHE &&
          [0, 1, 2, 3, 4].map((i) => {
            const d = AVALANCHE + i * 16;
            const s = spring({ frame: frame - d, fps, config: V2_SPRINGS.paper });
            if (frame < d) return null;
            const positions = [
              { x: 35, y: 1235, r: -16 },
              { x: 310, y: 1275, r: 9 },
              { x: 640, y: 1255, r: -11 },
              { x: 80, y: 1370, r: 14 },
              { x: 520, y: 1380, r: -6 },
            ];
            const pos = positions[i];
            return (
              <div
                key={`extra-${i}`}
                style={{
                  position: "absolute",
                  left: pos.x,
                  top: pos.y,
                  width: 240,
                  height: 140,
                  borderRadius: 4,
                  backgroundColor: i % 2 === 0 ? "#FFFDF7" : "#EDE5D5",
                  border: "1px solid #C7B9A0",
                  boxShadow: "0 18px 36px rgba(0,0,0,0.45)",
                  transform: `translate(${(540 - (pos.x + 120)) * funnel}px, ${(960 - (pos.y + 70)) * funnel}px) rotate(${pos.r + funnel * 60}deg) scale(${s * (1 - funnel * 0.55)})`,
                  padding: 18,
                }}
              >
                <div style={{ height: 6, width: "70%", backgroundColor: "#CBD5E1", borderRadius: 3 }} />
                <div style={{ height: 6, width: "48%", backgroundColor: "#CBD5E1", borderRadius: 3, marginTop: 12 }} />
                <div style={{ height: 6, width: "80%", backgroundColor: "#FCA5A5", borderRadius: 3, marginTop: 12 }} />
              </div>
            );
          })}
      </div>

      {/* Stylized Owner Hands trying to sort the pile (local 534+) */}
      {handsVisible && funnel < 0.7 && (
        <div
          style={{
            position: "absolute",
            bottom: V2_SAFE.bottom + 20,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 180,
            opacity: (1 - funnel) * 0.94,
            zIndex: 40,
          }}
        >
          <div
            style={{
              width: 118,
              height: 118,
              borderRadius: "48% 52% 40% 40%",
              backgroundColor: "#E8B88A",
              border: "5px solid #2F1E13",
              transform: `translateX(${handOffset}px) rotate(-18deg)`,
              boxShadow: "0 16px 30px rgba(0,0,0,0.45)",
            }}
          />
          <div
            style={{
              width: 118,
              height: 118,
              borderRadius: "52% 48% 40% 40%",
              backgroundColor: "#E8B88A",
              border: "5px solid #2F1E13",
              transform: `translateX(${-handOffset}px) rotate(18deg)`,
              boxShadow: "0 16px 30px rgba(0,0,0,0.45)",
            }}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
