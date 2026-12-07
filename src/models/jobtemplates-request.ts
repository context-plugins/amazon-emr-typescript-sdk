import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobTemplateDataSchema, type JobTemplateData } from "./job-template-data.js";

export type JobtemplatesRequest = {
  /** The specified name of the job template. */
  name: string;
  /** The client token of the job template. */
  clientToken: string;
  jobTemplateData: JobTemplateData;
  /** The tags that are associated with the job template. */
  tags?: Record<string, string>;
  /** The KMS key ARN used to encrypt the job template. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobtemplatesRequestSchema: Schema<JobtemplatesRequest> = s.object<JobtemplatesRequest>(
  {
    name: s.string(),
    clientToken: s.string(),
    jobTemplateData: jobTemplateDataSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    kmsKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
