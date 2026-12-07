import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobTemplateSchema, type JobTemplate } from "./job-template.js";

export type ListJobTemplatesResponse = {
  /** This output lists information about the specified job templates. */
  templates?: JobTemplate[];
  /** This output displays the token for the next set of job templates. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobTemplatesResponseSchema: Schema<ListJobTemplatesResponse> =
  s.object<ListJobTemplatesResponse>(
    {
      templates: s.optional(s.array(s.lazy(() => jobTemplateSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
