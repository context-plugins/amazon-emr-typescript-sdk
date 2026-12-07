import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * State of instance group. The following values are no longer supported: STARTING, TERMINATED, and
 * FAILED.
 */
export const StateInstanceGroupDetail = {
  Provisioning: "PROVISIONING",
  Bootstrapping: "BOOTSTRAPPING",
  Running: "RUNNING",
  Reconfiguring: "RECONFIGURING",
  Resizing: "RESIZING",
  Suspended: "SUSPENDED",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Arrested: "ARRESTED",
  ShuttingDown: "SHUTTING_DOWN",
  Ended: "ENDED",
} as const;
export type StateInstanceGroupDetail =
  | (typeof StateInstanceGroupDetail)[keyof typeof StateInstanceGroupDetail]
  | (string & {});

export const stateInstanceGroupDetailSchema: EnumSchema<StateInstanceGroupDetail> =
  s.enumOf<StateInstanceGroupDetail>(StateInstanceGroupDetail);
