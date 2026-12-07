import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the strategy to use in launching On-Demand instance fleets. Available options are
 * lowest-price and prioritized. lowest-price specifies to launch the instances with the lowest
 * price first, and prioritized specifies that Amazon EMR should launch the instances with the
 * highest priority first. The default is lowest-price.
 */
export const AllocationStrategyOnDemandProvisioningSpecification = {
  LowestPrice: "lowest-price",
  Prioritized: "prioritized",
} as const;
export type AllocationStrategyOnDemandProvisioningSpecification =
  | (typeof AllocationStrategyOnDemandProvisioningSpecification)[keyof typeof AllocationStrategyOnDemandProvisioningSpecification]
  | (string & {});

export const allocationStrategyOnDemandProvisioningSpecificationSchema: EnumSchema<AllocationStrategyOnDemandProvisioningSpecification> =
  s.enumOf<AllocationStrategyOnDemandProvisioningSpecification>(
    AllocationStrategyOnDemandProvisioningSpecification,
  );
