import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationSummary = {
  /** The ID of the application. */
  id: string;
  /** The name of the application. */
  name?: string;
  /** The ARN of the application. */
  arn: string;
  /** The Amazon EMR release associated with the application. */
  releaseLabel: string;
  /** The type of application, such as Spark or Hive. */
  type: string;
  /** The state of the application. */
  state: string;
  /** The state details of the application. */
  stateDetails?: string;
  /** The date and time when the application was created. */
  createdAt: Date;
  /** The date and time when the application was last updated. */
  updatedAt: Date;
  /** The CPU architecture of an application. */
  architecture?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSummarySchema: Schema<ApplicationSummary> = s.object<ApplicationSummary>(
  {
    id: s.string(),
    name: s.optional(s.string()),
    arn: s.string(),
    releaseLabel: s.string(),
    type: s.string(),
    state: s.string(),
    stateDetails: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    architecture: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
