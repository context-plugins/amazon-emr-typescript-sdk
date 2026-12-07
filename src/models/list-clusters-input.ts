import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterStateSchema, type ClusterState } from "./cluster-state.js";

export type ListClustersInput = {
  /** The creation date and time beginning value filter for listing clusters. */
  createdAfter?: Date;
  /** The creation date and time end value filter for listing clusters. */
  createdBefore?: Date;
  /**
   * The cluster state filters to apply when listing clusters. Clusters that change state while this
   * action runs may be not be returned as expected in the list of clusters.
   */
  clusterStates?: ClusterState[];
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClustersInputSchema: Schema<ListClustersInput> = s.object<ListClustersInput>(
  {
    createdAfter: s.optional(s.dateTime()),
    createdBefore: s.optional(s.dateTime()),
    clusterStates: s.optional(s.array(s.lazy(() => clusterStateSchema))),
    marker: s.optional(s.string()),
    _keysMap: {
      createdAfter: "CreatedAfter",
      createdBefore: "CreatedBefore",
      clusterStates: "ClusterStates",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
