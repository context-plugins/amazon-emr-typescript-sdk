import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The node type that the instance fleet hosts. Valid values are MASTER, CORE, and TASK. */
export const InstanceFleetType = {
  Master: "MASTER",
  Core: "CORE",
  Task: "TASK",
} as const;
export type InstanceFleetType = (typeof InstanceFleetType)[keyof typeof InstanceFleetType] | (string & {});

export const instanceFleetTypeSchema: EnumSchema<InstanceFleetType> =
  s.enumOf<InstanceFleetType>(InstanceFleetType);
