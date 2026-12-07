import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the instance group. Valid values are MASTER, CORE or TASK. */
export const InstanceGroupType = {
  Master: "MASTER",
  Core: "CORE",
  Task: "TASK",
} as const;
export type InstanceGroupType = (typeof InstanceGroupType)[keyof typeof InstanceGroupType] | (string & {});

export const instanceGroupTypeSchema: EnumSchema<InstanceGroupType> =
  s.enumOf<InstanceGroupType>(InstanceGroupType);
