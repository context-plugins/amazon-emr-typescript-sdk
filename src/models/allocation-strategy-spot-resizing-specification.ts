import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the allocation strategy to use to launch Spot instances during a resize. If you run
 * Amazon EMR releases 6.9.0 or higher, the default is price-capacity-optimized. If you run Amazon
 * EMR releases 6.8.0 or lower, the default is capacity-optimized.
 */
export const AllocationStrategySpotResizingSpecification = {
  CapacityOptimized: "capacity-optimized",
  PriceCapacityOptimized: "price-capacity-optimized",
  LowestPrice: "lowest-price",
  Diversified: "diversified",
  CapacityOptimizedPrioritized: "capacity-optimized-prioritized",
} as const;
export type AllocationStrategySpotResizingSpecification =
  | (typeof AllocationStrategySpotResizingSpecification)[keyof typeof AllocationStrategySpotResizingSpecification]
  | (string & {});

export const allocationStrategySpotResizingSpecificationSchema: EnumSchema<AllocationStrategySpotResizingSpecification> =
  s.enumOf<AllocationStrategySpotResizingSpecification>(AllocationStrategySpotResizingSpecification);
