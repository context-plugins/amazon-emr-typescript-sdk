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
import { instanceFleetTypeSchema, type InstanceFleetType } from "./instance-fleet-type.js";
import { instanceTypeConfigSchema, type InstanceTypeConfig } from "./instance-type-config.js";

export type InstanceFleetConfig = {
  /** The friendly name of the instance fleet. */
  name?: string;
  /** The node type that the instance fleet hosts. Valid values are MASTER, CORE, and TASK. */
  instanceFleetType: InstanceFleetType;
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
   * WeightedCapacity. When a Spot Instance is provisioned, the WeightedCapacity units count toward
   * the target capacity. Amazon EMR provisions instances until the target capacity is totally
   * fulfilled, even if this results in an overage. For example, if there are 2 units remaining to
   * fulfill capacity, and Amazon EMR can only provisi
   */
  targetSpotCapacity?: number;
  /**
   * The instance type configurations that define the Amazon EC2 instances in the instance fleet.
   */
  instanceTypeConfigs?: InstanceTypeConfig[];
  launchSpecifications?: InstanceFleetProvisioningSpecifications;
  resizeSpecifications?: InstanceFleetResizingSpecifications;
  /** Reserved. */
  context?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceFleetConfigSchema: Schema<InstanceFleetConfig> = s.object<InstanceFleetConfig>(
  {
    name: s.optional(s.string()),
    instanceFleetType: instanceFleetTypeSchema,
    targetOnDemandCapacity: s.optional(s.int()),
    targetSpotCapacity: s.optional(s.int()),
    instanceTypeConfigs: s.optional(s.array(s.lazy(() => instanceTypeConfigSchema))),
    launchSpecifications: s.optional(s.lazy(() => instanceFleetProvisioningSpecificationsSchema)),
    resizeSpecifications: s.optional(s.lazy(() => instanceFleetResizingSpecificationsSchema)),
    context: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      instanceFleetType: "InstanceFleetType",
      targetOnDemandCapacity: "TargetOnDemandCapacity",
      targetSpotCapacity: "TargetSpotCapacity",
      instanceTypeConfigs: "InstanceTypeConfigs",
      launchSpecifications: "LaunchSpecifications",
      resizeSpecifications: "ResizeSpecifications",
      context: "Context",
    },
  },
  { additionalProperties: s.json() },
);
