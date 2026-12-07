import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateStudio = {
  ElasticMapReduceUpdateStudio: "ElasticMapReduce.UpdateStudio",
} as const;
export type XAmzTargetUpdateStudio =
  | (typeof XAmzTargetUpdateStudio)[keyof typeof XAmzTargetUpdateStudio]
  | (string & {});

export const xAmzTargetUpdateStudioSchema: EnumSchema<XAmzTargetUpdateStudio> =
  s.enumOf<XAmzTargetUpdateStudio>(XAmzTargetUpdateStudio);
