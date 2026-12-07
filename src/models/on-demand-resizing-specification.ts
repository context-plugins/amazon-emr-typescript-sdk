import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allocationStrategyOnDemandResizingSpecificationSchema,
  type AllocationStrategyOnDemandResizingSpecification,
} from "./allocation-strategy-on-demand-resizing-specification.js";
import {
  onDemandCapacityReservationOptionsSchema,
  type OnDemandCapacityReservationOptions,
} from "./on-demand-capacity-reservation-options.js";

export type OnDemandResizingSpecification = {
  /**
   * On-Demand resize timeout in minutes. If On-Demand Instances are not provisioned within this
   * time, the resize workflow stops. The minimum value is 5 minutes, and the maximum value is
   * 10,080 minutes (7 days). The timeout applies to all resize workflows on the Instance Fleet. The
   * resize could be triggered by Amazon EMR Managed Scaling or by the customer (via Amazon EMR
   * Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK ModifyInstanceFleet API) or by
   * Amazon EMR due to Amazon EC2 Spot Reclamation.
   */
  timeoutDurationMinutes?: number;
  /**
   * Specifies the allocation strategy to use to launch On-Demand instances during a resize. The
   * default is lowest-price.
   */
  allocationStrategy?: AllocationStrategyOnDemandResizingSpecification;
  capacityReservationOptions?: OnDemandCapacityReservationOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onDemandResizingSpecificationSchema: Schema<OnDemandResizingSpecification> =
  s.object<OnDemandResizingSpecification>(
    {
      timeoutDurationMinutes: s.optional(s.int()),
      allocationStrategy: s.optional(s.lazy(() => allocationStrategyOnDemandResizingSpecificationSchema)),
      capacityReservationOptions: s.optional(s.lazy(() => onDemandCapacityReservationOptionsSchema)),
      _keysMap: {
        timeoutDurationMinutes: "TimeoutDurationMinutes",
        allocationStrategy: "AllocationStrategy",
        capacityReservationOptions: "CapacityReservationOptions",
      },
    },
    { additionalProperties: s.json() },
  );
