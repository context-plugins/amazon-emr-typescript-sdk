import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Certificate = {
  /** The ARN of the certificate generated for managed endpoint. */
  certificateArn?: string;
  /** The base64 encoded PEM certificate data generated for managed endpoint. */
  certificateData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateSchema: Schema<Certificate> = s.object<Certificate>(
  {
    certificateArn: s.optional(s.string()),
    certificateData: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
