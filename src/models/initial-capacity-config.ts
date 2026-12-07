import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workerResourceConfigSchema, type WorkerResourceConfig } from "./worker-resource-config.js";

export type InitialCapacityConfig = {
  /** The number of workers in the initial capacity configuration. */
  workerCount: number;
  workerConfiguration?: WorkerResourceConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const initialCapacityConfigSchema: Schema<InitialCapacityConfig> = s.object<InitialCapacityConfig>(
  {
    workerCount: s.int(),
    workerConfiguration: s.optional(s.lazy(() => workerResourceConfigSchema)),
  },
  { additionalProperties: s.json() },
);
