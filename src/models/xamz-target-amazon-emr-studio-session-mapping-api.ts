import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrStudioSessionMappingApi = {
  ElasticMapReduceCreateStudioSessionMapping: "ElasticMapReduce.CreateStudioSessionMapping",
} as const;
export type XAmzTargetAmazonEmrStudioSessionMappingApi =
  | (typeof XAmzTargetAmazonEmrStudioSessionMappingApi)[keyof typeof XAmzTargetAmazonEmrStudioSessionMappingApi]
  | (string & {});

export const xAmzTargetAmazonEmrStudioSessionMappingApiSchema: EnumSchema<XAmzTargetAmazonEmrStudioSessionMappingApi> =
  s.enumOf<XAmzTargetAmazonEmrStudioSessionMappingApi>(XAmzTargetAmazonEmrStudioSessionMappingApi);
