import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Instance group role in the cluster */
export const InstanceRoleAmazonEmrOperationsApi = {
  Master: "MASTER",
  Core: "CORE",
  Task: "TASK",
} as const;
export type InstanceRoleAmazonEmrOperationsApi =
  | (typeof InstanceRoleAmazonEmrOperationsApi)[keyof typeof InstanceRoleAmazonEmrOperationsApi]
  | (string & {});

export const instanceRoleAmazonEmrOperationsApiSchema: EnumSchema<InstanceRoleAmazonEmrOperationsApi> =
  s.enumOf<InstanceRoleAmazonEmrOperationsApi>(InstanceRoleAmazonEmrOperationsApi);
