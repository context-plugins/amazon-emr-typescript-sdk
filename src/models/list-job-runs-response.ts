import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobRunSchema, type JobRun } from "./job-run.js";

export type ListJobRunsResponse = {
  /** This output lists information about the specified job runs. */
  jobRuns?: JobRun[];
  /** This output displays the token for the next set of job runs. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobRunsResponseSchema: Schema<ListJobRunsResponse> = s.object<ListJobRunsResponse>(
  {
    jobRuns: s.optional(s.array(s.lazy(() => jobRunSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
