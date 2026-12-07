import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListInstanceGroups = {
  ElasticMapReduceListInstanceGroups: "ElasticMapReduce.ListInstanceGroups",
} as const;
export type XAmzTargetListInstanceGroups =
  | (typeof XAmzTargetListInstanceGroups)[keyof typeof XAmzTargetListInstanceGroups]
  | (string & {});

export const xAmzTargetListInstanceGroupsSchema: EnumSchema<XAmzTargetListInstanceGroups> =
  s.enumOf<XAmzTargetListInstanceGroups>(XAmzTargetListInstanceGroups);
