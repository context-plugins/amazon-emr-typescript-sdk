import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The programmable code for the state change reason. */
export const CodeInstanceGroupStateChangeReason = {
  InternalError: "INTERNAL_ERROR",
  ValidationError: "VALIDATION_ERROR",
  InstanceFailure: "INSTANCE_FAILURE",
  ClusterTerminated: "CLUSTER_TERMINATED",
} as const;
export type CodeInstanceGroupStateChangeReason =
  | (typeof CodeInstanceGroupStateChangeReason)[keyof typeof CodeInstanceGroupStateChangeReason]
  | (string & {});

export const codeInstanceGroupStateChangeReasonSchema: EnumSchema<CodeInstanceGroupStateChangeReason> =
  s.enumOf<CodeInstanceGroupStateChangeReason>(CodeInstanceGroupStateChangeReason);
