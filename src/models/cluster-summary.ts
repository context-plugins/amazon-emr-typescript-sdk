import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterStatusSchema, type ClusterStatus } from "./cluster-status.js";

export type ClusterSummary = {
  /** The unique identifier for the cluster. */
  id?: string;
  /** The name of the cluster. */
  name?: string;
  status?: ClusterStatus;
  /**
   * An approximation of the cost of the cluster, represented in m1.small/hours. This value is
   * incremented one time for every hour an m1.small instance runs. Larger instances are weighted
   * more, so an Amazon EC2 instance that is roughly four times more expensive would result in the
   * normalized instance hours being incremented by four. This result is only an approximation and
   * does not reflect the actual billing rate.
   */
  normalizedInstanceHours?: number;
  /** The Amazon Resource Name of the cluster. */
  clusterArn?: string;
  /** The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. */
  outpostArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSummarySchema: Schema<ClusterSummary> = s.object<ClusterSummary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => clusterStatusSchema)),
    normalizedInstanceHours: s.optional(s.int()),
    clusterArn: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      name: "Name",
      status: "Status",
      normalizedInstanceHours: "NormalizedInstanceHours",
      clusterArn: "ClusterArn",
      outpostArn: "OutpostArn",
    },
  },
  { additionalProperties: s.json() },
);
