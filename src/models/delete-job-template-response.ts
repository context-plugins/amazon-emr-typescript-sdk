import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteJobTemplateResponse = {
  /** This output contains the ID of the job template that was deleted. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteJobTemplateResponseSchema: Schema<DeleteJobTemplateResponse> =
  s.object<DeleteJobTemplateResponse>(
    {
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
