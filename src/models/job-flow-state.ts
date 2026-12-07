import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const JobFlowState = {
  Starting: "STARTING",
  Bootstrapping: "BOOTSTRAPPING",
  Running: "RUNNING",
  Waiting: "WAITING",
  ShuttingDown: "SHUTTING_DOWN",
  Terminated: "TERMINATED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type JobFlowState = (typeof JobFlowState)[keyof typeof JobFlowState] | (string & {});

export const jobFlowStateSchema: EnumSchema<JobFlowState> = s.enumOf<JobFlowState>(JobFlowState);
