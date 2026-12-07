import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTerminateJobFlows = {
  ElasticMapReduceTerminateJobFlows: "ElasticMapReduce.TerminateJobFlows",
} as const;
export type XAmzTargetTerminateJobFlows =
  | (typeof XAmzTargetTerminateJobFlows)[keyof typeof XAmzTargetTerminateJobFlows]
  | (string & {});

export const xAmzTargetTerminateJobFlowsSchema: EnumSchema<XAmzTargetTerminateJobFlows> =
  s.enumOf<XAmzTargetTerminateJobFlows>(XAmzTargetTerminateJobFlows);
