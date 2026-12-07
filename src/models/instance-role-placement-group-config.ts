import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Role of the instance in the cluster. Starting with Amazon EMR release 5.23.0, the only supported
 * instance role is MASTER.
 */
export const InstanceRolePlacementGroupConfig = {
  Master: "MASTER",
  Core: "CORE",
  Task: "TASK",
} as const;
export type InstanceRolePlacementGroupConfig =
  | (typeof InstanceRolePlacementGroupConfig)[keyof typeof InstanceRolePlacementGroupConfig]
  | (string & {});

export const instanceRolePlacementGroupConfigSchema: EnumSchema<InstanceRolePlacementGroupConfig> =
  s.enumOf<InstanceRolePlacementGroupConfig>(InstanceRolePlacementGroupConfig);
