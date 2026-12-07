import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveManagedScalingPolicy = {
  ElasticMapReduceRemoveManagedScalingPolicy: "ElasticMapReduce.RemoveManagedScalingPolicy",
} as const;
export type XAmzTargetRemoveManagedScalingPolicy =
  | (typeof XAmzTargetRemoveManagedScalingPolicy)[keyof typeof XAmzTargetRemoveManagedScalingPolicy]
  | (string & {});

export const xAmzTargetRemoveManagedScalingPolicySchema: EnumSchema<XAmzTargetRemoveManagedScalingPolicy> =
  s.enumOf<XAmzTargetRemoveManagedScalingPolicy>(XAmzTargetRemoveManagedScalingPolicy);
