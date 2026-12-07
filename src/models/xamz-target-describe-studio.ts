import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeStudio = {
  ElasticMapReduceDescribeStudio: "ElasticMapReduce.DescribeStudio",
} as const;
export type XAmzTargetDescribeStudio =
  | (typeof XAmzTargetDescribeStudio)[keyof typeof XAmzTargetDescribeStudio]
  | (string & {});

export const xAmzTargetDescribeStudioSchema: EnumSchema<XAmzTargetDescribeStudio> =
  s.enumOf<XAmzTargetDescribeStudio>(XAmzTargetDescribeStudio);
