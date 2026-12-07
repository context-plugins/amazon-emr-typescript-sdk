import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";

export type ListInstancesOutput = {
  /** The list of instances for the cluster and given filters. */
  instances?: Instance[];
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstancesOutputSchema: Schema<ListInstancesOutput> = s.object<ListInstancesOutput>(
  {
    instances: s.optional(s.array(s.lazy(() => instanceSchema))),
    marker: s.optional(s.string()),
    _keysMap: {
      instances: "Instances",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
