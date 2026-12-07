import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Role of the instance in the cluster. Starting with Amazon EMR release 5.23.0, the only supported
 * instance role is MASTER.
 */
export const InstanceRole = {
  Master: "MASTER",
  Core: "CORE",
  Task: "TASK",
} as const;
export type InstanceRole = (typeof InstanceRole)[keyof typeof InstanceRole] | (string & {});

export const instanceRoleSchema: EnumSchema<InstanceRole> = s.enumOf<InstanceRole>(InstanceRole);
