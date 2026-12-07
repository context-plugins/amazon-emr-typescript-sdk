import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the job flow. */
export const StateJobFlowExecutionStatusDetail = {
  Starting: "STARTING",
  Bootstrapping: "BOOTSTRAPPING",
  Running: "RUNNING",
  Waiting: "WAITING",
  ShuttingDown: "SHUTTING_DOWN",
  Terminated: "TERMINATED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StateJobFlowExecutionStatusDetail =
  | (typeof StateJobFlowExecutionStatusDetail)[keyof typeof StateJobFlowExecutionStatusDetail]
  | (string & {});

export const stateJobFlowExecutionStatusDetailSchema: EnumSchema<StateJobFlowExecutionStatusDetail> =
  s.enumOf<StateJobFlowExecutionStatusDetail>(StateJobFlowExecutionStatusDetail);
