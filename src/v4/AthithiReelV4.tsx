import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { LightCanvasBackground } from "./components/LightCanvasBackground";
import {
  V4_ASSETS,
  V4_SCENE_OVERLAP,
  V4_SCENES,
  V4_SFX_CUES,
} from "./constants/timeline";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Problem1Rent } from "./scenes/Scene2Problem1Rent";
import { Scene3Problem2Beds } from "./scenes/Scene3Problem2Beds";
import { Scene4Problem34Ops } from "./scenes/Scene4Problem34Ops";
import { Scene5Bridge } from "./scenes/Scene5Bridge";
import { Scene6AppShowcase } from "./scenes/Scene6AppShowcase";
import { Scene7FinalCTA } from "./scenes/Scene7FinalCTA";

export const AthithiReelV4: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Persistent Light-Mode Editorial Canvas ("Porcelain / Alabaster") */}
      <LightCanvasBackground />

      {/* Master Telugu Voiceover Track (1.0x volume, unmodified V3 audio) */}
      <Audio src={staticFile(V4_ASSETS.voiceover)} volume={1.0} />

      {/* Synchronized Light-Mode Tactile SFX Layer */}
      {V4_SFX_CUES.map((cue) => (
        <Sequence key={cue.id} from={cue.frame} durationInFrames={36}>
          <Audio src={staticFile(cue.src)} volume={cue.volume} />
        </Sequence>
      ))}

      {/* Scene 1: Operational Hook & Outdated Register (0.0s - 8.5s) */}
      <Sequence durationInFrames={V4_SCENES.scene1Hook.duration + V4_SCENE_OVERLAP}>
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: Problem 1 — Rent Collection & Deferrals (8.5s - 17.2s) */}
      <Sequence
        from={V4_SCENES.scene2Rent.start}
        durationInFrames={V4_SCENES.scene2Rent.duration + V4_SCENE_OVERLAP}
      >
        <Scene2Problem1Rent />
      </Sequence>

      {/* Scene 3: Problem 2 — Vacant Bed Confusion (17.2s - 25.2s) */}
      <Sequence
        from={V4_SCENES.scene3Beds.start}
        durationInFrames={V4_SCENES.scene3Beds.duration + V4_SCENE_OVERLAP}
      >
        <Scene3Problem2Beds />
      </Sequence>

      {/* Scene 4: Problems 3 & 4 — Expenses & Staff Salaries (25.2s - 34.8s) */}
      <Sequence
        from={V4_SCENES.scene4Ops.start}
        durationInFrames={V4_SCENES.scene4Ops.duration + V4_SCENE_OVERLAP}
      >
        <Scene4Problem34Ops />
      </Sequence>

      {/* Scene 5: Clean Solution Bridge — Athithi Brand Reveal (34.8s - 39.2s) */}
      <Sequence
        from={V4_SCENES.scene5Bridge.start}
        durationInFrames={V4_SCENES.scene5Bridge.duration + V4_SCENE_OVERLAP}
      >
        <Scene5Bridge />
      </Sequence>

      {/* Scene 6: Hero Product Showcase — Dashboard, Residents, Rooms (39.2s - 55.5s) */}
      <Sequence
        from={V4_SCENES.scene6Showcase.start}
        durationInFrames={V4_SCENES.scene6Showcase.duration + V4_SCENE_OVERLAP}
      >
        <Scene6AppShowcase />
      </Sequence>

      {/* Scene 7: Final Clean CTA (55.5s - 61.37s) */}
      <Sequence
        from={V4_SCENES.scene7Cta.start}
        durationInFrames={V4_SCENES.scene7Cta.duration}
      >
        <Scene7FinalCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
