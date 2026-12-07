import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrServerlessSchedulerConfiguration = {
  /**
   * The maximum duration in minutes for the job in QUEUED state. If scheduler configuration is
   * enabled on your application, the default value is 360 minutes (6 hours). The valid range is
   * from 15 to 720.
   */
  queueTimeoutMinutes?: number;
  /**
   * The maximum concurrent job runs on this application. If scheduler configuration is enabled on
   * your application, the default value is 15. The valid range is 1 to 1000.
   */
  maxConcurrentRuns?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessSchedulerConfigurationSchema: Schema<EmrServerlessSchedulerConfiguration> =
  s.object<EmrServerlessSchedulerConfiguration>(
    {
      queueTimeoutMinutes: s.optional(s.int()),
      maxConcurrentRuns: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
