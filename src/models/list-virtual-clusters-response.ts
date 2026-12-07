import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { virtualClusterSchema, type VirtualCluster } from "./virtual-cluster.js";

export type ListVirtualClustersResponse = {
  /** This output lists the specified virtual clusters. */
  virtualClusters?: VirtualCluster[];
  /** This output displays the token for the next set of virtual clusters. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVirtualClustersResponseSchema: Schema<ListVirtualClustersResponse> =
  s.object<ListVirtualClustersResponse>(
    {
      virtualClusters: s.optional(s.array(s.lazy(() => virtualClusterSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
