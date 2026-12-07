import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The node type that the instance fleet hosts. Valid values are MASTER, CORE, or TASK. */
export const InstanceFleetTypeInstanceFleet = {
  Master: "MASTER",
  Core: "CORE",
  Task: "TASK",
} as const;
export type InstanceFleetTypeInstanceFleet =
  | (typeof InstanceFleetTypeInstanceFleet)[keyof typeof InstanceFleetTypeInstanceFleet]
  | (string & {});

export const instanceFleetTypeInstanceFleetSchema: EnumSchema<InstanceFleetTypeInstanceFleet> =
  s.enumOf<InstanceFleetTypeInstanceFleet>(InstanceFleetTypeInstanceFleet);
