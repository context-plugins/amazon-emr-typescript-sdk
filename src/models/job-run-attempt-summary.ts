import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobRunAttemptSummary = {
  /** The ID of the application the job is running on. */
  applicationId: string;
  /** The ID of the job run attempt. */
  id: string;
  /** The name of the job run attempt. */
  name?: string;
  /** The mode of the job run attempt. */
  mode?: string;
  /** The Amazon Resource Name (ARN) of the job run. */
  arn: string;
  /** The user who created the job run. */
  createdBy: string;
  /** The date and time of when the job run was created. */
  jobCreatedAt: Date;
  /** The date and time when the job run attempt was created. */
  createdAt: Date;
  /** The date and time of when the job run attempt was last updated. */
  updatedAt: Date;
  /** The Amazon Resource Name (ARN) of the execution role of the job run.. */
  executionRole: string;
  /** The state of the job run attempt. */
  state: string;
  /** The state details of the job run attempt. */
  stateDetails: string;
  /** The Amazon EMR release label of the job run attempt. */
  releaseLabel: string;
  /** The type of the job run, such as Spark or Hive. */
  type?: string;
  /** The attempt number of the job run execution. */
  attempt?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobRunAttemptSummarySchema: Schema<JobRunAttemptSummary> = s.object<JobRunAttemptSummary>(
  {
    applicationId: s.string(),
    id: s.string(),
    name: s.optional(s.string()),
    mode: s.optional(s.string()),
    arn: s.string(),
    createdBy: s.string(),
    jobCreatedAt: s.dateTime(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    executionRole: s.string(),
    state: s.string(),
    stateDetails: s.string(),
    releaseLabel: s.string(),
    type: s.optional(s.string()),
    attempt: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
