import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionSummary = {
  /** The ID of the application that the session belongs to. */
  applicationId: string;
  /** The ID of the session. */
  sessionId: string;
  /** The Amazon Resource Name (ARN) of the session. */
  arn: string;
  /** The optional name of the session. */
  name?: string;
  /** The state of the session. */
  state: string;
  /** Additional details about the current state of the session. */
  stateDetails: string;
  /** The Amazon EMR release label associated with the session. */
  releaseLabel: string;
  /** The Amazon Resource Name (ARN) of the execution role for the session. */
  executionRoleArn: string;
  /** The IAM principal that created the session. */
  createdBy: string;
  /** The date and time that the session was created. */
  createdAt: Date;
  /** The date and time that the session was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSummarySchema: Schema<SessionSummary> = s.object<SessionSummary>(
  {
    applicationId: s.string(),
    sessionId: s.string(),
    arn: s.string(),
    name: s.optional(s.string()),
    state: s.string(),
    stateDetails: s.string(),
    releaseLabel: s.string(),
    executionRoleArn: s.string(),
    createdBy: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
