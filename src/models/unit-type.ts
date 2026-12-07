import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit type used for specifying a managed scaling policy. */
export const UnitType = {
  InstanceFleetUnits: "InstanceFleetUnits",
  Instances: "Instances",
  Vcpu: "VCPU",
} as const;
export type UnitType = (typeof UnitType)[keyof typeof UnitType] | (string & {});

export const unitTypeSchema: EnumSchema<UnitType> = s.enumOf<UnitType>(UnitType);
