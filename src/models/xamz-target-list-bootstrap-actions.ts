import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBootstrapActions = {
  ElasticMapReduceListBootstrapActions: "ElasticMapReduce.ListBootstrapActions",
} as const;
export type XAmzTargetListBootstrapActions =
  | (typeof XAmzTargetListBootstrapActions)[keyof typeof XAmzTargetListBootstrapActions]
  | (string & {});

export const xAmzTargetListBootstrapActionsSchema: EnumSchema<XAmzTargetListBootstrapActions> =
  s.enumOf<XAmzTargetListBootstrapActions>(XAmzTargetListBootstrapActions);
