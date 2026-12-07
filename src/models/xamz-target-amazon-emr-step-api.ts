import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrStepApi = {
  ElasticMapReduceCancelSteps: "ElasticMapReduce.CancelSteps",
} as const;
export type XAmzTargetAmazonEmrStepApi =
  | (typeof XAmzTargetAmazonEmrStepApi)[keyof typeof XAmzTargetAmazonEmrStepApi]
  | (string & {});

export const xAmzTargetAmazonEmrStepApiSchema: EnumSchema<XAmzTargetAmazonEmrStepApi> =
  s.enumOf<XAmzTargetAmazonEmrStepApi>(XAmzTargetAmazonEmrStepApi);
