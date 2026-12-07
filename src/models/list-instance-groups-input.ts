import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListInstanceGroupsInput = {
  /** The identifier of the cluster for which to list the instance groups. */
  clusterId: string;
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstanceGroupsInputSchema: Schema<ListInstanceGroupsInput> =
  s.object<ListInstanceGroupsInput>(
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
