import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkerResourceConfig = {
  /** The CPU requirements for every worker instance of the worker type. */
  cpu: string;
  /** The memory requirements for every worker instance of the worker type. */
  memory: string;
  /** The disk requirements for every worker instance of the worker type. */
  disk?: string;
  /**
   * The disk type for every worker instance of the work type. Shuffle optimized disks have higher
   * performance characteristics and are better for shuffle heavy workloads. Default is STANDARD.
   */
  diskType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerResourceConfigSchema: Schema<WorkerResourceConfig> = s.object<WorkerResourceConfig>(
  {
    cpu: s.string(),
    memory: s.string(),
    disk: s.optional(s.string()),
    diskType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
