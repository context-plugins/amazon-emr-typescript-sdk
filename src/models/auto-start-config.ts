import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoStartConfig = {
  /** Enables the application to automatically start on job submission. Defaults to true. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoStartConfigSchema: Schema<AutoStartConfig> = s.object<AutoStartConfig>(
  {
    enabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
