import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrSecurityConfigurationApi = {
  ElasticMapReduceCreateSecurityConfiguration: "ElasticMapReduce.CreateSecurityConfiguration",
} as const;
export type XAmzTargetAmazonEmrSecurityConfigurationApi =
  | (typeof XAmzTargetAmazonEmrSecurityConfigurationApi)[keyof typeof XAmzTargetAmazonEmrSecurityConfigurationApi]
  | (string & {});

export const xAmzTargetAmazonEmrSecurityConfigurationApiSchema: EnumSchema<XAmzTargetAmazonEmrSecurityConfigurationApi> =
  s.enumOf<XAmzTargetAmazonEmrSecurityConfigurationApi>(XAmzTargetAmazonEmrSecurityConfigurationApi);
