import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrClustersApi = {
  ElasticMapReduceDescribeCluster: "ElasticMapReduce.DescribeCluster",
} as const;
export type XAmzTargetAmazonEmrClustersApi =
  | (typeof XAmzTargetAmazonEmrClustersApi)[keyof typeof XAmzTargetAmazonEmrClustersApi]
  | (string & {});

export const xAmzTargetAmazonEmrClustersApiSchema: EnumSchema<XAmzTargetAmazonEmrClustersApi> =
  s.enumOf<XAmzTargetAmazonEmrClustersApi>(XAmzTargetAmazonEmrClustersApi);
