import { Easing, interpolate, spring, type SpringConfig } from "remotion";

export const V4_SPRINGS = {
  softReveal: { damping: 24, stiffness: 110, mass: 0.9, overshootClamping: true },
  editorialRise: { damping: 22, stiffness: 120, mass: 0.95, overshootClamping: true },
  tactileDrop: { damping: 16, stiffness: 185, mass: 0.8, overshootClamping: false },
  paperDrag: { damping: 28, stiffness: 95, mass: 1.05, overshootClamping: true },
  focusSnap: { damping: 20, stiffness: 210, mass: 0.75, overshootClamping: false },
  brandBloom: { damping: 15, stiffness: 135, mass: 0.95, overshootClamping: false },
  screenGlide: { damping: 26, stiffness: 130, mass: 1.0, overshootClamping: true },
} as const satisfies Record<string, SpringConfig>;

export const V4_EASING = {
  cameraPush: Easing.bezier(0.16, 1, 0.3, 1),
  editorial: Easing.bezier(0.22, 1, 0.36, 1),
  easeOutQuad: Easing.out(Easing.quad),
  easeInOutSine: Easing.inOut(Easing.sin),
} as const;

export const clampInterpolate = (
  frame: number,
  inputRange: readonly [number, number] | readonly number[],
  outputRange: readonly number[],
  easing?: (t: number) => number,
): number => {
  return interpolate(frame, inputRange, outputRange, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
};

export const v4Spring = (
  frame: number,
  fps: number,
  delay = 0,
  config: Partial<SpringConfig> = V4_SPRINGS.editorialRise,
): number => {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config,
  });
};
