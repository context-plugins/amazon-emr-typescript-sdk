import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchedulerConfiguration = {
  /**
   * The maximum number of job runs that can be in the PENDING or SUBMITTED state at any time for
   * the virtual cluster. When the queue is full, the service rejects StartJobRun requests with a
   * ValidationException. If you omit this field, the service applies no queue-depth limit.
   */
  maxInQueueJobRuns?: number;
  /**
   * The maximum number of job runs that can be in the RUNNING state at any time for the virtual
   * cluster. As running slots free up, queued job runs start automatically. If you omit this field,
   * the service applies no concurrency limit.
   */
  maxConcurrentJobRuns?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulerConfigurationSchema: Schema<SchedulerConfiguration> = s.object<SchedulerConfiguration>(
  {
    maxInQueueJobRuns: s.optional(s.int()),
    maxConcurrentJobRuns: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
