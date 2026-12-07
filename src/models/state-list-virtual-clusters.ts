import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateListVirtualClusters = {
  Running: "RUNNING",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Arrested: "ARRESTED",
} as const;
export type StateListVirtualClusters =
  | (typeof StateListVirtualClusters)[keyof typeof StateListVirtualClusters]
  | (string & {});

export const stateListVirtualClustersSchema: EnumSchema<StateListVirtualClusters> =
  s.enumOf<StateListVirtualClusters>(StateListVirtualClusters);
