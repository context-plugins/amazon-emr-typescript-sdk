import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoTerminationPolicy = {
  /**
   * Specifies the amount of idle time in seconds after which the cluster automatically terminates.
   * You can specify a minimum of 60 seconds and a maximum of 604800 seconds (seven days).
   */
  idleTimeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTerminationPolicySchema: Schema<AutoTerminationPolicy> = s.object<AutoTerminationPolicy>(
  {
    idleTimeout: s.optional(s.int()),
    _keysMap: {
      idleTimeout: "IdleTimeout",
    },
  },
  { additionalProperties: s.json() },
);
