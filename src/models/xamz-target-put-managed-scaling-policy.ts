import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutManagedScalingPolicy = {
  ElasticMapReducePutManagedScalingPolicy: "ElasticMapReduce.PutManagedScalingPolicy",
} as const;
export type XAmzTargetPutManagedScalingPolicy =
  | (typeof XAmzTargetPutManagedScalingPolicy)[keyof typeof XAmzTargetPutManagedScalingPolicy]
  | (string & {});

export const xAmzTargetPutManagedScalingPolicySchema: EnumSchema<XAmzTargetPutManagedScalingPolicy> =
  s.enumOf<XAmzTargetPutManagedScalingPolicy>(XAmzTargetPutManagedScalingPolicy);
