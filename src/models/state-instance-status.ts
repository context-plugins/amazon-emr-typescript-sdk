import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the instance. */
export const StateInstanceStatus = {
  AwaitingFulfillment: "AWAITING_FULFILLMENT",
  Provisioning: "PROVISIONING",
  Bootstrapping: "BOOTSTRAPPING",
  Running: "RUNNING",
  Terminated: "TERMINATED",
} as const;
export type StateInstanceStatus =
  | (typeof StateInstanceStatus)[keyof typeof StateInstanceStatus]
  | (string & {});

export const stateInstanceStatusSchema: EnumSchema<StateInstanceStatus> =
  s.enumOf<StateInstanceStatus>(StateInstanceStatus);
