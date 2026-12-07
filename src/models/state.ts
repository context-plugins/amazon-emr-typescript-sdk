import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the cluster. */
export const State = {
  Starting: "STARTING",
  Bootstrapping: "BOOTSTRAPPING",
  Running: "RUNNING",
  Waiting: "WAITING",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  TerminatedWithErrors: "TERMINATED_WITH_ERRORS",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
