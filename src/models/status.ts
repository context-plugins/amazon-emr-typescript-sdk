import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the notebook execution. START_PENDING indicates that the cluster has received the
 * execution request but execution has not begun. STARTING indicates that the execution is starting
 * on the cluster. RUNNING indicates that the execution is being processed by the cluster. FINISHING
 * indicates that execution processing is in the final stages. FINISHED indicates that the execution
 * has completed without error. FAILING indicates that the execution is failing and will not finish
 * successfully. FAILED indicates that the execution failed. STOP_PENDING indicates that the cluster
 * has received a S
 */
export const Status = {
  StartPending: "START_PENDING",
  Starting: "STARTING",
  Running: "RUNNING",
  Finishing: "FINISHING",
  Finished: "FINISHED",
  Failing: "FAILING",
  Failed: "FAILED",
  StopPending: "STOP_PENDING",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
