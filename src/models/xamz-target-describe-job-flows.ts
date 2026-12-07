import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeJobFlows = {
  ElasticMapReduceDescribeJobFlows: "ElasticMapReduce.DescribeJobFlows",
} as const;
export type XAmzTargetDescribeJobFlows =
  | (typeof XAmzTargetDescribeJobFlows)[keyof typeof XAmzTargetDescribeJobFlows]
  | (string & {});

export const xAmzTargetDescribeJobFlowsSchema: EnumSchema<XAmzTargetDescribeJobFlows> =
  s.enumOf<XAmzTargetDescribeJobFlows>(XAmzTargetDescribeJobFlows);
