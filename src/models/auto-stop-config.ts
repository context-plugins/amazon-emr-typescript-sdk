import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoStopConfig = {
  /**
   * Enables the application to automatically stop after a certain amount of time being idle.
   * Defaults to true.
   */
  enabled?: boolean;
  /**
   * The amount of idle time in minutes after which your application will automatically stop.
   * Defaults to 15 minutes.
   */
  idleTimeoutMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoStopConfigSchema: Schema<AutoStopConfig> = s.object<AutoStopConfig>(
  {
    enabled: s.optional(s.boolean()),
    idleTimeoutMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
