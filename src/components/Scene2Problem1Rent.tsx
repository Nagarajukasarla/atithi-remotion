import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BedDouble, BookOpen, CalendarClock, Layers } from "lucide-react";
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

// Scene 2: Global 186 – 429 (Local 0 – 243)
export const Scene2Problem1Rent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dur = TIMELINE.scene2Rent.duration + VIDEO.transitionFrames;
  const enter = interpolate(frame, [0, 6], [0, 1], CLAMP);
  const exit = interpolate(frame, [dur - VIDEO.transitionFrames, dur], [0, 1], CLAMP);

  const headerSpring = spring({ frame, fps, config: SPRINGS.SNAPPY });

  // Scale-Agnostic Multi-Floor Occupancy Header (local 35–90, NEVER hardcoded 50 beds)
  const occSpring = spring({ frame: frame - 35, fps, config: SPRINGS.BOUNCY });
  const bedCount = Math.round(interpolate(frame, [38, 86], [0, 100], CLAMP));

  // Two 2.5D Tilted Calendar Date Cards: 5TH (~00:11) & 9TH (~00:13)
  const card5Spring = spring({ frame: frame - 75, fps, config: SPRINGS.BOUNCY });
  const card9Spring = spring({ frame: frame - 135, fps, config: SPRINGS.BOUNCY });

  const flash5 = frame >= 85 && Math.sin(frame * 0.42) > 0;
  const flash9 = frame >= 145 && Math.cos(frame * 0.42) > 0;

  // Frustrated Register + Running Stress Bar shaking horizontally (local 185–261)
  const stressSpring = spring({ frame: frame - 185, fps, config: SPRINGS.SNAPPY });
  const stressActive = frame >= 185;
  const shakeX = stressActive ? Math.sin(frame * 1.5) * 6 : 0;

  return (
    <AbsoluteFill
      className="items-center justify-start px-12 pt-28"
      style={{
        fontFamily: FONTS.display,
        opacity: enter * (1 - exit),
        transform: `translateX(${(1 - enter) * 40 - exit * 40}px) scale(${0.96 + enter * 0.04 - exit * 0.05})`,
      }}
    >
      {/* Huge Outlined Watermark "01" */}
      <div
        className="absolute right-4 top-20 font-black select-none pointer-events-none leading-none"
        style={{
          fontSize: 440,
          color: "transparent",
          WebkitTextStroke: "4px rgba(239, 68, 68, 0.14)",
        }}
      >
        01
      </div>

      {/* Top Red Pill + Title */}
      <div
        className="flex flex-col items-center mb-8"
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
          PROBLEM 1 / 4
        </div>
        <div
          className="text-center font-black uppercase leading-none tracking-tight"
          style={{
            fontSize: 78,
            color: THEME_COLORS.white,
            ...buildExtrudedText("#450A0A", 6, THEME_COLORS.dangerGlow),
          }}
        >
          RENT <span style={{ color: THEME_COLORS.goldLight }}>COLLECTION</span>
        </div>
      </div>

      {/* Scale-Agnostic Multi-Floor Occupancy Header (100+ BEDS • MULTIPLE FLOORS) */}
      <div
        className="w-full rounded-3xl p-6 mb-9 flex items-center justify-between"
        style={{
          ...GLASS_CARD_STYLE,
          borderColor: "rgba(245, 158, 11, 0.35)",
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.18), 0 0 36px ${THEME_COLORS.amberGlow}`,
          opacity: occSpring,
          transform: `scale(${0.9 + occSpring * 0.1})`,
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="flex items-center justify-center rounded-2xl"
            style={{
              width: 72,
              height: 72,
              backgroundColor: "rgba(245, 158, 11, 0.18)",
              border: `1.5px solid ${THEME_COLORS.amber}`,
            }}
          >
            <Layers size={36} color={THEME_COLORS.goldLight} strokeWidth={2.4} />
          </div>
          <div>
            <div className="font-black uppercase tracking-wider" style={{ fontSize: 24, color: THEME_COLORS.goldLight }}>
              100+ BEDS • MULTIPLE FLOORS
            </div>
            <div className="font-bold mt-1" style={{ fontSize: 20, color: THEME_COLORS.muted }}>
              Different join dates &amp; follow-ups every month
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ backgroundColor: "rgba(11,13,20,0.75)" }}>
          <BedDouble size={26} color={THEME_COLORS.amber} />
          <span
            className="font-black tabular-nums"
            style={{ fontSize: 34, color: THEME_COLORS.white }}
          >
            {bedCount}+
          </span>
        </div>
      </div>

      {/* Two 2.5D Tilted Calendar Date Cards: 5TH & 9TH */}
      <div className="w-full flex justify-between gap-6 mb-9">
        {/* 5TH Card */}
        <div
          className="flex-1 flex flex-col items-center"
          style={{
            opacity: frame >= 75 ? card5Spring : 0,
            transform: `perspective(1000px) translateX(${(1 - card5Spring) * -180}px) rotateY(10deg) rotateZ(-4deg) scale(${card5Spring})`,
          }}
        >
          <div
            className="w-full rounded-3xl overflow-hidden"
            style={{
              ...GLASS_CARD_STYLE,
              borderColor: THEME_COLORS.danger,
              boxShadow: `0 0 36px ${THEME_COLORS.dangerGlow}, 0 22px 46px rgba(0,0,0,0.6)`,
            }}
          >
            <div
              className="px-6 py-3 flex items-center justify-between font-black tracking-widest uppercase"
              style={{ backgroundColor: THEME_COLORS.danger, color: THEME_COLORS.white, fontSize: 20 }}
            >
              <span>DUE DATE</span>
              <CalendarClock size={22} />
            </div>
            <div className="p-6 flex flex-col items-center">
              <div className="font-black leading-none" style={{ fontSize: 96, color: THEME_COLORS.white }}>
                5<span style={{ fontSize: 44, color: THEME_COLORS.goldLight }}>TH</span>
              </div>
              <div
                className="mt-4 px-5 py-2 rounded-full font-black tracking-widest uppercase"
                style={{
                  backgroundColor: flash5 ? THEME_COLORS.danger : "rgba(239,68,68,0.22)",
                  border: `2px solid ${THEME_COLORS.danger}`,
                  color: THEME_COLORS.white,
                  fontSize: 20,
                }}
              >
                PENDING
              </div>
            </div>
          </div>

          {/* Speech Bubble */}
          <div
            className="mt-4 px-5 py-3 rounded-2xl text-center"
            style={{
              ...GLASS_CARD_STYLE,
              borderColor: "rgba(239,68,68,0.5)",
            }}
          >
            <span
              className="font-bold"
              style={{ fontFamily: FONTS.telugu, fontSize: 24, color: THEME_COLORS.goldLight }}
            >
              &ldquo;అన్నా, 5వ తారీఖు ఇస్తా&rdquo;
            </span>
          </div>
        </div>

        {/* 9TH Card */}
        <div
          className="flex-1 flex flex-col items-center"
          style={{
            opacity: frame >= 135 ? card9Spring : 0,
            transform: `perspective(1000px) translateX(${(1 - card9Spring) * 180}px) rotateY(-10deg) rotateZ(4deg) scale(${card9Spring})`,
          }}
        >
          <div
            className="w-full rounded-3xl overflow-hidden"
            style={{
              ...GLASS_CARD_STYLE,
              borderColor: THEME_COLORS.amber,
              boxShadow: `0 0 36px ${THEME_COLORS.amberGlow}, 0 22px 46px rgba(0,0,0,0.6)`,
            }}
          >
            <div
              className="px-6 py-3 flex items-center justify-between font-black tracking-widest uppercase"
              style={{ backgroundColor: THEME_COLORS.amber, color: THEME_COLORS.charcoal, fontSize: 20 }}
            >
              <span>PROMISE</span>
              <CalendarClock size={22} />
            </div>
            <div className="p-6 flex flex-col items-center">
              <div className="font-black leading-none" style={{ fontSize: 96, color: THEME_COLORS.white }}>
                9<span style={{ fontSize: 44, color: THEME_COLORS.goldLight }}>TH</span>
              </div>
              <div
                className="mt-4 px-5 py-2 rounded-full font-black tracking-widest uppercase"
                style={{
                  backgroundColor: flash9 ? THEME_COLORS.danger : "rgba(239,68,68,0.22)",
                  border: `2px solid ${THEME_COLORS.danger}`,
                  color: THEME_COLORS.white,
                  fontSize: 20,
                }}
              >
                PENDING
              </div>
            </div>
          </div>

          {/* Speech Bubble */}
          <div
            className="mt-4 px-5 py-3 rounded-2xl text-center"
            style={{
              ...GLASS_CARD_STYLE,
              borderColor: "rgba(245,158,11,0.5)",
            }}
          >
            <span
              className="font-bold"
              style={{ fontFamily: FONTS.telugu, fontSize: 24, color: THEME_COLORS.white }}
            >
              &ldquo;9వ తారీఖు ఇస్తా&rdquo;
            </span>
          </div>
        </div>
      </div>

      {/* Shaking Register + Running Stress Bar (local 175–243) */}
      <div
        className="w-full rounded-3xl p-6 flex items-center gap-5"
        style={{
          ...GLASS_CARD_STYLE,
          borderColor: THEME_COLORS.danger,
          boxShadow: `0 0 42px ${THEME_COLORS.dangerGlow}`,
          opacity: stressActive ? stressSpring : 0,
          transform: `translateX(${shakeX}px) scale(${0.92 + stressSpring * 0.08})`,
        }}
      >
        <div
          className="flex items-center justify-center rounded-2xl shrink-0"
          style={{
            width: 76,
            height: 76,
            backgroundColor: "rgba(239, 68, 68, 0.22)",
            border: `2px solid ${THEME_COLORS.danger}`,
          }}
        >
          <BookOpen size={38} color={THEME_COLORS.goldLight} strokeWidth={2.4} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-2">
            <span className="font-black uppercase tracking-wider" style={{ fontSize: 22, color: THEME_COLORS.redSoft }}>
              MANUAL FOLLOW-UP STRESS
            </span>
            <span className="font-black" style={{ fontSize: 20, color: THEME_COLORS.goldLight }}>
              EVERY MONTH
            </span>
          </div>
          <div className="w-full h-3 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${interpolate(frame, [175, 235], [20, 96], CLAMP)}%`,
                background: `linear-gradient(90deg, ${THEME_COLORS.amber} 0%, ${THEME_COLORS.danger} 100%)`,
              }}
            />
          </div>
        </div>
      </div>

      <KineticCaption
        delay={10}
        telugu="ప్రతినెలా వాళ్ల వెంట తిరగడమే సరిపోతుంది!"
        accentColor={THEME_COLORS.amber}
      />
    </AbsoluteFill>
  );
};
