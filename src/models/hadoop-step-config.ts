import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HadoopStepConfig = {
  /** The path to the JAR file that runs during the step. */
  jar?: string;
  /**
   * The list of Java properties that are set when the step runs. You can use these properties to
   * pass key-value pairs to your main function.
   */
  properties?: Record<string, string>;
  /**
   * The name of the main class in the specified Java file. If not specified, the JAR file should
   * specify a main class in its manifest file.
   */
  mainClass?: string;
  /** The list of command line arguments to pass to the JAR file's main function for execution. */
  args?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hadoopStepConfigSchema: Schema<HadoopStepConfig> = s.object<HadoopStepConfig>(
  {
    jar: s.optional(s.string()),
    properties: s.optional(s.record(s.string(), s.string())),
    mainClass: s.optional(s.string()),
    args: s.optional(s.array(s.string())),
    _keysMap: {
      jar: "Jar",
      properties: "Properties",
      mainClass: "MainClass",
      args: "Args",
    },
  },
  { additionalProperties: s.json() },
);
