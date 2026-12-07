import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceUtilization = {
  /**
   * The aggregated vCPU used per hour from the time the job starts executing until the job is
   * terminated.
   */
  vCpuHour?: number;
  /**
   * The aggregated memory used per hour from the time the job starts executing until the job is
   * terminated.
   */
  memoryGbHour?: number;
  /**
   * The aggregated storage used per hour from the time the job starts executing until the job is
   * terminated.
   */
  storageGbHour?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceUtilizationSchema: Schema<ResourceUtilization> = s.object<ResourceUtilization>(
  {
    vCpuHour: s.optional(s.float64()),
    memoryGbHour: s.optional(s.float64()),
    storageGbHour: s.optional(s.float64()),
    _keysMap: {
      vCpuHour: "vCPUHour",
      memoryGbHour: "memoryGBHour",
      storageGbHour: "storageGBHour",
    },
  },
  { additionalProperties: s.json() },
);
