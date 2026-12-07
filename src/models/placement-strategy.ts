import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Amazon EC2 Placement Group strategy associated with instance role. Starting with Amazon EMR
 * release 5.23.0, the only supported placement strategy is SPREAD for the MASTER instance role.
 */
export const PlacementStrategy = {
  Spread: "SPREAD",
  Partition: "PARTITION",
  Cluster: "CLUSTER",
  None: "NONE",
} as const;
export type PlacementStrategy = (typeof PlacementStrategy)[keyof typeof PlacementStrategy] | (string & {});

export const placementStrategySchema: EnumSchema<PlacementStrategy> =
  s.enumOf<PlacementStrategy>(PlacementStrategy);
