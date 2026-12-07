import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSteps = {
  ElasticMapReduceListSteps: "ElasticMapReduce.ListSteps",
} as const;
export type XAmzTargetListSteps =
  | (typeof XAmzTargetListSteps)[keyof typeof XAmzTargetListSteps]
  | (string & {});

export const xAmzTargetListStepsSchema: EnumSchema<XAmzTargetListSteps> =
  s.enumOf<XAmzTargetListSteps>(XAmzTargetListSteps);
