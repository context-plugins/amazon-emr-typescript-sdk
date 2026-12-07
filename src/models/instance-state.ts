import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InstanceState = {
  AwaitingFulfillment: "AWAITING_FULFILLMENT",
  Provisioning: "PROVISIONING",
  Bootstrapping: "BOOTSTRAPPING",
  Running: "RUNNING",
  Terminated: "TERMINATED",
} as const;
export type InstanceState = (typeof InstanceState)[keyof typeof InstanceState] | (string & {});

export const instanceStateSchema: EnumSchema<InstanceState> = s.enumOf<InstanceState>(InstanceState);
