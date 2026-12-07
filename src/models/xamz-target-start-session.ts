import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartSession = {
  ElasticMapReduceStartSession: "ElasticMapReduce.StartSession",
} as const;
export type XAmzTargetStartSession =
  | (typeof XAmzTargetStartSession)[keyof typeof XAmzTargetStartSession]
  | (string & {});

export const xAmzTargetStartSessionSchema: EnumSchema<XAmzTargetStartSession> =
  s.enumOf<XAmzTargetStartSession>(XAmzTargetStartSession);
