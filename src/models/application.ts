import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Application = {
  /** The name of the application. */
  name?: string;
  /** The version of the application. */
  version?: string;
  /** Arguments for Amazon EMR to pass to the application. */
  args?: string[];
  /**
   * This option is for advanced users only. This is meta information about third-party applications
   * that third-party vendors use for testing purposes.
   */
  additionalInfo?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSchema: Schema<Application> = s.object<Application>(
  {
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    args: s.optional(s.array(s.string())),
    additionalInfo: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      version: "Version",
      args: "Args",
      additionalInfo: "AdditionalInfo",
    },
  },
  { additionalProperties: s.json() },
);
