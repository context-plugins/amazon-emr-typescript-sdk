import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSummarySchema, type ClusterSummary } from "./cluster-summary.js";

export type ListClustersOutput = {
  /** The list of clusters for the account based on the given filters. */
  clusters?: ClusterSummary[];
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClustersOutputSchema: Schema<ListClustersOutput> = s.object<ListClustersOutput>(
  {
    clusters: s.optional(s.array(s.lazy(() => clusterSummarySchema))),
    marker: s.optional(s.string()),
    _keysMap: {
      clusters: "Clusters",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
