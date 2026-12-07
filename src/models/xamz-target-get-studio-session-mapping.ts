import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetStudioSessionMapping = {
  ElasticMapReduceGetStudioSessionMapping: "ElasticMapReduce.GetStudioSessionMapping",
} as const;
export type XAmzTargetGetStudioSessionMapping =
  | (typeof XAmzTargetGetStudioSessionMapping)[keyof typeof XAmzTargetGetStudioSessionMapping]
  | (string & {});

export const xAmzTargetGetStudioSessionMappingSchema: EnumSchema<XAmzTargetGetStudioSessionMapping> =
  s.enumOf<XAmzTargetGetStudioSessionMapping>(XAmzTargetGetStudioSessionMapping);
