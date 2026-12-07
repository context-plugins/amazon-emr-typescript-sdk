import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SessionState = {
  Submitted: "SUBMITTED",
  Starting: "STARTING",
  Started: "STARTED",
  Idle: "IDLE",
  Busy: "BUSY",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Failed: "FAILED",
} as const;
export type SessionState = (typeof SessionState)[keyof typeof SessionState] | (string & {});

export const sessionStateSchema: EnumSchema<SessionState> = s.enumOf<SessionState>(SessionState);
