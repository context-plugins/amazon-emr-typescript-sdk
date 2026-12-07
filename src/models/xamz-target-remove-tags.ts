import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveTags = {
  ElasticMapReduceRemoveTags: "ElasticMapReduce.RemoveTags",
} as const;
export type XAmzTargetRemoveTags =
  | (typeof XAmzTargetRemoveTags)[keyof typeof XAmzTargetRemoveTags]
  | (string & {});

export const xAmzTargetRemoveTagsSchema: EnumSchema<XAmzTargetRemoveTags> =
  s.enumOf<XAmzTargetRemoveTags>(XAmzTargetRemoveTags);
