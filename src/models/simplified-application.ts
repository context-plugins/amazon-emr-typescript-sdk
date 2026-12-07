import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SimplifiedApplication = {
  /** The returned release label application name. For example, hadoop. */
  name?: string;
  /** The returned release label application version. For example, 3.2.1. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const simplifiedApplicationSchema: Schema<SimplifiedApplication> = s.object<SimplifiedApplication>(
  {
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
