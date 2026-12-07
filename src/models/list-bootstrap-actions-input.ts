import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBootstrapActionsInput = {
  /** The cluster identifier for the bootstrap actions to list. */
  clusterId: string;
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBootstrapActionsInputSchema: Schema<ListBootstrapActionsInput> =
  s.object<ListBootstrapActionsInput>(
    {
      clusterId: s.string(),
      marker: s.optional(s.string()),
      _keysMap: {
        clusterId: "ClusterId",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
