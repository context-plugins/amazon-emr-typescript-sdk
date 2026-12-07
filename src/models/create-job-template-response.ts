import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateJobTemplateResponse = {
  /** This output display the created job template ID. */
  id?: string;
  /** This output displays the name of the created job template. */
  name?: string;
  /** This output display the ARN of the created job template. */
  arn?: string;
  /** This output displays the date and time when the job template was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createJobTemplateResponseSchema: Schema<CreateJobTemplateResponse> =
  s.object<CreateJobTemplateResponse>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
