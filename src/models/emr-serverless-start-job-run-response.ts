import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrServerlessStartJobRunResponse = {
  /** This output displays the application ID on which the job run was submitted. */
  applicationId: string;
  /** The output contains the ID of the started job run. */
  jobRunId: string;
  /** This output displays the ARN of the job run.. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessStartJobRunResponseSchema: Schema<EmrServerlessStartJobRunResponse> =
  s.object<EmrServerlessStartJobRunResponse>(
    {
      applicationId: s.string(),
      jobRunId: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
