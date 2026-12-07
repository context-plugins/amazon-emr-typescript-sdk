import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allocationStrategySpotResizingSpecificationSchema,
  type AllocationStrategySpotResizingSpecification,
} from "./allocation-strategy-spot-resizing-specification.js";

export type SpotResizingSpecification = {
  /**
   * Spot resize timeout in minutes. If Spot Instances are not provisioned within this time, the
   * resize workflow will stop provisioning of Spot instances. Minimum value is 5 minutes and
   * maximum value is 10,080 minutes (7 days). The timeout applies to all resize workflows on the
   * Instance Fleet. The resize could be triggered by Amazon EMR Managed Scaling or by the customer
   * (via Amazon EMR Console, Amazon EMR CLI modify-instance-fleet or Amazon EMR SDK
   * ModifyInstanceFleet API) or by Amazon EMR due to Amazon EC2 Spot Reclamation.
   */
  timeoutDurationMinutes?: number;
  /**
   * Specifies the allocation strategy to use to launch Spot instances during a resize. If you run
   * Amazon EMR releases 6.9.0 or higher, the default is price-capacity-optimized. If you run Amazon
   * EMR releases 6.8.0 or lower, the default is capacity-optimized.
   */
  allocationStrategy?: AllocationStrategySpotResizingSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotResizingSpecificationSchema: Schema<SpotResizingSpecification> =
  s.object<SpotResizingSpecification>(
    {
      timeoutDurationMinutes: s.optional(s.int()),
      allocationStrategy: s.optional(s.lazy(() => allocationStrategySpotResizingSpecificationSchema)),
      _keysMap: {
        timeoutDurationMinutes: "TimeoutDurationMinutes",
        allocationStrategy: "AllocationStrategy",
      },
    },
    { additionalProperties: s.json() },
  );
