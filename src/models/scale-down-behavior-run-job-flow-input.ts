import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the way that individual Amazon EC2 instances terminate when an automatic scale-in
 * activity occurs or an instance group is resized. TERMINATE_AT_INSTANCE_HOUR indicates that Amazon
 * EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate
 * the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is
 * the default for clusters created using that version. TERMINATE_AT_TASK_COMPLETION indicates that
 * Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon
 * EC2 instances, regardless
 */
export const ScaleDownBehaviorRunJobFlowInput = {
  TerminateAtInstanceHour: "TERMINATE_AT_INSTANCE_HOUR",
  TerminateAtTaskCompletion: "TERMINATE_AT_TASK_COMPLETION",
} as const;
export type ScaleDownBehaviorRunJobFlowInput =
  | (typeof ScaleDownBehaviorRunJobFlowInput)[keyof typeof ScaleDownBehaviorRunJobFlowInput]
  | (string & {});

export const scaleDownBehaviorRunJobFlowInputSchema: EnumSchema<ScaleDownBehaviorRunJobFlowInput> =
  s.enumOf<ScaleDownBehaviorRunJobFlowInput>(ScaleDownBehaviorRunJobFlowInput);
