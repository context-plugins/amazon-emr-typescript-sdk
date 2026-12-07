import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StepState = {
  Pending: "PENDING",
  CancelPending: "CANCEL_PENDING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
  Interrupted: "INTERRUPTED",
} as const;
export type StepState = (typeof StepState)[keyof typeof StepState] | (string & {});

export const stepStateSchema: EnumSchema<StepState> = s.enumOf<StepState>(StepState);
