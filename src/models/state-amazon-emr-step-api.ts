import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The execution state of the cluster step. */
export const StateAmazonEmrStepApi = {
  Pending: "PENDING",
  CancelPending: "CANCEL_PENDING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
  Interrupted: "INTERRUPTED",
} as const;
export type StateAmazonEmrStepApi =
  | (typeof StateAmazonEmrStepApi)[keyof typeof StateAmazonEmrStepApi]
  | (string & {});

export const stateAmazonEmrStepApiSchema: EnumSchema<StateAmazonEmrStepApi> =
  s.enumOf<StateAmazonEmrStepApi>(StateAmazonEmrStepApi);
