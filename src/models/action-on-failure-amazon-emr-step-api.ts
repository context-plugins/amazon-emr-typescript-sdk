import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take when the cluster step fails. Possible values are TERMINATE_CLUSTER,
 * CANCEL_AND_WAIT, and CONTINUE. TERMINATE_JOB_FLOW is provided for backward compatibility. We
 * recommend using TERMINATE_CLUSTER instead. If a cluster's StepConcurrencyLevel is greater than 1,
 * do not use AddJobFlowSteps to submit a step with this parameter set to CANCEL_AND_WAIT or
 * TERMINATE_CLUSTER. The step is not submitted and the action fails with a message that the
 * ActionOnFailure setting is not valid. If you change a cluster's StepConcurrencyLevel to be
 * greater than 1 while a step is running, the ActionO
 */
export const ActionOnFailureAmazonEmrStepApi = {
  TerminateJobFlow: "TERMINATE_JOB_FLOW",
  TerminateCluster: "TERMINATE_CLUSTER",
  CancelAndWait: "CANCEL_AND_WAIT",
  Continue: "CONTINUE",
} as const;
export type ActionOnFailureAmazonEmrStepApi =
  | (typeof ActionOnFailureAmazonEmrStepApi)[keyof typeof ActionOnFailureAmazonEmrStepApi]
  | (string & {});

export const actionOnFailureAmazonEmrStepApiSchema: EnumSchema<ActionOnFailureAmazonEmrStepApi> =
  s.enumOf<ActionOnFailureAmazonEmrStepApi>(ActionOnFailureAmazonEmrStepApi);
