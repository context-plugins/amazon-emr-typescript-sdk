import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailureDetails = {
  /**
   * The reason for the step failure. In the case where the service cannot successfully determine
   * the root cause of the failure, it returns "Unknown Error" as a reason.
   */
  reason?: string;
  /**
   * The descriptive message including the error the Amazon EMR service has identified as the cause
   * of step failure. This is text from an error log that describes the root cause of the failure.
   */
  message?: string;
  /** The path to the log file where the step failure root cause was originally recorded. */
  logFile?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureDetailsSchema: Schema<FailureDetails> = s.object<FailureDetails>(
  {
    reason: s.optional(s.string()),
    message: s.optional(s.string()),
    logFile: s.optional(s.string()),
    _keysMap: {
      reason: "Reason",
      message: "Message",
      logFile: "LogFile",
    },
  },
  { additionalProperties: s.json() },
);
