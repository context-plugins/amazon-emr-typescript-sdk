import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Not available for instance groups. Instance groups use the market type specified for the group.
 */
export const Market = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type Market = (typeof Market)[keyof typeof Market] | (string & {});

export const marketSchema: EnumSchema<Market> = s.enumOf<Market>(Market);
