import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allocationStrategyOnDemandProvisioningSpecificationSchema,
  type AllocationStrategyOnDemandProvisioningSpecification,
} from "./allocation-strategy-on-demand-provisioning-specification.js";
import {
  onDemandCapacityReservationOptionsSchema,
  type OnDemandCapacityReservationOptions,
} from "./on-demand-capacity-reservation-options.js";

export type OnDemandProvisioningSpecification = {
  /**
   * Specifies the strategy to use in launching On-Demand instance fleets. Available options are
   * lowest-price and prioritized. lowest-price specifies to launch the instances with the lowest
   * price first, and prioritized specifies that Amazon EMR should launch the instances with the
   * highest priority first. The default is lowest-price.
   */
  allocationStrategy: AllocationStrategyOnDemandProvisioningSpecification;
  capacityReservationOptions?: OnDemandCapacityReservationOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onDemandProvisioningSpecificationSchema: Schema<OnDemandProvisioningSpecification> =
  s.object<OnDemandProvisioningSpecification>(
    {
      allocationStrategy: allocationStrategyOnDemandProvisioningSpecificationSchema,
      capacityReservationOptions: s.optional(s.lazy(() => onDemandCapacityReservationOptionsSchema)),
      _keysMap: {
        allocationStrategy: "AllocationStrategy",
        capacityReservationOptions: "CapacityReservationOptions",
      },
    },
    { additionalProperties: s.json() },
  );
