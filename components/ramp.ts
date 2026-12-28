import { useTransform, type MotionValue } from "framer-motion"

/*
  Linear ramp from `from` to `to` while v moves through [a, b], clamped.
  Written as a function transform on purpose: Framer hands plain keyframe
  opacity maps to the browser's native scroll timeline, which measures a
  pinned (sticky) section differently and leaves layers half-faded.
*/
export function useRamp(v: MotionValue<number>, a: number, b: number, from = 0, to = 1) {
  return useTransform(v, (x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
    return from + (to - from) * t
  })
}
