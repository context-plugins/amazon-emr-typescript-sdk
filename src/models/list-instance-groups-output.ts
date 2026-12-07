import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceGroupSchema, type InstanceGroup } from "./instance-group.js";

export type ListInstanceGroupsOutput = {
  /** The list of instance groups for the cluster and given filters. */
  instanceGroups?: InstanceGroup[];
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstanceGroupsOutputSchema: Schema<ListInstanceGroupsOutput> =
  s.object<ListInstanceGroupsOutput>(
    {
      instanceGroups: s.optional(s.array(s.lazy(() => instanceGroupSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        instanceGroups: "InstanceGroups",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
