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
import { CLAMP, FONTS, GLASS_CARD_STYLE, SPRINGS, THEME_COLORS, buildExtrudedText } from "../constants/theme";
import { ASSETS } from "../constants/timeline";
import { PhoneMockup3D } from "./PhoneMockup3D";

// Scene 7: Global 1299 – End (Local 0 – 126+, extends smoothly to dynamic audio end)
export const Scene7FinalCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = interpolate(frame, [0, 12], [0, 1], CLAMP);

  // Local 0–25: 3D phone scales down smoothly to 0.62x and docks cleanly in upper-center
  const dockSpring = spring({ frame, fps, config: SPRINGS.SMOOTH });
  const phoneScale = interpolate(dockSpring, [0, 1], [0.95, 0.62]);

  // Local 25–70: Athithi 'A' Monogram + ATHITHI wordmark with Golden Shimmer Sweep
  const brandSpring = spring({ frame: frame - 25, fps, config: SPRINGS.BOUNCY });
  const shimmerPos = interpolate(frame % 75, [0, 50], [-120, 220], CLAMP);

  // Local 70–126+: CTA button heartbeat + bouncing arrow safely above bottom: 260px
  const ctaSpring = spring({ frame: frame - 70, fps, config: SPRINGS.SNAPPY });
  const heartbeat = 1 + Math.sin(Math.max(0, frame - 70) * 0.14) * 0.025 + 0.025;
  const arrowBounce = Math.sin(frame * 0.18) * 7;

  return (
    <AbsoluteFill
      className="items-center justify-start px-12 pt-10"
      style={{
        fontFamily: FONTS.display,
        opacity: enter,
      }}
    >
      {/* Upper-Center Docked 3D Phone (0.62x) displaying payments_1.jpg */}
      <div
        className="flex items-center justify-center"
        style={{
          height: 740,
        }}
      >
        <PhoneMockup3D
          scale={phoneScale}
          rotateY={Math.sin(frame * 0.04) * 5}
          rotateX={5}
          glowColor={THEME_COLORS.indigo}
        >
          <Img
            src={staticFile(ASSETS.images.payments1)}
            className="w-full h-full object-cover"
          />
        </PhoneMockup3D>
      </div>

      {/* Below Phone: Unchanged Athithi 'A' Monogram + Wordmark with Golden Shimmer */}
      <div
        className="flex flex-col items-center mt-10"
        style={{
          opacity: frame >= 25 ? brandSpring : 0,
          transform: `translateY(${(1 - brandSpring) * 32}px) scale(${0.86 + brandSpring * 0.14})`,
        }}
      >
        {/* Exact Unchanged Athithi 'A' Logo Mark */}
        <div
          className="flex items-center justify-center mb-5"
          style={{
            width: 170,
            height: 170,
            borderRadius: 42,
            background: "linear-gradient(145deg, #6366F1 0%, #4338CA 58%, #1E1B4B 100%)",
            border: "2.5px solid rgba(253, 230, 138, 0.75)",
            boxShadow:
              "0 0 60px rgba(99, 102, 241, 0.65), 0 0 28px rgba(245, 158, 11, 0.3)",
          }}
        >
          <svg width="110" height="110" viewBox="0 0 200 200" fill="none">
            <defs>
              <linearGradient id="athithiGoldACta" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="48%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>
            <path
              d="M100 22 L172 174 H136 L100 94 L64 174 H28 L100 22 Z"
              fill="url(#athithiGoldACta)"
            />
            <path d="M72 142 H128 L138 164 H62 L72 142 Z" fill="#FFFFFF" />
            <circle cx="100" cy="64" r="9" fill="#FFFFFF" />
          </svg>
        </div>

        {/* ATHITHI Wordmark with Diagonal Golden Shimmer Sweep */}
        <div className="relative text-center px-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 px-6 font-black uppercase leading-none"
            style={{
              fontSize: 108,
              letterSpacing: 10,
              color: "#312E81",
              ...buildExtrudedText("#1E1B4B", 5, THEME_COLORS.indigoGlow),
            }}
          >
            ATHITHI
          </div>
          <div
            className="relative font-black uppercase leading-none"
            style={{
              fontSize: 112,
              letterSpacing: 10,
              color: "transparent",
              backgroundImage: `linear-gradient(115deg, #F8FAFC 0%, #F8FAFC ${shimmerPos - 18}%, #FDE68A ${shimmerPos - 4}%, #F59E0B ${shimmerPos + 4}%, #F8FAFC ${shimmerPos + 18}%, #F8FAFC 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            ATHITHI
          </div>
        </div>
        <div
          className="mt-4 font-extrabold tracking-wide"
          style={{ fontSize: 28, color: THEME_COLORS.goldLight }}
        >
          Say Goodbye to Registers!
        </div>
      </div>

      {/* Bottom Safe Zone CTA Lockup (>= 260px from bottom) */}
      <div
        className="absolute left-12 right-12 flex flex-col items-center gap-5"
        style={{
          bottom: 290,
          opacity: frame >= 70 ? ctaSpring : 0,
        }}
      >
        <div
          className="px-12 py-6 rounded-full font-black uppercase tracking-wide"
          style={{
            background: "linear-gradient(90deg, #F59E0B 0%, #FBBF24 46%, #6366F1 100%)",
            color: THEME_COLORS.charcoal,
            fontSize: 36,
            boxShadow: `0 0 56px ${THEME_COLORS.amberGlow}, 0 0 42px ${THEME_COLORS.indigoGlow}, 0 22px 44px rgba(0,0,0,0.6)`,
            transform: `scale(${ctaSpring * heartbeat})`,
          }}
        >
          TRY ATHITHI APP NOW
        </div>

        <div
          className="px-8 py-3.5 rounded-full font-extrabold"
          style={{
            ...GLASS_CARD_STYLE,
            borderColor: "rgba(253, 230, 138, 0.45)",
            color: THEME_COLORS.goldLight,
            fontSize: 28,
            transform: `translateY(${arrowBounce}px)`,
          }}
        >
          Link in Description 👇
        </div>
      </div>
    </AbsoluteFill>
  );
};
