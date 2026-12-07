import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Command = {
  /** The name of the command. */
  name?: string;
  /** The Amazon S3 location of the command script. */
  scriptPath?: string;
  /** Arguments for Amazon EMR to pass to the command for execution. */
  args?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandSchema: Schema<Command> = s.object<Command>(
  {
    name: s.optional(s.string()),
    scriptPath: s.optional(s.string()),
    args: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      scriptPath: "ScriptPath",
      args: "Args",
    },
  },
  { additionalProperties: s.json() },
);
