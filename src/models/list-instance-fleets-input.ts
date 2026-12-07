import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListInstanceFleetsInput = {
  /** The unique identifier of the cluster. */
  clusterId: string;
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstanceFleetsInputSchema: Schema<ListInstanceFleetsInput> =
  s.object<ListInstanceFleetsInput>(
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
