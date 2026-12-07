import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobRunSummarySchema, type JobRunSummary } from "./job-run-summary.js";

export type EmrServerlessListJobRunsResponse = {
  /** The output lists information about the specified job runs. */
  jobRuns: JobRunSummary[];
  /**
   * The output displays the token for the next set of job run results. This is required for
   * pagination and is available as a response of the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessListJobRunsResponseSchema: Schema<EmrServerlessListJobRunsResponse> =
  s.object<EmrServerlessListJobRunsResponse>(
    {
      jobRuns: s.array(s.lazy(() => jobRunSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
