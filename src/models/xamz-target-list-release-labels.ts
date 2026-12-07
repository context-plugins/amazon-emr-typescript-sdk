import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListReleaseLabels = {
  ElasticMapReduceListReleaseLabels: "ElasticMapReduce.ListReleaseLabels",
} as const;
export type XAmzTargetListReleaseLabels =
  | (typeof XAmzTargetListReleaseLabels)[keyof typeof XAmzTargetListReleaseLabels]
  | (string & {});

export const xAmzTargetListReleaseLabelsSchema: EnumSchema<XAmzTargetListReleaseLabels> =
  s.enumOf<XAmzTargetListReleaseLabels>(XAmzTargetListReleaseLabels);
