import { getAudioDurationInSeconds } from "@remotion/media-utils";
import {
  type CalculateMetadataFunction,
  Composition,
  Folder,
  staticFile,
} from "remotion";
import { AthithiReel } from "./AthithiReel";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { ASSETS, VIDEO } from "./constants/timeline";
import { AthithiReelV4 } from "./v4/AthithiReelV4";
import {
  V4_ASSETS,
  V4_DEFAULT_DURATION_IN_FRAMES,
  V4_FPS,
  V4_HEIGHT,
  V4_TAIL_BUFFER_FRAMES,
  V4_WIDTH,
} from "./v4/constants/timeline";

const calculateAthithiMetadata: CalculateMetadataFunction<
  Record<string, unknown>
> = async () => {
  try {
    const audioDurationInSeconds = await getAudioDurationInSeconds(
      staticFile(ASSETS.voiceover),
    );
    return {
      durationInFrames:
        Math.ceil(audioDurationInSeconds * VIDEO.fps) + VIDEO.tailBufferFrames,
    };
  } catch {
    return {
      durationInFrames: VIDEO.defaultDurationInFrames,
    };
  }
};

const calculateAthithiV4Metadata: CalculateMetadataFunction<
  Record<string, unknown>
> = async () => {
  try {
    const audioDurationInSeconds = await getAudioDurationInSeconds(
      staticFile(V4_ASSETS.voiceover),
    );
    return {
      durationInFrames:
        Math.ceil(audioDurationInSeconds * V4_FPS) + V4_TAIL_BUFFER_FRAMES,
    };
  } catch {
    return {
      durationInFrames: V4_DEFAULT_DURATION_IN_FRAMES,
    };
  }
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AthithiReel"
        component={AthithiReel}
        durationInFrames={VIDEO.defaultDurationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        calculateMetadata={calculateAthithiMetadata}
      />
      <Composition
        id="AthithiReelV4"
        component={AthithiReelV4}
        durationInFrames={V4_DEFAULT_DURATION_IN_FRAMES}
        fps={V4_FPS}
        width={V4_WIDTH}
        height={V4_HEIGHT}
        calculateMetadata={calculateAthithiV4Metadata}
      />
      <Folder name="Starter">
        <Folder name="Elements">
          <Composition
            id="Logo"
            component={Logo}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              logoColor1: "#91EAE4",
              logoColor2: "#86A8E7",
            }}
          />
          <Composition
            id="Title"
            component={Title}
            durationInFrames={115}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              titleText: "Welcome to Remotion",
              titleColor: "#000000",
            }}
          />
        </Folder>
        <Composition
          id="HelloWorld"
          component={HelloWorld}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
    </>
  );
};
