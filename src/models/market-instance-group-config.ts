import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Market type of the Amazon EC2 instances used to create a cluster node. */
export const MarketInstanceGroupConfig = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type MarketInstanceGroupConfig =
  | (typeof MarketInstanceGroupConfig)[keyof typeof MarketInstanceGroupConfig]
  | (string & {});

export const marketInstanceGroupConfigSchema: EnumSchema<MarketInstanceGroupConfig> =
  s.enumOf<MarketInstanceGroupConfig>(MarketInstanceGroupConfig);
