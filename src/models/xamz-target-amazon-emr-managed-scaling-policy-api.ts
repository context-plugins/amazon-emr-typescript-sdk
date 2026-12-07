import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrManagedScalingPolicyApi = {
  ElasticMapReduceGetManagedScalingPolicy: "ElasticMapReduce.GetManagedScalingPolicy",
} as const;
export type XAmzTargetAmazonEmrManagedScalingPolicyApi =
  | (typeof XAmzTargetAmazonEmrManagedScalingPolicyApi)[keyof typeof XAmzTargetAmazonEmrManagedScalingPolicyApi]
  | (string & {});

export const xAmzTargetAmazonEmrManagedScalingPolicyApiSchema: EnumSchema<XAmzTargetAmazonEmrManagedScalingPolicyApi> =
  s.enumOf<XAmzTargetAmazonEmrManagedScalingPolicyApi>(XAmzTargetAmazonEmrManagedScalingPolicyApi);
