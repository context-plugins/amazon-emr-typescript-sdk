import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the session at the time the request returned. When a session is first created, it
 * enters the SUBMITTED state.
 */
export const StateStartSessionOutput = {
  Submitted: "SUBMITTED",
  Starting: "STARTING",
  Started: "STARTED",
  Idle: "IDLE",
  Busy: "BUSY",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Failed: "FAILED",
} as const;
export type StateStartSessionOutput =
  | (typeof StateStartSessionOutput)[keyof typeof StateStartSessionOutput]
  | (string & {});

export const stateStartSessionOutputSchema: EnumSchema<StateStartSessionOutput> =
  s.enumOf<StateStartSessionOutput>(StateStartSessionOutput);
