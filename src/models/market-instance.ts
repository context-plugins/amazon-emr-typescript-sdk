import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The instance purchasing option. Valid values are ON_DEMAND or SPOT. */
export const MarketInstance = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type MarketInstance = (typeof MarketInstance)[keyof typeof MarketInstance] | (string & {});

export const marketInstanceSchema: EnumSchema<MarketInstance> = s.enumOf<MarketInstance>(MarketInstance);
