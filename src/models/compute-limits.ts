import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitTypeSchema, type UnitType } from "./unit-type.js";

export type ComputeLimits = {
  /** The unit type used for specifying a managed scaling policy. */
  unitType: UnitType;
  /**
   * The lower boundary of Amazon EC2 units. It is measured through vCPU cores or instances for
   * instance groups and measured through units for instance fleets. Managed scaling activities are
   * not allowed beyond this boundary. The limit only applies to the core and task nodes. The master
   * node cannot be scaled after initial configuration.
   */
  minimumCapacityUnits: number;
  /**
   * The upper boundary of Amazon EC2 units. It is measured through vCPU cores or instances for
   * instance groups and measured through units for instance fleets. Managed scaling activities are
   * not allowed beyond this boundary. The limit only applies to the core and task nodes. The master
   * node cannot be scaled after initial configuration.
   */
  maximumCapacityUnits: number;
  /**
   * The upper boundary of On-Demand Amazon EC2 units. It is measured through vCPU cores or
   * instances for instance groups and measured through units for instance fleets. The On-Demand
   * units are not allowed to scale beyond this boundary. The parameter is used to split capacity
   * allocation between On-Demand and Spot Instances.
   */
  maximumOnDemandCapacityUnits?: number;
  /**
   * The upper boundary of Amazon EC2 units for core node type in a cluster. It is measured through
   * vCPU cores or instances for instance groups and measured through units for instance fleets. The
   * core units are not allowed to scale beyond this boundary. The parameter is used to split
   * capacity allocation between core and task nodes.
   */
  maximumCoreCapacityUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeLimitsSchema: Schema<ComputeLimits> = s.object<ComputeLimits>(
  {
    unitType: unitTypeSchema,
    minimumCapacityUnits: s.int(),
    maximumCapacityUnits: s.int(),
    maximumOnDemandCapacityUnits: s.optional(s.int()),
    maximumCoreCapacityUnits: s.optional(s.int()),
    _keysMap: {
      unitType: "UnitType",
      minimumCapacityUnits: "MinimumCapacityUnits",
      maximumCapacityUnits: "MaximumCapacityUnits",
      maximumOnDemandCapacityUnits: "MaximumOnDemandCapacityUnits",
      maximumCoreCapacityUnits: "MaximumCoreCapacityUnits",
    },
  },
  { additionalProperties: s.json() },
);
