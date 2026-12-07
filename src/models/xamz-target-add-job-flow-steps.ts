import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAddJobFlowSteps = {
  ElasticMapReduceAddJobFlowSteps: "ElasticMapReduce.AddJobFlowSteps",
} as const;
export type XAmzTargetAddJobFlowSteps =
  | (typeof XAmzTargetAddJobFlowSteps)[keyof typeof XAmzTargetAddJobFlowSteps]
  | (string & {});

export const xAmzTargetAddJobFlowStepsSchema: EnumSchema<XAmzTargetAddJobFlowSteps> =
  s.enumOf<XAmzTargetAddJobFlowSteps>(XAmzTargetAddJobFlowSteps);
