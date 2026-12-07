import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetKeepJobFlowAliveWhenNoSteps = {
  ElasticMapReduceSetKeepJobFlowAliveWhenNoSteps: "ElasticMapReduce.SetKeepJobFlowAliveWhenNoSteps",
} as const;
export type XAmzTargetSetKeepJobFlowAliveWhenNoSteps =
  | (typeof XAmzTargetSetKeepJobFlowAliveWhenNoSteps)[keyof typeof XAmzTargetSetKeepJobFlowAliveWhenNoSteps]
  | (string & {});

export const xAmzTargetSetKeepJobFlowAliveWhenNoStepsSchema: EnumSchema<XAmzTargetSetKeepJobFlowAliveWhenNoSteps> =
  s.enumOf<XAmzTargetSetKeepJobFlowAliveWhenNoSteps>(XAmzTargetSetKeepJobFlowAliveWhenNoSteps);
