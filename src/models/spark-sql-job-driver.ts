import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SparkSqlJobDriver = {
  /** The SQL file to be executed. */
  entryPoint?: string;
  /** The Spark parameters to be included in the Spark SQL command. */
  sparkSqlParameters?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sparkSqlJobDriverSchema: Schema<SparkSqlJobDriver> = s.object<SparkSqlJobDriver>(
  {
    entryPoint: s.optional(s.string()),
    sparkSqlParameters: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
