import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSessions = {
  ElasticMapReduceListSessions: "ElasticMapReduce.ListSessions",
} as const;
export type XAmzTargetListSessions =
  | (typeof XAmzTargetListSessions)[keyof typeof XAmzTargetListSessions]
  | (string & {});

export const xAmzTargetListSessionsSchema: EnumSchema<XAmzTargetListSessions> =
  s.enumOf<XAmzTargetListSessions>(XAmzTargetListSessions);
