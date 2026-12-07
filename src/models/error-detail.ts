import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorDetail = {
  /** The name or code associated with the error. */
  errorCode?: string;
  /** A list of key value pairs that provides contextual information about why an error occured. */
  errorData?: string[];
  /** A message that describes the error. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDetailSchema: Schema<ErrorDetail> = s.object<ErrorDetail>(
  {
    errorCode: s.optional(s.string()),
    errorData: s.optional(s.array(s.string())),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      errorCode: "ErrorCode",
      errorData: "ErrorData",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
