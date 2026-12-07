import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the virtual cluster. */
export const StateAmazonEmrVirtualClustersApi = {
  Running: "RUNNING",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Arrested: "ARRESTED",
} as const;
export type StateAmazonEmrVirtualClustersApi =
  | (typeof StateAmazonEmrVirtualClustersApi)[keyof typeof StateAmazonEmrVirtualClustersApi]
  | (string & {});

export const stateAmazonEmrVirtualClustersApiSchema: EnumSchema<StateAmazonEmrVirtualClustersApi> =
  s.enumOf<StateAmazonEmrVirtualClustersApi>(StateAmazonEmrVirtualClustersApi);
