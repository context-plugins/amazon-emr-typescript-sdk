import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceRolePlacementGroupConfigSchema,
  type InstanceRolePlacementGroupConfig,
} from "./instance-role-placement-group-config.js";
import { placementStrategySchema, type PlacementStrategy } from "./placement-strategy.js";

export type PlacementGroupConfigAmazonEmrOperationsApi = {
  /**
   * Role of the instance in the cluster. Starting with Amazon EMR release 5.23.0, the only
   * supported instance role is MASTER.
   */
  instanceRole: InstanceRolePlacementGroupConfig;
  /**
   * Amazon EC2 Placement Group strategy associated with instance role. Starting with Amazon EMR
   * release 5.23.0, the only supported placement strategy is SPREAD for the MASTER instance role.
   */
  placementStrategy?: PlacementStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placementGroupConfigAmazonEmrOperationsApiSchema: Schema<PlacementGroupConfigAmazonEmrOperationsApi> =
  s.object<PlacementGroupConfigAmazonEmrOperationsApi>(
    {
      instanceRole: instanceRolePlacementGroupConfigSchema,
      placementStrategy: s.optional(s.lazy(() => placementStrategySchema)),
      _keysMap: {
        instanceRole: "InstanceRole",
        placementStrategy: "PlacementStrategy",
      },
    },
    { additionalProperties: s.json() },
  );
