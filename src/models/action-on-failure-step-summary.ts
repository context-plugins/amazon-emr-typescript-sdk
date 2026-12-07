import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take when the cluster step fails. Possible values are TERMINATE_CLUSTER,
 * CANCEL_AND_WAIT, and CONTINUE. TERMINATE_JOB_FLOW is available for backward compatibility.
 */
export const ActionOnFailureStepSummary = {
  TerminateJobFlow: "TERMINATE_JOB_FLOW",
  TerminateCluster: "TERMINATE_CLUSTER",
  CancelAndWait: "CANCEL_AND_WAIT",
  Continue: "CONTINUE",
} as const;
export type ActionOnFailureStepSummary =
  | (typeof ActionOnFailureStepSummary)[keyof typeof ActionOnFailureStepSummary]
  | (string & {});

export const actionOnFailureStepSummarySchema: EnumSchema<ActionOnFailureStepSummary> =
  s.enumOf<ActionOnFailureStepSummary>(ActionOnFailureStepSummary);
