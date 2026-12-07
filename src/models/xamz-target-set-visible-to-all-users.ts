import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetVisibleToAllUsers = {
  ElasticMapReduceSetVisibleToAllUsers: "ElasticMapReduce.SetVisibleToAllUsers",
} as const;
export type XAmzTargetSetVisibleToAllUsers =
  | (typeof XAmzTargetSetVisibleToAllUsers)[keyof typeof XAmzTargetSetVisibleToAllUsers]
  | (string & {});

export const xAmzTargetSetVisibleToAllUsersSchema: EnumSchema<XAmzTargetSetVisibleToAllUsers> =
  s.enumOf<XAmzTargetSetVisibleToAllUsers>(XAmzTargetSetVisibleToAllUsers);
