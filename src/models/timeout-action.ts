import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take when TargetSpotCapacity has not been fulfilled when the TimeoutDurationMinutes
 * has expired; that is, when all Spot Instances could not be provisioned within the Spot
 * provisioning timeout. Valid values are TERMINATE_CLUSTER and SWITCH_TO_ON_DEMAND.
 * SWITCH_TO_ON_DEMAND specifies that if no Spot Instances are available, On-Demand Instances should
 * be provisioned to fulfill any remaining Spot capacity.
 */
export const TimeoutAction = {
  SwitchToOnDemand: "SWITCH_TO_ON_DEMAND",
  TerminateCluster: "TERMINATE_CLUSTER",
} as const;
export type TimeoutAction = (typeof TimeoutAction)[keyof typeof TimeoutAction] | (string & {});

export const timeoutActionSchema: EnumSchema<TimeoutAction> = s.enumOf<TimeoutAction>(TimeoutAction);
