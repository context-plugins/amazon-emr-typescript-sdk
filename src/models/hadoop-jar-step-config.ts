import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyValueSchema, type KeyValue } from "./key-value.js";

export type HadoopJarStepConfig = {
  /**
   * A list of Java properties that are set when the step runs. You can use these properties to pass
   * key-value pairs to your main function.
   */
  properties?: KeyValue[];
  /** A path to a JAR file run during the step. */
  jar: string;
  /**
   * The name of the main class in the specified Java file. If not specified, the JAR file should
   * specify a Main-Class in its manifest file.
   */
  mainClass?: string;
  /** A list of command line arguments passed to the JAR file's main function when executed. */
  args?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hadoopJarStepConfigSchema: Schema<HadoopJarStepConfig> = s.object<HadoopJarStepConfig>(
  {
    properties: s.optional(s.array(s.lazy(() => keyValueSchema))),
    jar: s.string(),
    mainClass: s.optional(s.string()),
    args: s.optional(s.array(s.string())),
    _keysMap: {
      properties: "Properties",
      jar: "Jar",
      mainClass: "MainClass",
      args: "Args",
    },
  },
  { additionalProperties: s.json() },
);
