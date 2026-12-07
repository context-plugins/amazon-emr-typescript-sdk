import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The node type of the instance fleet. For example MASTER, CORE, or TASK. */
export const InstanceFleetTypeListInstancesInput = {
  Master: "MASTER",
  Core: "CORE",
  Task: "TASK",
} as const;
export type InstanceFleetTypeListInstancesInput =
  | (typeof InstanceFleetTypeListInstancesInput)[keyof typeof InstanceFleetTypeListInstancesInput]
  | (string & {});

export const instanceFleetTypeListInstancesInputSchema: EnumSchema<InstanceFleetTypeListInstancesInput> =
  s.enumOf<InstanceFleetTypeListInstancesInput>(InstanceFleetTypeListInstancesInput);
