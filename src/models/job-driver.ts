import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sparkSqlJobDriverSchema, type SparkSqlJobDriver } from "./spark-sql-job-driver.js";
import { sparkSubmitJobDriverSchema, type SparkSubmitJobDriver } from "./spark-submit-job-driver.js";

export type JobDriver = {
  sparkSubmitJobDriver?: SparkSubmitJobDriver;
  sparkSqlJobDriver?: SparkSqlJobDriver;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobDriverSchema: Schema<JobDriver> = s.object<JobDriver>(
  {
    sparkSubmitJobDriver: s.optional(s.lazy(() => sparkSubmitJobDriverSchema)),
    sparkSqlJobDriver: s.optional(s.lazy(() => sparkSqlJobDriverSchema)),
  },
  { additionalProperties: s.json() },
);
