import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Market type of the Amazon EC2 instances used to create a cluster node. */
export const MarketVariantOlrmza = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type MarketVariantOlrmza =
  | (typeof MarketVariantOlrmza)[keyof typeof MarketVariantOlrmza]
  | (string & {});

export const marketVariantOlrmzaSchema: EnumSchema<MarketVariantOlrmza> =
  s.enumOf<MarketVariantOlrmza>(MarketVariantOlrmza);
