import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateListJobRuns = {
  Pending: "PENDING",
  Submitted: "SUBMITTED",
  Running: "RUNNING",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  CancelPending: "CANCEL_PENDING",
  Completed: "COMPLETED",
} as const;
export type StateListJobRuns = (typeof StateListJobRuns)[keyof typeof StateListJobRuns] | (string & {});

export const stateListJobRunsSchema: EnumSchema<StateListJobRuns> =
  s.enumOf<StateListJobRuns>(StateListJobRuns);
