import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrServerlessCancelJobRunResponse = {
  /** The output contains the application ID on which the job run is cancelled. */
  applicationId: string;
  /** The output contains the ID of the cancelled job run. */
  jobRunId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessCancelJobRunResponseSchema: Schema<EmrServerlessCancelJobRunResponse> =
  s.object<EmrServerlessCancelJobRunResponse>(
    {
      applicationId: s.string(),
      jobRunId: s.string(),
    },
    { additionalProperties: s.json() },
  );
