import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyCluster = {
  ElasticMapReduceModifyCluster: "ElasticMapReduce.ModifyCluster",
} as const;
export type XAmzTargetModifyCluster =
  | (typeof XAmzTargetModifyCluster)[keyof typeof XAmzTargetModifyCluster]
  | (string & {});

export const xAmzTargetModifyClusterSchema: EnumSchema<XAmzTargetModifyCluster> =
  s.enumOf<XAmzTargetModifyCluster>(XAmzTargetModifyCluster);
