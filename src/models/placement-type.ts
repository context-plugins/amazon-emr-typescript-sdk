import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlacementType = {
  /**
   * The Amazon EC2 Availability Zone for the cluster. AvailabilityZone is used for uniform instance
   * groups, while AvailabilityZones (plural) is used for instance fleets.
   */
  availabilityZone?: string;
  /**
   * When multiple Availability Zones are specified, Amazon EMR evaluates them and launches
   * instances in the optimal Availability Zone. AvailabilityZones is used for instance fleets,
   * while AvailabilityZone (singular) is used for uniform instance groups. The instance fleet
   * configuration is available only in Amazon EMR releases 4.8.0 and later, excluding 5.0.x
   * versions.
   */
  availabilityZones?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placementTypeSchema: Schema<PlacementType> = s.object<PlacementType>(
  {
    availabilityZone: s.optional(s.string()),
    availabilityZones: s.optional(s.array(s.string())),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      availabilityZones: "AvailabilityZones",
    },
  },
  { additionalProperties: s.json() },
);
