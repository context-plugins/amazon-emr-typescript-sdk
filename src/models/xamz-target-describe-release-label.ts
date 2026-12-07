import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReleaseLabel = {
  ElasticMapReduceDescribeReleaseLabel: "ElasticMapReduce.DescribeReleaseLabel",
} as const;
export type XAmzTargetDescribeReleaseLabel =
  | (typeof XAmzTargetDescribeReleaseLabel)[keyof typeof XAmzTargetDescribeReleaseLabel]
  | (string & {});

export const xAmzTargetDescribeReleaseLabelSchema: EnumSchema<XAmzTargetDescribeReleaseLabel> =
  s.enumOf<XAmzTargetDescribeReleaseLabel>(XAmzTargetDescribeReleaseLabel);
