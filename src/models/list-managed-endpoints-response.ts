import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";

export type ListManagedEndpointsResponse = {
  /** The managed endpoints to be listed. */
  endpoints?: Endpoint[];
  /** The token for the next set of endpoints to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listManagedEndpointsResponseSchema: Schema<ListManagedEndpointsResponse> =
  s.object<ListManagedEndpointsResponse>(
    {
      endpoints: s.optional(s.array(s.lazy(() => endpointSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
