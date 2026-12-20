import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArrowRight, Download, Smartphone } from "lucide-react";
import {
  COLORS,
  FONTS,
  SPRING_CONFIGS,
  buildExtrudedTextStyle,
} from "../constants/timeline";

export const Scene7FinalCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterFade = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoSpring = spring({
    frame: frame - 4,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  const wordmarkSpring = spring({
    frame: frame - 14,
    fps,
    config: SPRING_CONFIGS.bouncy,
  });

  const ctaSpring = spring({
    frame: frame - 28,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  const badgesSpring = spring({
    frame: frame - 40,
    fps,
    config: SPRING_CONFIGS.snappy,
  });

  // Repeating diagonal golden shimmer sweep every 75 frames across "Athithi"
  const shimmerPos = interpolate(frame % 75, [0, 50], [-120, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const buttonPulse = 1 + Math.sin(frame * 0.14) * 0.036;
  const logoFloat = Math.sin(frame * 0.065) * 10;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONTS.display,
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: 56,
        paddingRight: 56,
        opacity: enterFade,
      }}
    >
      {/* Ambient Hero Gold/Indigo Radial Halo */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 980,
          height: 980,
          transform: "translate(-50%, -55%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.36) 0%, rgba(245, 158, 11, 0.18) 42%, transparent 72%)",
          filter: "blur(34px)",
        }}
      />

      {/* Expanding subtle halo rings behind the logo */}
      {[0, 1].map((ring) => {
        const cycle = ((frame + ring * 45) % 90) / 90;
        return (
          <div
            key={ring}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 340,
              height: 340,
              borderRadius: "50%",
              border: `2.5px solid ${ring === 0 ? COLORS.indigoSoft : COLORS.goldLight}`,
              transform: `translate(-50%, -110%) scale(${0.95 + cycle * 1.15})`,
              opacity: (1 - cycle) * 0.35,
            }}
          />
        );
      })}

      {/* Hero Athithi Geometric 'A' App Icon (NO payments phone screen) */}
      <div
        style={{
          position: "relative",
          width: 320,
          height: 320,
          borderRadius: 76,
          background:
            "linear-gradient(145deg, #6366F1 0%, #4338CA 58%, #1E1B4B 100%)",
          border: `3.5px solid rgba(253, 230, 138, 0.82)`,
          boxShadow:
            "0 0 110px rgba(99, 102, 241, 0.72), 0 0 48px rgba(245, 158, 11, 0.38), 0 40px 85px rgba(0, 0, 0, 0.7)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${logoSpring}) translateY(${logoFloat}px)`,
          marginBottom: 56,
        }}
      >
        <svg width="206" height="206" viewBox="0 0 200 200" fill="none">
          <defs>
            <linearGradient id="athithiCtaGoldA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="48%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <path
            d="M100 22 L172 174 H136 L100 94 L64 174 H28 L100 22 Z"
            fill="url(#athithiCtaGoldA)"
          />
          <path d="M72 142 H128 L138 164 H62 L72 142 Z" fill="#FFFFFF" />
          <circle cx="100" cy="64" r="9" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Athithi Wordmark with Diagonal Golden Shimmer Sweep */}
      <div
        style={{
          position: "relative",
          textAlign: "center",
          transform: `scale(${wordmarkSpring}) translateY(${(1 - wordmarkSpring) * 30}px)`,
          marginBottom: 18,
          paddingLeft: 20,
          paddingRight: 20,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            paddingLeft: 20,
            paddingRight: 20,
            fontSize: 152,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: -3.5,
            color: "#312E81",
            ...buildExtrudedTextStyle("#1E1B4B", 7, "rgba(99, 102, 241, 0.5)"),
          }}
        >
          Athithi
        </div>
        <div
          style={{
            position: "relative",
            fontSize: 152,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: -3.5,
            color: "transparent",
            backgroundImage: `linear-gradient(115deg, #F8FAFC 0%, #F8FAFC ${shimmerPos - 18}%, #FDE68A ${shimmerPos - 4}%, #F59E0B ${shimmerPos + 4}%, #F8FAFC ${shimmerPos + 18}%, #F8FAFC 100%)`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          Athithi
        </div>
      </div>

      <div
        style={{
          fontSize: 38,
          fontWeight: 700,
          color: COLORS.muted,
          textAlign: "center",
          marginBottom: 12,
          opacity: wordmarkSpring,
        }}
      >
        Manage Your PG Like a Pro
      </div>

      <div
        style={{
          fontFamily: FONTS.telugu,
          fontSize: 36,
          fontWeight: 600,
          color: COLORS.goldLight,
          textAlign: "center",
          marginBottom: 72,
          opacity: wordmarkSpring,
        }}
      >
        మీ PG కి స్మార్ట్ పార్టనర్
      </div>

      {/* Big Pulsing Gradient Pill CTA Button */}
      <div
        style={{
          transform: `scale(${ctaSpring * buttonPulse})`,
          opacity: ctaSpring,
          display: "inline-flex",
          alignItems: "center",
          gap: 20,
          padding: "32px 62px",
          borderRadius: 999,
          background: "linear-gradient(90deg, #F59E0B 0%, #FBBF24 45%, #6366F1 100%)",
          boxShadow:
            "0 0 68px rgba(245, 158, 11, 0.50), 0 0 48px rgba(99, 102, 241, 0.40), 0 28px 54px rgba(0, 0, 0, 0.6)",
          marginBottom: 56,
        }}
      >
        <Download size={40} color="#0B0D14" strokeWidth={2.9} />
        <span
          style={{
            fontSize: 40,
            fontWeight: 900,
            color: "#0B0D14",
            letterSpacing: 0.4,
          }}
        >
          Download Athithi App
        </span>
        <ArrowRight size={38} color="#0B0D14" strokeWidth={3} />
      </div>

      {/* Store Badges: Google Play & Galaxy Store */}
      <div
        style={{
          display: "flex",
          gap: 26,
          justifyContent: "center",
          alignItems: "center",
          opacity: badgesSpring,
          transform: `translateY(${(1 - badgesSpring) * 28}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "18px 34px",
            borderRadius: 22,
            backgroundColor: "rgba(18, 22, 36, 0.92)",
            border: `1.5px solid rgba(255, 255, 255, 0.22)`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.48)",
          }}
        >
          <svg width="38" height="42" viewBox="0 0 36 40" fill="none">
            <path d="M2 2.5L22.5 20L2 37.5V2.5Z" fill="#34D399" />
            <path d="M22.5 20L28.5 14.5L5.5 2L22.5 20Z" fill="#60A5FA" />
            <path d="M22.5 20L5.5 38L28.5 25.5L22.5 20Z" fill="#F87171" />
            <path
              d="M28.5 14.5L34.5 18C35.8 18.8 35.8 21.2 34.5 22L28.5 25.5L22.5 20L28.5 14.5Z"
              fill="#FBBF24"
            />
          </svg>
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: COLORS.muted,
                letterSpacing: 1,
              }}
            >
              GET IT ON
            </div>
            <div
              style={{
                fontSize: 27,
                fontWeight: 800,
                color: COLORS.white,
                lineHeight: 1.1,
              }}
            >
              Google Play
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "18px 34px",
            borderRadius: 22,
            backgroundColor: "rgba(18, 22, 36, 0.92)",
            border: `1.5px solid rgba(99, 102, 241, 0.45)`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.48)",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "linear-gradient(135deg, #6366F1 0%, #EC4899 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Smartphone size={25} color="#FFFFFF" strokeWidth={2.5} />
          </div>
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: COLORS.muted,
                letterSpacing: 1,
              }}
            >
              AVAILABLE ON
            </div>
            <div
              style={{
                fontSize: 27,
                fontWeight: 800,
                color: COLORS.white,
                lineHeight: 1.1,
              }}
            >
              Galaxy Store
            </div>
          </div>
        </div>
      </div>

      {/* Footer Handle */}
      <div
        style={{
          marginTop: 54,
          fontSize: 26,
          fontWeight: 700,
          color: COLORS.dim,
          letterSpacing: 1.4,
          opacity: badgesSpring,
        }}
      >
        @athithi.app
      </div>
    </AbsoluteFill>
  );
};
