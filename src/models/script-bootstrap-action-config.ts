import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScriptBootstrapActionConfig = {
  /** Location in Amazon S3 of the script to run during a bootstrap action. */
  path: string;
  /** A list of command line arguments to pass to the bootstrap action script. */
  args?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scriptBootstrapActionConfigSchema: Schema<ScriptBootstrapActionConfig> =
  s.object<ScriptBootstrapActionConfig>(
    {
      path: s.string(),
      args: s.optional(s.array(s.string())),
      _keysMap: {
        path: "Path",
        args: "Args",
      },
    },
    { additionalProperties: s.json() },
  );
