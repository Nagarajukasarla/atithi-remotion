import { getAudioDurationInSeconds } from "@remotion/media-utils";
import {
  type CalculateMetadataFunction,
  Composition,
  Folder,
  staticFile,
} from "remotion";
import { AthithiReel } from "./AthithiReel";
import { AthithiReelV2 } from "./v2/AthithiReelV2";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { VIDEO, VOICEOVER_SRC } from "./constants/timeline";

const calculateAthithiMetadata: CalculateMetadataFunction<
  Record<string, unknown>
> = async () => {
  try {
    const audioDurationInSeconds = await getAudioDurationInSeconds(
      staticFile(VOICEOVER_SRC),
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

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AthithiReelV2"
        component={AthithiReelV2}
        durationInFrames={VIDEO.defaultDurationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        calculateMetadata={calculateAthithiMetadata}
      />
      <Composition
        id="AthithiReel"
        component={AthithiReel}
        durationInFrames={VIDEO.defaultDurationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        calculateMetadata={calculateAthithiMetadata}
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
