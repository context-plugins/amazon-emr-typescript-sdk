import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobRunAttemptSummarySchema, type JobRunAttemptSummary } from "./job-run-attempt-summary.js";

export type ListJobRunAttemptsResponse = {
  /** The array of the listed job run attempt objects. */
  jobRunAttempts: JobRunAttemptSummary[];
  /**
   * The output displays the token for the next set of application results. This is required for
   * pagination and is available as a response of the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobRunAttemptsResponseSchema: Schema<ListJobRunAttemptsResponse> =
  s.object<ListJobRunAttemptsResponse>(
    {
      jobRunAttempts: s.array(s.lazy(() => jobRunAttemptSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
