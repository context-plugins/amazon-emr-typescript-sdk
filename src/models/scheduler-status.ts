import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchedulerStatus = {
  /**
   * The number of job runs currently waiting in the queue (PENDING or SUBMITTED) for the virtual
   * cluster.
   */
  currentInQueueJobRuns?: number;
  /** The number of job runs currently in the RUNNING state for the virtual cluster. */
  currentConcurrentJobRuns?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulerStatusSchema: Schema<SchedulerStatus> = s.object<SchedulerStatus>(
  {
    currentInQueueJobRuns: s.optional(s.int()),
    currentConcurrentJobRuns: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
