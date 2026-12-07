import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ClusterState = {
  Starting: "STARTING",
  Bootstrapping: "BOOTSTRAPPING",
  Running: "RUNNING",
  Waiting: "WAITING",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  TerminatedWithErrors: "TERMINATED_WITH_ERRORS",
} as const;
export type ClusterState = (typeof ClusterState)[keyof typeof ClusterState] | (string & {});

export const clusterStateSchema: EnumSchema<ClusterState> = s.enumOf<ClusterState>(ClusterState);
