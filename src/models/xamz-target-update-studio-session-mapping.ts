import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateStudioSessionMapping = {
  ElasticMapReduceUpdateStudioSessionMapping: "ElasticMapReduce.UpdateStudioSessionMapping",
} as const;
export type XAmzTargetUpdateStudioSessionMapping =
  | (typeof XAmzTargetUpdateStudioSessionMapping)[keyof typeof XAmzTargetUpdateStudioSessionMapping]
  | (string & {});

export const xAmzTargetUpdateStudioSessionMappingSchema: EnumSchema<XAmzTargetUpdateStudioSessionMapping> =
  s.enumOf<XAmzTargetUpdateStudioSessionMapping>(XAmzTargetUpdateStudioSessionMapping);
