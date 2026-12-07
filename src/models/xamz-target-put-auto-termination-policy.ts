import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAutoTerminationPolicy = {
  ElasticMapReducePutAutoTerminationPolicy: "ElasticMapReduce.PutAutoTerminationPolicy",
} as const;
export type XAmzTargetPutAutoTerminationPolicy =
  | (typeof XAmzTargetPutAutoTerminationPolicy)[keyof typeof XAmzTargetPutAutoTerminationPolicy]
  | (string & {});

export const xAmzTargetPutAutoTerminationPolicySchema: EnumSchema<XAmzTargetPutAutoTerminationPolicy> =
  s.enumOf<XAmzTargetPutAutoTerminationPolicy>(XAmzTargetPutAutoTerminationPolicy);
