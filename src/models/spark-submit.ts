import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SparkSubmit = {
  /** The entry point for the Spark submit job run. */
  entryPoint: string;
  /** The arguments for the Spark submit job run. */
  entryPointArguments?: string[];
  /** The parameters for the Spark submit job run. */
  sparkSubmitParameters?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sparkSubmitSchema: Schema<SparkSubmit> = s.object<SparkSubmit>(
  {
    entryPoint: s.string(),
    entryPointArguments: s.optional(s.array(s.string())),
    sparkSubmitParameters: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
