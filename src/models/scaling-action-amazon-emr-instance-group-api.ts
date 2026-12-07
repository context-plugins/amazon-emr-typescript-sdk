import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketScalingActionSchema, type MarketScalingAction } from "./market-scaling-action.js";
import {
  simpleScalingPolicyConfigurationSchema,
  type SimpleScalingPolicyConfiguration,
} from "./simple-scaling-policy-configuration.js";

export type ScalingActionAmazonEmrInstanceGroupApi = {
  /**
   * Not available for instance groups. Instance groups use the market type specified for the group.
   */
  market?: MarketScalingAction;
  simpleScalingPolicyConfiguration: SimpleScalingPolicyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingActionAmazonEmrInstanceGroupApiSchema: Schema<ScalingActionAmazonEmrInstanceGroupApi> =
  s.object<ScalingActionAmazonEmrInstanceGroupApi>(
    {
      market: s.optional(s.lazy(() => marketScalingActionSchema)),
      simpleScalingPolicyConfiguration: simpleScalingPolicyConfigurationSchema,
      _keysMap: {
        market: "Market",
        simpleScalingPolicyConfiguration: "SimpleScalingPolicyConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
