import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reasons why the endpoint has failed. */
export const FailureReason = {
  InternalError: "INTERNAL_ERROR",
  UserError: "USER_ERROR",
  ValidationError: "VALIDATION_ERROR",
  ClusterUnavailable: "CLUSTER_UNAVAILABLE",
} as const;
export type FailureReason = (typeof FailureReason)[keyof typeof FailureReason] | (string & {});

export const failureReasonSchema: EnumSchema<FailureReason> = s.enumOf<FailureReason>(FailureReason);
