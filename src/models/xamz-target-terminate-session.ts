import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTerminateSession = {
  ElasticMapReduceTerminateSession: "ElasticMapReduce.TerminateSession",
} as const;
export type XAmzTargetTerminateSession =
  | (typeof XAmzTargetTerminateSession)[keyof typeof XAmzTargetTerminateSession]
  | (string & {});

export const xAmzTargetTerminateSessionSchema: EnumSchema<XAmzTargetTerminateSession> =
  s.enumOf<XAmzTargetTerminateSession>(XAmzTargetTerminateSession);
