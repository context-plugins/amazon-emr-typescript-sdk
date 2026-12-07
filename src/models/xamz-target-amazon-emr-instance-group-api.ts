import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrInstanceGroupApi = {
  ElasticMapReduceAddInstanceGroups: "ElasticMapReduce.AddInstanceGroups",
} as const;
export type XAmzTargetAmazonEmrInstanceGroupApi =
  | (typeof XAmzTargetAmazonEmrInstanceGroupApi)[keyof typeof XAmzTargetAmazonEmrInstanceGroupApi]
  | (string & {});

export const xAmzTargetAmazonEmrInstanceGroupApiSchema: EnumSchema<XAmzTargetAmazonEmrInstanceGroupApi> =
  s.enumOf<XAmzTargetAmazonEmrInstanceGroupApi>(XAmzTargetAmazonEmrInstanceGroupApi);
