import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteSecurityConfiguration = {
  ElasticMapReduceDeleteSecurityConfiguration: "ElasticMapReduce.DeleteSecurityConfiguration",
} as const;
export type XAmzTargetDeleteSecurityConfiguration =
  | (typeof XAmzTargetDeleteSecurityConfiguration)[keyof typeof XAmzTargetDeleteSecurityConfiguration]
  | (string & {});

export const xAmzTargetDeleteSecurityConfigurationSchema: EnumSchema<XAmzTargetDeleteSecurityConfiguration> =
  s.enumOf<XAmzTargetDeleteSecurityConfiguration>(XAmzTargetDeleteSecurityConfiguration);
