import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OsRelease = {
  /**
   * The Amazon Linux release specified for a cluster in the RunJobFlow request. The format is as
   * shown in Amazon Linux 2 Release Notes . For example, 2.0.20220218.1.
   */
  label?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osReleaseSchema: Schema<OsRelease> = s.object<OsRelease>(
  {
    label: s.optional(s.string()),
    _keysMap: {
      label: "Label",
    },
  },
  { additionalProperties: s.json() },
);
