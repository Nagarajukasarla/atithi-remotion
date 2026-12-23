import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AlertTriangle, BedDouble, HelpCircle, Search, X } from "lucide-react";
import {
  CLAMP,
  FONTS,
  GLASS_CARD_STYLE,
  SPRINGS,
  THEME_COLORS,
  buildExtrudedText,
} from "../constants/theme";
import { TIMELINE, VIDEO } from "../constants/timeline";
import { KineticCaption } from "./KineticCaption";

const TILES = Array.from({ length: 24 }, (_, i) => i);

const getTileState = (idx: number, frame: number): "occupied" | "x" | "q" => {
  const step = Math.floor(frame / 6);
  const hash =
    Math.abs(Math.sin((idx + 1) * 91.7 + (step + 1) * 213.3) * 43758.5453) % 1;
  if (hash < 0.34) return "x";
  if (hash < 0.68) return "q";
  return "occupied";
};

// Scene 3: Global 429 – 654 (Local 0 – 225)
export const Scene3Problem2Beds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dur = TIMELINE.scene3Beds.duration + VIDEO.transitionFrames;
  const enter = interpolate(frame, [0, 6], [0, 1], CLAMP);
  const exit = interpolate(frame, [dur - VIDEO.transitionFrames, dur], [0, 1], CLAMP);

  const headerSpring = spring({ frame, fps, config: SPRINGS.SNAPPY });
  const matrixSpring = spring({ frame: frame - 30, fps, config: SPRINGS.SMOOTH });

  // Sweeping Magnifying Glass Scanner (local 140–225)
  const scanActive = frame >= 140;
  const scanAlpha = interpolate(frame, [140, 152], [0, 1], CLAMP);
  const scanX = interpolate(frame, [140, 220], [-240, 240], CLAMP);
  const scanY = Math.sin((frame - 140) * 0.22) * 140;

  const bannerSpring = spring({ frame: frame - 148, fps, config: SPRINGS.BOUNCY });

  return (
    <AbsoluteFill
      className="items-center justify-start px-12 pt-28"
      style={{
        fontFamily: FONTS.display,
        opacity: enter * (1 - exit),
        transform: `translateX(${(1 - enter) * 40 - exit * 40}px) scale(${0.96 + enter * 0.04 - exit * 0.05})`,
      }}
    >
      {/* Outlined Watermark "02" */}
      <div
        className="absolute right-4 top-20 font-black select-none pointer-events-none leading-none"
        style={{
          fontSize: 440,
          color: "transparent",
          WebkitTextStroke: "4px rgba(245, 158, 11, 0.14)",
        }}
      >
        02
      </div>

      {/* Top Red Pill + Title */}
      <div
        className="flex flex-col items-center mb-10"
        style={{ transform: `translateY(${(1 - headerSpring) * -30}px)` }}
      >
        <div
          className="px-6 py-2 rounded-full font-black tracking-widest uppercase mb-4"
          style={{
            backgroundColor: THEME_COLORS.danger,
            color: THEME_COLORS.white,
            fontSize: 22,
            boxShadow: `0 0 28px ${THEME_COLORS.dangerGlow}`,
          }}
        >
          PROBLEM 2 / 4
        </div>
        <div
          className="text-center font-black uppercase leading-none tracking-tight"
          style={{
            fontSize: 72,
            color: THEME_COLORS.goldLight,
            ...buildExtrudedText(THEME_COLORS.goldDark, 6, THEME_COLORS.amberGlow),
          }}
        >
          VACANT BED
          <div style={{ color: THEME_COLORS.white }}>CONFUSION</div>
        </div>
      </div>

      {/* 2.5D Room & Bed Status Matrix (4x6 grid) */}
      <div
        className="relative w-full rounded-3xl p-7"
        style={{
          ...GLASS_CARD_STYLE,
          transform: `perspective(1200px) rotateX(6deg) scale(${0.9 + matrixSpring * 0.1})`,
          opacity: matrixSpring,
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <BedDouble size={28} color={THEME_COLORS.amber} />
            <span className="font-black uppercase tracking-wider" style={{ fontSize: 23, color: THEME_COLORS.white }}>
              LIVE BED MATRIX?
            </span>
          </div>
          <div className="flex gap-4 font-extrabold" style={{ fontSize: 18 }}>
            <span style={{ color: THEME_COLORS.redSoft }}>✕ OCCUPIED</span>
            <span style={{ color: THEME_COLORS.goldLight }}>? VACANT?</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {TILES.map((idx) => {
            const tileAppear = spring({
              frame: frame - 32 - idx * 1.4,
              fps,
              config: SPRINGS.SNAPPY,
            });
            const state = getTileState(idx, frame);
            const isX = state === "x";
            const isQ = state === "q";

            const bg = isX
              ? "rgba(239, 68, 68, 0.22)"
              : isQ
                ? "rgba(245, 158, 11, 0.24)"
                : "rgba(255, 255, 255, 0.06)";
            const border = isX
              ? THEME_COLORS.danger
              : isQ
                ? THEME_COLORS.amber
                : "rgba(255, 255, 255, 0.14)";

            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-between rounded-2xl p-3"
                style={{
                  height: 112,
                  backgroundColor: bg,
                  border: `1.5px solid ${border}`,
                  boxShadow: isQ ? `0 0 20px ${THEME_COLORS.amberGlow}` : "none",
                  transform: `scale(${tileAppear})`,
                }}
              >
                <span className="self-start font-extrabold" style={{ fontSize: 15, color: THEME_COLORS.muted }}>
                  RM {101 + idx}
                </span>
                <div className="mb-1">
                  {isX ? (
                    <X size={40} color={THEME_COLORS.danger} strokeWidth={3} />
                  ) : isQ ? (
                    <HelpCircle size={40} color={THEME_COLORS.amber} strokeWidth={2.8} />
                  ) : (
                    <span className="font-black tracking-wider" style={{ fontSize: 15, color: THEME_COLORS.muted }}>
                      OCCUPIED
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sweeping Magnifying Glass Scanner (local 140–225) */}
        {scanActive && (
          <div
            className="absolute left-1/2 top-1/2 pointer-events-none flex items-center justify-center rounded-full"
            style={{
              width: 170,
              height: 170,
              backgroundColor: "rgba(239, 68, 68, 0.14)",
              border: `4px solid ${THEME_COLORS.goldLight}`,
              boxShadow: `0 0 46px ${THEME_COLORS.amberGlow}, 0 24px 48px rgba(0,0,0,0.65)`,
              opacity: scanAlpha,
              transform: `translate(-50%, -50%) translate(${scanX}px, ${scanY}px)`,
              zIndex: 20,
            }}
          >
            <Search size={76} color={THEME_COLORS.goldLight} strokeWidth={2.6} />
          </div>
        )}
      </div>

      {/* Red Glassmorphic "NO LIVE UPDATE" Banner (local 148+) */}
      {frame >= 145 && (
        <div
          className="mt-7 w-full rounded-2xl px-7 py-5 flex items-center justify-center gap-4"
          style={{
            ...GLASS_CARD_STYLE,
            backgroundColor: "rgba(127, 29, 29, 0.72)",
            borderColor: THEME_COLORS.danger,
            boxShadow: `0 0 40px ${THEME_COLORS.dangerGlow}`,
            opacity: bannerSpring,
            transform: `scale(${0.86 + bannerSpring * 0.14})`,
          }}
        >
          <AlertTriangle size={34} color={THEME_COLORS.goldLight} strokeWidth={2.6} />
          <span className="font-black uppercase tracking-widest" style={{ fontSize: 32, color: THEME_COLORS.white }}>
            NO LIVE UPDATE
          </span>
        </div>
      )}

      <KineticCaption
        delay={12}
        telugu="ఏ బెడ్ ఖాళీగా ఉందో వెతుక్కోవాలి!"
        accentColor={THEME_COLORS.amber}
      />
    </AbsoluteFill>
  );
};
