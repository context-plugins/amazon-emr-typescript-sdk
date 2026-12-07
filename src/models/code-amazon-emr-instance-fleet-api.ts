import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A code corresponding to the reason the state change occurred. */
export const CodeAmazonEmrInstanceFleetApi = {
  InternalError: "INTERNAL_ERROR",
  ValidationError: "VALIDATION_ERROR",
  InstanceFailure: "INSTANCE_FAILURE",
  ClusterTerminated: "CLUSTER_TERMINATED",
} as const;
export type CodeAmazonEmrInstanceFleetApi =
  | (typeof CodeAmazonEmrInstanceFleetApi)[keyof typeof CodeAmazonEmrInstanceFleetApi]
  | (string & {});

export const codeAmazonEmrInstanceFleetApiSchema: EnumSchema<CodeAmazonEmrInstanceFleetApi> =
  s.enumOf<CodeAmazonEmrInstanceFleetApi>(CodeAmazonEmrInstanceFleetApi);
