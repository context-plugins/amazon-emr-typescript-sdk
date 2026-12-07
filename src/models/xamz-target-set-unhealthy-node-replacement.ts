import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetUnhealthyNodeReplacement = {
  ElasticMapReduceSetUnhealthyNodeReplacement: "ElasticMapReduce.SetUnhealthyNodeReplacement",
} as const;
export type XAmzTargetSetUnhealthyNodeReplacement =
  | (typeof XAmzTargetSetUnhealthyNodeReplacement)[keyof typeof XAmzTargetSetUnhealthyNodeReplacement]
  | (string & {});

export const xAmzTargetSetUnhealthyNodeReplacementSchema: EnumSchema<XAmzTargetSetUnhealthyNodeReplacement> =
  s.enumOf<XAmzTargetSetUnhealthyNodeReplacement>(XAmzTargetSetUnhealthyNodeReplacement);
