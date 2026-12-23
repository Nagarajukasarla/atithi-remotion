import React from "react";
import { AlertCircle, Clock, MessageSquare } from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CalendarDateFlip } from "../components/CalendarDateFlip";
import { EditorialHeader, SceneTransition } from "../components/SceneTransition";
import { clampInterpolate, V4_EASING, V4_SPRINGS, v4Spring } from "../constants/motion";
import { FONT_DISPLAY, FONT_TELUGU, V4_COLORS, V4_SHADOWS } from "../constants/theme";
import { V4_SCENES } from "../constants/timeline";

interface PromiseNoteCardProps {
  tenantLabel: string;
  teluguQuote: string;
  footnote: string;
  delayNote: number;
  flipStart: number;
  prevDay: string;
  targetDay: string;
}

const PromiseNoteRow: React.FC<PromiseNoteCardProps> = ({
  tenantLabel,
  teluguQuote,
  footnote,
  delayNote,
  flipStart,
  prevDay,
  targetDay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardReveal = v4Spring(frame, fps, delayNote, V4_SPRINGS.editorialRise);
  const flipProgress = clampInterpolate(
    frame,
    [flipStart, flipStart + 22],
    [0, 1],
    V4_EASING.editorial,
  );

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
        opacity: clampInterpolate(cardReveal, [0, 0.7], [0, 1]),
        transform: `translateY(${clampInterpolate(cardReveal, [0, 1], [30, 0])}px)`,
      }}
    >
      {/* Clean Generic Message Note Card (Zero WhatsApp branding) */}
      <div
        style={{
          flex: 1,
          borderRadius: 24,
          backgroundColor: V4_COLORS.surface,
          border: `1.5px solid ${V4_COLORS.borderHairline}`,
          boxShadow: V4_SHADOWS.cardElevated,
          padding: "26px 28px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: V4_COLORS.brandBlueSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MessageSquare size={19} color={V4_COLORS.brandBlue} strokeWidth={2.2} />
            </div>
            <span
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: V4_COLORS.inkSecondary,
                letterSpacing: "0.02em",
              }}
            >
              {tenantLabel}
            </span>
          </div>
          <Clock size={18} color={V4_COLORS.inkMuted} />
        </div>

        <div
          style={{
            fontFamily: FONT_TELUGU,
            fontSize: 33,
            fontWeight: 700,
            color: V4_COLORS.inkPrimary,
            lineHeight: 1.35,
          }}
        >
          “{teluguQuote}”
        </div>

        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: V4_COLORS.inkMuted,
          }}
        >
          {footnote}
        </span>
      </div>

      {/* Tactile Mechanical Calendar Flip */}
      <CalendarDateFlip
        monthLabel="RENT DUE"
        prevDay={prevDay}
        targetDay={targetDay}
        statusLabel="DEFERRED"
        flipProgress={flipProgress}
        accentColor={V4_COLORS.accentOrange}
      />
    </div>
  );
};

export const Scene2Problem1Rent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerReveal = v4Spring(frame, fps, 0, V4_SPRINGS.editorialRise);
  const trackerReveal = v4Spring(frame, fps, 165, V4_SPRINGS.editorialRise);

  const barFill = clampInterpolate(frame, [172, 224], [0, 35], V4_EASING.editorial);

  return (
    <SceneTransition durationInFrames={V4_SCENES.scene2Rent.duration}>
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_DISPLAY,
        }}
      >
        <EditorialHeader
          eyebrow="PROBLEM 01 / 04"
          titlePrefix="RENT"
          titleHighlight="COLLECTION"
          subtitle="Multiple beds. Shifting promises every single month."
          highlightColor={V4_COLORS.accentOrangeDeep}
          progress={headerReveal}
        />

        {/* Pinned Promise Notes + Calendar Date Flips */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 26,
          }}
        >
          <PromiseNoteRow
            tenantLabel="TENANT MESSAGE • ROOM 204"
            teluguQuote="అన్నా, 5వ తారీఖు ఇస్తా"
            footnote="Verbal promise noted in diary — no automated reminder"
            delayNote={32}
            flipStart={72}
            prevDay="01"
            targetDay="5TH"
          />

          <PromiseNoteRow
            tenantLabel="TENANT MESSAGE • ROOM 308"
            teluguQuote="9వ తారీఖు ఇస్తా"
            footnote="Manual tracking forces constant personal follow-ups"
            delayNote={98}
            flipStart={132}
            prevDay="05"
            targetDay="9TH"
          />
        </div>

        {/* Stalled Progress Tracker (35% Collected) */}
        <div
          style={{
            width: "100%",
            borderRadius: 24,
            backgroundColor: V4_COLORS.surface,
            border: `1.5px solid ${V4_COLORS.borderHairline}`,
            boxShadow: V4_SHADOWS.cardElevated,
            padding: "24px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: clampInterpolate(trackerReveal, [0, 0.7], [0, 1]),
            transform: `translateY(${clampInterpolate(trackerReveal, [0, 1], [32, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: 17,
                fontWeight: 800,
                color: V4_COLORS.inkPrimary,
                letterSpacing: "0.04em",
              }}
            >
              MONTHLY COLLECTION STATUS
            </span>
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: V4_COLORS.accentOrangeDeep,
              }}
            >
              {Math.round(barFill)}% Collected
            </span>
          </div>

          <div
            style={{
              width: "100%",
              height: 18,
              borderRadius: 999,
              backgroundColor: V4_COLORS.canvasSecondary,
              overflow: "hidden",
              border: `1px solid ${V4_COLORS.borderHairline}`,
            }}
          >
            <div
              style={{
                width: `${barFill}%`,
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${V4_COLORS.brandBlue} 0%, ${V4_COLORS.accentOrange} 100%)`,
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 4,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <AlertCircle size={20} color={V4_COLORS.statusAlert} strokeWidth={2.4} />
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: V4_COLORS.statusAlert,
                }}
              >
                Manual Follow-Ups Never End
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_TELUGU,
                fontSize: 19,
                fontWeight: 700,
                color: V4_COLORS.inkSecondary,
              }}
            >
              ప్రతినెలా వాళ్ల వెంట తిరగడమే
            </span>
          </div>
        </div>
      </div>
    </SceneTransition>
  );
};
