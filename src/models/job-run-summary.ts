import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobRunSummary = {
  /** The ID of the application the job is running on. */
  applicationId: string;
  /** The ID of the job run. */
  id: string;
  /** The optional job run name. This doesn't have to be unique. */
  name?: string;
  /** The mode of the job run. */
  mode?: string;
  /** The ARN of the job run. */
  arn: string;
  /** The user who created the job run. */
  createdBy: string;
  /** The date and time when the job run was created. */
  createdAt: Date;
  /** The date and time when the job run was last updated. */
  updatedAt: Date;
  /** The execution role ARN of the job run. */
  executionRole: string;
  /** The state of the job run. */
  state: string;
  /** The state details of the job run. */
  stateDetails: string;
  /** The Amazon EMR release associated with the application your job is running on. */
  releaseLabel: string;
  /** The type of job run, such as Spark or Hive. */
  type?: string;
  /** The attempt number of the job run execution. */
  attempt?: number;
  /** The date and time of when the job run attempt was created. */
  attemptCreatedAt?: Date;
  /** The date and time of when the job run attempt was last updated. */
  attemptUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobRunSummarySchema: Schema<JobRunSummary> = s.object<JobRunSummary>(
  {
    applicationId: s.string(),
    id: s.string(),
    name: s.optional(s.string()),
    mode: s.optional(s.string()),
    arn: s.string(),
    createdBy: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    executionRole: s.string(),
    state: s.string(),
    stateDetails: s.string(),
    releaseLabel: s.string(),
    type: s.optional(s.string()),
    attempt: s.optional(s.int()),
    attemptCreatedAt: s.optional(s.dateTime()),
    attemptUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
