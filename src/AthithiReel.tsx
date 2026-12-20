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
import { TIMELINE, VIDEO, VOICEOVER_SRC } from "./constants/timeline";

export const AthithiReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const overlap = VIDEO.transitionFrames;
  const ctaDuration = Math.max(120, durationInFrames - TIMELINE.scene7Cta.start);

  return (
    <AbsoluteFill
      style={{
        translate: "-3px 0px"
      }}
    >
      {/* Master Voiceover Track */}
      <Audio src={staticFile(VOICEOVER_SRC)} />

      {/* Persistent Animated Charcoal Radial + Perspective Grid Background */}
      <TechBackground />

      {/* Scene 1: 0:00 – 0:04 (Frames 0–120) */}
      <Sequence
        name="Scene 1: Hook"
        from={TIMELINE.scene1Hook.start}
        durationInFrames={TIMELINE.scene1Hook.duration + overlap}
      >
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: 0:04 – 0:13 (Frames 120–390) */}
      <Sequence
        name="Scene 2: Problem 1 Rent"
        from={TIMELINE.scene2Rent.start}
        durationInFrames={TIMELINE.scene2Rent.duration + overlap}
      >
        <Scene2Problem1Rent />
      </Sequence>

      {/* Scene 3: 0:13 – 0:21 (Frames 390–630) */}
      <Sequence
        name="Scene 3: Problem 2 Beds"
        from={TIMELINE.scene3Beds.start}
        durationInFrames={TIMELINE.scene3Beds.duration + overlap}
      >
        <Scene3Problem2Beds />
      </Sequence>

      {/* Scene 4: 0:21 – 0:30 (Frames 630–900) */}
      <Sequence
        name="Scene 4: Problems 3 & 4 Ops"
        from={TIMELINE.scene4Ops.start}
        durationInFrames={TIMELINE.scene4Ops.duration + overlap}
      >
        <Scene4Problem34Ops />
      </Sequence>

      {/* Scene 5: 01:04:24 – 01:09:22 (Frames 1944–2092, 0.6s fade-out built in) */}
      <Sequence
        name="Scene 5: Athithi Bridge"
        from={TIMELINE.scene5Bridge.start}
        durationInFrames={TIMELINE.scene5Bridge.duration}
      >
        <Scene5Bridge />
      </Sequence>

      {/* Scene 6: 0:33 – 0:41 (Frames 990–1230) */}
      <Sequence
        name="Scene 6: App Showcase"
        from={TIMELINE.scene6Showcase.start}
        durationInFrames={TIMELINE.scene6Showcase.duration + overlap}
      >
        <Scene6AppShowcase />
      </Sequence>

      {/* Scene 7: 0:41 – End (Frames 1230–End) */}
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
