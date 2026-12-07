import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The statistic to apply to the metric associated with the alarm. The default is AVERAGE. */
export const Statistic = {
  SampleCount: "SAMPLE_COUNT",
  Average: "AVERAGE",
  Sum: "SUM",
  Minimum: "MINIMUM",
  Maximum: "MAXIMUM",
} as const;
export type Statistic = (typeof Statistic)[keyof typeof Statistic] | (string & {});

export const statisticSchema: EnumSchema<Statistic> = s.enumOf<Statistic>(Statistic);
