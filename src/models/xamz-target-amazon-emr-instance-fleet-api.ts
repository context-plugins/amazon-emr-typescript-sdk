import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrInstanceFleetApi = {
  ElasticMapReduceAddInstanceFleet: "ElasticMapReduce.AddInstanceFleet",
} as const;
export type XAmzTargetAmazonEmrInstanceFleetApi =
  | (typeof XAmzTargetAmazonEmrInstanceFleetApi)[keyof typeof XAmzTargetAmazonEmrInstanceFleetApi]
  | (string & {});

export const xAmzTargetAmazonEmrInstanceFleetApiSchema: EnumSchema<XAmzTargetAmazonEmrInstanceFleetApi> =
  s.enumOf<XAmzTargetAmazonEmrInstanceFleetApi>(XAmzTargetAmazonEmrInstanceFleetApi);
