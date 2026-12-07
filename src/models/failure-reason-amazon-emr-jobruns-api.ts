import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reasons why the job run has failed. */
export const FailureReasonAmazonEmrJobrunsApi = {
  InternalError: "INTERNAL_ERROR",
  UserError: "USER_ERROR",
  ValidationError: "VALIDATION_ERROR",
  ClusterUnavailable: "CLUSTER_UNAVAILABLE",
} as const;
export type FailureReasonAmazonEmrJobrunsApi =
  | (typeof FailureReasonAmazonEmrJobrunsApi)[keyof typeof FailureReasonAmazonEmrJobrunsApi]
  | (string & {});

export const failureReasonAmazonEmrJobrunsApiSchema: EnumSchema<FailureReasonAmazonEmrJobrunsApi> =
  s.enumOf<FailureReasonAmazonEmrJobrunsApi>(FailureReasonAmazonEmrJobrunsApi);
