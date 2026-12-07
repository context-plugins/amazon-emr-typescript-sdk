import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestThrottledException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestThrottledExceptionSchema: Schema<RequestThrottledException> =
  s.object<RequestThrottledException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
