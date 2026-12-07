import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyInstanceFleet = {
  ElasticMapReduceModifyInstanceFleet: "ElasticMapReduce.ModifyInstanceFleet",
} as const;
export type XAmzTargetModifyInstanceFleet =
  | (typeof XAmzTargetModifyInstanceFleet)[keyof typeof XAmzTargetModifyInstanceFleet]
  | (string & {});

export const xAmzTargetModifyInstanceFleetSchema: EnumSchema<XAmzTargetModifyInstanceFleet> =
  s.enumOf<XAmzTargetModifyInstanceFleet>(XAmzTargetModifyInstanceFleet);
