import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SparkSubmitJobDriver = {
  /** The entry point of job application. */
  entryPoint: string;
  /** The arguments for job application. */
  entryPointArguments?: string[];
  /** The Spark submit parameters that are used for job runs. */
  sparkSubmitParameters?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sparkSubmitJobDriverSchema: Schema<SparkSubmitJobDriver> = s.object<SparkSubmitJobDriver>(
  {
    entryPoint: s.string(),
    entryPointArguments: s.optional(s.array(s.string())),
    sparkSubmitParameters: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
