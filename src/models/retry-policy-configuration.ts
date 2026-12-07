import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryPolicyConfiguration = {
  /** The maximum number of attempts on the job's driver. */
  maxAttempts: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryPolicyConfigurationSchema: Schema<RetryPolicyConfiguration> =
  s.object<RetryPolicyConfiguration>(
    {
      maxAttempts: s.int(),
    },
    { additionalProperties: s.json() },
  );
