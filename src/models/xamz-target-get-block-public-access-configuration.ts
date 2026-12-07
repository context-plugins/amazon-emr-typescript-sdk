import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBlockPublicAccessConfiguration = {
  ElasticMapReduceGetBlockPublicAccessConfiguration: "ElasticMapReduce.GetBlockPublicAccessConfiguration",
} as const;
export type XAmzTargetGetBlockPublicAccessConfiguration =
  | (typeof XAmzTargetGetBlockPublicAccessConfiguration)[keyof typeof XAmzTargetGetBlockPublicAccessConfiguration]
  | (string & {});

export const xAmzTargetGetBlockPublicAccessConfigurationSchema: EnumSchema<XAmzTargetGetBlockPublicAccessConfiguration> =
  s.enumOf<XAmzTargetGetBlockPublicAccessConfiguration>(XAmzTargetGetBlockPublicAccessConfiguration);
