import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrServerlessValidationExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessValidationExceptionErrorSchema: Schema<EmrServerlessValidationExceptionError> =
  s.object<EmrServerlessValidationExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
