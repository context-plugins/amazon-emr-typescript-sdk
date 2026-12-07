import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the session. Valid values are SUBMITTED, STARTING, STARTED, IDLE, BUSY,
 * TERMINATING, TERMINATED, and FAILED.
 */
export const StateAmazonEmrSessionApi = {
  Submitted: "SUBMITTED",
  Starting: "STARTING",
  Started: "STARTED",
  Idle: "IDLE",
  Busy: "BUSY",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Failed: "FAILED",
} as const;
export type StateAmazonEmrSessionApi =
  | (typeof StateAmazonEmrSessionApi)[keyof typeof StateAmazonEmrSessionApi]
  | (string & {});

export const stateAmazonEmrSessionApiSchema: EnumSchema<StateAmazonEmrSessionApi> =
  s.enumOf<StateAmazonEmrSessionApi>(StateAmazonEmrSessionApi);
