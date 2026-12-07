import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";

export type DescribeManagedEndpointResponse = {
  endpoint?: Endpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeManagedEndpointResponseSchema: Schema<DescribeManagedEndpointResponse> =
  s.object<DescribeManagedEndpointResponse>(
    {
      endpoint: s.optional(s.lazy(() => endpointSchema)),
    },
    { additionalProperties: s.json() },
  );
