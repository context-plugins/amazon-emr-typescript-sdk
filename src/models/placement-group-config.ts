import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceRoleSchema, type InstanceRole } from "./instance-role.js";
import { placementStrategySchema, type PlacementStrategy } from "./placement-strategy.js";

export type PlacementGroupConfig = {
  /**
   * Role of the instance in the cluster. Starting with Amazon EMR release 5.23.0, the only
   * supported instance role is MASTER.
   */
  instanceRole: InstanceRole;
  /**
   * Amazon EC2 Placement Group strategy associated with instance role. Starting with Amazon EMR
   * release 5.23.0, the only supported placement strategy is SPREAD for the MASTER instance role.
   */
  placementStrategy?: PlacementStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placementGroupConfigSchema: Schema<PlacementGroupConfig> = s.object<PlacementGroupConfig>(
  {
    instanceRole: instanceRoleSchema,
    placementStrategy: s.optional(s.lazy(() => placementStrategySchema)),
    _keysMap: {
      instanceRole: "InstanceRole",
      placementStrategy: "PlacementStrategy",
    },
  },
  { additionalProperties: s.json() },
);
