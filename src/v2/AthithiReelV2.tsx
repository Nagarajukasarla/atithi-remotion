import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { V2Background } from "./components/V2Background";
import { V2AudioCues } from "./components/V2AudioCues";
import { V2OpeningHook } from "./components/V2OpeningHook";
import { V2RentChaos } from "./components/V2RentChaos";
import { V2VacancyMystery } from "./components/V2VacancyMystery";
import { V2ExpenseStaffOverload } from "./components/V2ExpenseStaffOverload";
import { V2WorldTransformation } from "./components/V2WorldTransformation";
import { V2ProductControlRoom } from "./components/V2ProductControlRoom";
import { V2FinalDownloadCTA } from "./components/V2FinalDownloadCTA";
import { V2_TIMELINE } from "./v2Timeline";

export const AthithiReelV2: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const ctaDuration = Math.max(
    120,
    durationInFrames - V2_TIMELINE.finalDownloadCTA.start,
  );

  return (
    <AbsoluteFill>
      {/* Master Audio: Original Narration + BGM Crossfade + Synchronized SFX */}
      <V2AudioCues />

      {/* Warm Editorial -> Bright Product Studio Background */}
      <V2Background />

      {/* Scene 1: 00:00:00 – 00:09:00 (0–270) */}
      <Sequence
        name="V2 Scene 1: Opening Hook"
        from={V2_TIMELINE.openingHook.start}
        durationInFrames={V2_TIMELINE.openingHook.duration}
      >
        <V2OpeningHook />
      </Sequence>

      {/* Scene 2: 00:09:00 – 00:27:16 (270–826) */}
      <Sequence
        name="V2 Scene 2: Rent Chaos"
        from={V2_TIMELINE.rentChaos.start}
        durationInFrames={V2_TIMELINE.rentChaos.duration}
      >
        <V2RentChaos />
      </Sequence>

      {/* Scene 3: 00:27:16 – 00:41:06 (826–1236) */}
      <Sequence
        name="V2 Scene 3: Vacancy Mystery"
        from={V2_TIMELINE.vacancyMystery.start}
        durationInFrames={V2_TIMELINE.vacancyMystery.duration}
      >
        <V2VacancyMystery />
      </Sequence>

      {/* Scene 4: 00:41:06 – 01:04:24 (1236–1944) */}
      <Sequence
        name="V2 Scene 4: Expense & Staff Overload"
        from={V2_TIMELINE.expenseStaffOverload.start}
        durationInFrames={V2_TIMELINE.expenseStaffOverload.duration}
      >
        <V2ExpenseStaffOverload />
      </Sequence>

      {/* Scene 5: 01:04:24 – 01:09:22 (1944–2092) */}
      <Sequence
        name="V2 Scene 5: World Transformation"
        from={V2_TIMELINE.worldTransformation.start}
        durationInFrames={V2_TIMELINE.worldTransformation.duration}
      >
        <V2WorldTransformation />
      </Sequence>

      {/* Scene 6: 01:09:22 – 01:26:08 (2092–2588) */}
      <Sequence
        name="V2 Scene 6: Product Control Room"
        from={V2_TIMELINE.productControlRoom.start}
        durationInFrames={V2_TIMELINE.productControlRoom.duration}
      >
        <V2ProductControlRoom />
      </Sequence>

      {/* Scene 7: 01:26:08 – End (2588–End) */}
      <Sequence
        name="V2 Scene 7: Final Download CTA"
        from={V2_TIMELINE.finalDownloadCTA.start}
        durationInFrames={ctaDuration}
      >
        <V2FinalDownloadCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
