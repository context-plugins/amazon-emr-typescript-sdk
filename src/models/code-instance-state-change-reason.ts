import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The programmable code for the state change reason. */
export const CodeInstanceStateChangeReason = {
  InternalError: "INTERNAL_ERROR",
  ValidationError: "VALIDATION_ERROR",
  InstanceFailure: "INSTANCE_FAILURE",
  BootstrapFailure: "BOOTSTRAP_FAILURE",
  ClusterTerminated: "CLUSTER_TERMINATED",
} as const;
export type CodeInstanceStateChangeReason =
  | (typeof CodeInstanceStateChangeReason)[keyof typeof CodeInstanceStateChangeReason]
  | (string & {});

export const codeInstanceStateChangeReasonSchema: EnumSchema<CodeInstanceStateChangeReason> =
  s.enumOf<CodeInstanceStateChangeReason>(CodeInstanceStateChangeReason);
