import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceFleetSchema, type InstanceFleet } from "./instance-fleet.js";

export type ListInstanceFleetsOutput = {
  /** The list of instance fleets for the cluster and given filters. */
  instanceFleets?: InstanceFleet[];
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstanceFleetsOutputSchema: Schema<ListInstanceFleetsOutput> =
  s.object<ListInstanceFleetsOutput>(
    {
      instanceFleets: s.optional(s.array(s.lazy(() => instanceFleetSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        instanceFleets: "InstanceFleets",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
