import React from "react";
import {
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { V2_ASSETS, V2_CLAMP, V2_TIMELINE } from "../v2Timeline";
import { V2_SFX_CUES } from "../v2AudioCues";

const BgProblemTrack: React.FC = () => {
  const frame = useCurrentFrame();
  // Kept ducked well beneath narration; fades out gently across global 1920..1950
  const volume = interpolate(
    frame,
    [0, 36, 1915, 1950],
    [0, 0.11, 0.11, 0],
    V2_CLAMP,
  );
  return <Audio src={staticFile(V2_ASSETS.bgProblem)} volume={volume} />;
};

const BgSolutionTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const localEnd = Math.max(120, durationInFrames - V2_TIMELINE.worldTransformation.start);
  // Warm fade-in at Atithi reveal, subtle lift during showcase, smooth fade-out at tail
  const volume = interpolate(
    frame,
    [0, 30, localEnd - 54, localEnd],
    [0, 0.125, 0.145, 0],
    V2_CLAMP,
  );
  return <Audio src={staticFile(V2_ASSETS.bgSolution)} volume={volume} />;
};

export const V2AudioCues: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const solutionStart = V2_TIMELINE.worldTransformation.start;
  const solutionDur = Math.max(120, durationInFrames - solutionStart);

  return (
    <>
      {/* Narration — exact original voiceover, untouched timing & speed */}
      <Audio src={staticFile(V2_ASSETS.voiceover)} volume={1.0} />

      {/* Track A: Problem Tension Bed (0 – 1950) */}
      <Sequence name="V2 BGM: Problem Tension" durationInFrames={1952}>
        <BgProblemTrack />
      </Sequence>

      {/* Track B: Solution Uplift Bed (1944 – End) */}
      <Sequence
        name="V2 BGM: Solution Uplift"
        from={solutionStart}
        durationInFrames={solutionDur}
      >
        <BgSolutionTrack />
      </Sequence>

      {/* Synchronized Short SFX Cues */}
      {V2_SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          name={`SFX: ${cue.id}`}
          from={cue.from}
          durationInFrames={cue.durationInFrames + 6}
        >
          <Audio src={staticFile(cue.src)} volume={cue.volume} />
        </Sequence>
      ))}
    </>
  );
};
