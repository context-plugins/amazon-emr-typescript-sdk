import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the endpoint. */
export const StateAmazonEmrEndpointsApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  TerminatedWithErrors: "TERMINATED_WITH_ERRORS",
} as const;
export type StateAmazonEmrEndpointsApi =
  | (typeof StateAmazonEmrEndpointsApi)[keyof typeof StateAmazonEmrEndpointsApi]
  | (string & {});

export const stateAmazonEmrEndpointsApiSchema: EnumSchema<StateAmazonEmrEndpointsApi> =
  s.enumOf<StateAmazonEmrEndpointsApi>(StateAmazonEmrEndpointsApi);
