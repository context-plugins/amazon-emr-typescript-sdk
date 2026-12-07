import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyClusterInput = {
  /** The unique identifier of the cluster. */
  clusterId: string;
  /**
   * The number of steps that can be executed concurrently. You can specify a minimum of 1 step and
   * a maximum of 256 steps. We recommend that you do not change this parameter while steps are
   * running or the ActionOnFailure setting may not behave as expected. For more information see
   * Step$ActionOnFailure.
   */
  stepConcurrencyLevel?: number;
  /** Reserved. */
  extendedSupport?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyClusterInputSchema: Schema<ModifyClusterInput> = s.object<ModifyClusterInput>(
  {
    clusterId: s.string(),
    stepConcurrencyLevel: s.optional(s.int()),
    extendedSupport: s.optional(s.boolean()),
    _keysMap: {
      clusterId: "ClusterId",
      stepConcurrencyLevel: "StepConcurrencyLevel",
      extendedSupport: "ExtendedSupport",
    },
  },
  { additionalProperties: s.json() },
);
