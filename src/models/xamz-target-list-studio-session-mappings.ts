import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListStudioSessionMappings = {
  ElasticMapReduceListStudioSessionMappings: "ElasticMapReduce.ListStudioSessionMappings",
} as const;
export type XAmzTargetListStudioSessionMappings =
  | (typeof XAmzTargetListStudioSessionMappings)[keyof typeof XAmzTargetListStudioSessionMappings]
  | (string & {});

export const xAmzTargetListStudioSessionMappingsSchema: EnumSchema<XAmzTargetListStudioSessionMappings> =
  s.enumOf<XAmzTargetListStudioSessionMappings>(XAmzTargetListStudioSessionMappings);
