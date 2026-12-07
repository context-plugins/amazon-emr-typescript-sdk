import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetClusterSessionCredentials = {
  ElasticMapReduceGetClusterSessionCredentials: "ElasticMapReduce.GetClusterSessionCredentials",
} as const;
export type XAmzTargetGetClusterSessionCredentials =
  | (typeof XAmzTargetGetClusterSessionCredentials)[keyof typeof XAmzTargetGetClusterSessionCredentials]
  | (string & {});

export const xAmzTargetGetClusterSessionCredentialsSchema: EnumSchema<XAmzTargetGetClusterSessionCredentials> =
  s.enumOf<XAmzTargetGetClusterSessionCredentials>(XAmzTargetGetClusterSessionCredentials);
