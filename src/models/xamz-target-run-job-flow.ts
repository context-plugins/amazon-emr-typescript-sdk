import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRunJobFlow = {
  ElasticMapReduceRunJobFlow: "ElasticMapReduce.RunJobFlow",
} as const;
export type XAmzTargetRunJobFlow =
  | (typeof XAmzTargetRunJobFlow)[keyof typeof XAmzTargetRunJobFlow]
  | (string & {});

export const xAmzTargetRunJobFlowSchema: EnumSchema<XAmzTargetRunJobFlow> =
  s.enumOf<XAmzTargetRunJobFlow>(XAmzTargetRunJobFlow);
