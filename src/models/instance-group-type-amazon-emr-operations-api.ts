import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InstanceGroupTypeAmazonEmrOperationsApi = {
  Master: "MASTER",
  Core: "CORE",
  Task: "TASK",
} as const;
export type InstanceGroupTypeAmazonEmrOperationsApi =
  | (typeof InstanceGroupTypeAmazonEmrOperationsApi)[keyof typeof InstanceGroupTypeAmazonEmrOperationsApi]
  | (string & {});

export const instanceGroupTypeAmazonEmrOperationsApiSchema: EnumSchema<InstanceGroupTypeAmazonEmrOperationsApi> =
  s.enumOf<InstanceGroupTypeAmazonEmrOperationsApi>(InstanceGroupTypeAmazonEmrOperationsApi);
