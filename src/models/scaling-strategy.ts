import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether a custom scaling utilization performance index can be set. Possible values
 * include ADVANCED or DEFAULT.
 */
export const ScalingStrategy = {
  Default: "DEFAULT",
  Advanced: "ADVANCED",
} as const;
export type ScalingStrategy = (typeof ScalingStrategy)[keyof typeof ScalingStrategy] | (string & {});

export const scalingStrategySchema: EnumSchema<ScalingStrategy> = s.enumOf<ScalingStrategy>(ScalingStrategy);
