import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceFleetResizingSpecificationsSchema,
  type InstanceFleetResizingSpecifications,
} from "./instance-fleet-resizing-specifications.js";
import { instanceTypeConfigSchema, type InstanceTypeConfig } from "./instance-type-config.js";

export type InstanceFleetModifyConfig = {
  /** A unique identifier for the instance fleet. */
  instanceFleetId: string;
  /**
   * The target capacity of On-Demand units for the instance fleet. For more information see
   * InstanceFleetConfig$TargetOnDemandCapacity.
   */
  targetOnDemandCapacity?: number;
  /**
   * The target capacity of Spot units for the instance fleet. For more information, see
   * InstanceFleetConfig$TargetSpotCapacity.
   */
  targetSpotCapacity?: number;
  resizeSpecifications?: InstanceFleetResizingSpecifications;
  /**
   * An array of InstanceTypeConfig objects that specify how Amazon EMR provisions Amazon EC2
   * instances when it fulfills On-Demand and Spot capacities. For more information, see
   * InstanceTypeConfig.
   */
  instanceTypeConfigs?: InstanceTypeConfig[];
  /** Reserved. */
  context?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceFleetModifyConfigSchema: Schema<InstanceFleetModifyConfig> =
  s.object<InstanceFleetModifyConfig>(
    {
      instanceFleetId: s.string(),
      targetOnDemandCapacity: s.optional(s.int()),
      targetSpotCapacity: s.optional(s.int()),
      resizeSpecifications: s.optional(s.lazy(() => instanceFleetResizingSpecificationsSchema)),
      instanceTypeConfigs: s.optional(s.array(s.lazy(() => instanceTypeConfigSchema))),
      context: s.optional(s.string()),
      _keysMap: {
        instanceFleetId: "InstanceFleetId",
        targetOnDemandCapacity: "TargetOnDemandCapacity",
        targetSpotCapacity: "TargetSpotCapacity",
        resizeSpecifications: "ResizeSpecifications",
        instanceTypeConfigs: "InstanceTypeConfigs",
        context: "Context",
      },
    },
    { additionalProperties: s.json() },
  );
