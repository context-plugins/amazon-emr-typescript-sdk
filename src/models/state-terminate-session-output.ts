import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the session after the terminate request has been accepted. */
export const StateTerminateSessionOutput = {
  Submitted: "SUBMITTED",
  Starting: "STARTING",
  Started: "STARTED",
  Idle: "IDLE",
  Busy: "BUSY",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Failed: "FAILED",
} as const;
export type StateTerminateSessionOutput =
  | (typeof StateTerminateSessionOutput)[keyof typeof StateTerminateSessionOutput]
  | (string & {});

export const stateTerminateSessionOutputSchema: EnumSchema<StateTerminateSessionOutput> =
  s.enumOf<StateTerminateSessionOutput>(StateTerminateSessionOutput);
