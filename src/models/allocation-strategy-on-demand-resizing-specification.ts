import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the allocation strategy to use to launch On-Demand instances during a resize. The
 * default is lowest-price.
 */
export const AllocationStrategyOnDemandResizingSpecification = {
  LowestPrice: "lowest-price",
  Prioritized: "prioritized",
} as const;
export type AllocationStrategyOnDemandResizingSpecification =
  | (typeof AllocationStrategyOnDemandResizingSpecification)[keyof typeof AllocationStrategyOnDemandResizingSpecification]
  | (string & {});

export const allocationStrategyOnDemandResizingSpecificationSchema: EnumSchema<AllocationStrategyOnDemandResizingSpecification> =
  s.enumOf<AllocationStrategyOnDemandResizingSpecification>(AllocationStrategyOnDemandResizingSpecification);
