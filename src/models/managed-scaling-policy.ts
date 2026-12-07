import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeLimitsSchema, type ComputeLimits } from "./compute-limits.js";
import { scalingStrategySchema, type ScalingStrategy } from "./scaling-strategy.js";

export type ManagedScalingPolicy = {
  computeLimits?: ComputeLimits;
  /**
   * An integer value that represents an advanced scaling strategy. Setting a higher value optimizes
   * for performance. Setting a lower value optimizes for resource conservation. Setting the value
   * to 50 balances performance and resource conservation. Possible values are 1, 25, 50, 75, and
   * 100.
   */
  utilizationPerformanceIndex?: number;
  /**
   * Determines whether a custom scaling utilization performance index can be set. Possible values
   * include ADVANCED or DEFAULT.
   */
  scalingStrategy?: ScalingStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedScalingPolicySchema: Schema<ManagedScalingPolicy> = s.object<ManagedScalingPolicy>(
  {
    computeLimits: s.optional(s.lazy(() => computeLimitsSchema)),
    utilizationPerformanceIndex: s.optional(s.int()),
    scalingStrategy: s.optional(s.lazy(() => scalingStrategySchema)),
    _keysMap: {
      computeLimits: "ComputeLimits",
      utilizationPerformanceIndex: "UtilizationPerformanceIndex",
      scalingStrategy: "ScalingStrategy",
    },
  },
  { additionalProperties: s.json() },
);
