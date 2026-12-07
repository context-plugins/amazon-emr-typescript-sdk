import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveAutoTerminationPolicy = {
  ElasticMapReduceRemoveAutoTerminationPolicy: "ElasticMapReduce.RemoveAutoTerminationPolicy",
} as const;
export type XAmzTargetRemoveAutoTerminationPolicy =
  | (typeof XAmzTargetRemoveAutoTerminationPolicy)[keyof typeof XAmzTargetRemoveAutoTerminationPolicy]
  | (string & {});

export const xAmzTargetRemoveAutoTerminationPolicySchema: EnumSchema<XAmzTargetRemoveAutoTerminationPolicy> =
  s.enumOf<XAmzTargetRemoveAutoTerminationPolicy>(XAmzTargetRemoveAutoTerminationPolicy);
