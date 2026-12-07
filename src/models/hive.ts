import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Hive = {
  /** The query for the Hive job run. */
  query: string;
  /** The query file for the Hive job run. */
  initQueryFile?: string;
  /** The parameters for the Hive job run. */
  parameters?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hiveSchema: Schema<Hive> = s.object<Hive>(
  {
    query: s.string(),
    initQueryFile: s.optional(s.string()),
    parameters: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
