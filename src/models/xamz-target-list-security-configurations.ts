import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSecurityConfigurations = {
  ElasticMapReduceListSecurityConfigurations: "ElasticMapReduce.ListSecurityConfigurations",
} as const;
export type XAmzTargetListSecurityConfigurations =
  | (typeof XAmzTargetListSecurityConfigurations)[keyof typeof XAmzTargetListSecurityConfigurations]
  | (string & {});

export const xAmzTargetListSecurityConfigurationsSchema: EnumSchema<XAmzTargetListSecurityConfigurations> =
  s.enumOf<XAmzTargetListSecurityConfigurations>(XAmzTargetListSecurityConfigurations);
