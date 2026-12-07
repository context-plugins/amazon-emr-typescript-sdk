import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutBlockPublicAccessConfiguration = {
  ElasticMapReducePutBlockPublicAccessConfiguration: "ElasticMapReduce.PutBlockPublicAccessConfiguration",
} as const;
export type XAmzTargetPutBlockPublicAccessConfiguration =
  | (typeof XAmzTargetPutBlockPublicAccessConfiguration)[keyof typeof XAmzTargetPutBlockPublicAccessConfiguration]
  | (string & {});

export const xAmzTargetPutBlockPublicAccessConfigurationSchema: EnumSchema<XAmzTargetPutBlockPublicAccessConfiguration> =
  s.enumOf<XAmzTargetPutBlockPublicAccessConfiguration>(XAmzTargetPutBlockPublicAccessConfiguration);
