import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrStudioApi = {
  ElasticMapReduceCreateStudio: "ElasticMapReduce.CreateStudio",
} as const;
export type XAmzTargetAmazonEmrStudioApi =
  | (typeof XAmzTargetAmazonEmrStudioApi)[keyof typeof XAmzTargetAmazonEmrStudioApi]
  | (string & {});

export const xAmzTargetAmazonEmrStudioApiSchema: EnumSchema<XAmzTargetAmazonEmrStudioApi> =
  s.enumOf<XAmzTargetAmazonEmrStudioApi>(XAmzTargetAmazonEmrStudioApi);
