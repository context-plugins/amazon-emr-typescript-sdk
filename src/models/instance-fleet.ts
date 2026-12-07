import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceFleetProvisioningSpecificationsSchema,
  type InstanceFleetProvisioningSpecifications,
} from "./instance-fleet-provisioning-specifications.js";
import {
  instanceFleetResizingSpecificationsSchema,
  type InstanceFleetResizingSpecifications,
} from "./instance-fleet-resizing-specifications.js";
import { instanceFleetStatusSchema, type InstanceFleetStatus } from "./instance-fleet-status.js";
import {
  instanceFleetTypeInstanceFleetSchema,
  type InstanceFleetTypeInstanceFleet,
} from "./instance-fleet-type-instance-fleet.js";
import {
  instanceTypeSpecificationSchema,
  type InstanceTypeSpecification,
} from "./instance-type-specification.js";

export type InstanceFleet = {
  /** The unique identifier of the instance fleet. */
  id?: string;
  /** A friendly name for the instance fleet. */
  name?: string;
  status?: InstanceFleetStatus;
  /** The node type that the instance fleet hosts. Valid values are MASTER, CORE, or TASK. */
  instanceFleetType?: InstanceFleetTypeInstanceFleet;
  /**
   * The target capacity of On-Demand units for the instance fleet, which determines how many
   * On-Demand Instances to provision. When the instance fleet launches, Amazon EMR tries to
   * provision On-Demand Instances as specified by InstanceTypeConfig. Each instance configuration
   * has a specified WeightedCapacity. When an On-Demand Instance is provisioned, the
   * WeightedCapacity units count toward the target capacity. Amazon EMR provisions instances until
   * the target capacity is totally fulfilled, even if this results in an overage. For example, if
   * there are 2 units remaining to fulfill capacity, and Amazon
   */
  targetOnDemandCapacity?: number;
  /**
   * The target capacity of Spot units for the instance fleet, which determines how many Spot
   * Instances to provision. When the instance fleet launches, Amazon EMR tries to provision Spot
   * Instances as specified by InstanceTypeConfig. Each instance configuration has a specified
   * WeightedCapacity. When a Spot instance is provisioned, the WeightedCapacity units count toward
   * the target capacity. Amazon EMR provisions instances until the target capacity is totally
   * fulfilled, even if this results in an overage. For example, if there are 2 units remaining to
   * fulfill capacity, and Amazon EMR can only provisi
   */
  targetSpotCapacity?: number;
  /**
   * The number of On-Demand units that have been provisioned for the instance fleet to fulfill
   * TargetOnDemandCapacity. This provisioned capacity might be less than or greater than
   * TargetOnDemandCapacity.
   */
  provisionedOnDemandCapacity?: number;
  /**
   * The number of Spot units that have been provisioned for this instance fleet to fulfill
   * TargetSpotCapacity. This provisioned capacity might be less than or greater than
   * TargetSpotCapacity.
   */
  provisionedSpotCapacity?: number;
  /** An array of specifications for the instance types that comprise an instance fleet. */
  instanceTypeSpecifications?: InstanceTypeSpecification[];
  launchSpecifications?: InstanceFleetProvisioningSpecifications;
  resizeSpecifications?: InstanceFleetResizingSpecifications;
  /** Reserved. */
  context?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceFleetSchema: Schema<InstanceFleet> = s.object<InstanceFleet>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => instanceFleetStatusSchema)),
    instanceFleetType: s.optional(s.lazy(() => instanceFleetTypeInstanceFleetSchema)),
    targetOnDemandCapacity: s.optional(s.int()),
    targetSpotCapacity: s.optional(s.int()),
    provisionedOnDemandCapacity: s.optional(s.int()),
    provisionedSpotCapacity: s.optional(s.int()),
    instanceTypeSpecifications: s.optional(s.array(s.lazy(() => instanceTypeSpecificationSchema))),
    launchSpecifications: s.optional(s.lazy(() => instanceFleetProvisioningSpecificationsSchema)),
    resizeSpecifications: s.optional(s.lazy(() => instanceFleetResizingSpecificationsSchema)),
    context: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      name: "Name",
      status: "Status",
      instanceFleetType: "InstanceFleetType",
      targetOnDemandCapacity: "TargetOnDemandCapacity",
      targetSpotCapacity: "TargetSpotCapacity",
      provisionedOnDemandCapacity: "ProvisionedOnDemandCapacity",
      provisionedSpotCapacity: "ProvisionedSpotCapacity",
      instanceTypeSpecifications: "InstanceTypeSpecifications",
      launchSpecifications: "LaunchSpecifications",
      resizeSpecifications: "ResizeSpecifications",
      context: "Context",
    },
  },
  { additionalProperties: s.json() },
);
