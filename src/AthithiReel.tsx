import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { TechBackground } from "./components/TechBackground";
import { Scene1Hook } from "./components/Scene1Hook";
import { Scene2Problem1Rent } from "./components/Scene2Problem1Rent";
import { Scene3Problem2Beds } from "./components/Scene3Problem2Beds";
import { Scene4Problem34Ops } from "./components/Scene4Problem34Ops";
import { Scene5Bridge } from "./components/Scene5Bridge";
import { Scene6AppShowcase } from "./components/Scene6AppShowcase";
import { Scene7FinalCTA } from "./components/Scene7FinalCTA";
import { ASSETS, SFX_CUES, TIMELINE, VIDEO } from "./constants/timeline";

export const AthithiReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const overlap = VIDEO.transitionFrames;
  const ctaDuration = Math.max(
    TIMELINE.scene7Cta.duration,
    durationInFrames - TIMELINE.scene7Cta.start,
  );

  return (
    <AbsoluteFill>
      {/* Master Telugu Voiceover (Volume: 1.0) */}
      <Audio src={staticFile(ASSETS.voiceover)} volume={1.0} />

      {/* Synchronized Programmatic SFX Layers */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          name={`SFX: ${cue.id}`}
          from={cue.from}
          durationInFrames={cue.durationInFrames + 6}
        >
          <Audio src={staticFile(cue.src)} volume={cue.volume} />
        </Sequence>
      ))}

      {/* Persistent 2.5D Perspective Floor Grid + Volumetric Rays + Bokeh Particles */}
      <TechBackground />

      {/* Scene 1: Frames 0 – 186 (0.0s – 6.2s) */}
      <Sequence
        name="Scene 1: Still Using Registers?"
        durationInFrames={TIMELINE.scene1Hook.duration + overlap}
      >
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: Frames 186 – 429 (6.2s – 14.3s) */}
      <Sequence
        name="Scene 2: Rent Collection"
        from={TIMELINE.scene2Rent.start}
        durationInFrames={TIMELINE.scene2Rent.duration + overlap}
      >
        <Scene2Problem1Rent />
      </Sequence>

      {/* Scene 3: Frames 429 – 654 (14.3s – 21.8s) */}
      <Sequence
        name="Scene 3: Vacant Bed Confusion"
        from={TIMELINE.scene3Beds.start}
        durationInFrames={TIMELINE.scene3Beds.duration + overlap}
      >
        <Scene3Problem2Beds />
      </Sequence>

      {/* Scene 4: Frames 654 – 924 (21.8s – 30.8s) */}
      <Sequence
        name="Scene 4: Daily Expenses & Staff"
        from={TIMELINE.scene4Ops.start}
        durationInFrames={TIMELINE.scene4Ops.duration + overlap}
      >
        <Scene4Problem34Ops />
      </Sequence>

      {/* Scene 5: Frames 924 – 1032 (30.8s – 34.4s) */}
      <Sequence
        name="Scene 5: Athithi Brand Reveal"
        from={TIMELINE.scene5Bridge.start}
        durationInFrames={TIMELINE.scene5Bridge.duration + overlap}
      >
        <Scene5Bridge />
      </Sequence>

      {/* Scene 6: Frames 1032 – 1299 (34.4s – 43.3s) */}
      <Sequence
        name="Scene 6: App Showcase"
        from={TIMELINE.scene6Showcase.start}
        durationInFrames={TIMELINE.scene6Showcase.duration + overlap}
      >
        <Scene6AppShowcase />
      </Sequence>

      {/* Scene 7: Frames 1299 – End (43.3s – End) */}
      <Sequence
        name="Scene 7: Final CTA"
        from={TIMELINE.scene7Cta.start}
        durationInFrames={ctaDuration}
      >
        <Scene7FinalCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
