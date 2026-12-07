import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateManagedEndpointResponse = {
  /** The output contains the ID of the managed endpoint. */
  id?: string;
  /** The output contains the name of the managed endpoint. */
  name?: string;
  /** The output contains the ARN of the managed endpoint. */
  arn?: string;
  /** The output contains the ID of the virtual cluster. */
  virtualClusterId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createManagedEndpointResponseSchema: Schema<CreateManagedEndpointResponse> =
  s.object<CreateManagedEndpointResponse>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      virtualClusterId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
