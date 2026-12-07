import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReleaseLabelFilter = {
  /** Optional release label version prefix filter. For example, emr-5. */
  prefix?: string;
  /** Optional release label application filter. For example, spark@2.1.0. */
  application?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const releaseLabelFilterSchema: Schema<ReleaseLabelFilter> = s.object<ReleaseLabelFilter>(
  {
    prefix: s.optional(s.string()),
    application: s.optional(s.string()),
    _keysMap: {
      prefix: "Prefix",
      application: "Application",
    },
  },
  { additionalProperties: s.json() },
);
