import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryPolicyExecution = {
  /** The current number of attempts made on the driver of the job. */
  currentAttemptCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryPolicyExecutionSchema: Schema<RetryPolicyExecution> = s.object<RetryPolicyExecution>(
  {
    currentAttemptCount: s.int(),
  },
  { additionalProperties: s.json() },
);
