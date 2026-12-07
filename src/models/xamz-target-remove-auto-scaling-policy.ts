import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveAutoScalingPolicy = {
  ElasticMapReduceRemoveAutoScalingPolicy: "ElasticMapReduce.RemoveAutoScalingPolicy",
} as const;
export type XAmzTargetRemoveAutoScalingPolicy =
  | (typeof XAmzTargetRemoveAutoScalingPolicy)[keyof typeof XAmzTargetRemoveAutoScalingPolicy]
  | (string & {});

export const xAmzTargetRemoveAutoScalingPolicySchema: EnumSchema<XAmzTargetRemoveAutoScalingPolicy> =
  s.enumOf<XAmzTargetRemoveAutoScalingPolicy>(XAmzTargetRemoveAutoScalingPolicy);
