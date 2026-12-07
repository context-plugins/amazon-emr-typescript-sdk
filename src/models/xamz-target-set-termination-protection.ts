import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetTerminationProtection = {
  ElasticMapReduceSetTerminationProtection: "ElasticMapReduce.SetTerminationProtection",
} as const;
export type XAmzTargetSetTerminationProtection =
  | (typeof XAmzTargetSetTerminationProtection)[keyof typeof XAmzTargetSetTerminationProtection]
  | (string & {});

export const xAmzTargetSetTerminationProtectionSchema: EnumSchema<XAmzTargetSetTerminationProtection> =
  s.enumOf<XAmzTargetSetTerminationProtection>(XAmzTargetSetTerminationProtection);
