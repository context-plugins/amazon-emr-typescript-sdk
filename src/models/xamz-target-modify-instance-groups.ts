import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyInstanceGroups = {
  ElasticMapReduceModifyInstanceGroups: "ElasticMapReduce.ModifyInstanceGroups",
} as const;
export type XAmzTargetModifyInstanceGroups =
  | (typeof XAmzTargetModifyInstanceGroups)[keyof typeof XAmzTargetModifyInstanceGroups]
  | (string & {});

export const xAmzTargetModifyInstanceGroupsSchema: EnumSchema<XAmzTargetModifyInstanceGroups> =
  s.enumOf<XAmzTargetModifyInstanceGroups>(XAmzTargetModifyInstanceGroups);
