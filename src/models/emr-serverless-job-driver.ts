import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hiveSchema, type Hive } from "./hive.js";
import { sparkSubmitSchema, type SparkSubmit } from "./spark-submit.js";

/** Exactly one member is set. */
export type EmrServerlessJobDriver = {
  sparkSubmit?: SparkSubmit;
  hive?: Hive;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessJobDriverSchema: Schema<EmrServerlessJobDriver> = s.object<EmrServerlessJobDriver>(
  {
    sparkSubmit: s.optional(s.lazy(() => sparkSubmitSchema)),
    hive: s.optional(s.lazy(() => hiveSchema)),
  },
  { additionalProperties: s.json() },
);
