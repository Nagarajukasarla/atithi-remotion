import React from "react";
import { BedDouble, CheckCircle2, HelpCircle, UserCheck } from "lucide-react";
import { FONT_DISPLAY, V4_COLORS, V4_SHADOWS } from "../constants/theme";

export interface FloorPlanProps {
  vacateProgress: number; // 0..1 resident leaves Room 102
  uncertainProgress: number; // 0..1 ledger ambiguity state '?' rises
  scanProgress: number; // 0..1 sweeping inspection lens across rooms
}

interface RoomConfig {
  id: string;
  label: string;
  bedA: "occupied" | "unknown";
  bedB: "occupied" | "unknown" | "exiting";
}

export const FloorPlan: React.FC<FloorPlanProps> = ({
  vacateProgress,
  uncertainProgress,
  scanProgress,
}) => {
  const showUnknownIn102 = uncertainProgress > 0.35;
  const showUnknownIn103 = uncertainProgress > 0.62;

  const rooms: RoomConfig[] = [
    { id: "101", label: "ROOM 101", bedA: "occupied", bedB: "occupied" },
    {
      id: "102",
      label: "ROOM 102",
      bedA: "occupied",
      bedB: showUnknownIn102 ? "unknown" : "exiting",
    },
    {
      id: "103",
      label: "ROOM 103",
      bedA: showUnknownIn103 ? "unknown" : "occupied",
      bedB: "occupied",
    },
  ];

  const lensX = 120 + scanProgress * 640;
  const lensOpacity = scanProgress > 0.02 && scanProgress < 0.98 ? 1 : 0;

  return (
    <div
      style={{
        width: 920,
        borderRadius: 28,
        backgroundColor: V4_COLORS.surface,
        border: `1.5px solid ${V4_COLORS.borderHairline}`,
        boxShadow: V4_SHADOWS.cardElevated,
        padding: "28px 30px 32px",
        position: "relative",
        fontFamily: FONT_DISPLAY,
        overflow: "hidden",
      }}
    >
      {/* Architectural Blueprint Header Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 22,
          paddingBottom: 16,
          borderBottom: `1px solid ${V4_COLORS.borderHairline}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: V4_COLORS.brandBlue,
            }}
          />
          <span
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: V4_COLORS.inkPrimary,
              letterSpacing: "0.04em",
            }}
          >
            FIRST FLOOR • MANUAL REGISTER VIEW
          </span>
        </div>
        <span
          style={{
            fontSize: 15,
            fontWeight: 700,
            color:
              uncertainProgress > 0.4
                ? V4_COLORS.accentOrangeDeep
                : V4_COLORS.inkSecondary,
            backgroundColor:
              uncertainProgress > 0.4
                ? V4_COLORS.accentOrangeSoft
                : V4_COLORS.canvasSecondary,
            padding: "6px 14px",
            borderRadius: 999,
            border: `1px solid ${
              uncertainProgress > 0.4
                ? V4_COLORS.accentOrangeBorder
                : V4_COLORS.borderHairline
            }`,
          }}
        >
          {uncertainProgress > 0.4 ? "SYNC MISMATCH" : "MARKED FULL"}
        </span>
      </div>

      {/* Three Room Blueprint Modules */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
          position: "relative",
        }}
      >
        {rooms.map((room) => (
          <div
            key={room.id}
            style={{
              borderRadius: 20,
              backgroundColor: V4_COLORS.canvasBase,
              border: `2px solid ${
                room.bedA === "unknown" || room.bedB === "unknown"
                  ? V4_COLORS.accentOrangeBorder
                  : V4_COLORS.borderHairline
              }`,
              padding: 18,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              position: "relative",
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
                }}
              >
                {room.label}
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: V4_COLORS.inkMuted,
                }}
              >
                2-SHARE
              </span>
            </div>

            {[
              { slot: "Bed A", state: room.bedA },
              { slot: "Bed B", state: room.bedB },
            ].map((bed) => {
              const isUnknown = bed.state === "unknown";
              const isExiting = bed.state === "exiting";

              return (
                <div
                  key={bed.slot}
                  style={{
                    borderRadius: 14,
                    backgroundColor: isUnknown
                      ? V4_COLORS.accentOrangeSoft
                      : V4_COLORS.surface,
                    border: `1.5px solid ${
                      isUnknown
                        ? V4_COLORS.accentOrange
                        : V4_COLORS.borderHairline
                    }`,
                    padding: "14px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <BedDouble
                      size={20}
                      color={
                        isUnknown
                          ? V4_COLORS.accentOrangeDeep
                          : V4_COLORS.brandBlue
                      }
                      strokeWidth={2.2}
                    />
                    <span
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: V4_COLORS.inkPrimary,
                      }}
                    >
                      {bed.slot}
                    </span>
                  </div>

                  {isUnknown ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        color: V4_COLORS.accentOrangeDeep,
                        fontWeight: 800,
                        fontSize: 13,
                      }}
                    >
                      <HelpCircle size={18} strokeWidth={2.4} />
                      <span>CHECK</span>
                    </div>
                  ) : isExiting && vacateProgress > 0.2 ? (
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 800,
                        color: V4_COLORS.inkSecondary,
                        backgroundColor: V4_COLORS.canvasSecondary,
                        padding: "4px 8px",
                        borderRadius: 8,
                      }}
                    >
                      LEFT
                    </span>
                  ) : (
                    <CheckCircle2
                      size={18}
                      color={V4_COLORS.brandBlue}
                      strokeWidth={2.2}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Departing Resident Motion Indicator along hallway */}
      {vacateProgress > 0.05 ? (
        <div
          style={{
            marginTop: 20,
            height: 52,
            borderRadius: 14,
            backgroundColor: V4_COLORS.canvasSecondary,
            border: `1px dashed ${V4_COLORS.borderStrong}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 18px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              transform: `translateX(${vacateProgress * 310}px)`,
              opacity: 1,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                backgroundColor: V4_COLORS.brandBlueSoft,
                border: `1.5px solid ${V4_COLORS.brandBlueBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <UserCheck size={18} color={V4_COLORS.brandBlue} />
            </div>
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: V4_COLORS.inkSecondary,
              }}
            >
              Room 102 vacated — register still unupdated
            </span>
          </div>
        </div>
      ) : null}

      {/* Architectural Inspection Magnifier Lens */}
      {lensOpacity > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 86,
            left: lensX,
            width: 144,
            height: 144,
            borderRadius: "50%",
            border: `4px solid ${V4_COLORS.brandBlue}`,
            backgroundColor: "rgba(239, 246, 255, 0.22)",
            boxShadow: V4_SHADOWS.cardElevated,
            opacity: lensOpacity,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -28,
              bottom: -24,
              width: 44,
              height: 12,
              borderRadius: 999,
              backgroundColor: V4_COLORS.inkPrimary,
              transform: "rotate(42deg)",
            }}
          />
        </div>
      ) : null}
    </div>
  );
};
