import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateListManagedEndpoints = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  TerminatedWithErrors: "TERMINATED_WITH_ERRORS",
} as const;
export type StateListManagedEndpoints =
  | (typeof StateListManagedEndpoints)[keyof typeof StateListManagedEndpoints]
  | (string & {});

export const stateListManagedEndpointsSchema: EnumSchema<StateListManagedEndpoints> =
  s.enumOf<StateListManagedEndpoints>(StateListManagedEndpoints);
