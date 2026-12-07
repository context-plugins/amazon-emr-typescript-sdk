import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrOperationsApi = {
  ElasticMapReduceGetOnClusterAppUiPresignedUrl: "ElasticMapReduce.GetOnClusterAppUIPresignedURL",
} as const;
export type XAmzTargetAmazonEmrOperationsApi =
  | (typeof XAmzTargetAmazonEmrOperationsApi)[keyof typeof XAmzTargetAmazonEmrOperationsApi]
  | (string & {});

export const xAmzTargetAmazonEmrOperationsApiSchema: EnumSchema<XAmzTargetAmazonEmrOperationsApi> =
  s.enumOf<XAmzTargetAmazonEmrOperationsApi>(XAmzTargetAmazonEmrOperationsApi);
