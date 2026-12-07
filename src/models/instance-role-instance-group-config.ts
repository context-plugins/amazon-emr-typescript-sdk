import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the instance group in the cluster. */
export const InstanceRoleInstanceGroupConfig = {
  Master: "MASTER",
  Core: "CORE",
  Task: "TASK",
} as const;
export type InstanceRoleInstanceGroupConfig =
  | (typeof InstanceRoleInstanceGroupConfig)[keyof typeof InstanceRoleInstanceGroupConfig]
  | (string & {});

export const instanceRoleInstanceGroupConfigSchema: EnumSchema<InstanceRoleInstanceGroupConfig> =
  s.enumOf<InstanceRoleInstanceGroupConfig>(InstanceRoleInstanceGroupConfig);
