import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteStudioSessionMapping = {
  ElasticMapReduceDeleteStudioSessionMapping: "ElasticMapReduce.DeleteStudioSessionMapping",
} as const;
export type XAmzTargetDeleteStudioSessionMapping =
  | (typeof XAmzTargetDeleteStudioSessionMapping)[keyof typeof XAmzTargetDeleteStudioSessionMapping]
  | (string & {});

export const xAmzTargetDeleteStudioSessionMappingSchema: EnumSchema<XAmzTargetDeleteStudioSessionMapping> =
  s.enumOf<XAmzTargetDeleteStudioSessionMapping>(XAmzTargetDeleteStudioSessionMapping);
