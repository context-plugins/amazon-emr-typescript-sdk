import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies one of the following strategies to launch Spot Instance fleets: capacity-optimized,
 * price-capacity-optimized, lowest-price, or diversified, and capacity-optimized-prioritized. For
 * more information on the provisioning strategies, see Allocation strategies for Spot Instances in
 * the Amazon EC2 User Guide for Linux Instances. When you launch a Spot Instance fleet with the old
 * console, it automatically launches with the capacity-optimized strategy. You can't change the
 * allocation strategy from the old console.
 */
export const AllocationStrategy = {
  CapacityOptimized: "capacity-optimized",
  PriceCapacityOptimized: "price-capacity-optimized",
  LowestPrice: "lowest-price",
  Diversified: "diversified",
  CapacityOptimizedPrioritized: "capacity-optimized-prioritized",
} as const;
export type AllocationStrategy = (typeof AllocationStrategy)[keyof typeof AllocationStrategy] | (string & {});

export const allocationStrategySchema: EnumSchema<AllocationStrategy> =
  s.enumOf<AllocationStrategy>(AllocationStrategy);
