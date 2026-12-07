import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceResizePolicy = {
  /** Specific list of instances to be terminated when shrinking an instance group. */
  instancesToTerminate?: string[];
  /** Specific list of instances to be protected when shrinking an instance group. */
  instancesToProtect?: string[];
  /** Decommissioning timeout override for the specific list of instances to be terminated. */
  instanceTerminationTimeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceResizePolicySchema: Schema<InstanceResizePolicy> = s.object<InstanceResizePolicy>(
  {
    instancesToTerminate: s.optional(s.array(s.string())),
    instancesToProtect: s.optional(s.array(s.string())),
    instanceTerminationTimeout: s.optional(s.int()),
    _keysMap: {
      instancesToTerminate: "InstancesToTerminate",
      instancesToProtect: "InstancesToProtect",
      instanceTerminationTimeout: "InstanceTerminationTimeout",
    },
  },
  { additionalProperties: s.json() },
);
