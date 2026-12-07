import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteStudio = {
  ElasticMapReduceDeleteStudio: "ElasticMapReduce.DeleteStudio",
} as const;
export type XAmzTargetDeleteStudio =
  | (typeof XAmzTargetDeleteStudio)[keyof typeof XAmzTargetDeleteStudio]
  | (string & {});

export const xAmzTargetDeleteStudioSchema: EnumSchema<XAmzTargetDeleteStudio> =
  s.enumOf<XAmzTargetDeleteStudio>(XAmzTargetDeleteStudio);
