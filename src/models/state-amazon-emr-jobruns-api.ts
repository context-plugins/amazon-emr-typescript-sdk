import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the job run. */
export const StateAmazonEmrJobrunsApi = {
  Pending: "PENDING",
  Submitted: "SUBMITTED",
  Running: "RUNNING",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  CancelPending: "CANCEL_PENDING",
  Completed: "COMPLETED",
} as const;
export type StateAmazonEmrJobrunsApi =
  | (typeof StateAmazonEmrJobrunsApi)[keyof typeof StateAmazonEmrJobrunsApi]
  | (string & {});

export const stateAmazonEmrJobrunsApiSchema: EnumSchema<StateAmazonEmrJobrunsApi> =
  s.enumOf<StateAmazonEmrJobrunsApi>(StateAmazonEmrJobrunsApi);
