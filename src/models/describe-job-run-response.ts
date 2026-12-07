import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobRunSchema, type JobRun } from "./job-run.js";

export type DescribeJobRunResponse = {
  jobRun?: JobRun;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobRunResponseSchema: Schema<DescribeJobRunResponse> = s.object<DescribeJobRunResponse>(
  {
    jobRun: s.optional(s.lazy(() => jobRunSchema)),
  },
  { additionalProperties: s.json() },
);
