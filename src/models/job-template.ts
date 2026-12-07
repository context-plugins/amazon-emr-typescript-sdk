import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobTemplateDataSchema, type JobTemplateData } from "./job-template-data.js";

export type JobTemplate = {
  /** The name of the job template. */
  name?: string;
  /** The ID of the job template. */
  id?: string;
  /** The ARN of the job template. */
  arn?: string;
  /** The date and time when the job template was created. */
  createdAt?: Date;
  /** The user who created the job template. */
  createdBy?: string;
  /** The tags assigned to the job template. */
  tags?: Record<string, string>;
  jobTemplateData: JobTemplateData;
  /** The KMS key ARN used to encrypt the job template. */
  kmsKeyArn?: string;
  /** The error message in case the decryption of job template fails. */
  decryptionError?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobTemplateSchema: Schema<JobTemplate> = s.object<JobTemplate>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    jobTemplateData: jobTemplateDataSchema,
    kmsKeyArn: s.optional(s.string()),
    decryptionError: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
