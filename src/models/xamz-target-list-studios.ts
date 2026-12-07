import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListStudios = {
  ElasticMapReduceListStudios: "ElasticMapReduce.ListStudios",
} as const;
export type XAmzTargetListStudios =
  | (typeof XAmzTargetListStudios)[keyof typeof XAmzTargetListStudios]
  | (string & {});

export const xAmzTargetListStudiosSchema: EnumSchema<XAmzTargetListStudios> =
  s.enumOf<XAmzTargetListStudios>(XAmzTargetListStudios);
