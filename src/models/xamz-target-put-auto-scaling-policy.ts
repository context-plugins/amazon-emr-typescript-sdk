import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAutoScalingPolicy = {
  ElasticMapReducePutAutoScalingPolicy: "ElasticMapReduce.PutAutoScalingPolicy",
} as const;
export type XAmzTargetPutAutoScalingPolicy =
  | (typeof XAmzTargetPutAutoScalingPolicy)[keyof typeof XAmzTargetPutAutoScalingPolicy]
  | (string & {});

export const xAmzTargetPutAutoScalingPolicySchema: EnumSchema<XAmzTargetPutAutoScalingPolicy> =
  s.enumOf<XAmzTargetPutAutoScalingPolicy>(XAmzTargetPutAutoScalingPolicy);
