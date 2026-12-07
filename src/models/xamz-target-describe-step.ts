import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeStep = {
  ElasticMapReduceDescribeStep: "ElasticMapReduce.DescribeStep",
} as const;
export type XAmzTargetDescribeStep =
  | (typeof XAmzTargetDescribeStep)[keyof typeof XAmzTargetDescribeStep]
  | (string & {});

export const xAmzTargetDescribeStepSchema: EnumSchema<XAmzTargetDescribeStep> =
  s.enumOf<XAmzTargetDescribeStep>(XAmzTargetDescribeStep);
