import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the instance group. */
export const StateInstanceGroupStatus = {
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
export type StateInstanceGroupStatus =
  | (typeof StateInstanceGroupStatus)[keyof typeof StateInstanceGroupStatus]
  | (string & {});

export const stateInstanceGroupStatusSchema: EnumSchema<StateInstanceGroupStatus> =
  s.enumOf<StateInstanceGroupStatus>(StateInstanceGroupStatus);
