import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The marketplace to provision instances for this group. Valid values are ON_DEMAND or SPOT. */
export const MarketInstanceGroup = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type MarketInstanceGroup =
  | (typeof MarketInstanceGroup)[keyof typeof MarketInstanceGroup]
  | (string & {});

export const marketInstanceGroupSchema: EnumSchema<MarketInstanceGroup> =
  s.enumOf<MarketInstanceGroup>(MarketInstanceGroup);
