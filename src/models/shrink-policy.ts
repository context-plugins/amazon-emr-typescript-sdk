import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceResizePolicySchema, type InstanceResizePolicy } from "./instance-resize-policy.js";

export type ShrinkPolicy = {
  /**
   * The desired timeout for decommissioning an instance. Overrides the default YARN decommissioning
   * timeout.
   */
  decommissionTimeout?: number;
  instanceResizePolicy?: InstanceResizePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shrinkPolicySchema: Schema<ShrinkPolicy> = s.object<ShrinkPolicy>(
  {
    decommissionTimeout: s.optional(s.int()),
    instanceResizePolicy: s.optional(s.lazy(() => instanceResizePolicySchema)),
    _keysMap: {
      decommissionTimeout: "DecommissionTimeout",
      instanceResizePolicy: "InstanceResizePolicy",
    },
  },
  { additionalProperties: s.json() },
);
