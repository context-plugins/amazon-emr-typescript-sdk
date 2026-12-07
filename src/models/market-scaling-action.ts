import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Not available for instance groups. Instance groups use the market type specified for the group.
 */
export const MarketScalingAction = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type MarketScalingAction =
  | (typeof MarketScalingAction)[keyof typeof MarketScalingAction]
  | (string & {});

export const marketScalingActionSchema: EnumSchema<MarketScalingAction> =
  s.enumOf<MarketScalingAction>(MarketScalingAction);
