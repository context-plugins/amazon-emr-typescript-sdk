import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketSchema, type Market } from "./market.js";
import {
  simpleScalingPolicyConfigurationSchema,
  type SimpleScalingPolicyConfiguration,
} from "./simple-scaling-policy-configuration.js";

export type ScalingAction = {
  /**
   * Not available for instance groups. Instance groups use the market type specified for the group.
   */
  market?: Market;
  simpleScalingPolicyConfiguration: SimpleScalingPolicyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingActionSchema: Schema<ScalingAction> = s.object<ScalingAction>(
  {
    market: s.optional(s.lazy(() => marketSchema)),
    simpleScalingPolicyConfiguration: simpleScalingPolicyConfigurationSchema,
    _keysMap: {
      market: "Market",
      simpleScalingPolicyConfiguration: "SimpleScalingPolicyConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
