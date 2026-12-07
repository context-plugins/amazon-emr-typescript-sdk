import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrServerlessResourceNotFoundExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessResourceNotFoundExceptionErrorSchema: Schema<EmrServerlessResourceNotFoundExceptionError> =
  s.object<EmrServerlessResourceNotFoundExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
