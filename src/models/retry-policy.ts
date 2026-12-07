import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryPolicy = {
  /**
   * Maximum number of attempts for the job run. This parameter is only applicable for BATCH mode.
   */
  maxAttempts?: number;
  /**
   * Maximum number of failed attempts per hour. This [arameter is only applicable for STREAMING
   * mode.
   */
  maxFailedAttemptsPerHour?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryPolicySchema: Schema<RetryPolicy> = s.object<RetryPolicy>(
  {
    maxAttempts: s.optional(s.int()),
    maxFailedAttemptsPerHour: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
