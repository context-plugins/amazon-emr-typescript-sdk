import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAddTags = {
  ElasticMapReduceAddTags: "ElasticMapReduce.AddTags",
} as const;
export type XAmzTargetAddTags = (typeof XAmzTargetAddTags)[keyof typeof XAmzTargetAddTags] | (string & {});

export const xAmzTargetAddTagsSchema: EnumSchema<XAmzTargetAddTags> =
  s.enumOf<XAmzTargetAddTags>(XAmzTargetAddTags);
