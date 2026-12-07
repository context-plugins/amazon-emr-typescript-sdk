import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSecurityConfiguration = {
  ElasticMapReduceDescribeSecurityConfiguration: "ElasticMapReduce.DescribeSecurityConfiguration",
} as const;
export type XAmzTargetDescribeSecurityConfiguration =
  | (typeof XAmzTargetDescribeSecurityConfiguration)[keyof typeof XAmzTargetDescribeSecurityConfiguration]
  | (string & {});

export const xAmzTargetDescribeSecurityConfigurationSchema: EnumSchema<XAmzTargetDescribeSecurityConfiguration> =
  s.enumOf<XAmzTargetDescribeSecurityConfiguration>(XAmzTargetDescribeSecurityConfiguration);
