import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteManagedEndpointResponse = {
  /** The output displays the ID of the managed endpoint. */
  id?: string;
  /** The output displays the ID of the endpoint's virtual cluster. */
  virtualClusterId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteManagedEndpointResponseSchema: Schema<DeleteManagedEndpointResponse> =
  s.object<DeleteManagedEndpointResponse>(
    {
      id: s.optional(s.string()),
      virtualClusterId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
