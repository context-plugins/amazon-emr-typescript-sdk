import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrSessionApi = {
  ElasticMapReduceGetSession: "ElasticMapReduce.GetSession",
} as const;
export type XAmzTargetAmazonEmrSessionApi =
  | (typeof XAmzTargetAmazonEmrSessionApi)[keyof typeof XAmzTargetAmazonEmrSessionApi]
  | (string & {});

export const xAmzTargetAmazonEmrSessionApiSchema: EnumSchema<XAmzTargetAmazonEmrSessionApi> =
  s.enumOf<XAmzTargetAmazonEmrSessionApi>(XAmzTargetAmazonEmrSessionApi);
