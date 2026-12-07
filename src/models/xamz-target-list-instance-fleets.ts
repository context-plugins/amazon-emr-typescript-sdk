import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListInstanceFleets = {
  ElasticMapReduceListInstanceFleets: "ElasticMapReduce.ListInstanceFleets",
} as const;
export type XAmzTargetListInstanceFleets =
  | (typeof XAmzTargetListInstanceFleets)[keyof typeof XAmzTargetListInstanceFleets]
  | (string & {});

export const xAmzTargetListInstanceFleetsSchema: EnumSchema<XAmzTargetListInstanceFleets> =
  s.enumOf<XAmzTargetListInstanceFleets>(XAmzTargetListInstanceFleets);
