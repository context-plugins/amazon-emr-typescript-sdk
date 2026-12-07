import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the step. */
export const StateStepExecutionStatusDetail = {
  Pending: "PENDING",
  Running: "RUNNING",
  Continue: "CONTINUE",
  Completed: "COMPLETED",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
  Interrupted: "INTERRUPTED",
} as const;
export type StateStepExecutionStatusDetail =
  | (typeof StateStepExecutionStatusDetail)[keyof typeof StateStepExecutionStatusDetail]
  | (string & {});

export const stateStepExecutionStatusDetailSchema: EnumSchema<StateStepExecutionStatusDetail> =
  s.enumOf<StateStepExecutionStatusDetail>(StateStepExecutionStatusDetail);
