import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allocationStrategySchema, type AllocationStrategy } from "./allocation-strategy.js";
import { timeoutActionSchema, type TimeoutAction } from "./timeout-action.js";

export type SpotProvisioningSpecification = {
  /**
   * The Spot provisioning timeout period in minutes. If Spot Instances are not provisioned within
   * this time period, the TimeOutAction is taken. Minimum value is 5 and maximum value is 1440. The
   * timeout applies only during initial provisioning, when the cluster is first created.
   */
  timeoutDurationMinutes: number;
  /**
   * The action to take when TargetSpotCapacity has not been fulfilled when the
   * TimeoutDurationMinutes has expired; that is, when all Spot Instances could not be provisioned
   * within the Spot provisioning timeout. Valid values are TERMINATE_CLUSTER and
   * SWITCH_TO_ON_DEMAND. SWITCH_TO_ON_DEMAND specifies that if no Spot Instances are available,
   * On-Demand Instances should be provisioned to fulfill any remaining Spot capacity.
   */
  timeoutAction: TimeoutAction;
  /**
   * The defined duration for Spot Instances (also known as Spot blocks) in minutes. When specified,
   * the Spot Instance does not terminate before the defined duration expires, and defined duration
   * pricing for Spot Instances applies. Valid values are 60, 120, 180, 240, 300, or 360. The
   * duration period starts as soon as a Spot Instance receives its instance ID. At the end of the
   * duration, Amazon EC2 marks the Spot Instance for termination and provides a Spot Instance
   * termination notice, which gives the instance a two-minute warning before it terminates. Spot
   * Instances with a defined duration (also kno
   */
  blockDurationMinutes?: number;
  /**
   * Specifies one of the following strategies to launch Spot Instance fleets: capacity-optimized,
   * price-capacity-optimized, lowest-price, or diversified, and capacity-optimized-prioritized. For
   * more information on the provisioning strategies, see Allocation strategies for Spot Instances
   * in the Amazon EC2 User Guide for Linux Instances. When you launch a Spot Instance fleet with
   * the old console, it automatically launches with the capacity-optimized strategy. You can't
   * change the allocation strategy from the old console.
   */
  allocationStrategy?: AllocationStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotProvisioningSpecificationSchema: Schema<SpotProvisioningSpecification> =
  s.object<SpotProvisioningSpecification>(
    {
      timeoutDurationMinutes: s.int(),
      timeoutAction: timeoutActionSchema,
      blockDurationMinutes: s.optional(s.int()),
      allocationStrategy: s.optional(s.lazy(() => allocationStrategySchema)),
      _keysMap: {
        timeoutDurationMinutes: "TimeoutDurationMinutes",
        timeoutAction: "TimeoutAction",
        blockDurationMinutes: "BlockDurationMinutes",
        allocationStrategy: "AllocationStrategy",
      },
    },
    { additionalProperties: s.json() },
  );
