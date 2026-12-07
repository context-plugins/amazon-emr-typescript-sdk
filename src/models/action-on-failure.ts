import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take when the step fails. Use one of the following values: TERMINATE_CLUSTER -
 * Shuts down the cluster. CANCEL_AND_WAIT - Cancels any pending steps and returns the cluster to
 * the WAITING state. CONTINUE - Continues to the next step in the queue. TERMINATE_JOB_FLOW - Shuts
 * down the cluster. TERMINATE_JOB_FLOW is provided for backward compatibility. We recommend using
 * TERMINATE_CLUSTER instead. If a cluster's StepConcurrencyLevel is greater than 1, do not use
 * AddJobFlowSteps to submit a step with this parameter set to CANCEL_AND_WAIT or TERMINATE_CLUSTER.
 * The step is not submitted a
 */
export const ActionOnFailure = {
  TerminateJobFlow: "TERMINATE_JOB_FLOW",
  TerminateCluster: "TERMINATE_CLUSTER",
  CancelAndWait: "CANCEL_AND_WAIT",
  Continue: "CONTINUE",
} as const;
export type ActionOnFailure = (typeof ActionOnFailure)[keyof typeof ActionOnFailure] | (string & {});

export const actionOnFailureSchema: EnumSchema<ActionOnFailure> = s.enumOf<ActionOnFailure>(ActionOnFailure);
