import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyClusterOutput = {
  /** The number of steps that can be executed concurrently. */
  stepConcurrencyLevel?: number;
  /** Reserved. */
  extendedSupport?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyClusterOutputSchema: Schema<ModifyClusterOutput> = s.object<ModifyClusterOutput>(
  {
    stepConcurrencyLevel: s.optional(s.int()),
    extendedSupport: s.optional(s.boolean()),
    _keysMap: {
      stepConcurrencyLevel: "StepConcurrencyLevel",
      extendedSupport: "ExtendedSupport",
    },
  },
  { additionalProperties: s.json() },
);
