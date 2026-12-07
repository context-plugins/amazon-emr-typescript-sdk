import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emrServerlessJobRunSchema, type EmrServerlessJobRun } from "./emr-serverless-job-run.js";

export type GetJobRunResponse = {
  jobRun: EmrServerlessJobRun;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getJobRunResponseSchema: Schema<GetJobRunResponse> = s.object<GetJobRunResponse>(
  {
    jobRun: emrServerlessJobRunSchema,
  },
  { additionalProperties: s.json() },
);
