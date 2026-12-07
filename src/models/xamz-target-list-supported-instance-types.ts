import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSupportedInstanceTypes = {
  ElasticMapReduceListSupportedInstanceTypes: "ElasticMapReduce.ListSupportedInstanceTypes",
} as const;
export type XAmzTargetListSupportedInstanceTypes =
  | (typeof XAmzTargetListSupportedInstanceTypes)[keyof typeof XAmzTargetListSupportedInstanceTypes]
  | (string & {});

export const xAmzTargetListSupportedInstanceTypesSchema: EnumSchema<XAmzTargetListSupportedInstanceTypes> =
  s.enumOf<XAmzTargetListSupportedInstanceTypes>(XAmzTargetListSupportedInstanceTypes);
